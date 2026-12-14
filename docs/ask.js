/* Arduino Lab — soru kutusu ve site bağlantıları.
   Sunucu (/api/health) yoksa kutu görünmez: GitHub Pages'te, claude.ai'de ya da dosyayı çift tıklayınca sayfa aynen çalışır. */
{
  const css = `.ask{margin-top:28px;background:var(--card);border:1px solid var(--line);border-radius:14px;padding:16px}
.ask h3{margin:0 0 6px;font-size:19px}.ask .tip{margin:0 0 10px}
.ask textarea{width:100%;font:16px/1.5 inherit;font-family:inherit;padding:10px 12px;border-radius:10px;border:1px solid var(--line);background:var(--bg);color:var(--ink);resize:vertical;min-height:84px}
.askrow{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:8px;font-size:13px;color:var(--mute)}
.askrow button{min-height:44px;padding:0 22px;border-radius:12px;border:0;background:var(--acc);color:#fff;font-weight:700;font-size:16px;cursor:pointer}
.askrow button:disabled{opacity:.55;cursor:default}
.qa{border-top:1px solid var(--line);margin-top:14px;padding-top:12px}
.qa .q{font-weight:600;white-space:pre-wrap}.qa .a{margin-top:6px}.qa .a p{margin:6px 0;white-space:pre-wrap}
.qa .a pre{background:var(--code);color:#d7e4e4;border-radius:10px;padding:12px;font:13px/1.55 "JetBrains Mono",monospace;overflow-x:auto;position:relative;margin:8px 0}
.qa .a .cp2{position:absolute;top:6px;right:6px;min-height:32px;padding:0 10px;border-radius:8px;border:1px solid #3a4c4d;background:#1d2a2b;color:#e4eded;font-size:12px;cursor:pointer}
.qa .err{color:#c62828}.qa .wait{color:var(--mute)}`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  // PDF bağlantısı: dosya bu sunucuda varsa göster
  const pdf = document.getElementById('pdfLink');
  if (pdf && location.protocol.startsWith('http')) {
    fetch(pdf.getAttribute('href'), { method: 'HEAD' }).then(r => { if (r.ok) pdf.hidden = false; }).catch(() => {});
  }

  const box = document.getElementById('ask');
  if (box && location.protocol.startsWith('http')) {
    fetch('/api/health', { cache: 'no-store' }).then(r => r.ok ? r.json() : null).then(j => { if (j && j.ai) init(); }).catch(() => {});
  }

  function init() {
    box.innerHTML = `<h3>Asistana sor</h3>
<p class="tip">Takıldığın yeri yaz: kod, bağlantı, bir “Try this” değişikliği ya da sınav kartındaki farklı pin/değer. Cevaplar Claude'dan gelir ve yanlış olabilir; devrede dene.</p>
<form id="askF"><label for="askQ" class="tip" style="display:block;margin:0 0 4px">Sorun</label>
<textarea id="askQ" maxlength="1000" placeholder="Örn: Kırmızı süresini 3-9 s yapmak için neyi değiştiririm?"></textarea>
<div class="askrow"><span id="askN">0 / 1000</span><button type="submit" id="askB">Sor</button></div></form>
<div id="askLog" aria-live="polite"></div>`;
    box.hidden = false;
    const f = box.querySelector('#askF'), q = box.querySelector('#askQ'), b = box.querySelector('#askB'), n = box.querySelector('#askN'), log = box.querySelector('#askLog');
    const hist = [];
    q.addEventListener('input', () => { n.textContent = `${q.value.length} / 1000`; });
    q.addEventListener('keydown', e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) f.requestSubmit(); });
    f.addEventListener('submit', async e => {
      e.preventDefault();
      const text = q.value.trim(); if (!text || b.disabled) return;
      const item = document.createElement('div'); item.className = 'qa';
      const qd = document.createElement('div'); qd.className = 'q'; qd.textContent = text;
      const ad = document.createElement('div'); ad.className = 'a'; ad.innerHTML = '<p class="wait">Düşünüyor…</p>';
      item.append(qd, ad); log.prepend(item);
      b.disabled = true; q.value = ''; n.textContent = '0 / 1000';
      try {
        const proj = typeof window.askProject === 'function' ? window.askProject() : null;
        const r = await fetch('/api/ask', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ question: text, project: proj, board: typeof window.askBoard === 'function' ? window.askBoard() : '30', history: hist.slice(-4) }) });
        const j = await r.json().catch(() => ({}));
        if (!r.ok || !j.answer) throw new Error(j.error || 'Cevap alınamadı.');
        render(ad, j.answer);
        hist.push({ q: text, a: j.answer });
      } catch (err) {
        ad.innerHTML = ''; const p = document.createElement('p'); p.className = 'err'; p.textContent = err.message; ad.appendChild(p);
      } finally { b.disabled = false; }
    });
  }

  // Cevabı güvenli biçimde göster: metin textContent, ``` blokları kod kutusu
  function render(el, text) {
    el.innerHTML = '';
    text.split(/```/).forEach((part, i) => {
      if (i % 2 === 1) {
        const code = part.replace(/^[a-zA-Z+]*\n/, '');
        const pre = document.createElement('pre'); pre.textContent = code;
        const c = document.createElement('button'); c.type = 'button'; c.className = 'cp2'; c.textContent = 'Kopyala';
        c.addEventListener('click', () => { try { navigator.clipboard.writeText(code).then(() => { c.textContent = 'Kopyalandı'; setTimeout(() => c.textContent = 'Kopyala', 1400); }, () => { c.textContent = 'Kopyalanamadı'; }); } catch (e) { c.textContent = 'Kopyalanamadı'; } });
        pre.appendChild(c); el.appendChild(pre);
      } else if (part.trim()) {
        part.trim().split(/\n{2,}/).forEach(par => { const p = document.createElement('p'); p.textContent = par.replace(/\*\*(.+?)\*\*/g, '$1'); el.appendChild(p); });
      }
    });
  }
}
