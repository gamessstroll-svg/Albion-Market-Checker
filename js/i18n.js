/* Albion Market Checker – idiomas (PT/EN) e servidor (Américas/Europa/Ásia).
   O texto-fonte é o português: t('texto em português') devolve o inglês quando o idioma é EN. */
(function () {
  'use strict';
  var LS_L = 'albion-lang', LS_S = 'albion-server';
  var SERVERS = {
    west:   { host: 'west.albion-online-data.com',   pt: 'Américas', en: 'Americas' },
    europe: { host: 'europe.albion-online-data.com', pt: 'Europa',   en: 'Europe' },
    east:   { host: 'east.albion-online-data.com',   pt: 'Ásia',     en: 'Asia' }
  };
  var LANGS = { pt: 'Português', en: 'English' };
  var EN = {
 "Mercado": "Market",
 "Poções": "Potions",
 "⚗️ Mercado Albion": "⚗️ Albion Market",
 "Preços do Albion Online Data Project · servidor {server}": "Prices from the Albion Online Data Project · {server} server",
 "Mercado Albion – {server}": "Albion Market – {server}",
 "Nome do item": "Item name",
 "Digite e clique no item da lista…": "Type and click the item in the list…",
 "Tier": "Tier",
 "Todos": "All",
 "Todas": "All",
 "Encantamento": "Enchantment",
 "Qualidade": "Quality",
 "Cidade": "City",
 "Q1 – Normal": "Q1 – Normal",
 "Q2 – Bom": "Q2 – Good",
 "Q3 – Excelente": "Q3 – Outstanding",
 "Q4 – Excepcional": "Q4 – Excellent",
 "Q5 – Obra-prima": "Q5 – Masterpiece",
 "Normal": "Normal",
 "Bom": "Good",
 "Excelente": "Outstanding",
 "Excepcional": "Excellent",
 "Obra-prima": "Masterpiece",
 "Ocultar cidades sem preço": "Hide cities without a price",
 "Esconde as cidades em que o item não tem nenhum preço": "Hides the cities where the item has no price at all",
 "Scan velho a partir de": "Old scan after",
 "h": "h",
 "Atualizar agora": "Refresh now",
 "Carregando catálogo…": "Loading catalog…",
 "Digite o nome de um item e clique nele na lista.": "Type an item name and click it in the list.",
 "<b>Pedido de venda</b> = menor preço anunciado (é o que você paga ao <i>comprar na hora</i>). <b>Pedido de compra</b> = maior ordem de compra aberta (é o que você recebe ao <i>vender na hora</i>). <b>Liquidez diária</b> = média de unidades vendidas por dia nos últimos 7 dias, segundo o histórico dos jogadores. Vermelho = scan antigo. Os dados vêm de jogadores que usam o Albion Data Client, então a coluna <b>Idade</b> mostra o quão velho é cada preço.": "<b>Sell order</b> = lowest listed price (what you pay when you <i>buy instantly</i>). <b>Buy order</b> = highest open buy order (what you receive when you <i>sell instantly</i>). <b>Daily liquidity</b> = average units sold per day over the last 7 days, from the players' sales history. Red = old scan. The data comes from players running the Albion Data Client, so the <b>Age</b> column shows how old each price is.",
 "Liquidez<br>diária": "Daily<br>liquidity",
 "/dia": "/day",
 "Média de 7 dias: {sum} vendidas · vendas em {days} dos 7 dias": "7-day average: {sum} sold · sales on {days} of the last 7 days",
 "Sem dados de vendas": "No sales data",
 "Sem vendas nos últimos 7 dias": "No sales in the last 7 days",
 "Remover": "Remove",
 "Limpar tudo": "Clear all",
 "Nenhum item encontrado.": "No items found.",
 "➕ Adicionar todos os {n} resultados": "➕ Add all {n} results",
 "e mais {n}… continue digitando ou filtre por tier/encantamento": "and {n} more… keep typing or filter by tier/enchantment",
 "Qual.": "Qual.",
 "Pedido de venda<br>(menor anunciado)": "Sell order<br>(lowest listing)",
 "Idade": "Age",
 "Pedido de compra<br>(maior ordem)": "Buy order<br>(highest order)",
 "Diferença<br>(venda − compra)": "Difference<br>(sell − buy)",
 "Nenhum preço encontrado para esse filtro. Desmarque \"Ocultar cidades sem preço\" para ver as linhas vazias.": "No prices found for this filter. Uncheck \"Hide cities without a price\" to see the empty rows.",
 "{n} itens no catálogo. Escolha um item para ver os preços.": "{n} items in the catalog. Pick an item to see prices.",
 "Buscando preços de {n} item(ns)…": "Fetching prices for {n} item(s)…",
 "{n} item(ns) · consultado às {hh}": "{n} item(s) · checked at {hh}",
 " · via proxy": " · via proxy",
 "Não consegui consultar a API de preços ({e}). Tente de novo em instantes.": "Couldn't reach the price API ({e}). Please try again in a moment.",
 "Não consegui carregar data/items.json. Abra o site por um servidor (não clicando no arquivo).": "Couldn't load data/items.json. Open the site through a server (not by double-clicking the file).",
 "Idioma": "Language",
 "Servidor de preços": "Price server",
 "Craft de Poções – Albion {server}": "Potion Crafting – Albion {server}",
 "⚗️ Craft de Poções": "⚗️ Potion Crafting",
 "Receitas do jogo · preços do Albion Online Data Project · servidor {server} · tudo recalcula na hora": "Game recipes · prices from the Albion Online Data Project · {server} server · everything recalculates instantly",
 "Conta e bônus": "Account and bonuses",
 "Premium": "Premium",
 "Taxa de venda de 4% em vez de 8%": "Sales tax of 4% instead of 8%",
 "Ignorar Caerleon": "Ignore Caerleon",
 "Caerleon fica em zona vermelha (PvP com perda total). Ignora os preços de Caerleon em todos os cards.": "Caerleon is in a red zone (full-loot PvP). Ignores Caerleon prices on every card.",
 "Bônus base": "Base bonus",
 "+18% de bônus de fabricação. Desmarque ao craftar em ilha.": "+18% crafting bonus. Uncheck when crafting on an island.",
 "Bônus da cidade": "City bonus",
 "+15% para poções em Brecilien. Desmarque em ilha ou em outra cidade.": "+15% for potions in Brecilien. Uncheck on an island or in another city.",
 "Caerleon p/ álcool": "Caerleon for alcohol",
 "O álcool só ganha +15% em Caerleon (bônus de comida). Em Brecilien vale só o bônus base.": "Alcohol only gets +15% in Caerleon (food bonus). In Brecilien only the base bonus applies.",
 "Álcool só tem bônus de cidade em Caerleon (+15%). Em Brecilien vale só o bônus base.": "Alcohol only has a city bonus in Caerleon (+15%). In Brecilien only the base bonus applies.",
 "Evento diário": "Daily event",
 "Valor do evento diário": "Daily event value",
 "Em ilha, desmarque “Bônus base” e “Bônus da cidade”. Passe o mouse sobre cada opção para ver o que ela faz.": "On an island, uncheck “Base bonus” and “City bonus”. Hover over each option to see what it does.",
 "Craft": "Craft",
 "Taxa da estação": "Station fee",
 "prata por 100 de nutrição": "silver per 100 nutrition",
 "valor de hoje": "today's value",
 "Foco disponível": "Available focus",
 "recupera 10.000/dia · máx. 30.000": "recovers 10,000/day · max 30,000",
 "Meta de poções": "Potion goal",
 "deixe vazio para ver 1 craft": "leave empty to see 1 craft",
 "sem meta": "no goal",
 "Usar foco": "Use focus",
 "Desmarque para calcular tudo sem foco (por exemplo, para upar spec)": "Uncheck to calculate everything without focus (for example, when leveling spec)",
 "Spec e maestria (cada jogador preenche a sua)": "Spec and mastery (each player fills in their own)",
 "Nível de Alquimista (maestria, 0–100)": "Alchemist level (mastery, 0–100)",
 "Ajustes avançados (valores do jogo)": "Advanced settings (game values)",
 "Bônus base (%)": "Base bonus (%)",
 "Bônus da cidade (%)": "City bonus (%)",
 "Bônus do foco (%)": "Focus bonus (%)",
 "Taxa de venda com Premium (%)": "Sales tax with Premium (%)",
 "Taxa de venda sem Premium (%)": "Sales tax without Premium (%)",
 "Taxa de ordem (%)": "Order fee (%)",
 "Pedido de compra: + prata acima do maior pedido": "Buy order: + silver above the highest order",
 "Pedido de venda: − prata abaixo do menor anúncio": "Sell order: − silver below the lowest listing",
 "Margem extra no estoque a comprar (%)": "Extra margin on the stock to buy (%)",
 "o retorno é sorteado: a margem evita faltar recurso": "returns are random: the margin keeps you from running short",
 "Preço velho a partir de (horas)": "Old price after (hours)",
 "Ignorar preços velhos no cálculo": "Ignore old prices in the calculation",
 "Qual poção ou álcool você quer fazer?": "Which potion or alcohol do you want to make?",
 "Digite o nome e clique na lista (ex.: tornado, cura, álcool)": "Type the name and click the list (e.g.: tornado, healing, alcohol)",
 "Atualizar preços": "Refresh prices",
 "Comparar todas as poções de um tier (qual vale mais a pena?)": "Compare all potions of a tier (which one pays best?)",
 "Buscar preços do tier": "Fetch tier prices",
 "<b>Compra na hora</b> = aceita o menor pedido de venda (sem taxa). <b>Pedido de compra</b> = você abre uma ordem acima da maior atual e paga a taxa de ordem. <b>Pedido de venda</b> = anuncia a poção (taxa de venda + taxa de ordem). <b>Venda imediata</b> = aceita o maior pedido de compra (só a taxa de venda). O foco por craft vem do jogo (foco base × poções por craft) e cai pela metade a cada 10.000 de eficiência. Artefatos não retornam no craft. Preços dependem de jogadores com o Albion Data Client: confira a idade de cada preço.": "<b>Buy now</b> = accepts the lowest sell order (no fee). <b>Buy order</b> = you open an order above the current highest one and pay the order fee. <b>Sell order</b> = lists the potion (sales tax + order fee). <b>Instant sell</b> = accepts the highest buy order (sales tax only). The focus per craft comes from the game (base focus × potions per craft) and halves every 10,000 efficiency. Artifacts do not return in the craft. Prices depend on players running the Albion Data Client: check how old each price is.",
 "Álcool": "Alcohol",
 "Invisibilidade": "Invisibility",
 "Venenosa": "Poison",
 "Pegajosa": "Sticky",
 "Resistência": "Resistance",
 "Crescimento": "Gigantify",
 "Energia": "Energy",
 "Cura": "Healing",
 "Salva-Vidas": "Lifeward",
 "Tornado Engarrafado": "Tornado in a Bottle",
 "Coleta": "Gathering",
 "Infernal": "Hellfire",
 "Fúria": "Berserk",
 "Ácida": "Acid",
 "Purificadora": "Cleansing",
 "Calmante": "Calming",
 "unidade": "unit",
 "unidades": "units",
 "poção": "potion",
 "poções": "potions",
 "Buscando preços de {n} itens…": "Fetching prices for {n} items…",
 "Preços de {hh}{proxy} · {n} itens": "Prices as of {hh}{proxy} · {n} items",
 "Não consegui consultar a API de preços ({e}).": "Couldn't reach the price API ({e}).",
 "{buy}× T{s} {nm}{city} · quebrar em {y}× T{t}": "{buy}× T{s} {nm}{city} · break into {y}× T{t}",
 " (sobram {left} para os próximos crafts)": " ({left} left over for the next crafts)",
 "Sem preço: {nm}": "No price: {nm}",
 "Sem preço de venda": "No sale price",
 "⚠ preço velho": "⚠ old price",
 "Ligado no painel": "Turned on in the panel",
 "painel": "panel",
 "pedido": "order",
 "na hora": "instant",
 "manual": "manual",
 "Cada craft rende 1, 5 ou 10 unidades: a meta sobe para fechar crafts inteiros.": "Each craft yields 1, 5 or 10 units: the goal rounds up to whole crafts.",
 "Poção": "Potion",
 "Crafts": "Crafts",
 "c/ foco + s/ foco": "with focus + no focus",
 "Foco usado": "Focus used",
 "Custo total": "Total cost",
 "Receita total": "Total revenue",
 "Lucro total": "Total profit",
 "Foco/craft": "Focus/craft",
 "Crafts/dia": "Crafts/day",
 "Custo/craft<br>(c/ foco)": "Cost/craft<br>(with focus)",
 "Receita/craft": "Revenue/craft",
 "Lucro/craft<br>c/ foco": "Profit/craft<br>with focus",
 "Lucro/craft<br>s/ foco": "Profit/craft<br>no focus",
 "Lucro/dia<br>c/ foco": "Profit/day<br>with focus",
 "Custo/craft<br>(s/ foco)": "Cost/craft<br>(no focus)",
 "Lucro/craft": "Profit/craft",
 "Lucro/poção": "Profit/potion",
 "Venda": "Sale",
 "Status": "Status",
 "Nenhuma poção nesse tier/encantamento.": "No potion at this tier/enchantment.",
 "Preencha: sem isso a taxa da estação conta como 0.": "Fill this in: without it the station fee counts as 0.",
 "Digitada há {x} – confirme o valor de hoje.": "Entered {x} ago – confirm today’s value.",
 "Digitada há tempo desconhecido – confirme o valor de hoje.": "Entered a while ago – confirm today’s value.",
 "Digitada há {x}.": "Entered {x} ago.",
 "Níveis de spec: {tot} / {max} (restam {rest})": "Spec levels: {tot} / {max} ({rest} left)",
 "Escolha uma poção na caixa acima para ver os ingredientes, escolher onde comprar cada um e onde vender.": "Pick a potion in the box above to see the ingredients, choose where to buy each one and where to sell.",
 "{n} {u} por craft": "{n} {u} per craft",
 "{n} por craft": "{n} per craft",
 "Foco por craft": "Focus per craft",
 "base {b} · eficiência {e}": "base {b} · efficiency {e}",
 "Crafts com o foco disponível": "Crafts with the available focus",
 "Retorno de recursos": "Resource return",
 "{p}% c/ foco": "{p}% with focus",
 "{p}% sem foco": "{p}% without focus",
 "{n} de nutrição": "{n} nutrition",
 "Custo por craft": "Cost per craft",
 "sem foco: {v}": "no focus: {v}",
 "Receita por craft": "Revenue per craft",
 "Lucro por craft": "Profit per craft",
 "Lucro por craft c/ foco": "Profit per craft with focus",
 "por {u}: {v}": "per {u}: {v}",
 "Lucro por dia c/ foco": "Profit per day with focus",
 "foco rende +{v} prata cada": "focus yields +{v} silver each",
 "Meta": "Goal",
 "{n} crafts": "{n} crafts",
 " (meta pedida: {m})": " (requested goal: {m})",
 "Com foco": "With focus",
 "usa {a} de {b} de foco": "uses {a} of {b} focus",
 "Sem foco": "No focus",
 " · o foco não cobre tudo": " · focus doesn’t cover it all",
 "Lucro total da meta": "Goal total profit",
 "Ingredientes": "Ingredients",
 "(escolha onde comprar cada um)": "(choose where to buy each one)",
 "da receita": "from the recipe",
 "por T{t}": "per T{t}",
 "⚠ Melhor preço: {r} · Checar taxa de uso da bancada": "⚠ Best price: {r} · Check the station usage fee",
 "Comprar em": "Buy in",
 "Mais barata": "Cheapest",
 "Modo": "Mode",
 "Automático": "Automatic",
 "Compra na hora": "Buy now",
 "Pedido de compra": "Buy order",
 "(+ajuste e taxa)": "(+adjustment and fee)",
 "Usado:": "Used:",
 "preço manual": "manual price",
 "Custo no craft:": "Cost in the craft:",
 "c/ foco": "with focus",
 "s/ foco": "no focus",
 "Sem preço nessa seleção — tente \"Mais barata\" ou digite um preço manual.": "No price for this selection — try \"Cheapest\" or type a manual price.",
 "Comprar para a meta:": "Buy for the goal:",
 "estoque inteiro": "full stock",
 "mín. {a} · sem retorno {b}": "min. {a} · no return {b}",
 " · com a conversão": " · with the conversion",
 "Retorna no craft": "Returns in the craft",
 "Preço manual": "Manual price",
 "Venda da poção": "Potion sale",
 "(escolha onde vender)": "(choose where to sell)",
 "Vender em": "Sell in",
 "Melhor cidade": "Best city",
 "Pedido de venda": "Sell order",
 "Venda imediata": "Instant sell",
 "Automático (maior receita)": "Automatic (highest revenue)",
 "(líquido)": "(net)",
 "anúncio": "listing",
 "Você recebe:": "You receive:",
 "por {u}": "per {u}",
 "(líquido, já sem taxas · {src})": "(net, after fees · {src})",
 "preço manual, {via}": "manual price, {via}",
 "Sem preço de venda nessa seleção.": "No sale price for this selection.",
 "Preço manual de venda": "Manual sale price",
 "Taxa aplicada": "Fee applied",
 "O valor digitado é o preço <b>bruto</b>. Taxa aplicada no cálculo: {fee} = <b>{pct}</b> → líquido {net} por {u}. Cidade e modo acima ficam ignorados.": "The typed value is the <b>gross</b> price. Fee applied in the calculation: {fee} = <b>{pct}</b> → net {net} per {u}. The city and mode above are ignored.",
 "venda {a} + ordem {b}": "sales tax {a} + order fee {b}",
 "venda {a}": "sales tax {a}",
 "Digite o preço <b>bruto</b>: a taxa do modo escolhido ao lado é aplicada no cálculo, não no valor digitado.": "Type the <b>gross</b> price: the fee of the mode chosen alongside is applied in the calculation, not in the typed value.",
 "Gasto": "Cost",
 "Receita": "Revenue",
 "Lucro": "Profit",
 "1 craft (c/ foco)": "1 craft (with focus)",
 "1 craft": "1 craft",
 "1 craft (s/ foco)": "1 craft (no focus)",
 "Meta: {n} crafts": "Goal: {n} crafts",
 "Nenhuma poção encontrada.": "No potion found.",
 "e mais {n}… continue digitando (ex.: \"t4\" ou \"menor\")": "and {n} more… keep typing (e.g. \"t4\" or \"minor\")",
 "Buscando preços…": "Fetching prices…",
 "Escolha uma poção para ver os preços.": "Pick a potion to see prices.",
 "Carregando receitas…": "Loading recipes…",
 "erro": "error",
 "Não consegui carregar {f}. Confira se a pasta data do repositório tem recipes.json e items.json.": "Couldn't load {f}. Check that the repository's data folder has recipes.json and items.json.",
 "os arquivos de dados": "the data files",
 "Não consegui carregar {f}.": "Couldn't load {f}.",
 "Digite parte do nome (ex.: “t4” ou “robe”).": "Type part of the name (e.g. “t4” or “robe”).",
 "Nenhum equipamento encontrado.": "No equipment found.",
 "e mais {n}… continue digitando": "and {n} more… keep typing",
 "Alternativa {n}": "Alternative {n}",
 "Ilha (sem bônus de cidade)": "Island (no city bonus)",
 "Este encantamento não tem receita nos dados.": "This enchantment has no recipe in the data.",
 "sem categoria de fabricação": "no crafting category",
 "Receita alternativa": "Alternative recipe",
 "As alternativas são opções de fabricação: escolha uma, os materiais não se somam.": "Alternatives are different ways to craft the item: pick one, the materials are not added together.",
 "Foco-base da receita": "Recipe base focus",
 "sem especialização": "no specialization",
 "exato: {v}": "exact: {v}",
 "{p} pts de eficiência": "{p} efficiency pts",
 "Bônus de qualidade": "Craft quality bonus",
 "pts": "pts",
 "pontos, sem conversão em chance": "points, not converted to a chance",
 "sem foco → com foco · bônus {pb}": "no focus → with focus · bonus {pb}",
 "Custo por craft (sem foco)": "Cost per craft (no focus)",
 "Custo por craft (com foco)": "Cost per craft (with focus)",
 "economiza {v}": "saves {v}",
 "Este item não tem categoria de fabricação nos dados: nenhuma cidade dá bônus de categoria.": "This item has no crafting category in the data: no city gives a category bonus.",
 "{c} dá +{p} de bônus de categoria para este item.": "{c} gives a +{p} category bonus for this item.",
 "Cidades com bônus de categoria para este item: {l}.": "Cities with a category bonus for this item: {l}.",
 "Material": "Material",
 "Qtd.": "Qty.",
 "Retorna": "Returns",
 "Preço unit.": "Unit price",
 "Total": "Total",
 "automático": "automatic",
 "Materiais da receita selecionada": "Selected recipe materials",
 "Taxa da estação incluída no custo: {v}": "Station fee included in the cost: {v}",
 "Especializações que se aplicam a este item": "Specializations that apply to this item",
 "{n} nós · {u} com nível": "{n} nodes · {u} with a level",
 "Nó": "Node",
 "Nível": "Level",
 "Pontos por nível": "Points per level",
 "Pontos": "Points",
 "Edite os níveis na aba “Perfil de especializações”.": "Edit the levels in the “Specialization profile” tab.",
 "Nenhum nó encontrado.": "No node found.",
 "{n} nós no perfil · {u} com nível acima de 0": "{n} nodes in the profile · {u} above level 0",
 "{s} exibidos": "{s} shown",
 "Arquivo inválido: não é um JSON.": "Invalid file: not a JSON.",
 "Arquivo inválido: não é um perfil de especializações de equipamentos.": "Invalid file: not an equipment specialization profile.",
 "Perfil importado: {n} nós com nível · {u} IDs desconhecidos ignorados · {i} valores inválidos ignorados.": "Profile imported: {n} nodes with a level · {u} unknown IDs ignored · {i} invalid values ignored.",
 "Importar substitui o perfil atual. Continuar?": "Importing replaces the current profile. Continue?",
 "Carregando dados…": "Loading data…",
 "Escolha um equipamento para ver receita, foco e preços.": "Pick an equipment item to see its recipe, focus and prices.",
 "Armas": "Weapons",
 "Cabeças": "Head armor",
 "Armaduras": "Armor",
 "Calçados": "Shoes",
 "Mãos secundárias": "Off-hands",
 "Bolsas": "Bags",
 "Capas": "Capes",
 "Equipamentos e ferramentas de coleta": "Gathering gear and tools",
 "Equipamentos": "Equipment",
 "🛡️ Craft de Equipamentos": "🛡️ Equipment Crafting",
 "Calculadora": "Calculator",
 "Perfil de especializações": "Specialization profile",
 "Categoria": "Category",
 "Qual equipamento você quer fazer?": "Which equipment do you want to craft?",
 "Local e custos": "Location and costs",
 "Local de fabricação": "Crafting location",
 "bônus base e de categoria vêm do jogo": "base and category bonuses come from the game data",
 "Taxa da estação (prata por craft)": "Station fee (silver per craft)",
 "informe o valor que o jogo mostra": "enter the value the game shows",
 "Preços": "Prices",
 "Ajustes avançados": "Advanced settings",
 "valor herdado de Poções; a validar para equipamentos": "value inherited from Potions; to be validated for equipment",
 "Buscar nó (nome ou ID)": "Search node (name or ID)",
 "Expandir tudo": "Expand all",
 "Recolher tudo": "Collapse all",
 "Exportar JSON": "Export JSON",
 "Importar JSON": "Import JSON",
 "Digite o nome e clique na lista (ex.: robe, espada, bolsa)": "Type the name and click the list (e.g. robe, sword, bag)",
 "ex.: CRAFT_CLOTH_ARMORS ou robe": "e.g. CRAFT_CLOTH_ARMORS or robe",
 "Caerleon fica em zona vermelha (PvP com perda total). Ignora os preços de Caerleon.": "Caerleon is a red zone (full-loss PvP). Ignores Caerleon prices.",
 "Receitas do jogo · preços do Albion Online Data Project · servidor {server} · foco calculado pelas suas especializações": "Game recipes · prices from the Albion Online Data Project · {server} server · focus calculated from your specializations",
 "Craft de Equipamentos – Albion {server}": "Equipment Crafting – Albion {server}",
 "sem preço de venda": "no sale price",
 "líquido {n} · lucro por craft {p} · lote {l}": "net {n} · profit per craft {p} · batch {l}",
 "Lote de {n} crafts": "Batch of {n} crafts",
 "Crafts com foco": "Crafts with focus",
 "o resto sai sem foco": "the rest is crafted without focus",
 "foco desligado": "focus off",
 "faltam {v} de foco para todos os crafts": "{v} more focus needed to cover all crafts",
 "sem limite de foco": "no focus limit",
 "disponível: {v}": "available: {v}",
 "Custo do lote": "Batch cost",
 "média {v} por craft": "average {v} per craft",
 "Melhor cidade para vender": "Best city to sell",
 "Venda do item produzido · qualidade {q}": "Sale of the crafted item · quality {q}",
 "Local": "Location",
 "melhor cidade": "best city",
 "Líquido: imediata paga {t}; pedido de venda paga {t} + {o} de taxa de ordem. O lucro usa o custo médio por craft do lote.": "Net: instant sale pays {t}; a sell order pays {t} + {o} order fee. Profit uses the batch's average cost per craft.",
 "Os dados de preço não informam quantos itens cada local ainda compra: o lote inteiro pode não ser absorvido, principalmente no Black Market.": "Price data doesn't say how many items each location still buys: the whole batch may not be absorbed, especially at the Black Market.",
 "geral": "general",
 "{n} (geral)": "{n} (general)",
 "Quantidade de crafts": "Number of crafts",
 "cada craft rende 1 item": "each craft yields 1 item",
 "vazio = sem limite": "empty = no limit",
 "Qualidade do item vendido": "Quality of the item sold",
 "qualidade em que você espera vender": "quality you expect to sell at",
 "Opções": "Options",
 "Todos os nós começam em 0 e são salvos automaticamente neste navegador. Passe o mouse sobre o nome para ver o ID do jogo; a busca aceita nome ou ID.": "All nodes start at 0 and are saved automatically in this browser. Hover a name to see the game ID; search accepts a name or an ID.",
 "O foco por craft vem da receita escolhida (tier e encantamento) e cai pela metade a cada 10.000 pontos de eficiência, somando todos os bônus de especialização cujos padrões casam com o item. O número inteiro de foco usa arredondamento para baixo: isso ainda precisa ser confirmado no jogo. Receitas alternativas são opções de fabricação, não ingredientes somados. Materiais com retorno 0 (como artefatos) não retornam. A taxa de estação é informada por você porque depende do valor do item, que não está nos dados extraídos. Cada craft rende 1 item. Na venda, a imediata aceita o maior pedido de compra (só imposto) e o pedido de venda paga imposto e taxa de ordem. Os preços não informam quantos itens cada local ainda compra: o lote inteiro pode não ser absorvido. Preços dependem de jogadores com o Albion Data Client: confira a idade de cada preço.": "Focus per craft comes from the chosen recipe (tier and enchantment) and is halved every 10,000 efficiency points, adding up every specialization bonus whose patterns match the item. The whole-number focus is rounded down: this still needs to be confirmed in the game. Alternative recipes are different ways to craft, not ingredients added together. Materials with return 0 (such as artifacts) are not returned. The station fee is entered by you because it depends on the item's value, which is not in the extracted data. Each craft yields 1 item. When selling, an instant sale takes the highest buy order (tax only) and a sell order pays tax and the order fee. Prices don't say how many items each location still buys: the whole batch may not be absorbed. Prices depend on players running the Albion Data Client: check the age of each price.",
 "sem limite": "no limit",
 "Gasta foco nos crafts, até o foco disponível": "Spends focus on the crafts, up to the available focus",
 "Diário de fabricação": "Crafting journal",
 "Diário": "Journal",
 "capacidade {c}": "capacity {c}",
 "Fama por unidade": "Fame per unit",
 "{n} refinados × {b} × {m}": "{n} refined × {b} × {m}",
 "Preenchimento por unidade": "Fill per unit",
 "de um diário T{t}": "of a T{t} journal",
 "Fama do lote": "Batch fame",
 "{n} unidades": "{n} units",
 "Diários completos": "Full journals",
 "último diário: {p} ({f}) · faltam {m}": "last journal: {p} ({f}) · {m} to go",
 "nenhum diário parcial": "no partial journal",
 "Faltam {u} unidades para completar o último diário.": "{u} more units to complete the last journal.",
 "A fama-base deste tier vem de um único teste no jogo: confirme antes de confiar.": "This tier's base fame comes from a single in-game test: confirm it before relying on it.",
 "A receita inclui itens que não são materiais refinados nem artefatos ({l}): a fórmula conta só refinados, então a fama real pode diferir.": "The recipe includes items that are neither refined materials nor artifacts ({l}): the formula counts only refined ones, so the real fame may differ.",
 "Fama de fabricação sem Premium e sem estudo. Só materiais refinados contam; artefatos não.": "Crafting fame without Premium and without study. Only refined materials count; artifacts don't.",
 "Este item não consta na lista de nenhum diário de fabricação nos dados do jogo.": "This item isn't on any crafting journal's list in the game data.",
 "Este item não tem categoria de fabricação e não consta na lista de nenhum diário.": "This item has no crafting category and isn't on any journal's list.",
 "Não existe diário de fabricação deste tier.": "There is no crafting journal for this tier.",
 "A receita não tem materiais refinados: a fórmula não consegue calcular a fama.": "The recipe has no refined materials: the formula can't calculate the fame.",
 "Não há fama-base confirmada para este tier.": "There is no confirmed base fame for this tier.",
 "O multiplicador deste encantamento não foi confirmado.": "This enchantment's multiplier hasn't been confirmed.",
 "O multiplicador do .4 está confirmado pela tabela do jogo só no T8; neste tier é uma extrapolação.": "The .4 multiplier is confirmed by the game's table only at T8; at this tier it is an extrapolation.",
 "Comprar para o lote": "Buy for the batch",
 "A quantidade a comprar considera o retorno: o jogo só deixa craftar com os recursos completos e o retorno chega depois de cada craft.": "The quantity to buy accounts for the return: the game only lets you craft with the full resources, and the return arrives after each craft.",
 "Custo e venda dos diários": "Journal cost and sale",
 "Diário vazio (compra)": "Empty journal (buy)",
 "sem preço": "no price",
 "Diário cheio (venda)": "Full journal (sell)",
 "líquido · {c} · {m}": "net · {c} · {m}",
 "Lucro por diário": "Profit per journal",
 "cheio líquido − vazio": "net full − empty",
 "Lucro dos diários no lote": "Journal profit in the batch",
 "{n} completos · proporcional {p}": "{n} complete · proportional {p}",
 "Preço de venda manual do diário cheio": "Manual sale price of the full journal",
 "O diário só vende cheio; o lucro por craft usa o valor proporcional ao preenchimento. O diário vazio aparece na tabela de materiais.": "A journal only sells when full; profit per craft uses the value proportional to the fill. The empty journal appears in the materials table.",
 "Resumo do lote de {n} crafts": "Summary of the {n}-craft batch",
 "Lucro estimado do lote": "Estimated batch profit",
 "{l} · por craft {p}": "{l} · per craft {p}",
 "inclui diários": "includes journals",
 "Foco, retorno e custo por craft": "Focus, return and cost per craft",
 "diário": "journal",
 "proporcional ao preenchimento": "proportional to the fill",
 "O diário vazio não entra no custo da receita; o valor dele aparece no lucro dos diários.": "The empty journal isn't part of the recipe cost; its value appears in the journal profit.",
 "O lucro inclui o valor proporcional dos diários ({v} por craft).": "Profit includes the proportional value of the journals ({v} per craft).",
 "Sem preço dos diários: o lucro não os inclui.": "No journal prices: profit doesn't include them.",
 "Incluir diários no lucro": "Include journals in profit",
 "Soma ao lucro o valor proporcional dos diários (diário cheio vendido menos diário vazio comprado)": "Adds the journals' proportional value to profit (full journal sold minus empty journal bought)"
};
  var missing = [], listeners = { lang: [], server: [] };

  function detect() {
    try { var s = localStorage.getItem(LS_L); if (s && LANGS[s]) return s; } catch (e) {}
    var n = (navigator.languages && navigator.languages[0]) || navigator.language || 'en';
    return /^pt/i.test(n) ? 'pt' : 'en';          // português se o navegador for pt-*; qualquer outro idioma cai em inglês
  }
  function loadServer() { try { var s = localStorage.getItem(LS_S); if (s && SERVERS[s]) return s; } catch (e) {} return 'west'; }
  var lang = detect(), server = loadServer();

  function t(pt, vars) {
    var s = pt;
    if (lang !== 'pt') {
      if (Object.prototype.hasOwnProperty.call(EN, pt)) s = EN[pt];
      else if (missing.indexOf(pt) < 0) missing.push(pt);
    }
    return vars ? s.replace(/\{(\w+)\}/g, function (m, k) { return vars[k] !== undefined ? vars[k] : m; }) : s;
  }
  function serverName(k) { return SERVERS[k][lang === 'pt' ? 'pt' : 'en']; }

  function apply() {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      if (el.dataset.k === undefined) el.dataset.k = el.getAttribute('data-i18n') || el.innerHTML.trim().replace(/\s+/g, ' ');
      el.innerHTML = t(el.dataset.k);
    });
    [['data-i18n-ph', 'placeholder'], ['data-i18n-title', 'title'], ['data-i18n-aria', 'aria-label']].forEach(function (p) {
      document.querySelectorAll('[' + p[0] + ']').forEach(function (el) { el.setAttribute(p[1], t(el.getAttribute(p[0]))); });
    });
    var sub = document.getElementById('sub');
    if (sub) sub.textContent = t(sub.getAttribute('data-sub'), { server: serverName(server) });
    var tt = document.documentElement.getAttribute('data-title');
    if (tt) document.title = t(tt, { server: serverName(server) });
    fillControls();
  }

  var ICON = {
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c2.6 2.4 4 5.6 4 9s-1.4 6.6-4 9c-2.6-2.4-4-5.6-4-9s1.4-6.6 4-9z"/></svg>',
    server: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/><path d="M7 7.5h.01M7 16.5h.01"/></svg>',
    chev: '<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>',
    check: '<svg class="ck" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7"/></svg>'
  };

  // Menu suspenso próprio (o <select> nativo fica ilegível no tema escuro). Acessível por teclado.
  function Dropdown(id, icon, getItems, getValue, onPick, getTitle) {
    var root = document.createElement('div'); root.className = 'dd'; root.id = id;
    root.innerHTML = '<button type="button" class="dd-btn" aria-haspopup="listbox" aria-expanded="false">' + icon + '<span class="dd-cur"></span>' + ICON.chev + '</button><div class="dd-menu" role="listbox" hidden></div>';
    var btn = root.firstChild, menu = root.lastChild;
    function els() { return Array.prototype.slice.call(menu.querySelectorAll('.dd-item')); }
    function mark(i) { els().forEach(function (el, k) { el.classList.toggle('act', k === i); }); if (els()[i]) els()[i].focus(); }
    function render() {
      var its = getItems(), cur = getValue(), curLabel = '';
      its.forEach(function (i) { if (i.v === cur) curLabel = i.label; });
      btn.querySelector('.dd-cur').textContent = curLabel;
      btn.title = getTitle(); btn.setAttribute('aria-label', getTitle() + ': ' + curLabel); menu.setAttribute('aria-label', getTitle());
      menu.innerHTML = its.map(function (i) {
        return '<div class="dd-item" role="option" tabindex="-1" data-v="' + i.v + '" aria-selected="' + (i.v === cur) + '">' + ICON.check + '<span>' + i.label + '</span>' + (i.tag ? '<span class="tag">' + i.tag + '</span>' : '') + '</div>';
      }).join('');
    }
    function open() {
      if (!menu.hidden) return;
      document.querySelectorAll('.dd-menu').forEach(function (m) { m.hidden = true; });
      menu.hidden = false; btn.setAttribute('aria-expanded', 'true');
      var i = 0; els().forEach(function (el, k) { if (el.getAttribute('aria-selected') === 'true') i = k; }); mark(i);
    }
    function close(back) { menu.hidden = true; btn.setAttribute('aria-expanded', 'false'); if (back) btn.focus(); }
    function pick(el) { var v = el.getAttribute('data-v'); close(true); onPick(v); }
    btn.addEventListener('click', function () { if (menu.hidden) open(); else close(false); });
    btn.addEventListener('keydown', function (e) { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); open(); } });
    menu.addEventListener('click', function (e) { var el = e.target.closest('.dd-item'); if (el) pick(el); });
    menu.addEventListener('mousemove', function (e) { var el = e.target.closest('.dd-item'); if (el) mark(els().indexOf(el)); });
    menu.addEventListener('keydown', function (e) {
      var list = els(), i = list.indexOf(document.activeElement);
      if (e.key === 'ArrowDown') { e.preventDefault(); mark((i + 1) % list.length); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); mark((i - 1 + list.length) % list.length); }
      else if (e.key === 'Home') { e.preventDefault(); mark(0); } else if (e.key === 'End') { e.preventDefault(); mark(list.length - 1); }
      else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (i >= 0) pick(list[i]); }
      else if (e.key === 'Escape') { e.preventDefault(); close(true); } else if (e.key === 'Tab') close(false);
    });
    document.addEventListener('mousedown', function (e) { if (!root.contains(e.target)) close(false); });
    root.render = render; render(); return root;
  }

  var langDD, srvDD;
  function fillControls() { if (langDD) { langDD.render(); srvDD.render(); } }

  function emit(ev) { listeners[ev].forEach(function (fn) { try { fn(); } catch (e) { console.error(e); } }); }
  function setLang(l) { if (!LANGS[l] || l === lang) return; lang = l; try { localStorage.setItem(LS_L, l); } catch (e) {} apply(); emit('lang'); }
  function setServer(s) { if (!SERVERS[s] || s === server) return; server = s; try { localStorage.setItem(LS_S, s); } catch (e) {} apply(); emit('server'); }

  function mount() {
    var css = document.createElement('style');
    css.textContent = ':root{color-scheme:light dark}'
      + 'option{background:var(--card);color:var(--text)}'
      + '.topbar{display:flex;align-items:center;justify-content:space-between;gap:10px 16px;flex-wrap:wrap}'
      + '#ctl{display:flex;gap:8px;flex-wrap:wrap}'
      + '.dd{position:relative}'
      + '.dd-btn{display:inline-flex;align-items:center;gap:8px;height:38px;padding:0 12px;border:1px solid var(--line);border-radius:999px;background:var(--input);color:var(--text);font:inherit;font-size:13px;font-weight:600;cursor:pointer;transition:border-color .15s,background .15s}'
      + '.dd-btn:hover,.dd-btn[aria-expanded=true]{border-color:var(--accent)}'
      + '.dd-btn:focus-visible{outline:2px solid var(--accent);outline-offset:2px}'
      + '.dd-btn svg{width:16px;height:16px;flex:none;color:var(--accent)}'
      + '.dd-btn .chev{width:14px;height:14px;color:var(--muted);transition:transform .15s}'
      + '.dd-btn[aria-expanded=true] .chev{transform:rotate(180deg)}'
      + '.dd-menu{position:absolute;top:calc(100% + 6px);right:0;z-index:60;min-width:100%;width:max-content;max-width:260px;padding:5px;background:var(--card);border:1px solid var(--line);border-radius:14px;box-shadow:0 14px 34px rgba(0,0,0,.3)}'
      + '.dd-menu[hidden]{display:none}'
      + '.dd-item{display:flex;align-items:center;gap:9px;padding:9px 12px 9px 9px;border-radius:9px;font-size:13.5px;font-weight:500;color:var(--text);cursor:pointer;white-space:nowrap;outline:none}'
      + '.dd-item.act,.dd-item:hover{background:var(--head)}'
      + '.dd-item .ck{width:15px;height:15px;flex:none;color:var(--accent);visibility:hidden}'
      + '.dd-item[aria-selected=true]{font-weight:700;background:var(--accentbg,var(--head))}'
      + '.dd-item[aria-selected=true] .ck{visibility:visible}'
      + '.dd-item .tag{margin-left:auto;padding-left:14px;font-size:11px;font-weight:700;letter-spacing:.05em;color:var(--muted)}';
    document.head.appendChild(css);
    var box = document.getElementById('ctl');
    if (box) {
      langDD = Dropdown('langDD', ICON.globe,
        function () { return Object.keys(LANGS).map(function (k) { return { v: k, label: LANGS[k], tag: k.toUpperCase() }; }); },
        function () { return lang; }, setLang, function () { return t('Idioma'); });
      srvDD = Dropdown('srvDD', ICON.server,
        function () { return Object.keys(SERVERS).map(function (k) { return { v: k, label: serverName(k) }; }); },
        function () { return server; }, setServer, function () { return t('Servidor de preços'); });
      box.appendChild(langDD); box.appendChild(srvDD);
    }
    apply();
  }

  window.I18N = {
    t: t, lang: function () { return lang; }, locale: function () { return lang === 'pt' ? 'pt-BR' : 'en-US'; },
    server: function () { return server; }, serverKey: function () { return server; }, serverName: serverName,
    apiBase: function () { return 'https://' + SERVERS[server].host + '/api/v2/stats/prices/'; },
    historyBase: function () { return 'https://' + SERVERS[server].host + '/api/v2/stats/history/'; },
    on: function (ev, fn) { listeners[ev].push(fn); }, setLang: setLang, setServer: setServer, apply: apply, missing: missing
  };
  mount();
})();
