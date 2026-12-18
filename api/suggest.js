// Spelling / item-name suggestions (server side, no CORS issues). GET /api/suggest?q=dragon
module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate=86400');
  const q = String((req.query && req.query.q) || '').trim().slice(0, 60);
  if (q.length < 2) return res.status(200).json({ results: [] });
  const UA = 'Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Mobile Safari/537.36';
  const get = async (s) => {
    try {
      const r = await fetch('https://suggestqueries.google.com/complete/search?client=firefox&hl=en&q=' + encodeURIComponent(s), { headers: { 'User-Agent': UA } });
      const j = await r.json();
      return Array.isArray(j[1]) ? j[1] : [];
    } catch (e) { return []; }
  };
  const lists = await Promise.all([get(q), get(q + ' fruit'), get(q + ' vegetable'), get(q + ' dairy food')]);
  const seen = new Set(), out = [];
  lists.flat().forEach((t) => {
    t = String(t || '').trim();
    const k = t.toLowerCase();
    if (!t || t.length > 40 || seen.has(k) || /\b(recipe|near me|price|benefits|calories|meaning|in hindi|how|what|why|vs)\b/i.test(t)) return;
    seen.add(k); out.push(t);
  });
  res.status(200).json({ results: out.slice(0, 8) });
};
