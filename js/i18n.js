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
 "<b>Pedido de venda</b> = menor preço anunciado (é o que você paga ao <i>comprar na hora</i>). <b>Pedido de compra</b> = maior ordem de compra aberta (é o que você recebe ao <i>vender na hora</i>). Verde = melhor preço entre as cidades listadas; vermelho = scan antigo. Os dados vêm de jogadores que usam o Albion Data Client, então a coluna <b>Idade</b> mostra o quão velho é cada preço.": "<b>Sell order</b> = lowest listed price (what you pay when you <i>buy instantly</i>). <b>Buy order</b> = highest open buy order (what you receive when you <i>sell instantly</i>). Green = best price among the listed cities; red = old scan. The data comes from players running the Albion Data Client, so the <b>Age</b> column shows how old each price is.",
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
 "+15% para poções e álcool em Brecilien. Desmarque em ilha ou em outra cidade.": "+15% for potions and alcohol in Brecilien. Uncheck on an island or in another city.",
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
 "os arquivos de dados": "the data files"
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

  function fillControls() {
    var ls = document.getElementById('langSel'), ss = document.getElementById('srvSel');
    if (!ls || !ss) return;
    ls.innerHTML = Object.keys(LANGS).map(function (k) { return '<option value="' + k + '"' + (k === lang ? ' selected' : '') + '>' + LANGS[k] + '</option>'; }).join('');
    ss.innerHTML = Object.keys(SERVERS).map(function (k) { return '<option value="' + k + '"' + (k === server ? ' selected' : '') + '>' + serverName(k) + '</option>'; }).join('');
    document.getElementById('langLbl').title = t('Idioma'); document.getElementById('srvLbl').title = t('Servidor de preços');
    ls.setAttribute('aria-label', t('Idioma')); ss.setAttribute('aria-label', t('Servidor de preços'));
  }

  function emit(ev) { listeners[ev].forEach(function (fn) { try { fn(); } catch (e) { console.error(e); } }); }
  function setLang(l) { if (!LANGS[l] || l === lang) return; lang = l; try { localStorage.setItem(LS_L, l); } catch (e) {} apply(); emit('lang'); }
  function setServer(s) { if (!SERVERS[s] || s === server) return; server = s; try { localStorage.setItem(LS_S, s); } catch (e) {} apply(); emit('server'); }

  function mount() {
    var css = document.createElement('style');
    css.textContent = '.topbar{display:flex;align-items:center;justify-content:space-between;gap:10px 16px;flex-wrap:wrap}'
      + '#ctl{display:flex;gap:8px;flex-wrap:wrap}'
      + '.pillsel{display:inline-flex;flex-direction:row;align-items:center;gap:4px;height:36px;padding:0 4px 0 12px;border:1px solid var(--line);border-radius:999px;background:var(--input);font-size:14px}'
      + '.pillsel:hover{border-color:var(--accent)}'
      + '.pillsel select{border:none;background:transparent;box-shadow:none;height:34px;width:auto;padding:0 8px 0 4px;font-weight:600;font-size:13px;color:var(--text);cursor:pointer}'
      + '.pillsel select:focus{outline:none;box-shadow:none}.pillsel:has(select:focus-visible){outline:2px solid var(--accent);outline-offset:2px}';
    document.head.appendChild(css);
    var box = document.getElementById('ctl');
    if (box) {
      box.innerHTML = '<label class="pillsel" id="langLbl"><span aria-hidden="true">🌐</span><select id="langSel"></select></label>'
        + '<label class="pillsel" id="srvLbl"><span aria-hidden="true">📡</span><select id="srvSel"></select></label>';
      document.getElementById('langSel').addEventListener('change', function (e) { setLang(e.target.value); });
      document.getElementById('srvSel').addEventListener('change', function (e) { setServer(e.target.value); });
    }
    apply();
  }

  window.I18N = {
    t: t, lang: function () { return lang; }, locale: function () { return lang === 'pt' ? 'pt-BR' : 'en-US'; },
    server: function () { return server; }, serverKey: function () { return server; }, serverName: serverName,
    apiBase: function () { return 'https://' + SERVERS[server].host + '/api/v2/stats/prices/'; },
    on: function (ev, fn) { listeners[ev].push(fn); }, setLang: setLang, setServer: setServer, apply: apply, missing: missing
  };
  mount();
})();
