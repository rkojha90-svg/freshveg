// Image search proxy (server side, no CORS issues). GET /api/imgsearch?q=tomato
module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate=86400');
  const q = String((req.query && req.query.q) || '').trim().slice(0, 100);
  if (!q) return res.status(400).json({ results: [] });
  const UA = 'Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Mobile Safari/537.36';
  try {
    const r = await fetch('https://www.bing.com/images/async?q=' + encodeURIComponent(q) + '&first=0&count=36&mmasync=1&adlt=strict', { headers: { 'User-Agent': UA, 'Accept-Language': 'en-US,en;q=0.9' } });
    const h = await r.text();
    const out = [], seen = new Set();
    const re = /murl&quot;:&quot;(.*?)&quot;[\s\S]{0,400}?turl&quot;:&quot;(.*?)&quot;/g;
    let m;
    while ((m = re.exec(h)) && out.length < 36) {
      const u = m[1].replace(/&amp;/g, '&'), t = m[2].replace(/&amp;/g, '&');
      if (/^https:\/\//i.test(u) && /^https:\/\//i.test(t) && !seen.has(u)) { seen.add(u); out.push({ u, t }); }
    }
    res.status(200).json({ results: out });
  } catch (e) {
    res.status(200).json({ results: [], error: String(e && e.message || e).slice(0, 80) });
  }
};
