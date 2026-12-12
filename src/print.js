// Printing in one place: two "printer profiles"
//   receipt  = sales voucher  (58 mm / 80 mm thermal)   -> Bluetooth ESC/POS | Browser print | QZ Tray
//   invoice  = repair bill    (A4)                       -> Browser print | QZ Tray
// The screens (sales / repair) only call  PRN.receipt(sale)  or  PRN.invoice(billHtml)  — they never care how it is sent.
// Settings are stored on S.shop (saved by settings.js in localStorage):
//   rmode ('bt'|'browser'|'qz'), paper (58|80), rname, auto   — receipt profile
//   imode ('browser'|'qz'), iname                             — invoice profile
//
// No print-dialog:
//   * QZ Tray  : install https://qz.io (free), run it, choose mode "QZ Tray" and type the printer name.
//   * Chrome kiosk printing: start Chrome with  --kiosk-printing  and set the printer as the OS default; mode "Browser" then prints directly.
const QZ_SRC = 'https://cdn.jsdelivr.net/npm/qz-tray@2.2.4/qz-tray.js';

export function initPrint(c) {
  const { S, t, esc, money, fmt, lineTotal, dmy, hm, payLbl, bt } = c;

  /* ---------- settings (normalised, with defaults) ---------- */
  function config() {
    const sh = S.shop || {};
    const rmode = ['bt', 'browser', 'qz'].indexOf(sh.rmode) >= 0 ? sh.rmode : (bt && bt.supported() ? 'bt' : 'browser');
    const imode = ['browser', 'qz'].indexOf(sh.imode) >= 0 ? sh.imode : 'browser';
    return {
      receipt: { mode: rmode, paper: sh.paper === 80 ? 80 : 58, name: (sh.rname || '').trim(), auto: !!sh.auto },
      invoice: { mode: imode, paper: 'A4', name: (sh.iname || '').trim() },
    };
  }
  // may a finished sale be printed without the cashier pressing Print?
  function canAuto() { const o = config().receipt; return o.mode === 'bt' ? !!(bt && bt.supported()) : true; }

  /* ---------- driver: browser (window.print) ---------- */
  function pageRule(css) {
    let st = document.getElementById('print-page');
    if (!st) { st = document.createElement('style'); st.id = 'print-page'; document.head.appendChild(st); }
    st.textContent = '@media print{@page{' + css + '}}';
    return st;
  }
  function browserPrint(host, cls, html, page) {
    host.innerHTML = html;
    const st = pageRule(page);
    const off = () => { document.body.classList.remove(cls); window.removeEventListener('afterprint', off); st.textContent = ''; };
    window.addEventListener('afterprint', off);
    document.addEventListener('pointerdown', off, { once: true, capture: true });   // safety: if the print dialog is cancelled
    document.body.classList.add(cls);
    window.print();
  }
  function rcHost() {
    let h = document.getElementById('rc-print');
    if (!h) { h = document.createElement('div'); h.id = 'rc-print'; document.body.appendChild(h); }
    return h;
  }
  function slipHtml(s, paper) {
    const sh = S.shop || {}, shop = sh.name || t('title');
    const row = (a, b, bold) => '<div class="rs-row' + (bold ? ' b' : '') + '"><span>' + esc(a) + '</span><span>' + esc(b) + '</span></div>';
    let h = '<div class="rcp-slip w' + paper + '">';
    if (sh.logo) h += '<img class="rs-logo" alt="" src="' + esc(sh.logo) + '">';
    h += '<div class="rs-shop">' + esc(shop) + '</div><div class="rs-rule"></div>' +
      '<div>' + esc(t('voucher') + ' ' + s.no) + '</div><div>' + esc(dmy(s.ts) + ' ' + hm(s.ts)) + '</div>' +
      (s.by ? '<div>' + esc(t('issuedBy') + ': ' + s.by) + '</div>' : '') + '<div>' + esc(payLbl(s.pay || 'cash')) + '</div>' +
      (s.void ? '<div class="rs-void">' + esc(t('void')) + '</div>' : '') + '<div class="rs-rule"></div>';
    s.lines.forEach((l) => { h += '<div class="rs-n">' + esc(l.n) + '</div>' + row(fmt(l.q) + ' × ' + money(l.p), money(lineTotal(l))); });
    h += '<div class="rs-rule"></div>' + row(t('total'), money(s.total), true);
    if (s.rcv != null) h += row(t('received'), money(s.rcv)) + row(t('change'), money(Math.max(0, s.rcv - s.total)));
    h += '<div class="rs-rule"></div><div class="rs-thx">' + esc(t('prThanks')) + '</div></div>';
    return h;
  }
  async function browserReceipt(s, o) {
    try { if (document.fonts && document.fonts.ready) await document.fonts.ready; } catch (e) { /* ignore */ }
    browserPrint(rcHost(), 'printing-rc', slipHtml(s, o.paper), 'size:' + o.paper + 'mm auto;margin:0');
  }
  async function browserInvoice(html) {
    try { if (document.fonts && document.fonts.ready) await document.fonts.ready; } catch (e) { /* ignore */ }
    browserPrint(document.getElementById('rv-print'), 'printing-rp', html, 'size:A4;margin:10mm');
  }

  /* ---------- driver: QZ Tray (silent printing through the QZ Tray app on this computer) ---------- */
  let qzReady = null;
  function loadQz() {
    if (window.qz) return Promise.resolve(window.qz);
    if (qzReady) return qzReady;
    qzReady = new Promise((res, rej) => {
      const s = document.createElement('script'); s.src = QZ_SRC; s.async = true;
      s.onload = () => (window.qz ? res(window.qz) : rej(new Error('qz_unavailable')));
      s.onerror = () => { qzReady = null; rej(new Error('qz_unavailable')); };
      document.head.appendChild(s);
    });
    return qzReady;
  }
  async function qzConnect() {
    const qz = await loadQz();
    if (qz.security) {                                          // unsigned mode: QZ asks the user to "Allow" once (tick "Remember")
      qz.security.setCertificatePromise((resolve) => resolve());
      qz.security.setSignaturePromise(() => (resolve) => resolve());
    }
    if (!qz.websocket.isActive()) { try { await qz.websocket.connect({ retries: 1, delay: 1 }); } catch (e) { throw new Error('qz_offline'); } }
    return qz;
  }
  async function qzPrinter(qz, name) { return name || (await qz.printers.getDefault()); }
  async function qzReceipt(s, o) {
    const qz = await qzConnect(), cv = await bt.render(s);      // the same picture the Bluetooth printer uses (Myanmar/Thai safe)
    const cfg = qz.configs.create(await qzPrinter(qz, o.name), { units: 'mm', size: { width: o.paper }, margins: 0, scaleContent: true, interpolation: 'nearest-neighbor' });
    await qz.print(cfg, [{ type: 'pixel', format: 'image', flavor: 'base64', data: cv.toDataURL('image/png').split(',')[1] }]);
  }
  // collect the bill's own CSS (top-level rules only, so the phone-size @media rules are left out) so the QZ page looks like the screen
  function billCss() {
    let css = '';
    try {
      Array.prototype.forEach.call(document.styleSheets, (sh) => {
        let rules; try { rules = sh.cssRules; } catch (e) { return; }
        Array.prototype.forEach.call(rules || [], (r) => { if (r.type === 1 && /\.bill|\.bl-/.test(r.selectorText || '')) css += r.cssText; });
      });
    } catch (e) { /* ignore */ }
    const cs = getComputedStyle(document.documentElement);
    const vars = ['--ink', '--muted', '--line', '--surface', '--surface-2', '--accent', '--bad'].map((v) => v + ':' + (cs.getPropertyValue(v) || '#000')).join(';');
    return ':root{' + vars + '}body{margin:0;font-family:"Noto Sans Myanmar","Myanmar Text","Noto Sans Thai",Inter,sans-serif;color:#000}' + css;
  }
  async function qzInvoice(html, o) {
    const qz = await qzConnect();
    const cfg = qz.configs.create(await qzPrinter(qz, o.name), { units: 'mm', size: { width: 210, height: 297 }, margins: 10, scaleContent: true });
    const doc = '<html><head><meta charset="utf-8"><style>' + billCss() + '</style></head><body>' + html + '</body></html>';
    await qz.print(cfg, [{ type: 'pixel', format: 'html', flavor: 'plain', data: doc }]);
  }

  /* ---------- public ---------- */
  function receipt(s, gesture) {                                // s = a sale
    const o = config().receipt;
    if (o.mode === 'bt') return bt.print(s, gesture);
    if (o.mode === 'qz') return qzReceipt(s, o);
    return browserReceipt(s, o);
  }
  function invoice(html) {                                      // html = the repair bill markup
    const o = config().invoice;
    return o.mode === 'qz' ? qzInvoice(html, o) : browserInvoice(html);
  }
  const testSale = () => bt.testSale();
  function testInvoiceHtml() {
    const sh = S.shop || {}, rows = [['1', 'စမ်းသပ်ပစ္စည်း Test', '', '100'], ['2', 'ဆိုင်ကယ်ဆီ', '50', '100']];
    return '<div class="bill"><div class="bl-shop"><b>' + esc(sh.name || t('title')) + '</b><div>A4 test</div></div>' +
      '<table class="bl-tbl"><thead><tr><th class="c">' + esc(t('rpQty')) + '</th><th>' + esc(t('rpDesc')) + '</th><th class="r">' + esc(t('rpUnit')) + '</th><th class="r">' + esc(t('rpAmt')) + '</th></tr></thead><tbody>' +
      rows.map((r) => '<tr><td class="c">' + r[0] + '</td><td>' + esc(r[1]) + '</td><td class="r">' + r[2] + '</td><td class="r">' + r[3] + '</td></tr>').join('') +
      '</tbody></table><div class="bl-tot"><div class="big"><span>' + esc(t('total')) + '</span><b>' + esc(money(200)) + '</b></div></div></div>';
  }
  return { config, canAuto, receipt, invoice, testSale, testInvoiceHtml, slipHtml, qzConnect };
}