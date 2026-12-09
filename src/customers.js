// ဖောက်သည် (Customers) screen — Loyverse style list + form. main.js ကနေ initCustomers({...}) နဲ့ ချိတ်သုံးတယ်။
// (spName/spPhone… စာသား key တွေကို suppliers.js ကနေ I18N ထဲ ထည့်ပေးပြီးသား — initSuppliers ပြီးမှ ခေါ်ပါ)
const TXT = {
  my: { tabCustomers: 'ဖောက်သည်', cuAdd: 'ဖောက်သည် ထည့်ရန်', cuEdit: 'ဖောက်သည် ပြင်ရန်', cuNone: 'ဖောက်သည် မရှိသေးပါ', cuSearch: 'ဖောက်သည် ရှာရန်…', cuBuys: 'ပြင်ဆင်မှု', cuTotal: 'သုံးငွေ စုစုပေါင်း' },
  th: { tabCustomers: 'ลูกค้า', cuAdd: 'เพิ่มลูกค้า', cuEdit: 'แก้ไขลูกค้า', cuNone: 'ยังไม่มีลูกค้า', cuSearch: 'ค้นหาลูกค้า…', cuBuys: 'งานซ่อม', cuTotal: 'ยอดใช้จ่ายรวม' },
};

export function initCustomers(c) {
  const { S, I18N, $, esc, money, t, save, toast } = c;
  Object.assign(I18N.my, TXT.my); Object.assign(I18N.th, TXT.th);
  Object.assign(I18N.my, TXT.my); Object.assign(I18N.th, TXT.th);
  const X = { edit: '', open: false, sel: {}, q: '' };
  const root = $('view-customers');
  root.innerHTML =
    '<div id="cu-listwrap">' +
    '<div class="ptool"><div class="ptool-top" id="cu-top"><button type="button" class="btn primary" id="cu-add">+ <span data-t="cuAdd"></span></button></div>' +
    '<div class="selbar" id="cu-selbar" hidden><button type="button" class="btn link" id="cu-clear" aria-label="Clear">✕</button><b id="cu-seln"></b><span class="sp"></span><button type="button" class="btn qa-del" id="cu-del"></button></div>' +
    '<div class="pfilters"><div class="search"><input id="cu-q" type="search" data-tp="cuSearch" autocomplete="off" aria-label="Search"></div></div></div>' +
    '<section class="card listcard spcols"><div class="ihead"><span><input type="checkbox" id="cu-all" aria-label="All"></span><span data-t="spName"></span><span data-t="spPhone"></span><span class="r" data-t="cuBuys"></span><span class="r" data-t="cuTotal"></span></div><div id="cu-rows"></div></section>' +
    '</div>' +
    '<div id="cu-formwrap" hidden>' +
    '<div class="qa-bar"><button type="button" class="btn link" id="cu-back">← <span data-t="back"></span></button></div>' +
    '<form id="cu-form" class="card sp-form" autocomplete="off"><h2 id="cu-title"></h2>' +
    '<label class="fld"><span data-t="spName"></span><input id="cu-n"></label>' +
    '<label class="fld"><span data-t="spEmail"></span><input id="cu-e" type="email" inputmode="email"></label>' +
    '<label class="fld"><span data-t="spPhone"></span><input id="cu-p" inputmode="tel"></label>' +
    '<label class="fld"><span data-t="spAddr"></span><input id="cu-a"></label>' +
    '<label class="fld"><span data-t="spCity"></span><input id="cu-c"></label>' +
    '<label class="fld"><span data-t="spNote"></span><input id="cu-o"></label>' +
    '<div class="hint warn" id="cu-msg" hidden></div>' +
    '<div class="sp-btns"><button type="button" class="btn qa-del" id="cu-del1" hidden></button><span class="sp"></span><button type="submit" class="btn primary" id="cu-save"></button></div>' +
    '</form></div><button type="button" class="fab" id="cu-fab" aria-label="+" hidden>+</button>';
  const E = { q: $('cu-q'), rows: $('cu-rows'), n: $('cu-n'), e: $('cu-e'), p: $('cu-p'), a: $('cu-a'), c: $('cu-c'), o: $('cu-o'), msg: $('cu-msg') };

  function stats() {   // ဖောက်သည်အလိုက် ပြီးစီးတဲ့ ပြင်ဆင်ရေး ဘောင်ချာ အရေအတွက်/ငွေ
    const m = {};
    S.repairs.forEach((r) => { if (r.void || r.status !== 'done' || !r.cust) return; const k = r.cust.trim().toLowerCase(); const s = m[k] || (m[k] = { n: 0, total: 0 }); s.n++; s.total += r.total; });
    return m;
  }
  function arm(btn, label, fn) {
    if (btn.dataset.armed !== '1') {
      btn.dataset.armed = '1'; btn.textContent = t('sure');
      setTimeout(() => { if (btn.isConnected && btn.dataset.armed === '1') { btn.dataset.armed = ''; btn.textContent = label(); } }, 3000);
      return;
    }
    btn.dataset.armed = ''; fn();
  }
  function renderList() {
    const st = stats(), q = X.q.trim().toLowerCase();
    X.sel = Object.keys(X.sel).filter((id) => S.customers.some((s) => s.id === id)).reduce((o, id) => { o[id] = true; return o; }, {});
    const list = S.customers.filter((s) => !q || (s.name + ' ' + s.phone + ' ' + s.email).toLowerCase().indexOf(q) >= 0).sort((a, b) => a.name.localeCompare(b.name));
    let h = list.map((s) => {
      const x = st[s.name.trim().toLowerCase()] || { n: 0, total: 0 };
      return '<div class="irow' + (X.sel[s.id] ? ' sel' : '') + '" data-id="' + esc(s.id) + '"><label class="ick"><input type="checkbox" class="sp-sel"' + (X.sel[s.id] ? ' checked' : '') + ' aria-label="' + esc(s.name) + '"></label>' +
        '<div class="i-name"><span class="i-th">' + esc((s.name || '?').trim().charAt(0).toUpperCase()) + '</span><span class="i-nm"><b>' + esc(s.name) + '</b><span class="i-sub">' + esc(s.phone || '') + '</span></span></div>' +
        '<div class="ic-cat">' + esc(s.phone || '—') + '</div><div class="r ic-cost">' + x.n + ' ' + esc(t('spCount')) + '</div><div class="r i-price">' + esc(money(x.total)) + '</div></div>';
    }).join('');
    if (!list.length) h = '<div class="empty">' + esc(t('cuNone')) + '</div>';
    E.rows.innerHTML = h; updateSel();
  }
  function updateSel() {
    const n = Object.keys(X.sel).length;
    $('cu-top').hidden = n > 0; $('cu-selbar').hidden = !n; $('cu-seln').textContent = n + ' ' + t('pSel');
    const rows = E.rows.querySelectorAll('.irow');
    $('cu-all').checked = n > 0 && rows.length > 0 && Array.prototype.every.call(rows, (r) => !!X.sel[r.dataset.id]);
    const d = $('cu-del'); d.dataset.armed = ''; d.textContent = t('del');
  }
  function openForm(id) {
    const s = id ? S.customers.find((x) => x.id === id) : null;
    X.edit = s ? s.id : ''; X.open = true;
    E.n.value = s ? s.name : ''; E.e.value = s ? s.email : ''; E.p.value = s ? s.phone : ''; E.a.value = s ? s.address : ''; E.c.value = s ? s.city : ''; E.o.value = s ? s.note : '';
    E.msg.hidden = true; syncForm(); $('cu-listwrap').hidden = true; $('cu-formwrap').hidden = false; $('cu-fab').hidden = true;
    window.scrollTo(0, 0);
    if (window.matchMedia && window.matchMedia('(pointer: fine)').matches) E.n.focus();
  }
  function closeForm() { X.open = false; X.edit = ''; $('cu-formwrap').hidden = true; $('cu-listwrap').hidden = false; $('cu-fab').hidden = false; renderList(); }
  function syncForm() {
    $('cu-title').textContent = t(X.edit ? 'cuEdit' : 'cuAdd');
    $('cu-save').textContent = t('pSave');
    const d = $('cu-del1'); d.hidden = !X.edit; d.dataset.armed = ''; d.textContent = t('del');
  }
  function submit(e) {
    e.preventDefault();
    const name = E.n.value.trim();
    const bad = (m) => { E.msg.textContent = t(m); E.msg.hidden = false; };
    if (!name) return bad('spNeedName');
    if (S.customers.some((s) => s.id !== X.edit && s.name.toLowerCase() === name.toLowerCase())) return bad('spDup');
    const data = { name, email: E.e.value.trim(), phone: E.p.value.trim(), address: E.a.value.trim(), city: E.c.value.trim(), note: E.o.value.trim() };
    if (X.edit) {
      const s = S.customers.find((x) => x.id === X.edit);
      if (s) {
        if (s.name !== name) S.repairs.forEach((r) => { if (r.cust === s.name) r.cust = name; });   // ပြင်ဆင်ရေး ဘောင်ချာတွေနဲ့ ချိတ်ထားတာ မပြတ်အောင်
        Object.assign(s, data);
      }
    } else S.customers.push(Object.assign({ id: 'c' + Date.now() }, data));
    save(); toast(t('spSaved') + ': ' + name); closeForm();
  }
  function render() { if (!X.open) { $('cu-fab').hidden = false; renderList(); } else $('cu-fab').hidden = true; }

  $('cu-add').addEventListener('click', () => openForm(''));
  $('cu-fab').addEventListener('click', () => openForm(''));
  $('cu-back').addEventListener('click', closeForm);
  $('cu-form').addEventListener('submit', submit);
  E.q.addEventListener('input', () => { X.q = E.q.value; renderList(); });
  E.rows.addEventListener('change', (e) => {
    if (!e.target.classList.contains('sp-sel')) return;
    const row = e.target.closest('.irow');
    if (e.target.checked) X.sel[row.dataset.id] = true; else delete X.sel[row.dataset.id];
    row.classList.toggle('sel', e.target.checked); updateSel();
  });
  $('cu-all').addEventListener('change', (e) => {
    Array.prototype.forEach.call(E.rows.querySelectorAll('.irow'), (r) => {
      if (e.target.checked) X.sel[r.dataset.id] = true; else delete X.sel[r.dataset.id];
      r.classList.toggle('sel', e.target.checked); r.querySelector('.sp-sel').checked = e.target.checked;
    });
    updateSel();
  });
  E.rows.addEventListener('click', (e) => {
    if (e.target.closest('.ick')) return;
    const row = e.target.closest('.irow'); if (row) openForm(row.dataset.id);
  });
  $('cu-clear').addEventListener('click', () => { X.sel = {}; renderList(); });
  $('cu-del').addEventListener('click', () => {
    const btn = $('cu-del'); if (!Object.keys(X.sel).length) return;
    arm(btn, () => t('del'), () => { const n = Object.keys(X.sel).length; S.customers = S.customers.filter((s) => !X.sel[s.id]); X.sel = {}; save(); renderList(); toast(t('deleted') + ': ' + n); });
  });
  $('cu-del1').addEventListener('click', () => {
    const btn = $('cu-del1'), s = S.customers.find((x) => x.id === X.edit); if (!s) return;
    arm(btn, () => t('del'), () => { S.customers = S.customers.filter((x) => x.id !== s.id); save(); toast(t('deleted') + ': ' + s.name); closeForm(); });
  });
  return { render, reset: () => { X.open = false; X.edit = ''; $('cu-formwrap').hidden = true; $('cu-listwrap').hidden = false; } };
}