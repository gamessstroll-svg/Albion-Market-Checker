# Dados de fabricação de equipamentos — extração do Albion Bin Dump

Gerado em 2026-12-19 a partir do repositório público `ao-data/ao-bin-dumps`.

## Arquivos
- `data/equipment-recipes/index.json`: manifesto e contagem por grupo.
- `data/equipment-recipes/weapons.json`: armas.
- `data/equipment-recipes/head.json`: capacetes.
- `data/equipment-recipes/armors.json`: armaduras.
- `data/equipment-recipes/shoes.json`: calçados.
- `data/equipment-recipes/offhands.json`: mãos secundárias.
- `data/equipment-recipes/bags.json`: bolsas.
- `data/equipment-recipes/capes.json`: capas.
- `data/equipment-recipes/gathering.json`: ferramentas e equipamentos de coleta.
- `data/crafting-modifiers.json`: bônus gerais, bônus de categoria por local e registros de esconderijos/modelos regionais.

## Estrutura das receitas
- `baseRecipe`: receita sem encantamento.
- `enchantments[]`: níveis encantados.
- `enchantments[].recipes[]`: opções de receita disponíveis naquele encantamento. **Quando houver mais de uma opção, elas são alternativas, não ingredientes cumulativos.**
- `resources[]`: ID do material, quantidade e metadados como nível de encantamento, limite de retorno e preservação de qualidade.
- `craftingCategory`: categoria usada para cruzar o equipamento com `crafting-modifiers.json`. Alguns itens especiais não possuem categoria; o valor permanece `null`.

## Integração com os dados existentes
- Use o ID do item para buscar nomes em `data/items.json`, que contém tuplas `[id, nome_pt, nome_en]`.
- Mantenha `data/recipes.json` separado: ele continua sendo a base de receitas de poções e álcoois.
- As receitas-base e encantadas guardam os valores originais de tempo, prata e foco do XML. Esta extração não aplica retorno de recursos, bônus de cidade, especialização nem fórmula de foco.

## Fonte e rastreabilidade
- `items.xml` SHA: 9fc1dd8aed83cc1896924727e27a68041f43ee82
- `craftingmodifiers.xml` SHA: c56647d2a47049e693a3bfcfae4502ca2e6ed6ae
- `achievements.xml` SHA: 4abeab2bc901600fe8f232f8fa8123a65691b830

Os SHAs permitem identificar exatamente os arquivos de origem usados nesta extração.

## Diários de fabricação (`data/crafting-journals.json`)
Gerado por `tools/extract-crafting-journals.py` a partir do mesmo `items.xml` (blob SHA `9fc1dd8aed83cc1896924727e27a68041f43ee82`, idêntico ao da extração das receitas). Uso: `python3 tools/extract-crafting-journals.py /caminho/items.xml`. O script confere os 1.650 itens contra as listas `validitem` do jogo e aborta se a associação divergir em qualquer um.

- `journals.<CÓDIGO>.capacity.<tier>`: `maxfame` de cada diário. Códigos: `WARRIOR` (Ferreiro), `HUNTER` (Flecheiro), `MAGE` (Imbuidor), `TOOLMAKER` (Funileiro). Não dobram sempre: T7 = 28.380 e T8 = 58.590.
- `categoryToJournal`: associação global `craftingCategory` -> diário (30 categorias).
- `familyOverrides`: exceções por família (ID sem o tier). `null` = o item não está na lista de nenhum diário.
  - `offhand` não tem regra global: escudos = Ferreiro; livro, tomo, orbe, totem, incensário e caveira de demônio = Imbuidor; tocha, chifre, lâmpada, bengala de bobo e talismã = Flecheiro.
  - Capas T6 sem categoria (`CAPE_*_KEEPER/MORGANA/UNDEAD`) = Funileiro.
  - Sem diário (`null`): os 9 protótipos T8 (`*_PROTOTYPE`) e `2H_IRONGAUNTLETS_HELL` (categoria `dagger`, mas fora de todas as listas).
- Os nomes dos diários vêm de `data/items.json` (`T{tier}_JOURNAL_{CÓDIGO}_EMPTY`); nada é traduzido à mão.

### Fama de fabricação (motor em `js/equipment-crafting.js`)
`fama = materiais refinados × fama-base do tier × multiplicador do encantamento`. Só `METALBAR`, `PLANKS`, `CLOTH` e `LEATHER` contam. Artefatos, tokens e demais insumos não contam; Premium e fama de estudo não preenchem diário.

Validação com a tabela de fama do jogo (T4 a T8, .0 a .3, e T8.4): a fórmula reproduz **todas** as combinações dos itens com diário que a tabela cobre (5.259 de 5.259) e a quantidade de refinados por tipo (32 em armas de duas mãos, 24 em uma mão, 16 em armadura e bolsa, 8 em capacete, bota, capa e mão secundária). Os testes automatizados usam essa tabela como referência.

Pendências (não confirmadas; o sistema sinaliza ou devolve "sem valor" em vez de inventar):
- Encantamento .4: o multiplicador x16 está confirmado só no T8 (T8.4 = 16 x T8.0). Em T4 a T7 é extrapolação, sinalizada na tela.
- T1 e T2: sem fama-base. T3 = 11,25 sai de um único teste no jogo (Robe de Erudito do Iniciante = 180); a tabela começa no T4. É sinalizado na tela.
- Ferramentas de coleta (`2H_TOOL_*`, 8 refinados) e mochilas de coletor não estão na tabela: a fórmula calcula, mas sem confirmação.
- Se itens de tier maior preenchem diários de tier menor (o dump tem `mintier`): não modelado. O diário usado é sempre o do tier do item.
- O atributo `value` de `craftitemfame` (ex.: 1200 no T4) não é usado; o significado não foi confirmado.
- Hoje nenhum item com diário tem receita-base sem material refinado; se surgir, o motor devolve "sem valor" (`no-refined`) em vez de 0. Receitas com outros insumos além de refinados e artefatos (71 itens: `2H_SHAPESHIFTER*`, `BAG_INSIGHT`, `2H_TOOL*`) mostram aviso de que a fórmula pode divergir da fama real.

## Nomes complementares (`data/equipment-item-names.json`)
`data/items.json` não traz o nome de 10 materiais usados em receitas (fichas reais `QUESTITEM_TOKEN_ROYAL_T4..T8`, `QUESTITEM_TOKEN_AVALON` = Energia Avaloniana, `QUESTITEM_TOKEN_MISTS` = Fogo de Fada e três itens de evento). Os nomes (PT-BR e EN-US) vêm do `formatted/items.json` do ao-bin-dumps. O arquivo é separado de propósito para não acrescentar itens ao catálogo do Mercado, que usa `items.json`. Um teste garante que todo material de receita tem nome.
