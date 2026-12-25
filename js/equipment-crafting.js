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

  // ---------- estoque a comprar (mesma regra de Poções) ----------
  // O jogo só deixa craftar com os recursos COMPLETOS e o retorno chega depois de cada craft. Antes do último craft é preciso ter
  // q + o consumo líquido dos crafts anteriores. O último craft é o sem foco (menor retorno), pois o retorno dele não ajuda ninguém.
  // margin: fração extra (0.10 = 10%), porque o retorno é sorteado. Devolve { min, rec, max }; max = estoque sem nenhum retorno.
  function stockNeeded(q, returns, withFocus, withoutFocus, rrrFocus, rrrNoFocus, margin) {
    var n = withFocus + withoutFocus, max = q * n;
    if (!returns || n <= 1) return { min: max, rec: max, max: max };
    var net = withoutFocus > 0 ? withFocus * (1 - rrrFocus) + (withoutFocus - 1) * (1 - rrrNoFocus) : (withFocus - 1) * (1 - rrrFocus);
    return { min: q * (1 + net), rec: Math.min(max, q * (1 + net * (1 + margin))), max: max };
  }

  // ---------- fama de fabricação e diários ----------
  // Fama = materiais refinados × fama-base do tier × multiplicador do encantamento.
  // Contam só materiais refinados (barra, tábua, couro, tecido). Artefatos e demais insumos não entram.
  // NÃO há parâmetro de Premium nem de estudo: nenhum dos dois preenche diário.
  var REFINED_RE = /^T\d+_(METALBAR|PLANKS|CLOTH|LEATHER)(?:_LEVEL\d+)?$/;
  var ARTIFACT_RE = /ARTEFACT/;
  var FAME_BASE = { 3: 11.25, 4: 22.5, 5: 90, 6: 270, 7: 645, 8: 1395 };
  var FAME_BASE_EMPIRICAL = { 3: true };               // T3 não está na tabela fornecida: 11,25 = 180 ÷ 16 tecidos (um teste no jogo)
  var ENCHANT_FAME_MULT = { 0: 1, 1: 2, 2: 4, 3: 8, 4: 16 };   // tabela do jogo: .1 a .3 em T4-T8; .4 só aparece no T8 (T8.4 = 16 × T8.0)
  var ENCHANT4_CONFIRMED_TIER = 8;                              // nos outros tiers o x16 do .4 é extrapolação (o fator não depende do tier nas demais linhas)

  function classifyResources(recipe) {
    var out = { refined: 0, artifacts: 0, extras: [] }, i, r;
    for (i = 0; i < recipe.resources.length; i++) {
      r = recipe.resources[i];
      if (REFINED_RE.test(r.id)) out.refined += r.count;
      else if (ARTIFACT_RE.test(r.id)) out.artifacts += r.count;
      else out.extras.push(r.id);
    }
    return out;
  }
  // Fama de fabricação por unidade. fame === null quando não dá para calcular, com o motivo em `reason`:
  // 'no-refined' (receita sem refinados), 'tier-unsupported', 'enchant-unsupported'.
  function craftFame(item, enchant, recipe) {
    var c = classifyResources(recipe), base = FAME_BASE[item.tier], mult = ENCHANT_FAME_MULT[enchant || 0];
    var out = { fame: null, refined: c.refined, artifacts: c.artifacts, extras: c.extras, base: base === undefined ? null : base, mult: mult === undefined ? null : mult,
      empirical: !!FAME_BASE_EMPIRICAL[item.tier], extrapolated: (enchant || 0) === 4 && item.tier !== ENCHANT4_CONFIRMED_TIER, reason: null };
    if (!c.refined) out.reason = 'no-refined';
    else if (base === undefined) out.reason = 'tier-unsupported';
    else if (mult === undefined) out.reason = 'enchant-unsupported';
    else out.fame = c.refined * base * mult;
    return out;
  }

  // Diário de fabricação de um item. data = conteúdo de data/crafting-journals.json.
  // Ordem: exceção por família (valor null = fora de todas as listas) > categoria de fabricação > sem diário.
  function journalFor(item, data) {
    var fam = familyKey(item.id), code, reason = null;
    if (Object.prototype.hasOwnProperty.call(data.familyOverrides, fam)) { code = data.familyOverrides[fam]; if (!code) reason = 'not-listed'; }
    else if (item.craftingCategory && data.categoryToJournal[item.craftingCategory]) code = data.categoryToJournal[item.craftingCategory];
    else { code = null; reason = 'no-rule'; }
    if (!code) return { code: null, tier: item.tier, capacity: null, reason: reason };
    var cap = data.journals[code].capacity[String(item.tier)];
    if (cap === undefined) return { code: null, tier: item.tier, capacity: null, reason: 'no-capacity' };
    return { code: code, tier: item.tier, capacity: cap, reason: null };
  }

  // Preenchimento: aritmética em centésimos para não acumular erro de ponto flutuante.
  function journalProgress(famePerUnit, qty, capacity) {
    var q = Math.max(1, Math.floor(qty || 1)), unit = Math.round(famePerUnit * 100), cap = capacity * 100, total = unit * q;
    var full = Math.floor(total / cap), rem = total - full * cap;
    return { famePerUnit: unit / 100, pctPerUnit: unit * 100 / cap, qty: q, fameTotal: total / 100, fullJournals: full,
      partial: rem > 0, remainderFame: rem / 100, remainderPct: rem * 100 / cap,
      missingFame: rem > 0 ? (cap - rem) / 100 : 0, unitsToComplete: rem > 0 && unit > 0 ? Math.ceil((cap - rem) / unit) : 0 };
  }

  // Melhor venda líquida entre os locais. cands: [{ city, buy, sell }] (0 = sem preço). Considera a venda imediata (maior pedido de
  // compra, só imposto) e o pedido de venda (imposto + taxa de ordem). Devolve { city, mode, price, net } ou null.
  function bestNetSale(cands, fees) {
    var best = null, i, c, n;
    for (i = 0; i < cands.length; i++) {
      c = cands[i];
      if (c.buy > 0) { n = netSale(c.buy, 'instant', fees); if (!best || n > best.net) best = { city: c.city, mode: 'instant', price: c.buy, net: n }; }
      if (c.sell > 0) { n = netSale(c.sell, 'order', fees); if (!best || n > best.net) best = { city: c.city, mode: 'order', price: c.sell, net: n }; }
    }
    return best;
  }
  // Valor dos diários. gain = venda líquida do diário cheio - custo do diário vazio (por diário completo).
  // perUnit é proporcional ao preenchimento (fama por unidade ÷ capacidade); lotCompleted conta só diários que ficaram cheios.
  function journalValue(o) {
    if (o.emptyCost === null || o.emptyCost === undefined || o.fullNet === null || o.fullNet === undefined) return null;
    var gain = o.fullNet - o.emptyCost;
    // '+ 0' troca -0 por 0 (ex.: ganho negativo x 0 diários cheios), para nunca aparecer "-0" na tela
    return { gain: gain, perUnit: gain * o.famePerUnit / o.capacity + 0, lotCompleted: gain * o.fullJournals + 0, lotProportional: gain * o.fameTotal / o.capacity + 0 };
  }

  return {
    bestNetSale: bestNetSale, journalValue: journalValue, stockNeeded: stockNeeded, craftFame: craftFame, classifyResources: classifyResources, journalFor: journalFor, journalProgress: journalProgress,
    FAME_BASE: FAME_BASE, ENCHANT_FAME_MULT: ENCHANT_FAME_MULT, tierVariantIds: tierVariantIds, planLot: planLot, netSale: netSale, deriveBaseName: deriveBaseName,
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
