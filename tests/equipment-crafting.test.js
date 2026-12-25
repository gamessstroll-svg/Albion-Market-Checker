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

// ============ fama de fabricação e diários ============
const JOURNALS = readJson('data/crafting-journals.json');
const ITEM_NAMES = readJson('data/items.json');
const itemById = id => { const f = ALL.find(x => x.item.id === id); return f && f.item; };
const fameOf = (id, ench) => { const it = itemById(id); return E.craftFame(it, ench || 0, E.recipeOptions(it, ench || 0)[0]); };
const jr = id => E.journalFor(itemById(id), JOURNALS);

test('Referência do jogo: Robe Malévolo T4 = 16 tecidos -> 360 de fama (10% do diário T4 de 3.600)', () => {
  const f = fameOf('T4_ARMOR_CLOTH_HELL'), j = jr('T4_ARMOR_CLOTH_HELL');
  assert.equal(f.refined, 16); assert.equal(f.artifacts, 1);                // o artefato existe na receita e NÃO conta
  assert.equal(f.fame, 360);
  assert.equal(j.code, 'MAGE'); assert.equal(j.capacity, 3600);             // Diário de Imbuidor T4
  assert.equal(E.journalProgress(f.fame, 1, j.capacity).pctPerUnit, 10);
});

test('Referência do jogo: Robe de Erudito do Iniciante T3 = 180 de fama por unidade', () => {
  const f = fameOf('T3_ARMOR_CLOTH_SET1');
  assert.equal(f.refined, 16); assert.equal(f.fame, 180);
  assert.equal(f.empirical, true);                                           // base do T3 vem só deste teste, não da tabela
  assert.equal(fameOf('T4_ARMOR_CLOTH_SET1').empirical, false);
});

test('Fama-base por tier (T4 a T8) com 16 materiais refinados', () => {
  const expected = { 4: 22.5, 5: 90, 6: 270, 7: 645, 8: 1395 };
  Object.keys(expected).forEach(t => {
    const f = fameOf('T' + t + '_ARMOR_CLOTH_SET1');
    assert.equal(f.refined, 16, 'T' + t); assert.equal(f.base, expected[t]); assert.equal(f.fame, 16 * expected[t]);
  });
});

test('Multiplicadores de encantamento: .1 x2, .2 x4, .3 x8, .4 x16 (confirmado no T8 pela tabela)', () => {
  const base = fameOf('T4_ARMOR_CLOTH_SET1').fame;
  assert.equal(base, 360);
  assert.equal(fameOf('T4_ARMOR_CLOTH_SET1', 1).fame, base * 2);
  assert.equal(fameOf('T4_ARMOR_CLOTH_SET1', 2).fame, base * 4);
  assert.equal(fameOf('T4_ARMOR_CLOTH_SET1', 3).fame, base * 8);
  assert.equal(fameOf('T4_ARMOR_CLOTH_SET1', 3).extrapolated, false);
  assert.equal(fameOf('T4_ARMOR_CLOTH_SET1', 4).fame, base * 16);
  assert.equal(fameOf('T4_ARMOR_CLOTH_SET1', 4).extrapolated, true);                  // .4 fora do T8: extrapolação, sinalizada
  assert.equal(fameOf('T8_ARMOR_CLOTH_SET1', 4).extrapolated, false);                 // T8.4 está na tabela
  const it = itemById('T4_ARMOR_CLOTH_SET1'), rec = E.recipeOptions(it, 0)[0];
  assert.equal(E.craftFame(it, 5, rec).fame, null); assert.equal(E.craftFame(it, 5, rec).reason, 'enchant-unsupported');   // nível inexistente
});

test('Tiers sem fama-base confirmada (T1 e T2) não inventam valor', () => {
  const f = fameOf('T2_ARMOR_CLOTH_SET1');
  assert.equal(f.fame, null); assert.equal(f.reason, 'tier-unsupported');
});

