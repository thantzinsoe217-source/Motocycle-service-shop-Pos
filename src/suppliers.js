// Supplier (ရောင်းချသူ) screen — Loyverse style list + form. main.js ကနေ initSuppliers({...}) နဲ့ ချိတ်သုံးတယ်။
const TXT = {
  my: {
    tabPurchaseGroup: 'အဝယ်', qOrder: 'အဝယ်စာရင်း', qSup: 'Supplier', spAdd: 'Supplier ထည့်ရန်', spName: 'အမည်', spPhone: 'ဖုန်း', spEmail: 'Email',
    spAddr: 'လိပ်စာ', spCity: 'မြို့', spNote: 'မှတ်ချက်', spBuys: 'အဝယ်', spTotal: 'ဝယ်ငွေ စုစုပေါင်း', spSaved: 'သိမ်းပြီး', spNeedName: 'အမည် ထည့်ပါ',
    spDup: 'ဒီအမည် ရှိပြီးသား', spEdit: 'Supplier ပြင်ရန်', spNone: 'Supplier မရှိသေးပါ', spCount: 'ကြိမ်', spSearch: 'Supplier ရှာရန်…',
  },
  th: {
    tabPurchaseGroup: 'ซื้อเข้า', qOrder: 'รายการซื้อเข้า', qSup: 'ซัพพลายเออร์', spAdd: 'เพิ่มซัพพลายเออร์', spName: 'ชื่อ', spPhone: 'โทรศัพท์', spEmail: 'อีเมล',
    spAddr: 'ที่อยู่', spCity: 'เมือง', spNote: 'หมายเหตุ', spBuys: 'ซื้อเข้า', spTotal: 'ยอดซื้อรวม', spSaved: 'บันทึกแล้ว', spNeedName: 'กรุณาใส่ชื่อ',
    spDup: 'มีชื่อนี้อยู่แล้ว', spEdit: 'แก้ไขซัพพลายเออร์', spNone: 'ยังไม่มีซัพพลายเออร์', spCount: 'ครั้ง', spSearch: 'ค้นหาซัพพลายเออร์…',
  },
};

