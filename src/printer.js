// Bluetooth (BLE) receipt printer — draws the receipt as a picture (so Myanmar / Thai print correctly) and sends it as ESC/POS raster.
// Works in Chrome / Edge (Windows, Mac, Android). Not iPhone/iPad. Printer must be a Bluetooth-LE one (most cheap 58mm/80mm "BLE" printers).
const SERVICES = [0x18f0, 0xff00, 0xffe0, 0xfee7, 0xae30, 0xffb0, '49535343-fe7d-4ae5-8fa9-9fafd205e455', 'e7810a71-73ae-499d-8c15-faa9aef0c3f2', '0000ff00-0000-1000-8000-00805f9b34fb'];
const FONT = '"Noto Sans Myanmar","Myanmar Text","Noto Sans Thai","Inter",system-ui,sans-serif';
const NAME_KEY = 'shop_printer_name';

export function initPrinter(c) {
  const { S, t, money, fmt, lineTotal, dmy, hm, payLbl } = c;
  let dev = null, chr = null, busy = false;
  const api = {};
  const supported = () => typeof navigator !== 'undefined' && !!navigator.bluetooth;
  const savedName = () => { try { return localStorage.getItem(NAME_KEY) || ''; } catch (e) { return ''; } };
  const ready = () => !!(chr && dev && dev.gatt && dev.gatt.connected);
  const status = () => (ready() ? (dev.name || 'Printer') : '');

  async function findChar(server) {
    const services = await server.getPrimaryServices();
    for (const sv of services) {
      let cs = []; try { cs = await sv.getCharacteristics(); } catch (e) { /* skip */ }
      const w = cs.find((x) => x.properties.writeWithoutResponse) || cs.find((x) => x.properties.write);
      if (w) return w;
    }
    return null;
  }
  async function attach(d) {
    dev = d;
    d.addEventListener('gattserverdisconnected', () => { chr = null; if (api.onState) api.onState(); });
    const server = d.gatt.connected ? d.gatt : await d.gatt.connect();
    chr = await findChar(server);
    if (!chr) throw new Error('no_write_char');
    try { localStorage.setItem(NAME_KEY, d.name || ''); } catch (e) { /* ignore */ }
    if (api.onState) api.onState();
  }
  // gesture = a click is happening now, so the browser may show its "choose printer" window
  async function connect(gesture) {
    if (!supported()) throw new Error('no_bt');
    if (ready()) return;
    if (dev) { try { await attach(dev); return; } catch (e) { /* fall through */ } }
    if (navigator.bluetooth.getDevices) {
      try {
        const list = await navigator.bluetooth.getDevices(), nm = savedName();
        const d = list.find((x) => x.name === nm) || list[0];
        if (d) { await attach(d); return; }
      } catch (e) { /* fall through */ }
    }
    if (!gesture) throw new Error('need_pair');
    const d = await navigator.bluetooth.requestDevice({ acceptAllDevices: true, optionalServices: SERVICES });
    await attach(d);
  }
  function disconnect() { try { if (dev && dev.gatt.connected) dev.gatt.disconnect(); } catch (e) { /* ignore */ } dev = null; chr = null; try { localStorage.removeItem(NAME_KEY); } catch (e) { /* ignore */ } if (api.onState) api.onState(); }

  async function send(bytes) {
    const wr = chr.properties.writeWithoutResponse ? (v) => chr.writeValueWithoutResponse(v) : (v) => chr.writeValue(v);
    for (let i = 0; i < bytes.length; i += 100) { await wr(bytes.slice(i, i + 100)); if (i % 1000 === 0) await new Promise((r) => setTimeout(r, 8)); }
  }

  /* ---------- receipt picture ---------- */
  const W = () => (S.shop && S.shop.paper === 80 ? 576 : 384);
  function wrap(ctx, text, max) {
    const out = []; const seg = typeof Intl !== 'undefined' && Intl.Segmenter ? new Intl.Segmenter(undefined, { granularity: 'grapheme' }) : null;
    String(text).split('\n').forEach((para) => {
      let line = '';
      const push = (piece) => { if (ctx.measureText(line + piece).width <= max || !line) line += piece; else { out.push(line.trimEnd()); line = piece.trimStart(); } };
      para.split(/(\s+)/).forEach((w) => {
        if (ctx.measureText(w).width <= max) { push(w); return; }
        (seg ? Array.from(seg.segment(w), (x) => x.segment) : Array.from(w)).forEach(push);
      });
      out.push(line.trimEnd());
    });
    return out;
  }
  function loadImg(src) { return new Promise((res) => { if (!src) return res(null); const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = src; }); }
  function fsDither(cv) {                                   // photo-like logo -> black/white dots
    const g = cv.getContext('2d'), d = g.getImageData(0, 0, cv.width, cv.height), w = cv.width, h = cv.height, p = d.data, L = new Float32Array(w * h);
    for (let i = 0; i < w * h; i++) { const a = p[i * 4 + 3] / 255; L[i] = (0.299 * p[i * 4] + 0.587 * p[i * 4 + 1] + 0.114 * p[i * 4 + 2]) * a + 255 * (1 - a); }
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = y * w + x, o = L[i], n = o < 140 ? 0 : 255, e = o - n; L[i] = n;
      if (x + 1 < w) L[i + 1] += e * 7 / 16; if (y + 1 < h) { if (x > 0) L[i + w - 1] += e * 3 / 16; L[i + w] += e * 5 / 16; if (x + 1 < w) L[i + w + 1] += e / 16; }
    }
    for (let i = 0; i < w * h; i++) { p[i * 4] = p[i * 4 + 1] = p[i * 4 + 2] = L[i]; p[i * 4 + 3] = 255; }
    g.putImageData(d, 0, 0);
  }
  async function render(s) {
    try { await Promise.all([document.fonts.load('24px "Noto Sans Myanmar"'), document.fonts.load('bold 24px "Noto Sans Myanmar"'), document.fonts.load('24px "Noto Sans Thai"')]); } catch (e) { /* use whatever is there */ }
    const w = W(), pad = 6, fs = w > 400 ? 26 : 23, lh = Math.round(fs * 1.75), inner = w - pad * 2;
    const shop = (S.shop && S.shop.name) || t('title');
    const logo = await loadImg(S.shop && S.shop.logo);
    const cv = document.createElement('canvas'); cv.width = w; cv.height = 3000;
    const g = cv.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, w, cv.height); g.fillStyle = '#000'; g.textBaseline = 'top';
    let y = 8;
    const font = (b, z) => { g.font = (b ? 'bold ' : '') + (z || fs) + 'px ' + FONT; };
    const text = (str, x, yy, al) => { g.textAlign = al || 'left'; g.fillText(str, x, yy); };
    const center = (str, b, z) => { font(b, z); const L = wrap(g, str, inner), zz = z || fs, step = Math.round(zz * 1.75); L.forEach((ln) => { text(ln, w / 2, y, 'center'); y += step; }); };
    const rule = () => { y += 4; g.fillRect(pad, y, inner, 2); y += 10; };
    const row = (a, b, bold) => { font(bold); const bw = g.measureText(b).width, L = wrap(g, a, inner - bw - 10); L.forEach((ln, i) => { text(ln, pad, y, 'left'); if (i === 0) text(b, w - pad, y, 'right'); y += lh; }); };
    if (logo) {
      const mh = 110, mw = Math.round(w * 0.55), k = Math.min(mw / logo.width, mh / logo.height, 1), lw = Math.round(logo.width * k), lhh = Math.round(logo.height * k);
      const lc = document.createElement('canvas'); lc.width = lw; lc.height = lhh; lc.getContext('2d').drawImage(logo, 0, 0, lw, lhh); fsDither(lc);
      g.drawImage(lc, Math.round((w - lw) / 2), y); y += lhh + 8;
    }
    center(shop, true, fs + 5);
    rule();
    font(false); text(t('voucher') + ' ' + s.no, pad, y, 'left'); y += lh;
    text(dmy(s.ts) + ' ' + hm(s.ts), pad, y, 'left'); y += lh;
    if (s.by) { const L = wrap(g, t('issuedBy') + ': ' + s.by, inner); L.forEach((ln) => { text(ln, pad, y, 'left'); y += lh; }); }
    text(payLbl(s.pay || 'cash'), pad, y, 'left'); y += lh;
    if (s.void) center(t('void'), true);
    rule();
    s.lines.forEach((l) => {
      font(false); wrap(g, l.n, inner).forEach((ln) => { text(ln, pad, y, 'left'); y += lh; });
      row(fmt(l.q) + ' × ' + money(l.p), money(lineTotal(l)));
    });
    rule();
    row(t('total'), money(s.total), true);
    if (s.rcv != null) { row(t('received'), money(s.rcv)); row(t('change'), money(Math.max(0, s.rcv - s.total))); }
    rule();
    center(t('prThanks'), false);
    y += 24;
    const out = document.createElement('canvas'); out.width = w; out.height = y; out.getContext('2d').drawImage(cv, 0, 0);
    return out;
  }
  function raster(cv) {                                      // canvas -> ESC/POS "GS v 0" strips (black/white, 1 bit)
    const w = cv.width, h = cv.height, bpr = w / 8, px = cv.getContext('2d').getImageData(0, 0, w, h).data, parts = [];
    for (let y0 = 0; y0 < h; y0 += 96) {
      const rows = Math.min(96, h - y0), buf = new Uint8Array(8 + rows * bpr);
      buf.set([0x1d, 0x76, 0x30, 0x00, bpr & 255, bpr >> 8, rows & 255, rows >> 8]);
      for (let y = 0; y < rows; y++) for (let x = 0; x < w; x++) {
        const i = ((y0 + y) * w + x) * 4;
        if (px[i + 3] > 0 && (px[i] + px[i + 1] + px[i + 2]) / 3 < 160) buf[8 + y * bpr + (x >> 3)] |= 0x80 >> (x & 7);
      }
      parts.push(buf);
    }
    return parts;
  }
  async function print(s, gesture) {
    if (busy) return; busy = true;
    try {
      await connect(gesture !== false);
      const cv = await render(s), parts = raster(cv);
      await send(Uint8Array.of(0x1b, 0x40));
      for (const p of parts) await send(p);
      await send(Uint8Array.of(0x1b, 0x64, 0x04, 0x1d, 0x56, 0x42, 0x00));   // feed + partial cut (ignored if no cutter)
    } finally { busy = false; }
  }
  // a small test slip so the owner can check the printer + paper width
  const testSale = () => ({ no: 'TEST-001', ts: Date.now(), by: '', pay: 'cash', void: false, total: 150, rcv: 200, lines: [{ n: 'စမ်းသပ်ပစ္စည်း Test', q: 2, p: 50 }, { n: 'ဆိုင်ကယ်ဆီ', q: 1, p: 50 }] });
  return Object.assign(api, { supported, ready, status, connect, disconnect, print, render, testSale });
}