test('Artefatos, tokens e demais insumos não contam como material refinado', () => {
  const rec = { resources: [{ id: 'T4_CLOTH', count: 16 }, { id: 'T4_ARTEFACT_ARMOR_CLOTH_HELL', count: 1 }, { id: 'T4_ARTEFACT_TOKEN_FAVOR_1', count: 1 },
    { id: 'QUESTITEM_TOKEN_ROYAL_T4', count: 5 }, { id: 'T4_CAPE', count: 1 }, { id: 'T4_METALBAR_LEVEL2', count: 4 }] };
  const c = E.classifyResources(rec);
  assert.equal(c.refined, 20); assert.equal(c.artifacts, 2);                       // tecido + barra encantada; 2 artefatos
  assert.deepEqual(c.extras, ['QUESTITEM_TOKEN_ROYAL_T4', 'T4_CAPE']);
  const only = E.craftFame({ tier: 4 }, 0, { resources: [{ id: 'T4_ARTEFACT_X', count: 3 }, { id: 'T4_CAPE', count: 1 }] });
  assert.equal(only.fame, null); assert.equal(only.reason, 'no-refined');             // nunca devolve 0 inventado
});

test('Premium e fama de estudo não entram: a função não aceita nenhum parâmetro para isso', () => {
  assert.equal(E.craftFame.length, 3);                                               // (item, encantamento, receita)
  const it = itemById('T4_ARMOR_CLOTH_SET1'), rec = E.recipeOptions(it, 0)[0];
  assert.equal(E.craftFame(it, 0, rec, { premium: true, study: true }).fame, E.craftFame(it, 0, rec).fame);
  assert.equal(E.journalProgress.length, 3);
});

test('Preenchimento de vários diários: 25 robes T4 = 9.000 de fama = 2 diários + 50%', () => {
  const p = E.journalProgress(360, 25, 3600);
  assert.equal(p.fameTotal, 9000); assert.equal(p.fullJournals, 2); assert.equal(p.partial, true);
  assert.equal(p.remainderFame, 1800); assert.equal(p.remainderPct, 50);
  assert.equal(p.missingFame, 1800); assert.equal(p.unitsToComplete, 5);
});

test('Preenchimento exato, 1 unidade e fama por unidade acima da capacidade', () => {
  let p = E.journalProgress(360, 10, 3600);
  assert.equal(p.fullJournals, 1); assert.equal(p.partial, false); assert.equal(p.remainderFame, 0); assert.equal(p.remainderPct, 0); assert.equal(p.unitsToComplete, 0);
  p = E.journalProgress(360, 1, 3600);
  assert.equal(p.fullJournals, 0); assert.equal(p.remainderPct, 10); assert.equal(p.unitsToComplete, 9);
  p = E.journalProgress(178560, 1, 58590);                                            // T8.3 de armadura (confirmado na tabela do jogo)
  assert.equal(p.fullJournals, 3); assert.ok(near(p.pctPerUnit, 304.7619047619, 1e-6)); assert.equal(p.remainderFame, 178560 - 3 * 58590);
  p = E.journalProgress(180, 10, 1800); assert.equal(p.fullJournals, 1); assert.equal(p.partial, false);   // T3 do teste
  p = E.journalProgress(11.25 * 3, 3, 1800); assert.equal(p.fameTotal, 101.25); assert.equal(p.partial, true);   // sem erro de ponto flutuante
  assert.equal(E.journalProgress(360, 0, 3600).qty, 1);
});

// ---- associação equipamento -> diário ----
test('Capacidades dos diários por tier: não dobram sempre (T7 = 28.380 e T8 = 58.590)', () => {
  const want = { 2: 900, 3: 1800, 4: 3600, 5: 7200, 6: 14400, 7: 28380, 8: 58590 };
  ['WARRIOR', 'HUNTER', 'MAGE', 'TOOLMAKER'].forEach(c => assert.deepEqual(JOURNALS.journals[c].capacity, Object.fromEntries(Object.entries(want).map(([k, v]) => [k, v]))));
  assert.deepEqual(Object.keys(JOURNALS.journals).sort(), ['HUNTER', 'MAGE', 'TOOLMAKER', 'WARRIOR']);   // só as 4 categorias de fabricação
});

