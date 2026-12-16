// Proxy opcional: usado só se o navegador não conseguir falar direto com a API do AODP (CORS/rede).
// Roda como Função da Vercel em /api/prices?server=west|europe|east&items=...&locations=...&qualities=1
const HOSTS = { west: 'west.albion-online-data.com', europe: 'europe.albion-online-data.com', east: 'east.albion-online-data.com' };

module.exports = async function handler(req, res) {
  const server = String(req.query.server || 'west');
  const items = String(req.query.items || '');
  const locations = String(req.query.locations || '');
  const qualities = String(req.query.qualities || '');
  const kind = String(req.query.kind || 'prices');

  if (!HOSTS[server]) return res.status(400).json({ error: 'server inválido' });
  if (kind !== 'prices' && kind !== 'history') return res.status(400).json({ error: 'kind inválido' });
  if (!/^[A-Za-z0-9_@,]+$/.test(items) || items.split(',').length > 80) return res.status(400).json({ error: 'items inválido' });
  if (!/^[A-Za-z0-9 ,]+$/.test(locations)) return res.status(400).json({ error: 'locations inválido' });
  if (!/^[0-9,]*$/.test(qualities)) return res.status(400).json({ error: 'qualities inválido' });

  const locs = locations.split(',').map(encodeURIComponent).join(',');
  const url = 'https://' + HOSTS[server] + '/api/v2/stats/' + kind + '/' + items + '?locations=' + locs + (qualities ? '&qualities=' + qualities : '') + (kind === 'history' ? '&time-scale=24' : '');
  try {
    const up = await fetch(url, { headers: { 'Accept-Encoding': 'gzip' } });
    if (!up.ok) return res.status(502).json({ error: 'AODP respondeu ' + up.status });
    const data = await up.json();
    res.setHeader('Cache-Control', 's-maxage=60, stale-while-revalidate=120');
    return res.status(200).json(data);
  } catch (e) {
    return res.status(502).json({ error: 'falha ao consultar o AODP' });
  }
};
