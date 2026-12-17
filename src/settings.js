// ဆက်တင် screen — ငွေပေးချေပုံ (payment types) + ဆိုင်ကယ် မော်ဒယ်များ၊ Loyverse ပုံစံ list + form
// ဒီစက်ရဲ့ localStorage ထဲမှာပဲ သိမ်းတယ် (Supabase table မလို)
const DEF_MODELS = ['Click 125i', 'Wave 110i', 'Scoopy i', 'PCX 160', 'Zoomer-X', 'Fino'];
const TXT = {
  my: { tabSettings: 'ဆက်တင်', stPay: 'ငွေပေးချေပုံ', stModel: 'ဆိုင်ကယ် မော်ဒယ်', stAddPay: 'ငွေပေးချေပုံ ထည့်ရန်', stAddModel: 'မော်ဒယ် ထည့်ရန်',
    stEditPay: 'ငွေပေးချေပုံ ပြင်ရန်', stEditModel: 'မော်ဒယ် ပြင်ရန်', stName: 'အမည်', stSave: 'သိမ်းမည်', stDefault: 'မူလ', stDup: 'ဒီအမည် ရှိပြီးသား', stNeed: 'အမည် ရိုက်ပါ', stSaved: 'သိမ်းပြီး', stDelSel: 'ဖျက်မည်', stNone: 'မရှိသေးပါ', stSel: 'ရွေးထား', stSys: 'စနစ် ဆက်တင်များ' },
  th: { tabSettings: 'ตั้งค่า', stPay: 'วิธีชำระเงิน', stModel: 'รุ่นรถ', stAddPay: 'เพิ่มวิธีชำระเงิน', stAddModel: 'เพิ่มรุ่นรถ',
    stEditPay: 'แก้ไขวิธีชำระเงิน', stEditModel: 'แก้ไขรุ่นรถ', stName: 'ชื่อ', stSave: 'บันทึก', stDefault: 'ค่าเริ่มต้น', stDup: 'มีชื่อนี้แล้ว', stNeed: 'ใส่ชื่อ', stSaved: 'บันทึกแล้ว', stDelSel: 'ลบ', stNone: 'ยังไม่มี', stSel: 'เลือกแล้ว', stSys: 'ตั้งค่าระบบ' },
};
export function initSettings(c) {
  const { S, I18N, $, esc, t, toast, key } = c;
  const staffUI = c.staffUI || (() => {});
  Object.assign(I18N.my, TXT.my); Object.assign(I18N.th, TXT.th);
  Object.assign(I18N.my, {
    prTitle: 'ဆိုင်အချက်အလက်', prName: 'ဆိုင်အမည်', prLogo: 'လိုဂို', prPick: 'ပုံရွေးမည်', prRemove: 'ဖြုတ်မည်', prPaper: 'စက္ကန့်/စက္ကူ အကျယ်', prAuto: 'ရောင်းပြီးတာနဲ့ ဘောင်ချာ အလိုအလျောက် ထုတ်မည်',
    prConn: 'Bluetooth ပရင်တာ ချိတ်မည်', prDisc: 'ဖြုတ်မည်', prTest: 'စမ်းပရင့်', prNone: 'မချိတ်ရသေးပါ', prOn: 'ချိတ်ထားတယ်', prPrinter: 'ဘောင်ချာ ပရင်တာ',
    prNoBt: 'ဒီ browser က Bluetooth မပံ့ပိုးပါ — Chrome (ကွန်ပျူတာ/Android) သုံးပါ။ iPhone/iPad မရပါ', prPrint: 'ပရင့်ထုတ်မည်', prDone: 'ပရင့်ထုတ်ပြီး', prFail: 'ပရင့်ထုတ်မရပါ — ပရင်တာဖွင့်ထား/ချိတ်ထားလား စစ်ပါ',
    prPair: 'ပရင်တာ မချိတ်ရသေးပါ — ဆက်တင်မှာ ချိတ်ပါ', prSaved: 'သိမ်းပြီး', prThanks: 'ကျေးဇူးတင်ပါတယ်', prHint: 'Bluetooth ကို ကွန်ပျူတာ/ဖုန်းရဲ့ Bluetooth နဲ့ ပရင်တာ ဖွင့်ထားမှ ချိတ်လို့ရမယ်။ ချိတ်တဲ့ window ပေါ်ရင် ပရင်တာနာမည်ကို ရွေးပါ။', prLocal: 'ဒီစက်မှာပဲ သိမ်းတယ်' });
  Object.assign(I18N.th, {
    prTitle: 'ข้อมูลร้าน', prName: 'ชื่อร้าน', prLogo: 'โลโก้', prPick: 'เลือกรูป', prRemove: 'ลบ', prPaper: 'ความกว้างกระดาษ', prAuto: 'พิมพ์ใบเสร็จอัตโนมัติหลังขาย',
    prConn: 'เชื่อมต่อเครื่องพิมพ์บลูทูธ', prDisc: 'ยกเลิกการเชื่อมต่อ', prTest: 'พิมพ์ทดสอบ', prNone: 'ยังไม่ได้เชื่อมต่อ', prOn: 'เชื่อมต่อแล้ว', prPrinter: 'เครื่องพิมพ์ใบเสร็จ',
    prNoBt: 'เบราว์เซอร์นี้ไม่รองรับบลูทูธ — ใช้ Chrome (คอมพิวเตอร์/Android) ไม่รองรับ iPhone/iPad', prPrint: 'พิมพ์', prDone: 'พิมพ์แล้ว', prFail: 'พิมพ์ไม่สำเร็จ — ตรวจสอบว่าเปิดและเชื่อมต่อเครื่องพิมพ์แล้ว',
    prPair: 'ยังไม่ได้เชื่อมต่อเครื่องพิมพ์ — ไปตั้งค่าเพื่อเชื่อมต่อ', prSaved: 'บันทึกแล้ว', prThanks: 'ขอบคุณที่ใช้บริการ', prHint: 'เปิดบลูทูธของเครื่องและเครื่องพิมพ์ก่อน แล้วเลือกชื่อเครื่องพิมพ์ในหน้าต่างที่ขึ้นมา', prLocal: 'บันทึกในเครื่องนี้เท่านั้น' });
  Object.assign(I18N.my, {
    prPrinters: 'ပရင်တာများ', prRecTitle: 'Receipt Printer (အရောင်းဘောင်ချာ)', prInvTitle: 'Invoice Printer (ပြင်ဆင်ရေးဘောင်ချာ)', prConnType: 'ချိတ်ဆက်ပုံ',
    prModeBt: 'Bluetooth (ESC/POS)', prModeBrowser: 'Browser Print', prModeQz: 'QZ Tray (dialog မပေါ်)', prPaperSize: 'စက္ကူအကျယ်', prPrinterName: 'ပရင်တာအမည်', prNamePh: 'မရိုက်ရင် default ပရင်တာ',
    prHintBrowser: 'Browser ရဲ့ print ပြတင်းပေါ်မှာ ပရင်တာ ရွေးရမယ်။ dialog မပေါ်စေချင်ရင် Chrome ကို --kiosk-printing နဲ့ ဖွင့်ပြီး ပရင်တာကို ကွန်ပျူတာရဲ့ default လုပ်ထားပါ။',
    prHintQz: 'QZ Tray (qz.io) ကို ဒီကွန်ပျူတာမှာ install လုပ်ပြီး ဖွင့်ထားရမယ်။ ပရင်တာအမည်ကို ကွန်ပျူတာထဲက အမည်အတိုင်း ရိုက်ပါ။ ပထမတစ်ခါ QZ က Allow မေးရင် Remember ကို ခြစ်ပါ။',
    prHintIos: 'iPhone: Print နှိပ်ရင် iPhone ရဲ့ print screen ပေါ်မယ်။ "Printer" ကိုနှိပ်ပြီး AirPrint ပါတဲ့ ပရင်တာ (ဥပမာ Epson L3250) ကို ရွေးပါ။ ဖုန်းနဲ့ ပရင်တာ WiFi အတူတူ ချိတ်ထားရမယ်။',
    prHintAnd: 'Android: Print နှိပ်ရင် print screen ပေါ်မယ်၊ ပရင်တာ ရွေးပါ။ မပေါ်ရင် Mopria Print Service (သို့) ပရင်တာအမှတ်တံဆိပ်ရဲ့ print plugin ကို ထည့်ပါ။ ဖုန်းနဲ့ ပရင်တာ WiFi အတူတူ ဖြစ်ရမယ်။',
    prTestInv: 'A4 စမ်းပရင့်', prQzFail: 'QZ Tray နဲ့ ချိတ်မရပါ — QZ Tray ဖွင့်ထားလား၊ ပရင်တာအမည် မှန်လား စစ်ပါ', prA4: 'A4 (တစ်မျိုးတည်း)', prOkBt: 'Bluetooth မရတဲ့ browser မှာ Browser Print ကို သုံးပါ' });
  Object.assign(I18N.th, {
    prPrinters: 'เครื่องพิมพ์', prRecTitle: 'Receipt Printer (ใบเสร็จขาย)', prInvTitle: 'Invoice Printer (ใบเสร็จงานซ่อม)', prConnType: 'วิธีเชื่อมต่อ',
    prModeBt: 'Bluetooth (ESC/POS)', prModeBrowser: 'พิมพ์ผ่านเบราว์เซอร์', prModeQz: 'QZ Tray (ไม่มีหน้าต่างพิมพ์)', prPaperSize: 'ขนาดกระดาษ', prPrinterName: 'ชื่อเครื่องพิมพ์', prNamePh: 'ว่างไว้ = เครื่องพิมพ์เริ่มต้น',
    prHintBrowser: 'เลือกเครื่องพิมพ์ในหน้าต่างพิมพ์ของเบราว์เซอร์ ถ้าไม่ต้องการหน้าต่าง ให้เปิด Chrome ด้วย --kiosk-printing และตั้งเครื่องพิมพ์เป็นค่าเริ่มต้นของเครื่อง',
    prHintQz: 'ติดตั้งและเปิด QZ Tray (qz.io) บนเครื่องนี้ พิมพ์ชื่อเครื่องพิมพ์ตามที่ปรากฏในเครื่อง ครั้งแรก QZ จะถาม Allow ให้ติ๊ก Remember',
    prHintIos: 'iPhone: เมื่อกดพิมพ์ จะมีหน้าจอพิมพ์ของ iPhone ขึ้นมา แตะ "Printer" แล้วเลือกเครื่องพิมพ์ที่รองรับ AirPrint (เช่น Epson L3250) โทรศัพท์และเครื่องพิมพ์ต้องใช้ WiFi เดียวกัน',
    prHintAnd: 'Android: เมื่อกดพิมพ์ จะมีหน้าจอพิมพ์ขึ้นมา ให้เลือกเครื่องพิมพ์ ถ้าไม่เจอให้ติดตั้ง Mopria Print Service (หรือปลั๊กอินพิมพ์ของยี่ห้อเครื่องพิมพ์) โทรศัพท์และเครื่องพิมพ์ต้องใช้ WiFi เดียวกัน',
    prTestInv: 'พิมพ์ทดสอบ A4', prQzFail: 'เชื่อมต่อ QZ Tray ไม่ได้ — ตรวจสอบว่าเปิด QZ Tray และชื่อเครื่องพิมพ์ถูกต้อง', prA4: 'A4 (แบบเดียว)', prOkBt: 'เบราว์เซอร์ที่ไม่รองรับบลูทูธ ให้ใช้พิมพ์ผ่านเบราว์เซอร์' });
  S.payTypes = ['cash']; S.models = DEF_MODELS.slice(); S.shop = { name: '', logo: '', paper: 58, auto: false };
  try {
    const d = JSON.parse(localStorage.getItem(key) || 'null');
    if (d && Array.isArray(d.payTypes) && d.payTypes.length) S.payTypes = d.payTypes;
    if (d && Array.isArray(d.models)) S.models = d.models;
    if (d && d.shop) S.shop = Object.assign(S.shop, d.shop);
  } catch (e) { /* ignore */ }
  if (S.payTypes.indexOf('cash') < 0) S.payTypes.unshift('cash');
  const persist = () => { try { localStorage.setItem(key, JSON.stringify({ payTypes: S.payTypes, models: S.models, shop: S.shop })); } catch (e) { /* ignore */ } };
  const payLabel = (p) => (p === 'cash' ? t('rpPayCash') : p === 'transfer' ? t('rpPayTrans') : p);

  const X = { sec: 'pay', edit: null, sel: {} };   // edit: null = list, '' = new, string = existing name
  const root = $('view-settings');
  root.innerHTML =
    '<div class="st-layout"><aside class="card st-side"><div class="st-sh"><i>⚙</i><div><b data-t="tabSettings"></b><small data-t="stSys"></small></div></div><nav class="st-menu"><button type="button" data-st="shop"></button><button type="button" data-st="pay"></button><button type="button" data-st="model"></button><button type="button" data-st="staff"></button><button type="button" data-st="print"></button></nav></aside><div class="st-main card">' +
    '<div id="st-listwrap"><div id="st-shopwrap" hidden></div><div id="st-staffwrap" hidden></div><div id="st-printwrap" hidden></div><div id="st-lw">' +
    '<div class="ptool"><div class="st-top"><button type="button" class="btn primary" id="st-add"></button></div>' +
    '<div class="selbar" id="st-selbar" hidden><button type="button" class="btn link" id="st-clear" aria-label="Clear">✕</button><b id="st-seln"></b><span class="sp"></span><button type="button" class="btn qa-del" id="st-del"></button></div></div>' +
    '<section class="card listcard"><div class="stl-head"><input type="checkbox" id="st-all" aria-label="All"><span data-t="stName"></span></div><div id="st-rows"></div></section></div></div>' +
    '<div id="st-formwrap" hidden><div class="qa-bar"><button type="button" class="btn link" id="st-back">← <span data-t="back"></span></button></div>' +
    '<form id="st-form" class="card sp-form" autocomplete="off"><h2 id="st-title"></h2><label class="fld"><span data-t="stName"></span><input id="st-n"></label>' +
    '<div class="hint warn" id="st-msg" hidden></div><div class="sp-btns"><button type="button" class="btn qa-del" id="st-del1" hidden></button><span class="sp"></span><button type="submit" class="btn primary" data-t="stSave"></button></div></form></div></div></div>';
  const E = { rows: $('st-rows'), n: $('st-n'), msg: $('st-msg'), all: $('st-all') };
  const list = () => (X.sec === 'pay' ? S.payTypes : S.models);
  const locked = (n) => X.sec === 'pay' && n === 'cash';
  const label = (n) => (X.sec === 'pay' ? payLabel(n) : n);

  function arm(btn, text, fn) {
    if (btn.dataset.armed === '1') { btn.dataset.armed = ''; fn(); return; }
    btn.dataset.armed = '1'; const old = btn.textContent; btn.textContent = t('sure');
    setTimeout(() => { if (btn.isConnected) { btn.dataset.armed = ''; btn.textContent = old; } }, 3000);
  }
  /* ---------- ဆိုင်အချက်အလက် (အမည် + လိုဂို + ပရင်တာ) ---------- */
  function renderShop(wrap) {
    const sh = S.shop, cur = { logo: sh.logo };
    wrap.innerHTML = '<form class="card sp-form" id="sh-form" autocomplete="off"><h2>' + esc(t('prTitle')) + '</h2>' +
      '<label class="fld"><span>' + esc(t('prName')) + '</span><input id="sh-name" maxlength="60" value="' + esc(sh.name) + '" placeholder="' + esc(t('title')) + '"></label>' +
      '<div class="fld"><span>' + esc(t('prLogo')) + '</span><div class="sh-logo"><img id="sh-img" alt="" ' + (cur.logo ? 'src="' + esc(cur.logo) + '"' : 'hidden') + '><button type="button" class="btn" id="sh-pick">' + esc(t('prPick')) + '</button><button type="button" class="btn" id="sh-rm">' + esc(t('prRemove')) + '</button><input type="file" id="sh-file" accept="image/*" hidden></div></div>' +
      '<p class="hint">' + esc(t('prLocal')) + '</p><div class="sp-btns"><span class="sp"></span><button type="submit" class="btn primary">' + esc(t('stSave')) + '</button></div></form>';
    $('sh-pick').addEventListener('click', () => $('sh-file').click());
    $('sh-rm').addEventListener('click', () => { cur.logo = ''; $('sh-img').hidden = true; });
    $('sh-file').addEventListener('change', () => {
      const f = $('sh-file').files[0]; if (!f) return;
      const r = new FileReader();
      r.onload = () => { const im = new Image(); im.onload = () => {
        const k = Math.min(1, 320 / Math.max(im.width, im.height)), cv = document.createElement('canvas'); cv.width = Math.max(1, Math.round(im.width * k)); cv.height = Math.max(1, Math.round(im.height * k));
        cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height); cur.logo = cv.toDataURL('image/png'); const e = $('sh-img'); e.src = cur.logo; e.hidden = false;
      }; im.src = r.result; };
      r.readAsDataURL(f);
    });
    $('sh-form').addEventListener('submit', (e) => {
      e.preventDefault();
      S.shop = Object.assign({}, S.shop, { name: $('sh-name').value.trim(), logo: cur.logo });     // printer settings live in the "ပရင်တာများ" section
      persist(); if (c.onShop) c.onShop(); toast(t('prSaved'));
    });
  }
  /* ---------- ပရင်တာများ: Receipt Printer (58/80mm) + Invoice Printer (A4) ---------- */
  function renderPrint(wrap) {
    const P = c.printer, N = c.print, btOk = !!(P && P.supported()), cf = N.config(), R = cf.receipt, I = cf.invoice;
    const opt = (v, l, on, dis) => '<option value="' + v + '"' + (on ? ' selected' : '') + (dis ? ' disabled' : '') + '>' + esc(l) + '</option>';
    wrap.innerHTML = '<form class="card sp-form" id="pr-form" autocomplete="off"><h2>' + esc(t('prPrinters')) + '</h2>' +
      '<h3 class="sh-h3">' + esc(t('prRecTitle')) + '</h3>' +
      '<label class="fld"><span>' + esc(t('prConnType')) + '</span><select id="pr-rmode">' + opt('bt', t('prModeBt') + (btOk ? '' : ' ✕'), R.mode === 'bt', !btOk) + opt('browser', t('prModeBrowser'), R.mode === 'browser') + opt('qz', t('prModeQz'), R.mode === 'qz') + '</select></label>' +
      (btOk ? '' : '<p class="hint warn">' + esc(t('prNoBt')) + '</p>') +
      '<label class="fld"><span>' + esc(t('prPaperSize')) + '</span><select id="pr-paper">' + opt('58', '58 mm', R.paper === 58) + opt('80', '80 mm', R.paper === 80) + '</select></label>' +
      '<div id="pr-bt" hidden><p class="hint" id="pr-state"></p><div class="sh-btns"><button type="button" class="btn primary" id="pr-conn">' + esc(t('prConn')) + '</button><button type="button" class="btn" id="pr-disc">' + esc(t('prDisc')) + '</button></div><p class="hint">' + esc(t('prHint')) + '</p></div>' +
      '<label class="fld" id="pr-rname-w" hidden><span>' + esc(t('prPrinterName')) + '</span><input id="pr-rname" maxlength="80" value="' + esc(R.name) + '" placeholder="' + esc(t('prNamePh')) + '"></label>' +
      '<p class="hint" id="pr-rhint"></p>' +
      '<label class="sh-chk"><input type="checkbox" id="pr-auto"' + (R.auto ? ' checked' : '') + '> <span>' + esc(t('prAuto')) + '</span></label>' +
      '<div class="sh-btns"><button type="button" class="btn" id="pr-rtest">' + esc(t('prTest')) + '</button></div>' +
      '<h3 class="sh-h3">' + esc(t('prInvTitle')) + '</h3>' +
      '<label class="fld"><span>' + esc(t('prConnType')) + '</span><select id="pr-imode">' + opt('browser', t('prModeBrowser'), I.mode === 'browser') + opt('qz', t('prModeQz'), I.mode === 'qz') + '</select></label>' +
      '<label class="fld"><span>' + esc(t('prPaperSize')) + '</span><input value="' + esc(t('prA4')) + '" disabled></label>' +
      '<label class="fld" id="pr-iname-w" hidden><span>' + esc(t('prPrinterName')) + '</span><input id="pr-iname" maxlength="80" value="' + esc(I.name) + '" placeholder="' + esc(t('prNamePh')) + '"></label>' +
      '<p class="hint" id="pr-ihint"></p>' +
      '<div class="sh-btns"><button type="button" class="btn" id="pr-itest">' + esc(t('prTestInv')) + '</button></div>' +
      '<p class="hint">' + esc(t('prLocal')) + '</p><div class="sp-btns"><span class="sp"></span><button type="submit" class="btn primary">' + esc(t('stSave')) + '</button></div></form>';
    const state = () => { const e = $('pr-state'); if (e) e.textContent = P.ready() ? '● ' + t('prOn') + ': ' + P.status() : '○ ' + t('prNone'); };
    const ua = (navigator.userAgent || '');
    const isIos = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
    const isAnd = /Android/.test(ua);
    const hint = (m) => (m === 'qz' ? t('prHintQz') : m === 'browser' ? (isIos ? t('prHintIos') : isAnd ? t('prHintAnd') : t('prHintBrowser')) : '');
    function sync() {
      const rm = $('pr-rmode').value, im = $('pr-imode').value;
      $('pr-bt').hidden = rm !== 'bt'; $('pr-rname-w').hidden = rm !== 'qz'; $('pr-iname-w').hidden = im !== 'qz';
      $('pr-rhint').textContent = hint(rm); $('pr-ihint').textContent = hint(im);
      $('pr-rhint').hidden = !hint(rm); $('pr-ihint').hidden = !hint(im);
    }
    function apply() {      // write the form into S.shop (kept next to name/logo) and save
      S.shop = Object.assign({}, S.shop, { rmode: $('pr-rmode').value, paper: Number($('pr-paper').value) === 80 ? 80 : 58, rname: $('pr-rname').value.trim(), auto: $('pr-auto').checked, imode: $('pr-imode').value, iname: $('pr-iname').value.trim() });
      persist();
    }
    sync(); if (btOk) { state(); P.onState = state; }
    $('pr-rmode').addEventListener('change', sync); $('pr-imode').addEventListener('change', sync);
    if (btOk) {
      $('pr-conn').addEventListener('click', async () => { try { await P.connect(true); state(); } catch (e) { if (e && e.name !== 'NotFoundError') toast(t('prFail')); } });
      $('pr-disc').addEventListener('click', () => { P.disconnect(); state(); });
    }
    const fail = (e) => { if (e && e.name === 'NotFoundError') return; toast(e && /^qz_/.test(e.message || '') ? t('prQzFail') : t('prFail')); };
    $('pr-rtest').addEventListener('click', async () => { apply(); try { await N.receipt(N.testSale(), true); toast(t('prDone')); } catch (e) { fail(e); } });
    $('pr-itest').addEventListener('click', async () => { apply(); try { await N.invoice(N.testInvoiceHtml()); } catch (e) { fail(e); } });
    $('pr-form').addEventListener('submit', (e) => { e.preventDefault(); apply(); if (c.onShop) c.onShop(); toast(t('prSaved')); });
  }
  function renderList() {
    root.querySelectorAll('[data-st]').forEach((b) => { b.textContent = t(b.dataset.st === 'pay' ? 'stPay' : b.dataset.st === 'model' ? 'stModel' : b.dataset.st === 'shop' ? 'prTitle' : b.dataset.st === 'print' ? 'prPrinters' : 'sfTitle'); b.setAttribute('aria-pressed', String(b.dataset.st === X.sec)); if (b.dataset.st === X.sec) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); });
    const isStaff = X.sec === 'staff', isShop = X.sec === 'shop', isPrint = X.sec === 'print'; $('st-lw').hidden = isStaff || isShop || isPrint; $('st-staffwrap').hidden = !isStaff; $('st-shopwrap').hidden = !isShop; $('st-printwrap').hidden = !isPrint;
    if (isStaff) { staffUI($('st-staffwrap')); return; }
    if (isShop) { renderShop($('st-shopwrap')); return; }
    if (isPrint) { renderPrint($('st-printwrap')); return; }
    $('st-add').textContent = '+ ' + t(X.sec === 'pay' ? 'stAddPay' : 'stAddModel');
    const L = list(); Object.keys(X.sel).forEach((k) => { if (L.indexOf(k) < 0) delete X.sel[k]; });
    E.rows.innerHTML = L.length ? L.map((n) => '<div class="stl-row" data-n="' + esc(n) + '"><input type="checkbox" class="stl-ck"' + (locked(n) ? ' disabled' : X.sel[n] ? ' checked' : '') + ' aria-label="select"><button type="button" class="stl-name">' + esc(label(n)) + (locked(n) ? ' <em>' + esc(t('stDefault')) + '</em>' : '') + '</button></div>').join('')
      : '<p class="hint" style="padding:14px">' + esc(t('stNone')) + '</p>';
    const k = Object.keys(X.sel).length;
    $('st-selbar').hidden = !k; $('st-seln').textContent = k + ' ' + t('stSel'); $('st-del').textContent = t('stDelSel');
    E.all.checked = k > 0 && k === L.filter((n) => !locked(n)).length;
  }
  function showForm(name) {
    X.edit = name; $('st-listwrap').hidden = true; $('st-formwrap').hidden = false; E.msg.hidden = true;
    $('st-title').textContent = t(name === '' ? (X.sec === 'pay' ? 'stAddPay' : 'stAddModel') : (X.sec === 'pay' ? 'stEditPay' : 'stEditModel'));
    E.n.value = name === '' ? '' : label(name); E.n.disabled = name !== '' && locked(name);
    $('st-del1').hidden = name === '' || locked(name); $('st-del1').textContent = t('del');
    E.n.focus();
  }
  function showList() { X.edit = null; $('st-formwrap').hidden = true; $('st-listwrap').hidden = false; renderList(); }
  function removeNames(names) {
    const L = list(); names.forEach((n) => { const i = L.indexOf(n); if (i >= 0 && !locked(n)) L.splice(i, 1); }); X.sel = {}; persist();
  }
  root.addEventListener('click', (e) => {
    const sec = e.target.closest('[data-st]'); if (sec) { X.sec = sec.dataset.st; X.sel = {}; renderList(); return; }
    const nm = e.target.closest('.stl-name'); if (nm) { showForm(nm.closest('.stl-row').dataset.n); return; }
  });
  root.addEventListener('change', (e) => {
    if (e.target === E.all) { X.sel = {}; if (E.all.checked) list().forEach((n) => { if (!locked(n)) X.sel[n] = 1; }); renderList(); return; }
    if (e.target.classList.contains('stl-ck')) { const n = e.target.closest('.stl-row').dataset.n; if (e.target.checked) X.sel[n] = 1; else delete X.sel[n]; renderList(); }
  });
  $('st-add').addEventListener('click', () => showForm(''));
  $('st-back').addEventListener('click', showList);
  $('st-clear').addEventListener('click', () => { X.sel = {}; renderList(); });
  $('st-del').addEventListener('click', (e) => arm(e.currentTarget, '', () => { removeNames(Object.keys(X.sel)); renderList(); }));
  $('st-del1').addEventListener('click', (e) => arm(e.currentTarget, '', () => { removeNames([X.edit]); showList(); }));
  $('st-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const v = E.n.value.trim(), L = list();
    if (X.edit !== '' && locked(X.edit)) { showList(); return; }
    if (!v) { E.msg.textContent = t('stNeed'); E.msg.hidden = false; return; }
    if (L.some((x) => x.toLowerCase() === v.toLowerCase() && x !== X.edit) || (X.sec === 'pay' && v.toLowerCase() === payLabel('cash').toLowerCase())) { E.msg.textContent = t('stDup'); E.msg.hidden = false; return; }
    if (X.edit === '') L.push(v);
    else {
      const i = L.indexOf(X.edit); L[i] = v;
      if (X.sec === 'pay') { S.repairs.forEach((r) => { if (r.pay === X.edit) r.pay = v; }); S.sales.forEach((r) => { if (r.pay === X.edit) r.pay = v; }); }
      else S.repairs.forEach((r) => { if (r.model === X.edit) r.model = v; });
      if (c.save) c.save();
    }
    persist(); toast(t('stSaved')); showList();
  });
  return { render() { if (X.edit === null) renderList(); }, payLabel };
}