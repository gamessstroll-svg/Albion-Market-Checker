/* Albion Market Checker – motor de fabricação de equipamentos.
   Sem DOM e sem dependências: roda no navegador (window.EquipmentCrafting) e no Node (require).
   Tudo aqui é orientado pelos dados extraídos do Bin Dump (crafting-specializations.json, equipment-recipes/*.json,
   crafting-modifiers.json). Não existe nenhuma lista manual de bônus por família de equipamento. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.EquipmentCrafting = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  // ---------- constantes ----------
  var BONUS_FOCUS = 'craftingfocuscostreduction';   // redução do custo de foco
  var BONUS_QUALITY = 'itemcraftquality';            // bônus de qualidade (só pontos; sem probabilidade)
  var POINTS_PER_BONUS = 100;                        // bonus 0.3 = 30 pontos de eficiência
  var HALVING_POINTS = 10000;                        // a cada 10.000 pontos o foco cai pela metade

  // ---------- IDs de item ----------
  // 'T4_ARMOR_CLOTH_SET1@2' -> { tier:4, base:'ARMOR_CLOTH_SET1', baseId:'T4_ARMOR_CLOTH_SET1', enchant:2 }
  function parseItemId(id) {
    var m = /^T(\d+)_(.+?)(?:@(\d+))?$/.exec(String(id));
    if (!m) return null;
    return { tier: +m[1], base: m[2], baseId: 'T' + m[1] + '_' + m[2], enchant: m[3] ? +m[3] : 0 };
  }

  // ---------- padrões com curinga ----------
  // '?' = exatamente um caractere; '*' = qualquer sequência (inclusive vazia). O padrão precisa casar com o ID inteiro.
  var reCache = Object.create(null);
  function patternToRegExp(pattern) {
    if (reCache[pattern]) return reCache[pattern];
    var src = '', i, ch;
    for (i = 0; i < pattern.length; i++) {
      ch = pattern.charAt(i);
      if (ch === '?') src += '.';
      else if (ch === '*') src += '.*';
      else src += ch.replace(/[.+^${}()|[\]\\\/-]/g, '\\$&');
    }
    return (reCache[pattern] = new RegExp('^' + src + '$'));
  }
  function matchesPattern(pattern, itemId) { return patternToRegExp(pattern).test(itemId); }

  // ---------- conversão de bônus em pontos ----------
  // bonus * 100, arredondado em 1e-6 apenas para remover ruído binário (ex.: 0.0215 -> 2.15 exato).
  function bonusToPoints(bonus) { return Math.round(bonus * 1e8) / 1e6; }

  function clampLevel(v, max) {
    var n = Math.floor(Number(v));
    if (!isFinite(n) || n < 0) return 0;
    var cap = isFinite(max) ? max : 100;
    return n > cap ? cap : n;
  }

  // ---------- correspondência de bônus ----------
  // Um registro de bônus se aplica quando o tier do item está em [minTier, maxTier] (inclusive) e
  // ao menos um dos itemPatterns do PRÓPRIO registro casa com o ID. `parents` não entra aqui.
  function bonusApplies(bonus, itemId) {
    var info = parseItemId(itemId);
    if (!info) return false;
    if (info.tier < bonus.minTier || info.tier > bonus.maxTier) return false;
    var pats = bonus.itemPatterns || [], i;
    for (i = 0; i < pats.length; i++) if (matchesPattern(pats[i], info.baseId)) return true;   // 'some': um registro conta no máximo uma vez
    return false;
  }

  // Lista cada registro de bônus aplicável ao item (de TODOS os nós), do tipo pedido.
  // levels: { NODE_ID: nível }. Nós ausentes valem 0.
  function contributions(nodes, levels, itemId, bonusType) {
    var out = [], lv = levels || {}, n, b, node, bonus, level, per;
    for (n = 0; n < nodes.length; n++) {
      node = nodes[n];
      level = clampLevel(lv[node.id], node.maxLevel);
      for (b = 0; b < node.bonuses.length; b++) {
        bonus = node.bonuses[b];
        if (bonus.type !== bonusType) continue;
        if (!bonusApplies(bonus, itemId)) continue;
        per = bonusToPoints(bonus.bonus);
        out.push({ nodeId: node.id, bonusIndex: b, type: bonusType, bonus: bonus.bonus, pointsPerLevel: per, level: level, points: per * level });
      }
    }
    return out;
  }

  function sumPoints(list) { var t = 0, i; for (i = 0; i < list.length; i++) t += list[i].points; return t; }

  // Eficiência de foco (pontos) e a lista de contribuições que a compõem.
  function focusEfficiency(nodes, levels, itemId) {
    var list = contributions(nodes, levels, itemId, BONUS_FOCUS);
    return { total: sumPoints(list), contributions: list };
  }

  // Bônus de qualidade: apenas pontos. NÃO é convertido em probabilidade (fórmula do jogo não confirmada).
  function qualityPoints(nodes, levels, itemId) {
    var list = contributions(nodes, levels, itemId, BONUS_QUALITY);
    return { total: sumPoints(list), contributions: list };
  }

  // ---------- foco ----------
  // Foco = FocoBase × 0.5^(Eficiência / 10000). Mantém precisão decimal.
  function focusCostExact(baseFocus, efficiencyPoints) {
    return baseFocus * Math.pow(0.5, efficiencyPoints / HALVING_POINTS);
  }

  // Conversão para o inteiro mostrado ao jogador. ISOLADA de propósito (ver docs): o único dado observado no jogo
  // é 856,2177 -> 856, que 'floor' e 'round' satisfazem; 'ceil' NÃO (daria 857). Ajuste aqui se o jogo provar outro modo.
  var DISPLAY_ROUNDING = 'floor';
  function toDisplayedFocus(exact, mode) {
    var m = mode || DISPLAY_ROUNDING;
    if (m === 'round') return Math.round(exact);
    if (m === 'ceil') return Math.ceil(exact);
    return Math.floor(exact);
  }

  // Custo de foco de uma receita para um item.
  function focusCost(baseFocus, nodes, levels, itemId, roundingMode) {
    var eff = focusEfficiency(nodes, levels, itemId), exact = focusCostExact(baseFocus, eff.total);
    return { baseFocus: baseFocus, efficiency: eff.total, contributions: eff.contributions, exact: exact, displayed: toDisplayedFocus(exact, roundingMode) };
  }

  // ---------- receitas ----------
  // Níveis de encantamento existentes no item: [0, 1, 2, ...]
  function availableEnchants(item) {
    var out = [0], i;
    for (i = 0; i < item.enchantments.length; i++) out.push(item.enchantments[i].level);
    return out;
  }
  // Alternativas de fabricação para (item, encantamento). São ALTERNATIVAS, nunca somadas.
  function recipeOptions(item, enchant) {
    if (!enchant) return item.baseRecipe ? [item.baseRecipe] : [];
    var i;
    for (i = 0; i < item.enchantments.length; i++) if (item.enchantments[i].level === enchant) return item.enchantments[i].recipes.slice();
    return [];
  }
  // ID usado pela API de preços e pelo ícone: item encantado = 'T4_X@2'
  function enchantedItemId(item, enchant) { return enchant ? item.id + '@' + enchant : item.id; }
  // Material encantado: 'T4_METALBAR_LEVEL1' + enchantmentLevel 1 -> 'T4_METALBAR_LEVEL1@1'
  function resourceItemId(res) { return res.enchantmentLevel > 0 ? res.id + '@' + res.enchantmentLevel : res.id; }
  // maxReturnAmount === 0 significa que o material não retorna (ex.: artefatos).
  function resourceReturns(res) { return res.maxReturnAmount !== 0; }

  // ---------- catálogo ----------
  // groups: { weapons:{items:[...]}, head:{...}, ... } -> lista plana de itens com o grupo de origem.
  function flattenGroups(groups) {
    var out = [], g, i, items;
    for (g in groups) {
      if (!Object.prototype.hasOwnProperty.call(groups, g) || !groups[g]) continue;
      items = groups[g].items || [];
      for (i = 0; i < items.length; i++) out.push({ group: g, item: items[i] });
    }
    return out;
  }
  // chave da família (sem o tier): 'T4_ARMOR_CLOTH_SET1' -> 'ARMOR_CLOTH_SET1'
  function familyKey(itemId) { var p = parseItemId(itemId); return p ? p.base : itemId; }

  // ---------- bônus de fabricação (retorno de recursos) ----------
  // Fórmula geral do jogo, a mesma usada em Poções: RRR = PB / (1 + PB).
  function returnRate(productionBonus) { return productionBonus > 0 ? productionBonus / (1 + productionBonus) : 0; }

  // Bônus de categoria da cidade (crafting-modifiers.json). Sem categoria (null) => sem bônus.
  function cityCategoryBonus(location, craftingCategory) {
    if (!location || !craftingCategory) return 0;
    var i, mods = location.modifiers || [];
    for (i = 0; i < mods.length; i++) if (mods[i].category === craftingCategory) return mods[i].value;
    return 0;
  }

  // ---------- lote, venda e nomes (lógica pura, usada pela interface) ----------
  // Plano do lote: quantos crafts usam foco. focusAvailable === null significa sem limite.
  // O jogo cobra o foco como número inteiro, então o limite usa o valor exibido (focusPerCraft).
  function planLot(o) {
    var qty = Math.max(1, Math.floor(o.qty || 1)), per = Math.max(0, o.focusPerCraft || 0), withF = 0;
    if (o.useFocus) {
      if (per === 0 || o.focusAvailable === null || o.focusAvailable === undefined) withF = qty;
      else withF = Math.min(qty, Math.floor(Math.max(0, o.focusAvailable) / per));
    }
    var cost = (o.costN === null || o.costF === null) ? null : withF * o.costF + (qty - withF) * o.costN;
    return { qty: qty, withFocus: withF, withoutFocus: qty - withF, focusUsed: withF * per,
      focusMissing: o.useFocus ? (qty - withF) * per : 0, cost: cost, avgCost: cost === null ? null : cost / qty };
  }
  // Valor líquido da venda: imediata (aceita pedido de compra) paga só o imposto; pedido de venda paga imposto + taxa de ordem.
  function netSale(price, mode, fees) { return price * (1 - fees.salesTax - (mode === 'order' ? fees.orderFee : 0)); }

  // Nome-base de um nó: compara os nomes do mesmo item em vários tiers e remove só o trecho que muda (o adjetivo de tier).
  // Ex. PT: 'Arco do Ancião' + 'Arco do Adepto' -> 'Arco'. Ex. EN: "Elder's Bow" + "Adept's Bow" -> 'Bow'.
  var CONNECTORS = { 'do': 1, 'da': 1, 'dos': 1, 'das': 1, 'de': 1, 'of': 1 };
  function deriveBaseName(names) {
    var n = [], i; for (i = 0; i < names.length; i++) if (names[i]) n.push(names[i]);
    if (!n.length) return '';
    if (n.length < 2) return n[0];
    var tok = n.map(function (x) { return x.split(/\s+/); }), min = Infinity, p = 0, s = 0;
    tok.forEach(function (t) { if (t.length < min) min = t.length; });
    function allAt(f) { var v = f(tok[0]), k; for (k = 1; k < tok.length; k++) if (f(tok[k]) !== v) return false; return true; }
    while (p < min && allAt(function (t) { return t[p]; })) p++;
    while (s < min - p && allAt(function (t) { return t[t.length - 1 - s]; })) s++;
    if (p === 0 && s === 0) return n[0];
    var w = tok[0].slice(0, p).concat(s ? tok[0].slice(tok[0].length - s) : []);
    while (w.length > 1 && CONNECTORS[w[w.length - 1].toLowerCase()] && !s) w.pop();
    return w.join(' ') || n[0];
  }

  // IDs do mesmo item em T4..T7 (tiers com nome genérico; o T8 pode ser um item único, como 'A Mão de Khor').
  function tierVariantIds(spriteId) {
    var p = parseItemId(spriteId), out = [], t;
    if (!p) return [spriteId];
    for (t = 4; t <= 7; t++) out.push('T' + t + '_' + p.base);
    return out;
  }

  return {
    tierVariantIds: tierVariantIds, planLot: planLot, netSale: netSale, deriveBaseName: deriveBaseName,
    BONUS_FOCUS: BONUS_FOCUS, BONUS_QUALITY: BONUS_QUALITY, POINTS_PER_BONUS: POINTS_PER_BONUS, HALVING_POINTS: HALVING_POINTS,
    parseItemId: parseItemId, patternToRegExp: patternToRegExp, matchesPattern: matchesPattern,
    bonusToPoints: bonusToPoints, clampLevel: clampLevel, bonusApplies: bonusApplies,
    contributions: contributions, focusEfficiency: focusEfficiency, qualityPoints: qualityPoints,
    focusCostExact: focusCostExact, toDisplayedFocus: toDisplayedFocus, focusCost: focusCost,
    availableEnchants: availableEnchants, recipeOptions: recipeOptions, enchantedItemId: enchantedItemId,
    resourceItemId: resourceItemId, resourceReturns: resourceReturns, flattenGroups: flattenGroups, familyKey: familyKey,
    returnRate: returnRate, cityCategoryBonus: cityCategoryBonus
  };
});