export function initSuppliers(c) {
  const { S, I18N, $, esc, money, t, save, toast } = c;
  Object.assign(I18N.my, TXT.my); Object.assign(I18N.th, TXT.th);
  const X = { edit: '', open: false, sel: {}, q: '' };
  const root = $('view-suppliers');
  root.innerHTML =
    '<div id="sp-listwrap">' +
    '<div class="ptool"><div class="ptool-top" id="sp-top"><button type="button" class="btn primary" id="sp-add">+ <span data-t="spAdd"></span></button></div>' +
    '<div class="selbar" id="sp-selbar" hidden><button type="button" class="btn link" id="sp-clear" aria-label="Clear">✕</button><b id="sp-seln"></b><span class="sp"></span><button type="button" class="btn qa-del" id="sp-del"></button></div>' +
    '<div class="pfilters"><div class="search"><input id="sp-q" type="search" data-tp="spSearch" autocomplete="off" aria-label="Search"></div></div></div>' +
    '<section class="card listcard spcols"><div class="ihead"><span><input type="checkbox" id="sp-all" aria-label="All"></span><span data-t="spName"></span><span data-t="spPhone"></span><span class="r" data-t="spBuys"></span><span class="r" data-t="spTotal"></span></div><div id="sp-rows"></div></section>' +
    '</div>' +
    '<div id="sp-formwrap" hidden>' +
    '<div class="qa-bar"><button type="button" class="btn link" id="sp-back">← <span data-t="back"></span></button></div>' +
    '<form id="sp-form" class="card sp-form" autocomplete="off"><h2 id="sp-title"></h2>' +
    '<label class="fld"><span data-t="spName"></span><input id="sp-n"></label>' +
    '<label class="fld"><span data-t="spEmail"></span><input id="sp-e" type="email" inputmode="email"></label>' +
    '<label class="fld"><span data-t="spPhone"></span><input id="sp-p" inputmode="tel"></label>' +
    '<label class="fld"><span data-t="spAddr"></span><input id="sp-a"></label>' +
    '<label class="fld"><span data-t="spCity"></span><input id="sp-c"></label>' +
    '<label class="fld"><span data-t="spNote"></span><input id="sp-o"></label>' +
    '<div class="hint warn" id="sp-msg" hidden></div>' +
    '<div class="sp-btns"><button type="button" class="btn qa-del" id="sp-del1" hidden></button><span class="sp"></span><button type="submit" class="btn primary" id="sp-save"></button></div>' +
    '</form></div><button type="button" class="fab" id="sp-fab" aria-label="+" hidden>+</button>';
  const E = { q: $('sp-q'), rows: $('sp-rows'), n: $('sp-n'), e: $('sp-e'), p: $('sp-p'), a: $('sp-a'), c: $('sp-c'), o: $('sp-o'), msg: $('sp-msg') };

  function stats() {
    const m = {};
    S.purchases.forEach((b) => { if (b.void || !b.sup) return; const s = m[b.sup] || (m[b.sup] = { n: 0, total: 0 }); s.n++; s.total += b.total; });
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
    X.sel = Object.keys(X.sel).filter((id) => S.suppliers.some((s) => s.id === id)).reduce((o, id) => { o[id] = true; return o; }, {});
    const list = S.suppliers.filter((s) => !q || (s.name + ' ' + s.phone + ' ' + s.email).toLowerCase().indexOf(q) >= 0).sort((a, b) => a.name.localeCompare(b.name));
    let h = list.map((s) => {
      const x = st[s.name] || { n: 0, total: 0 };
      return '<div class="irow' + (X.sel[s.id] ? ' sel' : '') + '" data-id="' + esc(s.id) + '"><label class="ick"><input type="checkbox" class="sp-sel"' + (X.sel[s.id] ? ' checked' : '') + ' aria-label="' + esc(s.name) + '"></label>' +
        '<div class="i-name"><span class="i-th">' + esc((s.name || '?').trim().charAt(0).toUpperCase()) + '</span><span class="i-nm"><b>' + esc(s.name) + '</b><span class="i-sub">' + esc(s.phone || '') + '</span></span></div>' +
        '<div class="ic-cat">' + esc(s.phone || '—') + '</div><div class="r ic-cost">' + x.n + ' ' + esc(t('spCount')) + '</div><div class="r i-price">' + esc(money(x.total)) + '</div></div>';
    }).join('');
    if (!list.length) h = '<div class="empty">' + esc(t('spNone')) + '</div>';
    E.rows.innerHTML = h; updateSel();
  }
  function updateSel() {
    const n = Object.keys(X.sel).length;
    $('sp-top').hidden = n > 0; $('sp-selbar').hidden = !n; $('sp-seln').textContent = n + ' ' + t('pSel');
    const rows = E.rows.querySelectorAll('.irow');
    $('sp-all').checked = n > 0 && rows.length > 0 && Array.prototype.every.call(rows, (r) => !!X.sel[r.dataset.id]);
    const d = $('sp-del'); d.dataset.armed = ''; d.textContent = t('del');
  }
  function openForm(id) {
    const s = id ? S.suppliers.find((x) => x.id === id) : null;
    X.edit = s ? s.id : ''; X.open = true;
    E.n.value = s ? s.name : ''; E.e.value = s ? s.email : ''; E.p.value = s ? s.phone : ''; E.a.value = s ? s.address : ''; E.c.value = s ? s.city : ''; E.o.value = s ? s.note : '';
    E.msg.hidden = true; syncForm(); $('sp-listwrap').hidden = true; $('sp-formwrap').hidden = false; $('sp-fab').hidden = true;
    window.scrollTo(0, 0);
    if (window.matchMedia && window.matchMedia('(pointer: fine)').matches) E.n.focus();
  }
  function closeForm() { X.open = false; X.edit = ''; $('sp-formwrap').hidden = true; $('sp-listwrap').hidden = false; $('sp-fab').hidden = false; renderList(); }
  function syncForm() {
    $('sp-title').textContent = t(X.edit ? 'spEdit' : 'spAdd');
    $('sp-save').textContent = t('pSave');
    const d = $('sp-del1'); d.hidden = !X.edit; d.dataset.armed = ''; d.textContent = t('del');
  }
  function submit(e) {
    e.preventDefault();
    const name = E.n.value.trim();
    const bad = (m) => { E.msg.textContent = t(m); E.msg.hidden = false; };
    if (!name) return bad('spNeedName');
    if (S.suppliers.some((s) => s.id !== X.edit && s.name.toLowerCase() === name.toLowerCase())) return bad('spDup');
    const data = { name, email: E.e.value.trim(), phone: E.p.value.trim(), address: E.a.value.trim(), city: E.c.value.trim(), note: E.o.value.trim() };
    if (X.edit) {
      const s = S.suppliers.find((x) => x.id === X.edit);
      if (s) {
        if (s.name !== name) S.purchases.forEach((b) => { if (b.sup === s.name) b.sup = name; });   // အဝယ်ဘောင်ချာတွေနဲ့ ချိတ်ထားတာ မပြတ်အောင်
        Object.assign(s, data);
      }
    } else S.suppliers.push(Object.assign({ id: 's' + Date.now() }, data));
    save(); toast(t('spSaved') + ': ' + name); closeForm();
  }
  function render() { if (!X.open) { $('sp-fab').hidden = false; renderList(); } else $('sp-fab').hidden = true; }

  $('sp-add').addEventListener('click', () => openForm(''));
  $('sp-fab').addEventListener('click', () => openForm(''));
  $('sp-back').addEventListener('click', closeForm);
  $('sp-form').addEventListener('submit', submit);
  E.q.addEventListener('input', () => { X.q = E.q.value; renderList(); });
  E.rows.addEventListener('change', (e) => {
    if (!e.target.classList.contains('sp-sel')) return;
    const row = e.target.closest('.irow');
    if (e.target.checked) X.sel[row.dataset.id] = true; else delete X.sel[row.dataset.id];
    row.classList.toggle('sel', e.target.checked); updateSel();
  });
  $('sp-all').addEventListener('change', (e) => {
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
  $('sp-clear').addEventListener('click', () => { X.sel = {}; renderList(); });
  $('sp-del').addEventListener('click', () => {
    const btn = $('sp-del'); if (!Object.keys(X.sel).length) return;
    arm(btn, () => t('del'), () => { const n = Object.keys(X.sel).length; S.suppliers = S.suppliers.filter((s) => !X.sel[s.id]); X.sel = {}; save(); renderList(); toast(t('deleted') + ': ' + n); });
  });
  $('sp-del1').addEventListener('click', () => {
    const btn = $('sp-del1'), s = S.suppliers.find((x) => x.id === X.edit); if (!s) return;
    arm(btn, () => t('del'), () => { S.suppliers = S.suppliers.filter((x) => x.id !== s.id); save(); toast(t('deleted') + ': ' + s.name); closeForm(); });
  });
  return { render, reset: () => { X.open = false; X.edit = ''; $('sp-formwrap').hidden = true; $('sp-listwrap').hidden = false; } };
}