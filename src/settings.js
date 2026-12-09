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
  S.payTypes = ['cash']; S.models = DEF_MODELS.slice();
  try {
    const d = JSON.parse(localStorage.getItem(key) || 'null');
    if (d && Array.isArray(d.payTypes) && d.payTypes.length) S.payTypes = d.payTypes;
    if (d && Array.isArray(d.models)) S.models = d.models;
  } catch (e) { /* ignore */ }
  if (S.payTypes.indexOf('cash') < 0) S.payTypes.unshift('cash');
  const persist = () => { try { localStorage.setItem(key, JSON.stringify({ payTypes: S.payTypes, models: S.models })); } catch (e) { /* ignore */ } };
  const payLabel = (p) => (p === 'cash' ? t('rpPayCash') : p === 'transfer' ? t('rpPayTrans') : p);

  const X = { sec: 'pay', edit: null, sel: {} };   // edit: null = list, '' = new, string = existing name
  const root = $('view-settings');
  root.innerHTML =
    '<div class="st-layout"><aside class="card st-side"><div class="st-sh"><i>⚙</i><div><b data-t="tabSettings"></b><small data-t="stSys"></small></div></div><nav class="st-menu"><button type="button" data-st="pay"></button><button type="button" data-st="model"></button><button type="button" data-st="staff"></button></nav></aside><div class="st-main card">' +
    '<div id="st-listwrap"><div id="st-staffwrap" hidden></div><div id="st-lw">' +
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
  function renderList() {
    root.querySelectorAll('[data-st]').forEach((b) => { b.textContent = t(b.dataset.st === 'pay' ? 'stPay' : b.dataset.st === 'model' ? 'stModel' : 'sfTitle'); b.setAttribute('aria-pressed', String(b.dataset.st === X.sec)); if (b.dataset.st === X.sec) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); });
    const isStaff = X.sec === 'staff'; $('st-lw').hidden = isStaff; $('st-staffwrap').hidden = !isStaff;
    if (isStaff) { staffUI($('st-staffwrap')); return; }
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