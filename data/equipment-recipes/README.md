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
