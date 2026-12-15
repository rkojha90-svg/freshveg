// Fetches one remote image server side and returns it with CORS headers. GET /api/imgproxy?u=https://...
module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  try {
    const u = new URL(String((req.query && req.query.u) || ''));
    const h = u.hostname.toLowerCase();
    if (u.protocol !== 'https:' || h === 'localhost' || /^(\d{1,3}\.){3}\d{1,3}$/.test(h) || h.includes(':') || h.endsWith('.local') || h.endsWith('.internal')) return res.status(400).end('bad url');
    const ctl = new AbortController(), tm = setTimeout(() => ctl.abort(), 8000);
    const r = await fetch(u.href, { signal: ctl.signal, headers: { 'User-Agent': 'Mozilla/5.0 (Linux; Android 13) Chrome/120 Mobile Safari/537.36', 'Accept': 'image/*' } });
    clearTimeout(tm);
    const ct = r.headers.get('content-type') || '';
    if (!r.ok || !/^image\/(jpeg|png|webp|gif)/i.test(ct)) return res.status(415).end('not image');
    const b = Buffer.from(await r.arrayBuffer());
    if (b.length > 4 * 1024 * 1024) return res.status(413).end('too big');
    res.setHeader('Content-Type', ct);
    res.setHeader('Cache-Control', 's-maxage=86400');
    res.status(200).end(b);
  } catch (e) { res.status(502).end('fail'); }
};