test('Associação: um item representativo de cada diário', () => {
  assert.equal(jr('T4_MAIN_SWORD').code, 'WARRIOR');          // Ferreiro
  assert.equal(jr('T4_ARMOR_PLATE_SET1').code, 'WARRIOR');
  assert.equal(jr('T4_2H_CROSSBOW').code, 'WARRIOR');         // besta é do Ferreiro, não do Flecheiro
  assert.equal(jr('T4_2H_BOW').code, 'HUNTER');               // Flecheiro
  assert.equal(jr('T4_ARMOR_LEATHER_SET1').code, 'HUNTER');
  assert.equal(jr('T4_2H_NATURESTAFF').code, 'HUNTER');       // cajado da natureza é do Flecheiro
  assert.equal(jr('T4_ARMOR_CLOTH_HELL').code, 'MAGE');       // Imbuidor (confirmado no jogo)
  assert.equal(jr('T4_2H_FIRESTAFF').code, 'MAGE');
  assert.equal(jr('T4_BAG').code, 'TOOLMAKER');               // Funileiro
  assert.equal(jr('T4_CAPE').code, 'TOOLMAKER');
  assert.equal(jr('T4_2H_TOOL_PICK').code, 'TOOLMAKER');
  assert.equal(jr('T4_HEAD_GATHERER_FIBER').code, 'TOOLMAKER');
});

test('Associação: a categoria não é a especialização (cristal, avaloniano e artefatos seguem a bancada)', () => {
  assert.equal(jr('T6_2H_ARCANESTAFF_CRYSTAL').code, 'MAGE');
  assert.ok(itemById('T6_MAIN_SWORD_CRYSTAL')); assert.equal(jr('T6_MAIN_SWORD_CRYSTAL').code, 'WARRIOR');
  assert.equal(jr('T6_2H_BOW_CRYSTAL').code, 'HUNTER');
  assert.equal(jr('T6_ARMOR_PLATE_UNDEAD').code, 'WARRIOR');
});

test('Mãos secundárias se dividem por família: escudo = Ferreiro, tomo/orbe = Imbuidor, tocha/chifre = Flecheiro', () => {
  assert.equal(jr('T4_OFF_SHIELD').code, 'WARRIOR');
  assert.equal(jr('T4_OFF_TOWERSHIELD_UNDEAD').code, 'WARRIOR');
  assert.equal(jr('T4_OFF_BOOK').code, 'MAGE');
  assert.equal(jr('T4_OFF_ORB_MORGANA').code, 'MAGE');
  assert.equal(jr('T4_OFF_TORCH').code, 'HUNTER');
  assert.equal(jr('T4_OFF_HORN_KEEPER').code, 'HUNTER');
  assert.equal(JOURNALS.categoryToJournal.offhand, undefined);               // não existe regra global para offhand
  ALL.filter(x => x.item.craftingCategory === 'offhand' && x.item.tier >= 2).forEach(x => {
    assert.ok(jr(x.item.id).code, 'offhand sem diário: ' + x.item.id);
  });
});

test('Itens sem diário correspondente', () => {
  assert.deepEqual(jr('T8_ARMOR_CLOTH_PROTOTYPE'), { code: null, tier: 8, capacity: null, reason: 'not-listed' });
  assert.equal(jr('T6_2H_IRONGAUNTLETS_HELL').reason, 'not-listed');          // categoria dagger, mas fora de todas as listas
  assert.equal(jr('T1_MAIN_SWORD').code, null);                              // T1: não existe diário
  assert.equal(jr('T4_ARMOR_CLOTH_ROYAL').code, null); assert.equal(jr('T4_ARMOR_CLOTH_ROYAL').reason, 'no-rule');   // sem categoria
  assert.equal(jr('T4_CAPEITEM_FW_BRIDGEWATCH').code, null);                  // capa de facção: sem categoria e fora das listas
  assert.equal(E.journalFor({ id: 'T4_X', tier: 4, craftingCategory: null }, JOURNALS).reason, 'no-rule');
});

