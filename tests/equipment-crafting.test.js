/* Testes do motor de fabricação de equipamentos.
   Rodar na raiz do repositório:  node --test tests/equipment-crafting.test.js
   Usa apenas o runner embutido do Node (sem dependências). Lê os dados reais de data/. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const E = require('../js/equipment-crafting.js');

const ROOT = path.join(__dirname, '..');
const readJson = rel => JSON.parse(fs.readFileSync(path.join(ROOT, rel), 'utf8'));
const NODES = readJson('data/crafting-specializations.json').nodes;
const MODS = readJson('data/crafting-modifiers.json');
const INDEX = readJson('data/equipment-recipes/index.json');
const GROUPS = {};
Object.keys(INDEX.groups).forEach(g => { GROUPS[g] = readJson(INDEX.groups[g].path); });
const ALL = E.flattenGroups(GROUPS);
const near = (a, b, eps) => Math.abs(a - b) <= (eps || 5e-5);

// ============ testes obrigatórios (Robe de Erudito T4) ============
const ROBE = 'T4_ARMOR_CLOTH_SET1', ROBE_FOCUS = 858;

test('Teste A: CRAFT_CLOTH_ARMORS nível 1 -> 30 pontos, 856,2177 (jogo mostra 856)', () => {
  const r = E.focusCost(ROBE_FOCUS, NODES, { CRAFT_CLOTH_ARMORS: 1 }, ROBE);
  assert.equal(r.efficiency, 30);
  assert.ok(near(r.exact, 856.2177), 'exato ' + r.exact);
  assert.equal(r.displayed, 856);
});

test('Teste B: CRAFT_CLOTH_ARMORS_SET1 nível 1 -> 30 + 250 = 280 pontos, 841,5084', () => {
  const r = E.focusCost(ROBE_FOCUS, NODES, { CRAFT_CLOTH_ARMORS_SET1: 1 }, ROBE);
  assert.equal(r.efficiency, 280);
  assert.ok(near(r.exact, 841.5084), 'exato ' + r.exact);
  const used = r.contributions.filter(c => c.level > 0).map(c => c.points).sort((a, b) => a - b);
  assert.deepEqual(used, [30, 250]);          // dois bônus aplicáveis do mesmo nó
});

test('Teste C: os dois nós no nível 1 -> 310 pontos, 839,7603', () => {
  const r = E.focusCost(ROBE_FOCUS, NODES, { CRAFT_CLOTH_ARMORS: 1, CRAFT_CLOTH_ARMORS_SET1: 1 }, ROBE);
  assert.equal(r.efficiency, 310);
  assert.ok(near(r.exact, 839.7603), 'exato ' + r.exact);
});

test('Todos os nós em zero: foco = foco-base, eficiência 0', () => {
  const r = E.focusCost(ROBE_FOCUS, NODES, {}, ROBE);
  assert.equal(r.efficiency, 0); assert.equal(r.exact, 858); assert.equal(r.displayed, 858);
});

test('Arredondamento de exibição está isolado: o cálculo exato não depende dele', () => {
  const exact = E.focusCostExact(858, 30);
  assert.equal(E.toDisplayedFocus(exact, 'floor'), 856);
  assert.equal(E.toDisplayedFocus(exact, 'round'), 856);
  assert.equal(E.toDisplayedFocus(exact, 'ceil'), 857);          // por isso o ceil de Poções não serve aqui
  assert.equal(E.focusCostExact(858, 30), exact);
  // Validação PENDENTE no jogo: B (841,5084) e C (839,7603) distinguem floor de round.
  assert.equal(E.toDisplayedFocus(841.5083854, 'floor'), 841);
  assert.equal(E.toDisplayedFocus(841.5083854, 'round'), 842);
});

test('Fórmula: cada 10.000 pontos reduz o foco pela metade', () => {
  assert.equal(E.focusCostExact(1000, 10000), 500);
  assert.equal(E.focusCostExact(1000, 20000), 250);
  assert.equal(E.focusCostExact(1000, 0), 1000);
});

// ============ conversão de bônus ============
test('bonusToPoints: 0.3->30, 2.5->250, 0.15->15, 0.0215->2.15 (exatos)', () => {
  assert.equal(E.bonusToPoints(0.3), 30);
  assert.equal(E.bonusToPoints(2.5), 250);
  assert.equal(E.bonusToPoints(0.15), 15);
  assert.equal(E.bonusToPoints(0.0215), 2.15);
});

test('Todos os bônus dos dados convertem sem ruído de ponto flutuante', () => {
  NODES.forEach(n => n.bonuses.forEach(b => {
    const p = E.bonusToPoints(b.bonus);
    assert.equal(String(p).replace(/^\d+\.?/, '').length <= 4, true, n.id + ' ' + b.bonus + ' -> ' + p);
  }));
});

test('clampLevel: limita a 0..100 e ignora lixo', () => {
  assert.equal(E.clampLevel(-5, 100), 0); assert.equal(E.clampLevel(250, 100), 100);
  assert.equal(E.clampLevel('abc', 100), 0); assert.equal(E.clampLevel(7.9, 100), 7); assert.equal(E.clampLevel(undefined, 100), 0);
});

// ============ curingas ============
test('Curingas: ? é exatamente um caractere, * é qualquer sequência, casamento é do ID inteiro', () => {
  assert.ok(E.matchesPattern('T?_ARMOR_CLOTH_SET1', 'T4_ARMOR_CLOTH_SET1'));
  assert.ok(!E.matchesPattern('T?_ARMOR_CLOTH_SET1', 'T10_ARMOR_CLOTH_SET1'));      // ? não casa dois caracteres
  assert.ok(!E.matchesPattern('T?_ARMOR_CLOTH_SET1', 'T_ARMOR_CLOTH_SET1'));        // ? não casa vazio
  assert.ok(E.matchesPattern('T?_ARMOR_CLOTH_SET*', 'T4_ARMOR_CLOTH_SET2'));
  assert.ok(E.matchesPattern('T?_ARMOR_CLOTH_SET*', 'T4_ARMOR_CLOTH_SET'));         // * pode ser vazio
  assert.ok(!E.matchesPattern('T?_ARMOR_CLOTH_SET', 'T4_ARMOR_CLOTH_SET1'));        // sem casamento parcial
  assert.ok(!E.matchesPattern('ARMOR_CLOTH_SET1', 'T4_ARMOR_CLOTH_SET1'));          // ancorado no início
  assert.ok(E.matchesPattern('T?_2H_*_CRYSTAL', 'T4_2H_ARCANESTAFF_CRYSTAL'));
  assert.ok(!E.matchesPattern('T?_ARMOR.CLOTH', 'T4_ARMOR_CLOTH'));                 // '.' é literal, não curinga
});

test('parseItemId separa tier, base e encantamento', () => {
  assert.deepEqual(E.parseItemId('T4_ARMOR_CLOTH_SET1@2'), { tier: 4, base: 'ARMOR_CLOTH_SET1', baseId: 'T4_ARMOR_CLOTH_SET1', enchant: 2 });
  assert.equal(E.parseItemId('UNIQUE_ARMOR_VANITY_JESTER'), null);
});

test('Item encantado casa os mesmos padrões do item base', () => {
  const lv = { CRAFT_CLOTH_ARMORS: 1 };
  assert.equal(E.focusEfficiency(NODES, lv, 'T4_ARMOR_CLOTH_SET1@3').total, 30);
});

// ============ limites de tier ============
test('Limites de tier são inclusivos (minTier e maxTier)', () => {
  const b = { type: E.BONUS_FOCUS, bonus: 0.3, minTier: 4, maxTier: 8, itemPatterns: ['T?_X'] };
  assert.ok(!E.bonusApplies(b, 'T3_X')); assert.ok(E.bonusApplies(b, 'T4_X'));
  assert.ok(E.bonusApplies(b, 'T8_X')); assert.ok(!E.bonusApplies(b, 'T9_X'));
});

test('Dados reais: T3 não recebe bônus de foco (bônus começam no T4)', () => {
  const all100 = {}; NODES.forEach(n => { all100[n.id] = 100; });
  assert.equal(E.focusEfficiency(NODES, all100, 'T3_ARMOR_CLOTH_SET1').total, 0);
  assert.ok(E.focusEfficiency(NODES, all100, 'T4_ARMOR_CLOTH_SET1').total > 0);
});

// ============ um registro conta uma vez; parents não filtram ============
test('Bônus com vários padrões que casam conta UMA vez', () => {
  const node = { id: 'N', maxLevel: 100, parents: [], bonuses: [{ type: E.BONUS_FOCUS, bonus: 0.3, minTier: 4, maxTier: 8, itemPatterns: ['T?_X', 'T?_*', '*'] }] };
  const list = E.contributions([node], { N: 2 }, 'T5_X', E.BONUS_FOCUS);
  assert.equal(list.length, 1); assert.equal(list[0].points, 60);
});

test('parents não é usado como filtro: o que decide são os itemPatterns', () => {
  const sem = { id: 'SEM_PAIS', maxLevel: 100, parents: [], bonuses: [{ type: E.BONUS_FOCUS, bonus: 0.3, minTier: 4, maxTier: 8, itemPatterns: ['T?_X'] }] };
  const com = { id: 'COM_PAIS', maxLevel: 100, parents: ['SEM_PAIS', 'OUTRO'], bonuses: [{ type: E.BONUS_FOCUS, bonus: 0.3, minTier: 4, maxTier: 8, itemPatterns: ['T?_Y'] }] };
  const e = E.focusEfficiency([sem, com], { SEM_PAIS: 1, COM_PAIS: 1 }, 'T4_X');
  assert.equal(e.total, 30);                                   // só SEM_PAIS: o padrão decide, mesmo sem vínculo de parents
  assert.deepEqual(e.contributions.map(c => c.nodeId), ['SEM_PAIS']);
});

test('O motor não contém exceções para Crystal nem listas manuais por família', () => {
  const src = fs.readFileSync(path.join(ROOT, 'js/equipment-crafting.js'), 'utf8');
  assert.ok(!/crystal/i.test(src), 'achei "crystal" no código do motor');
  assert.ok(!/CRAFT_[A-Z_]+/.test(src), 'achei ID de nó de especialização no código do motor');
});

// ============ contribuições de outras famílias (Maestria Materna / Crystal) ============
test('Crystal: nós Crystal de outras famílias contribuem pelos padrões, sem regra especial', () => {
  const id = 'T6_2H_ARCANESTAFF_CRYSTAL';
  const own = E.focusEfficiency(NODES, { CRAFT_ARCANESTAFFS_CRYSTAL: 1 }, id);
  const other = E.focusEfficiency(NODES, { CRAFT_BOOKS_CRYSTAL: 1, CRAFT_FIRESTAFFS_CRYSTAL: 2 }, id);
  assert.equal(own.total, 2.15 + 250);            // geral Crystal + específico
  assert.equal(other.total, 2.15 + 2 * 2.15);     // contribuição de outras famílias
  // o bônus de árvore Crystal (0,0215/nível) vale para o grupo de combate inteiro (padrões do próprio registro)...
  assert.equal(E.focusEfficiency(NODES, { CRAFT_BOOKS_CRYSTAL: 100 }, 'T6_2H_ARCANESTAFF').total, 215);
  // ...e não alcança itens de outros grupos de combate nem armaduras
  assert.equal(E.focusEfficiency(NODES, { CRAFT_BOOKS_CRYSTAL: 100 }, 'T6_MAIN_SWORD').total, 0);
  assert.equal(E.focusEfficiency(NODES, { CRAFT_BOOKS_CRYSTAL: 100 }, 'T6_ARMOR_CLOTH_SET1').total, 0);
});

// ============ bônus de qualidade separado ============
test('Qualidade é separada do foco e fica só em pontos', () => {
  const lv = { CRAFT_CLOTH_ARMORS_SET1: 1 };
  const q = E.qualityPoints(NODES, lv, ROBE), f = E.focusEfficiency(NODES, lv, ROBE);
  assert.equal(q.total, 75 + 600);                // 0.75*100 + 6*100
  assert.equal(f.total, 280);
  assert.ok(q.contributions.every(c => c.type === E.BONUS_QUALITY));
  assert.ok(f.contributions.every(c => c.type === E.BONUS_FOCUS));
  assert.equal(typeof E.qualityProbability, 'undefined');   // não existe conversão para probabilidade
});

// ============ oráculo independente: todos os 1.650 itens ============
function globMatch(p, s) {                         // implementação independente (recursiva), sem RegExp
  if (!p.length) return !s.length;
  if (p[0] === '*') return globMatch(p.slice(1), s) || (s.length > 0 && globMatch(p, s.slice(1)));
  if (!s.length) return false;
  return (p[0] === '?' || p[0] === s[0]) && globMatch(p.slice(1), s.slice(1));
}
test('Oráculo: o motor concorda com uma implementação independente em todos os itens e tipos de bônus', () => {
  const lv = {}; NODES.forEach((n, i) => { lv[n.id] = (i * 37) % 101; });          // níveis determinísticos variados
  let checked = 0;
  ALL.forEach(({ item }) => {
    [E.BONUS_FOCUS, E.BONUS_QUALITY].forEach(type => {
      let want = 0;
      NODES.forEach(n => n.bonuses.forEach(b => {
        if (b.type !== type || item.tier < b.minTier || item.tier > b.maxTier) return;
        if (b.itemPatterns.some(p => globMatch(p, item.id))) want += Math.round(b.bonus * 1e8) / 1e6 * lv[n.id];
      }));
      const got = E.contributions(NODES, lv, item.id, type).reduce((s, c) => s + c.points, 0);
      assert.ok(Math.abs(got - want) < 1e-6, item.id + ' ' + type + ' motor=' + got + ' oraculo=' + want);
      checked++;
    });
  });
  assert.equal(checked, 1650 * 2);
});

// ============ receitas ============
const byId = id => { const f = ALL.find(x => x.item.id === id); return f && f.item; };

test('Receita-base e encantamentos: foco vem da receita do tier/encantamento selecionado', () => {
  const it = byId('T4_ARMOR_PLATE_SET1');
  assert.deepEqual(E.availableEnchants(it), [0, 1, 2, 3, 4]);
  assert.equal(E.recipeOptions(it, 0)[0].focus, 858);
  assert.equal(E.recipeOptions(it, 1)[0].focus, 1501);
  assert.equal(E.recipeOptions(it, 4)[0].focus, 8042);
  assert.deepEqual(E.recipeOptions(it, 9), []);
  // foco com especialização parte do foco-base do encantamento escolhido
  const r = E.focusCost(E.recipeOptions(it, 1)[0].focus, NODES, { CRAFT_PLATE_ARMORS: 1 }, E.enchantedItemId(it, 1));
  assert.ok(near(r.exact, 1501 * Math.pow(0.5, 30 / 10000), 1e-9));
});

test('Receitas alternativas NÃO são somadas', () => {
  const it = byId('T4_ARMOR_PLATE_UNDEAD');
  const opts = E.recipeOptions(it, 1);
  assert.equal(opts.length, 2);
  opts.forEach(o => assert.equal(o.resources.length, 2));                 // 16 barras + 1 item especial, cada alternativa
  assert.notEqual(opts[0].resources[1].id, opts[1].resources[1].id);      // artefato x token de favor
  assert.equal(opts[0].focus, opts[1].focus);
});

test('IDs de materiais encantados e retorno de recursos', () => {
  const it = byId('T4_ARMOR_PLATE_UNDEAD'), rec = E.recipeOptions(it, 2)[0];
  assert.equal(E.resourceItemId(rec.resources[0]), 'T4_METALBAR_LEVEL2@2');
  assert.equal(E.resourceItemId(E.recipeOptions(it, 0)[0].resources[0]), 'T4_METALBAR');
  assert.equal(E.resourceReturns(rec.resources[0]), true);
  assert.equal(E.resourceReturns(rec.resources[1]), false);                // artefato: maxReturnAmount 0
  assert.equal(E.enchantedItemId(it, 2), 'T4_ARMOR_PLATE_UNDEAD@2');
});

test('Itens sem craftingCategory são preservados e não recebem bônus de categoria', () => {
  const nulls = ALL.filter(x => x.item.craftingCategory === null);
  assert.equal(nulls.length, 238);
  const royal = byId('T4_ARMOR_CLOTH_ROYAL');
  assert.equal(royal.craftingCategory, null);
  const lymhurst = MODS.locations.find(l => l.comment === 'lymhurst');
  assert.equal(E.cityCategoryBonus(lymhurst, royal.craftingCategory), 0);
  assert.ok(E.recipeOptions(royal, 0).length === 1);                       // a receita continua disponível
});

test('Itens de categorias diferentes têm receita e foco calculáveis', () => {
  ['T4_MAIN_SWORD', 'T5_2H_BOW', 'T6_HEAD_PLATE_SET1', 'T4_SHOES_LEATHER_SET1', 'T4_OFF_SHIELD', 'T4_BAG', 'T4_CAPEITEM_FW_BRIDGEWATCH'].forEach(id => {
    const it = byId(id); if (!it) return;
    const r = E.recipeOptions(it, 0)[0];
    assert.ok(r && r.focus >= 0 && r.resources.length > 0, id);
    assert.ok(E.focusCost(r.focus, NODES, {}, id).exact === r.focus, id);
  });
});

// ============ integridade dos dados ============
test('Integridade: contagens batem com o índice e com o README', () => {
  assert.equal(NODES.length, 292);
  assert.equal(ALL.length, INDEX.totalItems);
  Object.keys(INDEX.groups).forEach(g => assert.equal(GROUPS[g].items.length, INDEX.groups[g].count, g));
  const types = new Set(); NODES.forEach(n => n.bonuses.forEach(b => types.add(b.type)));
  assert.deepEqual([...types].sort(), [E.BONUS_FOCUS, E.BONUS_QUALITY].sort());
  assert.ok(ALL.every(x => x.item.baseRecipe && Array.isArray(x.item.enchantments)));
});

// ============ retorno de recursos e bônus de cidade ============
test('returnRate = PB/(1+PB) e bônus de categoria da cidade vem dos dados', () => {
  assert.equal(E.returnRate(0), 0);
  assert.ok(near(E.returnRate(0.18), 0.18 / 1.18, 1e-12));
  assert.ok(near(E.returnRate(0.92), 0.92 / 1.92, 1e-12));
  const lym = MODS.locations.find(l => l.comment === 'lymhurst'), mart = MODS.locations.find(l => l.comment === 'martlock');
  assert.equal(E.cityCategoryBonus(lym, 'sword'), 0.15);
  assert.equal(E.cityCategoryBonus(mart, 'sword'), 0);
  assert.equal(E.cityCategoryBonus(lym, null), 0);
  assert.equal(E.cityCategoryBonus(null, 'sword'), 0);
});

test('familyKey remove o tier', () => {
  assert.equal(E.familyKey('T4_ARMOR_CLOTH_SET1'), 'ARMOR_CLOTH_SET1');
});

// ============ lote, venda líquida e nomes ============
test('planLot: foco limitado pelo foco disponível (valor inteiro exibido por craft)', () => {
  const base = { qty: 10, focusPerCraft: 856, costN: 1000, costF: 600, useFocus: true };
  let r = E.planLot(Object.assign({ focusAvailable: 3000 }, base));      // 3000 / 856 = 3 crafts com foco
  assert.equal(r.withFocus, 3); assert.equal(r.withoutFocus, 7); assert.equal(r.focusUsed, 3 * 856);
  assert.equal(r.cost, 3 * 600 + 7 * 1000); assert.equal(r.avgCost, (3 * 600 + 7 * 1000) / 10);
  assert.equal(r.focusMissing, 7 * 856);                                  // foco que falta para cobrir o lote todo
  r = E.planLot(Object.assign({ focusAvailable: null }, base));          // sem limite
  assert.equal(r.withFocus, 10); assert.equal(r.focusMissing, 0); assert.equal(r.cost, 6000);
  r = E.planLot(Object.assign({ focusAvailable: 999999 }, base)); assert.equal(r.withFocus, 10);
  r = E.planLot(Object.assign({ focusAvailable: 0 }, base)); assert.equal(r.withFocus, 0); assert.equal(r.cost, 10000);
  r = E.planLot(Object.assign({ focusAvailable: 5000 }, base, { useFocus: false }));   // botão de foco desligado
  assert.equal(r.withFocus, 0); assert.equal(r.focusUsed, 0); assert.equal(r.focusMissing, 0); assert.equal(r.cost, 10000);
});

test('planLot: quantidade mínima 1, foco 0 por craft e preço ausente', () => {
  assert.equal(E.planLot({ qty: 0, focusPerCraft: 100, costN: 10, costF: 5, useFocus: false, focusAvailable: null }).qty, 1);
  assert.equal(E.planLot({ qty: 4.9, focusPerCraft: 100, costN: 10, costF: 5, useFocus: true, focusAvailable: 250 }).qty, 4);
  assert.equal(E.planLot({ qty: 3, focusPerCraft: 0, costN: 10, costF: 5, useFocus: true, focusAvailable: 0 }).withFocus, 3);
  const r = E.planLot({ qty: 3, focusPerCraft: 100, costN: null, costF: null, useFocus: true, focusAvailable: null });
  assert.equal(r.cost, null); assert.equal(r.avgCost, null);
});

test('netSale: imediata paga só imposto; pedido de venda paga imposto + taxa de ordem', () => {
  const f = { salesTax: 0.04, orderFee: 0.025 };
  assert.ok(near(E.netSale(1000, 'instant', f), 960, 1e-9));
  assert.ok(near(E.netSale(1000, 'order', f), 935, 1e-9));
  assert.ok(near(E.netSale(1000, 'instant', { salesTax: 0.08, orderFee: 0.025 }), 920, 1e-9));
});

test('deriveBaseName remove só o adjetivo de tier (PT sufixo, EN prefixo)', () => {
  assert.equal(E.deriveBaseName(['Arco do Adepto', 'Arco do Perito', 'Arco do Ancião']), 'Arco');
  assert.equal(E.deriveBaseName(['Robe de Erudito do Adepto', 'Robe de Erudito do Mestre']), 'Robe de Erudito');
  assert.equal(E.deriveBaseName(["Adept's Bow", "Elder's Bow"]), 'Bow');
  assert.equal(E.deriveBaseName(['Arco Longo do Adepto', 'Arco Longo do Ancião']), 'Arco Longo');
  assert.equal(E.deriveBaseName(['Só Um Nome']), 'Só Um Nome');
  assert.equal(E.deriveBaseName([undefined, 'X']), 'X');
  assert.equal(E.deriveBaseName([]), '');
});

test('deriveBaseName nos dados reais: nenhum nó fica sem nome e o adjetivo de tier some', () => {
  const items = readJson('data/items.json'), pt = {}; items.forEach(([id, a]) => { pt[id] = a; });
  NODES.forEach(n => {
    const name = E.deriveBaseName(E.tierVariantIds(n.itemForSprite).map(i => pt[i]));
    assert.ok(name && name.length > 0, n.id);
    assert.ok(!/(do|da) (Ancião|Adepto|Perito|Mestre|Iniciante|Grão-Mestre)$/.test(name), n.id + ' -> ' + name);
  });
});
