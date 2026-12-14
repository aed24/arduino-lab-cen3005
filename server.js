// Arduino Lab sitesi: docs/ klasörünü yayınlar, /api/ask ile Claude'a soru iletir.
// API anahtarı yalnızca sunucuda (ANTHROPIC_API_KEY ortam değişkeni) durur; tarayıcıya hiç gitmez.
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = +process.env.PORT || 3000;
const KEY = process.env.ANTHROPIC_API_KEY || '';
const MODEL = process.env.CLAUDE_MODEL || 'claude-haiku-5-5';
const MAX_TOKENS = +process.env.MAX_TOKENS || 900;
const PER_IP_HOURLY = +process.env.PER_IP_HOURLY || 20;   // bir IP saatte en fazla kaç soru
const DAILY_LIMIT = +process.env.DAILY_LIMIT || 400;      // tüm site günde en fazla kaç soru
const MAX_QUESTION = 1000;                                 // karakter

const ROOT = path.join(__dirname, 'docs');
const PROJECTS = JSON.parse(fs.readFileSync(path.join(__dirname, 'data', 'projects.json'), 'utf8'));
const byId = Object.fromEntries(PROJECTS.map(p => [p.t, p]));

const TYPES = { '.html': 'text/html; charset=utf-8', '.pdf': 'application/pdf', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.svg': 'image/svg+xml', '.ico': 'image/x-icon' };

// --- basit kota (bellekte; sunucu yeniden başlarsa sıfırlanır) ---
const hits = new Map();
let day = new Date().toDateString(), dayCount = 0;
function allowed(ip) {
  const now = Date.now(), today = new Date().toDateString();
  if (today !== day) { day = today; dayCount = 0; }
  if (dayCount >= DAILY_LIMIT) return 'Bugünkü soru kotası doldu, yarın tekrar dene.';
  const list = (hits.get(ip) || []).filter(t => now - t < 3600e3);
  if (list.length >= PER_IP_HOURLY) return 'Saatlik soru sınırına ulaştın, biraz sonra tekrar dene.';
  list.push(now); hits.set(ip, list); dayCount++;
  return null;
}
setInterval(() => { const now = Date.now(); for (const [ip, l] of hits) if (!l.some(t => now - t < 3600e3)) hits.delete(ip); }, 600e3).unref();

function systemPrompt(p, board) {
  let s = `Sen CEN3005 Microprocessors and Microcontrollers dersinin Arduino lab asistanısın. Öğrencilere Türkçe, kısa ve net cevap ver. ` +
    `Kit: Arduino Uno, breadboard, LED + 220 Ω, 2 buton (INPUT_PULLUP, basılıyken LOW), 10 kΩ pot, LDR + 10 kΩ, aktif buzzer, SG90 servo. ` +
    `Varsayılan pinler: analog A0, buton D2, LED D5/D6/D7, buzzer D8, servo D9. Her program açılışta Serial'e (9600) "ID <öğrenci no> Px ..." satırını yazar. ` +
    `Kod yazarken Arduino C++ kullan, kılavuzdaki sade stili (toggle için delay(300)) koru, kod bloklarını \`\`\`cpp ile ver. ` +
    `Sınavda öğrenci kendi pinleri ve değerleriyle projeyi kurar ve yerinde değişiklik yapar; ona bunu yapmayı öğret. Konu dışı sorulara kibarca dersle ilgili sorular için burada olduğunu söyle.`;
  if (p) {
    s += `\n\nÖğrencinin şu an baktığı proje: ${p.t} ${p.name} (${p.tr}). Amaç: ${p.goal}\nİstenen davranış:\n- ${p.beh.join('\n- ')}\n` +
      `Breadboard yerleşimi (${board === '63' ? "60'lık, 830 delik" : "30'luk, 400 delik"}):\n${(board === '63' ? p.groups63 : p.groups30).map(g => g.name + ': ' + g.lines.join('; ')).join('\n')}\n` +
      `Referans kod:\n\`\`\`cpp\n${p.code}\n\`\`\``;
  }
  return s;
}

function send(res, code, obj) {
  res.writeHead(code, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' });
  res.end(JSON.stringify(obj));
}

async function ask(req, res) {
  let body = '';
  for await (const chunk of req) { body += chunk; if (body.length > 20000) return send(res, 413, { error: 'İstek çok büyük.' }); }
  let data; try { data = JSON.parse(body); } catch { return send(res, 400, { error: 'Geçersiz istek.' }); }
  const q = String(data.question || '').trim();
  if (!q) return send(res, 400, { error: 'Soru boş.' });
  if (q.length > MAX_QUESTION) return send(res, 400, { error: `Soru en fazla ${MAX_QUESTION} karakter olabilir.` });
  const ip = String(req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').split(',')[0].trim();
  const why = allowed(ip); if (why) return send(res, 429, { error: why });

  // son birkaç soru-cevap (takip soruları için), kısaltılmış
  const hist = Array.isArray(data.history) ? data.history.slice(-4) : [];
  const messages = [];
  for (const h of hist) {
    if (h && typeof h.q === 'string' && typeof h.a === 'string') {
      messages.push({ role: 'user', content: h.q.slice(0, MAX_QUESTION) }, { role: 'assistant', content: h.a.slice(0, 4000) });
    }
  }
  messages.push({ role: 'user', content: q });

  try {
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'x-api-key': KEY, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
      body: JSON.stringify({ model: MODEL, max_tokens: MAX_TOKENS, system: systemPrompt(byId[data.project], data.board === '63' ? '63' : '30'), messages }),
      signal: AbortSignal.timeout(60000)
    });
    const j = await r.json();
    if (!r.ok) { console.error('Anthropic hata', r.status, j && j.error); return send(res, 502, { error: 'Asistan şu an cevap veremiyor, biraz sonra tekrar dene.' }); }
    const answer = (j.content || []).filter(b => b.type === 'text').map(b => b.text).join('\n').trim();
    send(res, 200, { answer });
  } catch (e) {
    console.error('İstek hatası', e.message);
    send(res, 504, { error: 'Asistan zaman aşımına uğradı, tekrar dene.' });
  }
}

function serveStatic(req, res) {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (p.endsWith('/')) p += 'index.html';
  const file = path.normalize(path.join(ROOT, p));
  if (!file.startsWith(ROOT)) { res.writeHead(403); return res.end(); }
  fs.readFile(file, (err, buf) => {
    if (err) { res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' }); return res.end('Bulunamadı'); }
    res.writeHead(200, { 'content-type': TYPES[path.extname(file)] || 'application/octet-stream', 'cache-control': 'public, max-age=300' });
    res.end(buf);
  });
}

http.createServer((req, res) => {
  if (req.url === '/api/health') return send(res, 200, { ai: !!KEY });
  if (req.url === '/api/ask' && req.method === 'POST') {
    if (!KEY) return send(res, 503, { error: 'Soru kutusu kapalı (API anahtarı ayarlanmamış).' });
    return ask(req, res);
  }
  if (req.method === 'GET' || req.method === 'HEAD') return serveStatic(req, res);
  res.writeHead(405); res.end();
}).listen(PORT, () => console.log(`Arduino Lab :${PORT} · soru kutusu ${KEY ? 'açık (' + MODEL + ')' : 'kapalı'}`));