test('Capas T6 sem categoria estão na lista do Funileiro (exceção por família, vinda dos dados)', () => {
  const it = itemById('T6_CAPE_CLOTH_KEEPER');
  assert.equal(it.craftingCategory, null);
  assert.equal(jr('T6_CAPE_CLOTH_KEEPER').code, 'TOOLMAKER'); assert.equal(jr('T6_CAPE_CLOTH_KEEPER').capacity, 14400);
});

test('Item encantado usa o mesmo diário e o mesmo tier do item base', () => {
  const it = itemById('T5_ARMOR_PLATE_SET1');
  [0, 1, 2, 3].forEach(n => assert.equal(E.journalFor(it, JOURNALS).capacity, 7200));
  assert.equal(E.journalFor(it, JOURNALS).code, 'WARRIOR');
});

test('Dados dos diários: toda família de exceção existe nas receitas e toda categoria mapeada é usada', () => {
  const fams = new Set(ALL.map(x => E.familyKey(x.item.id))), cats = new Set(ALL.map(x => x.item.craftingCategory));
  Object.keys(JOURNALS.familyOverrides).forEach(f => assert.ok(fams.has(f), 'família inexistente: ' + f));
  Object.keys(JOURNALS.categoryToJournal).forEach(c => assert.ok(cats.has(c), 'categoria inexistente: ' + c));
  Object.values(JOURNALS.categoryToJournal).concat(Object.values(JOURNALS.familyOverrides).filter(Boolean)).forEach(c => assert.ok(JOURNALS.journals[c], c));
});

test('Todos os 1.650 itens: o diário resolve de forma determinística e a fama tem valor ou motivo', () => {
  let withJournal = 0, withFame = 0;
  ALL.forEach(({ item }) => {
    const j = E.journalFor(item, JOURNALS);
    assert.ok(j.code === null ? !!j.reason : j.capacity > 0, item.id);
    if (!j.code) return;
    withJournal++;
    E.availableEnchants(item).forEach(n => E.recipeOptions(item, n).forEach(rec => {
      const f = E.craftFame(item, n, rec);
      assert.ok((f.fame === null) === !!f.reason, item.id + '@' + n);
      if (f.fame !== null) { withFame++; assert.ok(f.fame > 0); }
    }));
  });
  assert.ok(withJournal > 1000 && withFame > 1000, withJournal + ' / ' + withFame);
});

test('Nomes oficiais dos diários existem em items.json para todo tier com capacidade (sem traduzir nada à mão)', () => {
  const names = new Set(ITEM_NAMES.map(x => x[0]));
  Object.keys(JOURNALS.journals).forEach(c => Object.keys(JOURNALS.journals[c].capacity).forEach(t => assert.ok(names.has('T' + t + '_JOURNAL_' + c + '_EMPTY'), t + c)));
});

// Verificação cruzada com o items.xml do jogo (rodar com AO_ITEMS_XML=/caminho/items.xml). Pulado quando o arquivo não existe.
test('Cruzamento com o items.xml: a associação reproduz exatamente as listas validitem do jogo', { skip: !process.env.AO_ITEMS_XML }, () => {
  const xml = fs.readFileSync(process.env.AO_ITEMS_XML, 'utf8'), valid = {}, cap = {};
  (xml.match(/<journalitem\b[\s\S]*?<\/journalitem>/g) || []).forEach(b => {
    const m = /uniquename="T(\d)_JOURNAL_(WARRIOR|HUNTER|MAGE|TOOLMAKER)"/.exec(b); if (!m) return;
    valid[m[2] + m[1]] = new Set((b.match(/<validitem id="([^"]+)"/g) || []).map(x => /id="([^"]+)"/.exec(x)[1]));
    cap[m[2] + m[1]] = +/maxfame="(\d+)"/.exec(b)[1];
  });
  Object.keys(cap).forEach(k => assert.equal(JOURNALS.journals[k.replace(/\d$/, '')].capacity[k.slice(-1)], cap[k], 'capacidade ' + k));
  ALL.forEach(({ item }) => {
    const truth = ['WARRIOR', 'HUNTER', 'MAGE', 'TOOLMAKER'].filter(c => valid[c + item.tier] && valid[c + item.tier].has(item.id));
    assert.ok(truth.length <= 1, item.id);
    assert.equal(E.journalFor(item, JOURNALS).code, truth[0] || null, item.id);
  });
});

// ============ tabela de fama do jogo (item × encantamento) ============
// Valores copiados da tabela de fama por item enviada pelo usuário (colunas: 2H, 1H, armadura/bolsa, capacete/bota/capa/mão secundária).
const FAME_TABLE = {
  '4.0': [720, 540, 360, 180], '4.1': [1440, 1080, 720, 360], '4.2': [2880, 2160, 1440, 720], '4.3': [5760, 4320, 2880, 1440],
  '5.0': [2880, 2160, 1440, 720], '5.1': [5760, 4320, 2880, 1440], '5.2': [11520, 8640, 5760, 2880], '5.3': [23040, 17280, 11520, 5760],
  '6.0': [8640, 6480, 4320, 2160], '6.1': [17280, 12960, 8640, 4320], '6.2': [34560, 25920, 17280, 8640], '6.3': [69120, 51840, 34560, 17280],
  '7.0': [20640, 15480, 10320, 5160], '7.1': [41280, 30960, 20640, 10320], '7.2': [82560, 61920, 41280, 20640], '7.3': [165120, 123840, 82560, 41280],
  '8.0': [44640, 33480, 22320, 11160], '8.1': [89280, 66960, 44640, 22320], '8.2': [178560, 133920, 89280, 44640], '8.3': [357120, 267840, 178560, 89280], '8.4': [714240, 535680, 357120, 178560]
};
const tableKind = id => { const f = E.familyKey(id); if (/^2H_TOOL/.test(f)) return -1; return f.startsWith('2H_') ? 0 : f.startsWith('MAIN_') ? 1 : (f.startsWith('ARMOR_') || f.startsWith('BAG')) ? 2 : /^(HEAD_|SHOES_|CAPE|OFF_)/.test(f) ? 3 : -1; };

test('Tabela do jogo: itens representativos de cada coluna batem em todas as 21 linhas', () => {
  const reps = [['2H_BOW', 0], ['MAIN_SWORD', 1], ['ARMOR_PLATE_SET1', 2], ['BAG', 2], ['HEAD_PLATE_SET1', 3], ['SHOES_LEATHER_SET1', 3], ['CAPE', 3], ['OFF_SHIELD', 3]];
  let cells = 0;
  Object.keys(FAME_TABLE).forEach(k => {
    const [t, n] = k.split('.').map(Number);
    reps.forEach(([fam, col]) => { assert.equal(fameOf('T' + t + '_' + fam, n).fame, FAME_TABLE[k][col], 'T' + t + '.' + n + ' ' + fam); cells++; });
  });
  assert.equal(cells, 21 * 8);
});

test('Tabela do jogo: a fórmula reproduz todos os itens com diário que a tabela cobre', () => {
  let cells = 0, tools = 0;
  ALL.forEach(({ item }) => {
    if (item.tier < 4 || !E.journalFor(item, JOURNALS).code) return;
    const col = tableKind(item.id); if (col < 0) { tools++; return; }
    E.availableEnchants(item).forEach(n => {
      const row = FAME_TABLE[item.tier + '.' + n]; if (!row) return;                    // .4 fora do T8 não está na tabela
      assert.equal(fameOf(item.id, n).fame, row[col], item.id + '@' + n); cells++;
    });
  });
  assert.ok(cells > 5000, 'células comparadas: ' + cells);
  assert.ok(tools > 0);                                                                // ferramentas/mochilas ficam fora da tabela
});

test('Quantidade de refinados por tipo é a da tabela: 32 (2H), 24 (1H), 16 (armadura/bolsa), 8 (pequenos)', () => {
  const want = [32, 24, 16, 8], seen = {};
  ALL.forEach(({ item }) => { if (item.tier < 4 || !E.journalFor(item, JOURNALS).code) return; const k = tableKind(item.id); if (k < 0) return; (seen[k] = seen[k] || new Set()).add(E.classifyResources(item.baseRecipe).refined); });
  [0, 1, 2, 3].forEach(k => assert.ok(seen[k].has(want[k]) && [...seen[k]].every(v => v === want[k]), 'tipo ' + k + ': ' + [...seen[k]]));
});

// ============ estoque a comprar (regra de Poções) ============
test('stockNeeded: 100 crafts de 8 materiais com retorno não precisam de 800', () => {
  const rN = 0.33 / 1.33, m = 0.10;                                   // sem foco, cidade com bônus de categoria
  const r = E.stockNeeded(8, true, 0, 100, 0.92 / 1.92, rN, m);
  const net = 99 * (1 - rN);                                          // o último craft não ajuda ninguém
  assert.ok(near(r.min, 8 * (1 + net), 1e-9)); assert.ok(near(r.rec, 8 * (1 + net * 1.1), 1e-9)); assert.equal(r.max, 800);
  assert.ok(r.min < r.rec && r.rec < r.max);
  assert.ok(r.rec > 663 && r.rec < 663.1); assert.equal(Math.ceil(r.rec), 664);   // arredondado para cima, como em Poções
});

test('stockNeeded: sem retorno, 1 craft ou estoque que supera o bruto', () => {
  assert.deepEqual(E.stockNeeded(8, false, 0, 100, 0.4, 0.2, 0.1), { min: 800, rec: 800, max: 800 });   // artefato: não retorna
  assert.deepEqual(E.stockNeeded(8, true, 0, 1, 0.4, 0.2, 0.1), { min: 8, rec: 8, max: 8 });             // 1 craft: estoque inteiro
  assert.deepEqual(E.stockNeeded(8, true, 1, 0, 0.4, 0.2, 0.1), { min: 8, rec: 8, max: 8 });
  const r = E.stockNeeded(8, true, 0, 2, 0.4, 0.01, 5);                                                   // margem enorme: nunca passa do bruto
  assert.equal(r.rec, 16);
});

test('stockNeeded: crafts com foco vêm primeiro e o último craft é sempre o sem foco', () => {
  const rF = 0.479167, rN = 0.248120;
  const mix = E.stockNeeded(10, true, 3, 7, rF, rN, 0);
  assert.ok(near(mix.min, 10 * (1 + 3 * (1 - rF) + 6 * (1 - rN)), 1e-9));
  const all = E.stockNeeded(10, true, 5, 0, rF, rN, 0);                                                   // todos com foco: o último também é com foco
  assert.ok(near(all.min, 10 * (1 + 4 * (1 - rF)), 1e-9));
});

test('Paridade com Poções: stockNeeded devolve o mesmo que stockFor do pocoes.html', () => {
  const html = fs.readFileSync(path.join(ROOT, 'pocoes.html'), 'utf8');
  const m = /function stockFor\(q, ret, cW, cN, rF, rN, m\) \{[\s\S]*?\n  \}/.exec(html);
  assert.ok(m, 'não achei stockFor em pocoes.html');
  const stockFor = new Function(m[0] + '; return stockFor;')();
  let n = 0;
  [1, 3, 8, 16].forEach(q => [true, false].forEach(ret => [0, 1, 2, 7, 100].forEach(cW => [0, 1, 5, 100].forEach(cN => [0, 0.1, 0.5].forEach(mg => {
    if (cW + cN === 0) return;
    const a = stockFor(q, ret, cW, cN, 0.479167, 0.24812, mg), b = E.stockNeeded(q, ret, cW, cN, 0.479167, 0.24812, mg);
    assert.deepEqual(b, a, [q, ret, cW, cN, mg].join(',')); n++;
  })))));
  assert.ok(n > 300);
});

// ============ nomes dos materiais ============
test('Todo material de receita tem nome (items.json + data/equipment-item-names.json)', () => {
  const names = new Map(ITEM_NAMES.map(x => [x[0], x])), extra = readJson('data/equipment-item-names.json');
  extra.items.forEach(x => { assert.ok(!names.has(x[0]) || true); if (!names.has(x[0])) names.set(x[0], x); });
  const missing = new Set();
  ALL.forEach(({ item }) => E.availableEnchants(item).forEach(n => E.recipeOptions(item, n).forEach(rec => rec.resources.forEach(r => {
    if (!names.has(E.resourceItemId(r)) && !names.has(r.id)) missing.add(r.id);
  }))));
  assert.deepEqual([...missing], [], 'materiais sem nome: ' + [...missing]);
  const av = extra.items.find(x => x[0] === 'QUESTITEM_TOKEN_AVALON');
  assert.deepEqual(av, ['QUESTITEM_TOKEN_AVALON', 'Energia Avaloniana', 'Avalonian Energy']);
  extra.items.forEach(x => assert.ok(x[1] && x[2], x[0]));
});

// ============ diários: custo do vazio e venda do cheio ============
test('bestNetSale: escolhe o maior valor líquido entre cidades e modos', () => {
  const f = { salesTax: 0.04, orderFee: 0.025 };
  const r = E.bestNetSale([{ city: 'A', buy: 1000, sell: 0 }, { city: 'B', buy: 800, sell: 1200 }, { city: 'C', buy: 0, sell: 0 }], f);
  assert.equal(r.city, 'B'); assert.equal(r.mode, 'order'); assert.equal(r.price, 1200); assert.ok(near(r.net, 1200 * 0.935, 1e-9));   // 1122 > 960 (A imediata)
  const r2 = E.bestNetSale([{ city: 'A', buy: 1000, sell: 1010 }], f);                                                                  // 1010 × 0,935 = 944 < 960
  assert.equal(r2.mode, 'instant'); assert.ok(near(r2.net, 960, 1e-9));
  assert.equal(E.bestNetSale([{ city: 'A', buy: 0, sell: 0 }], f), null); assert.equal(E.bestNetSale([], f), null);
});

test('journalValue: ganho por diário, por unidade (proporcional) e por lote', () => {
  // Diário T4 de Imbuidor: capacidade 3.600; 25 robes de 360 = 9.000 de fama = 2 completos + 50%
  const p = E.journalProgress(360, 25, 3600);
  const v = E.journalValue({ emptyCost: 6000, fullNet: 20000, famePerUnit: 360, capacity: 3600, fameTotal: p.fameTotal, fullJournals: p.fullJournals });
  assert.equal(v.gain, 14000); assert.equal(v.perUnit, 1400);                       // 14.000 × 10%
  assert.equal(v.lotCompleted, 28000);                                              // só 2 diários cheios
  assert.equal(v.lotProportional, 35000);                                           // inclui os 50% do terceiro
  const neg = E.journalValue({ emptyCost: 9000, fullNet: 7000, famePerUnit: 360, capacity: 3600, fameTotal: 360, fullJournals: 0 });
  assert.equal(neg.gain, -2000); assert.equal(neg.perUnit, -200); assert.equal(neg.lotCompleted, 0);
  assert.equal(E.journalValue({ emptyCost: null, fullNet: 1, famePerUnit: 1, capacity: 1, fameTotal: 1, fullJournals: 0 }), null);   // sem preço: não inventa
  assert.equal(E.journalValue({ emptyCost: 1, fullNet: undefined, famePerUnit: 1, capacity: 1, fameTotal: 1, fullJournals: 0 }), null);
});
