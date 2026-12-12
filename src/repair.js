// ပြင်ဆင်ရေး (service) ဘောင်ချာ screen — အင်ဂျင်ကိုင် / ပုံမှန်ပြင် / ပစ္စည်းလဲ
// main.js ကနေ initRepair({...}) နဲ့ ချိတ်သုံးတယ်။ ရှိပြီးသား sales/purchase code ကို မထိဘူး။

// ⚠ ဘီလ်ပေါ်မှာ ပါမယ့် ဆိုင်အချက်အလက် — ဒီနေရာမှာပဲ ပြင်ပါ
const SHOP = {
  name: 's.k motor service',
  addr: '47/31 ต.ศรีปิงเมือง ต.ช้างคลาน อ.เมือง จ.เชียงใหม่ 50100',
  tel: '087-7886675',
};
const MODELS = ['Click 125i', 'Wave 110i', 'Scoopy i', 'PCX 160', 'Zoomer-X', 'Fino'];

const TXT = {
  my: {
    tabRepair: 'ပြင်ဆင်ရေး', rRepair: 'ပြင်ဆင်ရေး ဘောင်ချာ', rpTitle: 'ပြင်ဆင်ရေး ဘောင်ချာ သွင်း',
    rpTabItems: 'ပစ္စည်း', rpTabInfo: 'ဆိုင်ကယ်/ဖောက်သည်', rpTabBill: 'ဘောင်ချာ', rpSearchPhM: 'ပစ္စည်းအမည်/ကုဒ် ရှာပါ…', rpPopular: 'အသုံးများသော ပစ္စည်း',
    rpCust: 'ဖောက်သည်', rpPhone: 'ဖုန်း', rpPlate: 'ကားနံပါတ်', rpModel: 'ဆိုင်ကယ်မော်ဒယ်',
    rpKind: 'အလုပ်အမျိုးအစား', rpKindOverhaul: 'အင်ဂျင်ကိုင်', rpKindService: 'ပုံမှန်ပြင်', rpKindParts: 'ပစ္စည်းလဲရုံ',
    rpWarr: 'အာမခံ', rpWarr0: 'မရှိ', rpWarr6: '၆ လ', rpWarr12: '၁ နှစ်', rpOdo: 'မိုင်/ကီလို', rpWho: 'ပြင်သူ', rpDate: 'ရက်စွဲ', rpAddr: 'လိပ်စာ', rpOutBtn: '＋ အပြင်က ဝယ်', rpOutName: 'ပစ္စည်းအမည် ရိုက်ပါ…', rpAdd: 'ထည့်', rpOpt: 'လျှော့ဈေး / ကြိုထည့်ငွေ / ငွေလက်ခံ ▾', rpPickWarr: 'အာမခံ ရှိမရှိ ရွေးပါ',
    rpSearchPh: 'ပစ္စည်းအမည်/ကုဒ် ရှာပြီး Enter နှိပ်ရင် ထည့်မယ်…',
    rpLaborFee: 'လက်ခ ฿', rpAddOut: '+ အပြင်ကဝယ်', rpLabor: 'လက်ခ', rpOut: 'အပြင်ကဝယ်', rpExact: 'အတိအကျ', rpBillTitle: 'ဘောင်ချာ',
    rpDiscOver: 'လျှော့ဈေးက စုစုပေါင်းထက် များနေတယ်', rpOweConfirm: 'ကျန်ငွေ ရှိတယ် — ထပ်နှိပ်ပါ:', rpNeedPlate: 'အာမခံပါရင် ကားနံပါတ် ထည့်ပါ',
    rpEmpty: 'ပစ္စည်း/လုပ်ခ မထည့်ရသေးပါ', rpSub: 'စုစုပေါင်း (လျှော့ဈေးမတိုင်ခင်)',
    rpDisc: 'လျှော့ဈေး ฿', rpDep: 'ကြိုထည့်ငွေ ฿', rpRcv: 'ရတဲ့ငွေ ฿', rpPay: 'ပေးချေပုံ', rpPayCash: 'ငွေသား', rpPayTrans: 'ငွေလွှဲ',
    rpBalance: 'ကျန်ငွေ', rpChange: 'ပြန်အမ်း', rpNote: 'မှတ်ချက်',
    rpSaveOpen: 'သိမ်းမည်', rpDone: 'ငွေရှင်းမည်', rpNew: 'အသစ်စမယ်', rpEditing: 'ပြင်နေတဲ့ ဘီလ်',
    rpOpenJobs: 'ဆက်လုပ်နေဆဲ အလုပ်များ', rpToday: 'ဒီနေ့ ပြီးတဲ့ ပြင်ဆင်ရေး', rpNoToday: 'ဒီနေ့ ပြီးတဲ့ အလုပ် မရှိသေးဘူး',
    rpSaved: 'သိမ်းပြီး၊ stock နုတ်ပြီး', rpDoneMsg: 'ဘီလ်ထုတ်ပြီး', rpVoidDone: 'ပယ်ဖျက်ပြီး၊ stock ပြန်တိုးပြီး',
    rpNeedLine: 'ပစ္စည်း/လုပ်ခ တစ်ကြောင်းတော့ ထည့်ပါ', rpNeedPrice: 'ဈေး မထည့်ရသေးတဲ့ ကြောင်း ရှိတယ် (အဝါကွက်)',
    rpStockNote: 'သိမ်းတာနဲ့ stock ထိန်းထားတဲ့ ပစ္စည်းတွေကို stock ကနုတ်မယ်၊ ပြန်ပြင်/ပယ်ဖျက်ရင် ပြန်တိုးမယ်။ လုပ်ခနဲ့ အပြင်ပစ္စည်းက stock မထိဘူး',
    rpPrint: 'Print', rpEdit: 'ပြင်မယ်', rpStatusOpen: 'ဆက်လုပ်နေ', rpStatusDone: 'ပြီး',
    rpWarrTill: 'အာမခံကုန်ရက်', rpOver: 'လက်ကျန်ထက် များနေတယ်', rpNoRepairs: 'ပြင်ဆင်ရေး ဘောင်ချာ မရှိသေးဘူး',
    rpQty: 'ပမာဏ', rpDesc: 'အကြောင်းအရာ', rpUnit: 'ဈေး', rpAmt: 'ငွေ', rpSign: 'ငွေလက်ခံသူ', rpCustSign: 'ဖောက်သည်', rpOwed: 'ကျန်ငွေ',
  },
  th: {
    tabRepair: 'งานซ่อม', rRepair: 'ใบเสร็จงานซ่อม', rpTitle: 'บันทึกงานซ่อม',
    rpTabItems: 'อะไหล่', rpTabInfo: 'รถ/ลูกค้า', rpTabBill: 'ใบเสร็จ', rpSearchPhM: 'ค้นหาชื่อ/รหัสอะไหล่…', rpPopular: 'อะไหล่ที่ใช้บ่อย',
    rpCust: 'ชื่อลูกค้า', rpPhone: 'โทรศัพท์', rpPlate: 'ทะเบียนรถ', rpModel: 'รุ่นรถ',
    rpKind: 'ประเภทงาน', rpKindOverhaul: 'ยกเครื่อง', rpKindService: 'ซ่อมทั่วไป', rpKindParts: 'เปลี่ยนอะไหล่',
    rpWarr: 'การรับประกัน', rpWarr0: 'ไม่มี', rpWarr6: '6 เดือน', rpWarr12: '1 ปี', rpOdo: 'เลขไมล์', rpWho: 'ช่างผู้ทำ', rpDate: 'วันที่', rpAddr: 'ที่อยู่', rpOutBtn: '＋ ซื้อนอกร้าน', rpOutName: 'พิมพ์ชื่ออะไหล่…', rpAdd: 'เพิ่ม', rpOpt: 'ส่วนลด / มัดจำ / รับเงิน ▾', rpPickWarr: 'เลือกการรับประกัน',
    rpSearchPh: 'ค้นหาชื่อ/รหัสอะไหล่ แล้วกด Enter เพื่อเพิ่ม…',
    rpLaborFee: 'ค่าแรง ฿', rpAddOut: '+ อะไหล่ซื้อนอกร้าน', rpLabor: 'ค่าแรง', rpOut: 'ซื้อนอกร้าน', rpExact: 'พอดี', rpBillTitle: 'ใบเสร็จ',
    rpDiscOver: 'ส่วนลดมากกว่ายอดรวม', rpOweConfirm: 'ยังค้างชำระ — กดอีกครั้ง:', rpNeedPlate: 'ถ้ามีรับประกัน ใส่ทะเบียนรถ',
    rpEmpty: 'ยังไม่มีรายการอะไหล่/ค่าแรง', rpSub: 'รวมก่อนลด',
    rpDisc: 'ส่วนลด ฿', rpDep: 'มัดจำ ฿', rpRcv: 'รับเงิน ฿', rpPay: 'วิธีชำระ', rpPayCash: 'เงินสด', rpPayTrans: 'เงินโอน',
    rpBalance: 'ค้างชำระ', rpChange: 'เงินทอน', rpNote: 'หมายเหตุ',
    rpSaveOpen: 'บันทึก', rpDone: 'ชำระเงิน', rpNew: 'เริ่มใหม่', rpEditing: 'กำลังแก้ไขบิล',
    rpOpenJobs: 'งานที่ยังทำอยู่', rpToday: 'งานซ่อมที่เสร็จวันนี้', rpNoToday: 'วันนี้ยังไม่มีงานที่เสร็จ',
    rpSaved: 'บันทึกแล้ว ตัดสต็อกแล้ว', rpDoneMsg: 'ออกบิลแล้ว', rpVoidDone: 'ยกเลิกแล้ว คืนสต็อกแล้ว',
    rpNeedLine: 'ใส่อะไหล่/ค่าแรงอย่างน้อย 1 รายการ', rpNeedPrice: 'มีรายการที่ยังไม่ใส่ราคา (ช่องสีเหลือง)',
    rpStockNote: 'เมื่อบันทึก อะไหล่ที่ติดตามสต็อกจะถูกตัดออก ถ้าแก้ไข/ยกเลิกจะคืนสต็อก ค่าแรงและอะไหล่นอกร้านไม่กระทบสต็อก',
    rpPrint: 'พิมพ์', rpEdit: 'แก้ไข', rpStatusOpen: 'กำลังทำ', rpStatusDone: 'เสร็จ',
    rpWarrTill: 'รับประกันถึง', rpOver: 'เกินจำนวนคงเหลือ', rpNoRepairs: 'ยังไม่มีใบเสร็จงานซ่อม',
    rpQty: 'จำนวน', rpDesc: 'รายการ', rpUnit: 'ราคา/หน่วย', rpAmt: 'จำนวนเงิน', rpSign: 'ผู้รับเงิน', rpCustSign: 'ลูกค้า', rpOwed: 'ค้างชำระ',
  },
};

export function initRepair(c) {
  const { S, I18N, $, esc, fmt, money, parseNum, t, byId, save, toast, ymd, hm, dmy, p2 } = c;
  Object.assign(I18N.my, TXT.my);
  Object.assign(I18N.th, TXT.th);
  if (!Array.isArray(S.repairs)) S.repairs = [];

  const payLabel = (p) => (p === 'cash' ? t('rpPayCash') : p === 'transfer' ? t('rpPayTrans') : p);
  const r2 = (n) => Math.round(n * 100) / 100;
  const find = (id) => S.repairs.find((x) => x.id === id) || null;
  const lineAmt = (l) => (l.p == null ? 0 : r2(l.q * l.p));
  const kindLabel = (k) => t(k === 'overhaul' ? 'rpKindOverhaul' : k === 'parts' ? 'rpKindParts' : 'rpKindService');
  const warrLabel = (m) => t(m === 12 ? 'rpWarr12' : m === 6 ? 'rpWarr6' : 'rpWarr0');
  const addMonths = (ts, m) => { const d = new Date(ts); d.setMonth(d.getMonth() + m); return d.getTime(); };

  const blank = () => ({ id: null, cust: '', phone: '', plate: '', model: '', kind: 'service', warr: 0, odo: '', who: '', note: '',
    date: '', addr: '', lines: [], labor: null, disc: null, dep: null, rcv: null, pay: 'cash' });
  let D = blank();   // ဖောင်ထဲမှာ ရေးနေတဲ့ draft
  let cur = null;    // voucher ဖွင့်ထားတဲ့ ဘီလ် (copy / print အတွက်)

  const E = {
    plate: $('rp-plate'), model: $('rp-model'), cust: $('rp-cust'), phone: $('rp-phone'), kind: $('rp-kind'), warr: $('rp-warr'),
    odo: $('rp-odo'), who: $('rp-who'), note: $('rp-note'), q: $('rp-q'), res: $('rp-res'), lines: $('rp-lines'),
    labor: $('rp-labor'), more: $('rp-more'), menu: $('rp-menu'), addOut: $('rp-add-out'), exact: $('rp-exact'),
    sub: $('rp-sub'), subRow: $('rp-sub-row'), disc: $('rp-disc'), dep: $('rp-dep'), rcv: $('rp-rcv'), pay: $('rp-pay'),
    total: $('rp-total'), balRow: $('rp-bal-row'), balLbl: $('rp-bal-lbl'), bal: $('rp-bal'), msg: $('rp-msg'),
    save: $('rp-save'), done: $('rp-done'), fresh: $('rp-new'), editing: $('rp-editing'),
    open: $('rp-open'), openSum: $('rp-open-sum'), hist: $('rp-hist'), histSum: $('rp-hist-sum'),
    date: $('rp-date'), addr: $('rp-addr'), cats: $('rp-cats'), grid: $('rp-grid2'), outbtn: $('rp-outbtn'), outbox: $('rp-outbox'), outname: $('rp-outname'), outadd: $('rp-outadd'),
    kbtn: $('rp-kbtn'), ksum: $('rp-ksum'), kmenu: $('rp-kmenu'), k1: $('rp-k1'), k2: $('rp-k2'),
    models: $('rp-modellist'), last: $('rp-last'), print: $('rv-print'),
  };

  /* ---------- ဖုန်း (< 768px) သီးသန့်: tab ၃ ခု + အောက်ခြေ sticky bar ---------- */
  // desktop (>= 768px) မှာ ဒီအပိုင်းက ဘာမှ မလုပ်ဘူး (CSS ကလည်း tab/bar ကို ဖျောက်ထား)
  const MQ = window.matchMedia ? window.matchMedia('(max-width: 767px)') : null;
  const isMob = () => !!(MQ && MQ.matches);
  const VW = $('view-repair'), SB = { amt: $('rp-sb-amt'), go: $('rp-sb-go') };
  let rpTab = 'items';
  function syncBar() {
    SB.amt.textContent = E.total.textContent;
    SB.go.textContent = E.done.textContent;
    SB.go.disabled = rpTab === 'bill' ? E.done.disabled : false;     // ဘောင်ချာ tab မှာပဲ ငွေရှင်းလို့ရ၊ တခြား tab မှာ ဘောင်ချာ tab ကို ခေါ်သွား
  }
  function setRpTab(n, keepScroll) {
    rpTab = n; VW.dataset.rpTab = n;
    Array.prototype.forEach.call($('rp-tabs').querySelectorAll('[data-rpt]'), (b) => { const on = b.dataset.rpt === n; b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1; });
    syncBar();
    if (!keepScroll && isMob()) window.scrollTo(0, 0);
  }
  function syncPh() { E.q.placeholder = t(isMob() ? 'rpSearchPhM' : 'rpSearchPh'); }
  // အသုံးများတဲ့ ပစ္စည်း = ပြီးခဲ့တဲ့ ဘောင်ချာတွေမှာ အကြိမ်များစွာ ပါခဲ့တာ၊ မလောက်ရင် စာရင်းထဲက ပစ္စည်းတွေနဲ့ ဖြည့်
  function popular() {
    const cnt = {};
    S.repairs.forEach((r) => { if (!r.void) r.lines.forEach((l) => { if (l.pid) cnt[l.pid] = (cnt[l.pid] || 0) + 1; }); });
    const out = [];
    Object.keys(cnt).sort((a, b) => cnt[b] - cnt[a]).forEach((id) => { const p = byId(id); if (p && out.length < 8) out.push(p); });
    if (out.length < 8) S.products.slice().sort((a, b) => a.n.localeCompare(b.n)).forEach((p) => { if (out.length < 8 && out.indexOf(p) < 0) out.push(p); });
    return out;
  }

  /* ---------- totals ---------- */
  const subTotal = () => r2(D.lines.reduce((a, l) => a + lineAmt(l), 0) + (D.labor || 0));
  const grand = () => Math.max(0, r2(subTotal() - (D.disc || 0)));
  const missing = () => D.lines.some((l) => l.p == null);
  const recBalance = (r) => r2(r.total - (r.dep || 0) - (r.rcv || 0));

  /* ---------- stock ↔ ပြင်ဆင်ရေး ---------- */
  // stock ထိန်းထားတဲ့ 'part' လိုင်းတွေကိုပဲ နုတ်/ပြန်တိုး (sales/purchase နဲ့ အတူတူ dec flag သုံး)
  function putBack(lines) {
    lines.forEach((l) => {
      const p = l.pid ? byId(l.pid) : null;
      if (l.dec && p && p.s != null) p.s = r2(p.s + l.q);
      l.dec = false;
    });
  }
  function takeOut(lines) {
    lines.forEach((l) => {
      l.dec = false;
      const p = l.pid ? byId(l.pid) : null;
      if (l.type === 'part' && p && p.t && !p.v && p.s != null) { p.s = r2(p.s - l.q); l.dec = true; }
    });
  }
  function availFor(l, p) {   // ပြင်နေတဲ့ ဘီလ်ထဲမှာ ယခင်နုတ်ထားပြီးသားကိုပါ ပေါင်းတွက်
    let a = p.s;
    const rec = D.id ? find(D.id) : null;
    if (rec) rec.lines.forEach((x) => { if (x.dec && x.pid === l.pid) a += x.q; });
    return a;
  }

  const isoDay = (ts) => { const d = new Date(ts); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const dateTs = (iso, base) => { if (!iso) return base; const d = new Date(base); const p = iso.split('-').map(Number); d.setFullYear(p[0], p[1] - 1, p[2]); return d.getTime(); };

  /* ---------- အလုပ်အမျိုးအစား + အာမခံ (ကားနံပါတ်ဘေးက dropdown) ---------- */
  const KINDS = ['service', 'overhaul', 'parts'];
  function renderKSum() { E.ksum.textContent = kindLabel(D.kind) + (D.warr > 0 ? ' · ' + warrLabel(D.warr) : ''); }
  function closeK() { E.kmenu.hidden = true; E.kbtn.setAttribute('aria-expanded', 'false'); E.k2.hidden = true; E.k1.hidden = false; }
  function openK() {
    E.k1.innerHTML = KINDS.map((k) => '<button type="button" data-k="' + k + '"' + (D.kind === k ? ' class="on"' : '') + '>' + esc(kindLabel(k)) + '</button>').join('');
    E.k1.hidden = false; E.k2.hidden = true; E.kmenu.hidden = false; E.kbtn.setAttribute('aria-expanded', 'true');
  }
  E.kbtn.addEventListener('click', (e) => { e.stopPropagation(); if (E.kmenu.hidden) openK(); else closeK(); });
  E.k1.addEventListener('click', (e) => {
    const b = e.target.closest('[data-k]'); if (!b) return;
    D.kind = b.dataset.k; E.kind.value = D.kind; if (D.kind === 'overhaul' && !D.warr) D.warr = 6;
    E.k2.innerHTML = '<div class="rp-kq">' + esc(t('rpPickWarr')) + '</div>' + [0, 6, 12].map((m) => '<button type="button" data-w="' + m + '"' + (D.warr === m ? ' class="on"' : '') + '>' + esc(warrLabel(m)) + '</button>').join('');
    E.k1.hidden = true; E.k2.hidden = false; renderKSum();
  });
  E.k2.addEventListener('click', (e) => {
    const b = e.target.closest('[data-w]'); if (!b) return;
    D.warr = +b.dataset.w; E.warr.value = String(D.warr); closeK(); renderKSum();
  });
  document.addEventListener('click', (e) => { if (!E.kmenu.hidden && !e.target.closest('.rp-plwrap')) closeK(); });

  /* ---------- ပစ္စည်း အမျိုးအစား ခလုတ် + ပစ္စည်းပုံစံ grid ---------- */
  const ICONS = [[/ยาง|tire|tyre|တာယာ|ရာဘာ/i, '🛞'], [/น้ำมัน|oil|ဆီ/i, '🛢️'], [/แบต|batter|ဘက်ထရီ/i, '🔋'], [/ไฟ|light|lamp|bulb|မီး/i, '💡'],
    [/โซ่|chain|สเตอร์|sprocket|ကွင်း/i, '⛓️'], [/เบรก|brake|ဘရိတ်|ผ้า/i, '🛑'], [/ก๊อก|plug|หัวเทียน|spark|ပလပ်/i, '⚡'], [/กรอง|filter|ဖီလ်တာ/i, '🧽'],
    [/ลูกสูบ|piston|เสื้อสูบ|engine|เครื่อง|အင်ဂျင်/i, '⚙️'], [/กระจก|mirror|ပုံ/i, '🪞']];
  const catIcon = (n) => { for (const [re, ic] of ICONS) if (re.test(n)) return ic; return '🔧'; };
  const catName = (n) => (c.catLabel ? c.catLabel(n) : n);
  let selCat = null;
  function renderCats() {
    if (selCat && S.cats.indexOf(selCat) < 0) selCat = null;
    E.cats.innerHTML = S.cats.map((n) => '<button type="button" class="rpc" data-c="' + esc(n) + '" aria-pressed="' + (selCat === n) + '">' + esc(catName(n)) + '</button>').join('');
    renderGrid();
  }
  function renderGrid() {
    if (!selCat) { E.grid.hidden = true; E.grid.innerHTML = ''; return; }
    const rows = S.products.filter((p) => p.c === selCat).sort((a, b) => a.n.localeCompare(b.n));
    E.grid.innerHTML = rows.length ? rows.map((p) => '<button type="button" data-id="' + esc(p.id) + '"><span>' + esc(p.n) + '</span><small>' + (p.p != null ? esc(money(p.p)) : '') +
      (p.t && !p.v && p.s != null ? ' · ' + esc(fmt(p.s)) : '') + '</small></button>').join('') : '<p class="hint" style="padding:10px">—</p>';
    E.grid.hidden = false;
  }
  E.cats.addEventListener('click', (e) => { const b = e.target.closest('[data-c]'); if (!b) return; selCat = selCat === b.dataset.c ? null : b.dataset.c; renderCats(); });
  E.grid.addEventListener('click', (e) => { const b = e.target.closest('[data-id]'); const p = b && byId(b.dataset.id); if (p) addProduct(p); });
  E.outbtn.addEventListener('click', () => {
    const open = E.outbox.hidden; E.outbox.hidden = !open; E.outbtn.setAttribute('aria-expanded', String(open));
    if (open) E.outname.focus();
  });
  function addOut() {
    const n = E.outname.value.trim();
    D.lines.push({ pid: null, n, p: null, q: 1, k: null, type: 'out' });
    E.outname.value = ''; renderLines(); focusLine(D.lines.length - 1, n ? 'p' : 'n');
  }
  E.outadd.addEventListener('click', addOut);
  E.outname.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); addOut(); } });

  /* ---------- ဖောင် ---------- */
  function fillForm() {
    E.plate.value = D.plate; E.model.value = D.model; E.cust.value = D.cust; E.phone.value = D.phone;
    E.kind.value = D.kind; E.warr.value = String(D.warr); E.odo.value = D.odo; E.who.value = D.who; E.note.value = D.note;
    E.labor.value = fmt(D.labor); E.disc.value = fmt(D.disc); E.dep.value = fmt(D.dep); E.rcv.value = fmt(D.rcv); E.pay.value = D.pay;
    E.q.value = ''; E.res.hidden = true;
    E.date.value = D.date || isoDay(Date.now()); E.addr.value = D.addr || '';
    closeK(); renderKSum();
    const rec = D.id ? find(D.id) : null;
    E.editing.textContent = rec ? t('rpEditing') + ' ' + rec.no : '';
  }

  function match(qs) {
    const q = qs.trim().toLowerCase(); if (!q) return [];
    const toks = q.split(/\s+/);
    const rows = S.products.filter((p) => { const hay = (p.n + ' ' + (p.d || '')).toLowerCase(); return toks.every((k) => hay.indexOf(k) >= 0); });
    const rank = (p) => ((p.d || '').toLowerCase() === q ? 0 : p.n.toLowerCase().indexOf(q) === 0 ? 1 : 2);
    rows.sort((a, b) => rank(a) - rank(b) || a.n.localeCompare(b.n));
    return rows;
  }
  function resBtn(p) {
    return '<button type="button" data-id="' + esc(p.id) + '"><span class="pr-n">' + esc(p.n) + '</span><span class="pr-c">' +
      esc(p.d || '') + (p.p != null ? ' · ' + esc(money(p.p)) : '') + (p.t && !p.v && p.s != null ? ' · ' + esc(fmt(p.s)) : '') + '</span></button>';
  }
  function renderRes() {
    const qs = E.q.value.trim();
    if (!qs) {
      if (isMob() && document.activeElement === E.q) {        // ဖုန်း: search ကို နှိပ်တာနဲ့ အသုံးများတဲ့ ပစ္စည်း တန်းပေါ်
        const pop = popular();
        if (pop.length) { E.res.innerHTML = '<div class="pres-h">' + esc(t('rpPopular')) + '</div>' + pop.map(resBtn).join(''); E.res.hidden = false; return; }
      }
      E.res.hidden = true; E.res.innerHTML = ''; return;
    }
    const rows = match(qs).slice(0, isMob() ? 12 : 8);
    if (!rows.length) { E.res.hidden = true; return; }
    E.res.innerHTML = rows.map(resBtn).join('');
    E.res.hidden = false;
  }

  function lineHtml(l, i) {
    const p = l.pid ? byId(l.pid) : null;
    const tag = l.type === 'part' ? '' : '<span class="rp-tag ' + l.type + '">' + esc(t(l.type === 'labor' ? 'rpLabor' : 'rpOut')) + '</span>';
    const name = l.pid
      ? '<span class="cl-name">' + esc(l.n) + '</span>'
      : '<input class="cl-name-in" data-f="n" value="' + esc(l.n) + '" placeholder="' + esc(t('rpOut')) + '" aria-label="name">';
    const over = l.type === 'part' && p && p.t && !p.v && p.s != null && l.q > availFor(l, p);
    return '<div class="cl" data-i="' + i + '"><div class="cl-top">' + tag + name +
      '<button type="button" class="btn x" data-act="rm" aria-label="' + esc(t('del')) + '">✕</button></div>' +
      '<div class="cl-bot"><span class="stp"><button type="button" data-act="dec" aria-label="-">−</button>' +
      '<input class="num" data-f="q" inputmode="decimal" value="' + esc(fmt(l.q)) + '" aria-label="' + esc(t('qty')) + '"><button type="button" data-act="inc" aria-label="+">+</button></span>' +
      '<span>×</span><input class="num cl-p' + (l.p == null ? ' need' : '') + '" data-f="p" inputmode="decimal" value="' + esc(fmt(l.p)) +
      '" placeholder="' + esc(t('priceEnter')) + '" aria-label="' + esc(t('price')) + '">' +
      '<span class="cl-t">' + (l.p == null ? '' : esc(money(lineAmt(l)))) + '</span></div>' +
      (over ? '<div class="cl-warn">' + esc(t('rpOver')) + ' (' + esc(fmt(availFor(l, p))) + ')</div>' : '') + '</div>';
  }
  function laborRowHtml() {
    return '<div class="cl rp-laborrow"><div class="cl-top"><span class="rp-tag labor">' + esc(t('rpLabor')) + '</span><span class="cl-name">' + esc(t('rpLabor')) +
      '</span><b class="cl-t">' + esc(money(D.labor)) + '</b><button type="button" class="btn x" data-act="rmlabor" aria-label="' + esc(t('del')) + '">✕</button></div></div>';
  }
  function renderLines() {
    const has = D.lines.length || D.labor > 0;
    E.lines.innerHTML = has ? D.lines.map(lineHtml).join('') + (D.labor > 0 ? laborRowHtml() : '')
      : '<p class="hint" style="padding:10px 0">' + esc(t('rpEmpty')) + '</p>';
    updateTotals();
  }
  function resetDone() { E.done.dataset.armed = ''; E.done.textContent = t('rpDone'); }
  function updateTotals() {
    const sub = subTotal(), tot = grand(), miss = missing(), empty = !D.lines.length && !(D.labor > 0), over = (D.disc || 0) > sub;
    const bn = $('rpt-n'); if (bn) { const n = D.lines.length + (D.labor > 0 ? 1 : 0); bn.textContent = n ? String(n) : ''; }
    E.sub.textContent = money(sub); E.subRow.hidden = !(D.disc > 0);
    E.total.textContent = money(tot);
    const paid = (D.dep || 0) + (D.rcv || 0);
    E.balRow.hidden = !paid || empty;
    if (paid && !empty) {
      const b = r2(tot - paid);
      E.balLbl.textContent = t(b > 0 ? 'rpBalance' : 'rpChange');
      E.bal.textContent = money(Math.abs(b)); E.bal.className = b > 0 ? 'short' : '';
    }
    const warn = miss ? t('rpNeedPrice') : over ? t('rpDiscOver') : '';
    E.msg.hidden = !warn; E.msg.textContent = warn;
    E.save.disabled = E.done.disabled = empty || miss || over;
    if (E.done.dataset.armed === '1') resetDone();        // ပမာဏပြောင်းရင် "ထပ်နှိပ်ပါ" အခြေအနေ ပယ်
    Array.prototype.forEach.call(E.lines.querySelectorAll('.cl[data-i]'), (row) => {
      const l = D.lines[+row.dataset.i]; if (!l) return;
      row.querySelector('.cl-t').textContent = l.p == null ? '' : money(lineAmt(l));
      row.querySelector('.cl-p').classList.toggle('need', l.p == null);
    });
  }

  function focusLine(i, f) {
    const row = E.lines.querySelector('.cl[data-i="' + i + '"]'); const el = row && row.querySelector('[data-f="' + f + '"]');
    if (el) { el.focus(); if (el.select) el.select(); }
  }
  function addProduct(p) {
    let idx = D.lines.findIndex((l) => l.pid === p.id);
    if (idx >= 0) D.lines[idx].q = r2(D.lines[idx].q + 1);
    else { D.lines.push({ pid: p.id, n: p.n, p: p.p, q: 1, k: p.k == null ? null : p.k, type: p.v ? 'labor' : 'part' }); idx = D.lines.length - 1; }
    E.q.value = '';
    if (isMob()) E.q.blur();                                   // ဖုန်း: keyboard ပိတ် + ရလဒ် list ပိတ် → ထည့်လိုက်တဲ့ row ကို အောက်ဆွဲစရာမလိုဘဲ တန်းမြင်ရ
    renderRes(); renderLines();
    if (isMob() && D.lines[idx].p != null) { revealLine(idx); return; }
    focusLine(idx, D.lines[idx].p == null ? 'p' : 'q');
  }
  function revealLine(i) {
    const row = E.lines.querySelector('.cl[data-i="' + i + '"]'); if (!row) return;
    row.classList.add('flash'); setTimeout(() => row.classList.remove('flash'), 1100);
    if (row.scrollIntoView) row.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }
  function addFree(type) {
    D.lines.push({ pid: null, n: '', p: null, q: 1, k: null, type });
    renderLines(); focusLine(D.lines.length - 1, 'n');
  }

  /* ---------- သိမ်း / ပြီး / ပယ်ဖျက် ---------- */
  function commit(status) {
    if (!D.lines.length && !(D.labor > 0)) { toast(t('rpNeedLine')); return; }
    if (missing()) { toast(t('rpNeedPrice')); if (isMob()) setRpTab('items'); return; }
    if ((D.disc || 0) > subTotal()) { toast(t('rpDiscOver')); return; }
    if (status === 'done') {
      if (D.warr > 0 && !D.plate.trim()) { toast(t('rpNeedPlate')); if (isMob()) setRpTab('info'); E.plate.focus(); return; }
      if (!D.dep && !D.rcv) { D.rcv = grand(); E.rcv.value = fmt(D.rcv); }     // ငွေမထည့်ရင် အပြည့်ရတယ်လို့ သတ်မှတ်
      const bal = r2(grand() - (D.dep || 0) - (D.rcv || 0));
      if (bal > 0 && E.done.dataset.armed !== '1') {          // ငွေမပြည့်သေးရင် တစ်ခါထပ်အတည်ပြု
        E.done.dataset.armed = '1'; E.done.textContent = t('rpOweConfirm') + ' ' + money(bal);
        setTimeout(() => { if (E.done.dataset.armed === '1') resetDone(); }, 4000);
        return;
      }
    }
    resetDone();
    const now = Date.now();
    let rec = D.id ? find(D.id) : null;
    if (rec && rec.void) return;
    if (rec) putBack(rec.lines);                                  // ယခင်နုတ်ထားတာ အရင်ပြန်တိုး
    const lines = D.lines.map((l) => ({ pid: l.pid || null, n: (l.n || '').trim() || t(l.type === 'labor' ? 'rpLabor' : 'rpOut'),
      p: l.p, q: l.q, k: l.k == null ? null : l.k, type: l.type, dec: false }));
    if (D.labor > 0) lines.push({ pid: null, n: t('rpLabor'), p: D.labor, q: 1, k: null, type: 'labor', dec: false });
    takeOut(lines);                                               // အသစ်ကို နုတ်
    if (!rec) {
      const day = ymd(now); let maxN = 0;
      S.repairs.forEach((x) => { if (x.no.indexOf('R-' + day + '-') === 0) maxN = Math.max(maxN, parseInt(x.no.split('-')[2], 10) || 0); });
      const cs = c.staff ? c.staff() : null;
      rec = { id: 'rp' + now, no: 'R-' + day + '-' + String(maxN + 1).padStart(3, '0'), ts: now, void: false, by: cs ? cs.name : '', uid: cs ? cs.id : '' };
      S.repairs.push(rec);
    }
    const oldTotal = rec.total, wasEdit = !!D.id;
    const base = dateTs(D.date || E.date.value, rec.doneTs || rec.ts || now);
    if (D.id) rec.ts = dateTs(D.date || E.date.value, rec.ts);
    else rec.ts = base;
    const doneTs = status === 'done' ? (D.id && rec.doneTs ? dateTs(D.date || E.date.value, rec.doneTs) : base) : null;
    Object.assign(rec, {
      status, doneTs, cust: D.cust.trim(), phone: D.phone.trim(), plate: D.plate.trim(), model: D.model.trim(), kind: D.kind,
      odo: D.odo.trim(), who: D.who.trim(), addr: (D.addr || '').trim(), note: D.note.trim(), warr: D.warr, wend: D.warr > 0 ? addMonths(doneTs || now, D.warr) : null,
      lines, disc: D.disc || 0, dep: D.dep || 0, rcv: D.rcv || 0, pay: D.pay, total: grand(),
    });
    if (wasEdit && c.audit) c.audit('edit', 'repair', rec.no, { total_before: oldTotal, total_after: rec.total, status: rec.status, by: rec.by || '' });
    save();
    D = blank(); fillForm(); renderAll();
    if (isMob()) setRpTab('items');
    toast(t(status === 'done' ? 'rpDoneMsg' : 'rpSaved') + ' ' + rec.no);
    if (status === 'done') openVoucher(rec.id);
  }
  function voidRec(id) {
    const r = find(id); if (!r || r.void) return;
    putBack(r.lines); r.void = true;
    if (c.audit) c.audit('void', 'repair', r.no, { total: r.total, by: r.by || '', plate: r.plate || '' });
    if (D.id === id) { D = blank(); fillForm(); }
    save(); c.closeModal(); renderAll(); c.render(); toast(t('rpVoidDone'));
  }
  function edit(id) {
    const r = find(id); if (!r || r.void) return;
    D = { id: r.id, cust: r.cust || '', phone: r.phone || '', plate: r.plate || '', model: r.model || '', kind: r.kind || 'service',
      warr: r.warr || 0, odo: r.odo || '', who: r.who || '', addr: r.addr || '', date: isoDay(r.doneTs || r.ts), note: r.note || '', lines: r.lines.filter((l) => !(l.type === 'labor' && !l.pid)).map((l) => Object.assign({}, l)),
      labor: r2(r.lines.reduce((a, l) => a + (l.type === 'labor' && !l.pid ? r2(l.q * l.p) : 0), 0)) || null,
      disc: r.disc || null, dep: r.dep || null, rcv: r.rcv || null, pay: r.pay || 'cash' };
    c.closeModal(); fillForm(); c.setTab('repair'); if (isMob()) setRpTab('items');
  }

  /* ---------- ဘီလ် (modal + print တူတူသုံး) ---------- */
  function billHtml(r) {
    const rows = r.lines.map((l) =>
      '<tr><td class="c">' + esc(fmt(l.q)) + '</td><td>' + esc(l.n) + '</td><td class="r">' + (l.q !== 1 ? esc(fmt(l.p)) : '') +
      '</td><td class="r">' + esc(fmt(r2(l.q * l.p))) + '</td></tr>');
    while (rows.length < 8) rows.push('<tr class="blank"><td>&nbsp;</td><td></td><td></td><td></td></tr>');
    const bal = recBalance(r);
    const sub = r2(r.lines.reduce((a, l) => a + r2(l.q * l.p), 0));
    let h = '<div class="bill' + (r.void ? ' is-void' : '') + '">' +
      '<div class="bl-shop"><b>' + esc(SHOP.name) + '</b><div>' + esc(SHOP.addr) + '</div><div>☎ ' + esc(SHOP.tel) + '</div></div>' +
      '<div class="bl-title"><span>บิลเงินสด / CASH SALE</span><b>No. ' + esc(r.no) + '</b></div>' +
      (r.void ? '<div class="bl-void">' + esc(t('void')) + '</div>' : '') +
      '<div class="bl-meta">' +
      '<div><span>' + esc(t('pDate')) + '</span><b>' + esc(dmy(r.doneTs || r.ts)) + '</b></div>' +
      '<div><span>' + esc(t('rpCust')) + '</span><b>' + esc(r.cust || '—') + '</b></div>' +
      '<div><span>' + esc(t('rpPlate')) + '</span><b>' + esc(r.plate || '—') + '</b></div>' +
      '<div><span>' + esc(t('rpModel')) + '</span><b>' + esc(r.model || '—') + '</b></div>' +
      '<div><span>' + esc(t('rpKind')) + '</span><b>' + esc(kindLabel(r.kind)) + '</b></div>' +
      (r.addr ? '<div><span>' + esc(t('rpAddr')) + '</span><b>' + esc(r.addr) + '</b></div>' : '') +
      (r.odo ? '<div><span>' + esc(t('rpOdo')) + '</span><b>' + esc(r.odo) + '</b></div>' : '') +
      '</div>' +
      '<table class="bl-tbl"><thead><tr><th class="c">' + esc(t('rpQty')) + '</th><th>' + esc(t('rpDesc')) + '</th><th class="r">' + esc(t('rpUnit')) +
      '</th><th class="r">' + esc(t('rpAmt')) + '</th></tr></thead><tbody>' + rows.join('') + '</tbody></table>' +
      '<div class="bl-tot">';
    if (r.disc > 0) h += '<div><span>' + esc(t('rpSub')) + '</span><span>' + esc(money(sub)) + '</span></div><div><span>' + esc(t('rpDisc')) + '</span><span>-' + esc(money(r.disc)) + '</span></div>';
    h += '<div class="big"><span>' + esc(t('total')) + '</span><b>' + esc(money(r.total)) + '</b></div>';
    if (r.dep > 0) h += '<div><span>' + esc(t('rpDep')) + '</span><span>' + esc(money(r.dep)) + '</span></div>';
    if (r.rcv > 0) h += '<div><span>' + esc(t('rpRcv')) + ' (' + esc(payLabel(r.pay)) + ')</span><span>' + esc(money(r.rcv)) + '</span></div>';
    if (r.status === 'done' && (r.dep > 0 || r.rcv > 0)) h += '<div' + (bal > 0 ? ' class="owed"' : '') + '><span>' + esc(t(bal > 0 ? 'rpOwed' : 'rpChange')) + '</span><b>' + esc(money(Math.abs(bal))) + '</b></div>';
    h += '</div>';
    if (r.warr > 0 && r.wend) h += '<div class="bl-warr">' + esc(t('rpWarr')) + ': ' + esc(warrLabel(r.warr)) + ' · ' + esc(t('rpWarrTill')) + ': <b>' + esc(dmy(r.wend)) + '</b></div>';
    if (r.note) h += '<div class="bl-note">' + esc(r.note) + '</div>';
    h += '<div class="bl-sign"><span>' + esc(t('rpCustSign')) + '</span><span>' + esc(t('rpSign')) + (r.who ? ': ' + esc(r.who) : '') + (r.by ? ' (' + esc(r.by) + ')' : '') + '</span></div></div>';
    return h;
  }

  function openVoucher(id) {
    const r = find(id); if (!r) return;
    cur = r;
    const status = r.void ? '' : '<div class="rp-status ' + r.status + '">' + esc(t(r.status === 'done' ? 'rpStatusDone' : 'rpStatusOpen')) + '</div>';
    $('vch-body').innerHTML = status + billHtml(r) +
      '<div class="v-void-row"><button type="button" class="btn" data-rp="print">' + esc(t('rpPrint')) + '</button>' +
      (r.void ? '' : '<button type="button" class="btn" data-rp="edit">' + esc(t('rpEdit')) + '</button><button type="button" class="btn danger" data-rp="void">' + esc(t('void')) + '</button>') + '</div>';
    $('vch').hidden = false; $('vch-close').focus();
  }
  $('vch-body').addEventListener('click', (e) => {
    const b = e.target.closest('[data-rp]'); if (!b || !cur) return;
    const a = b.dataset.rp;
    if (a === 'print') printBill(cur);
    else if (a === 'edit') edit(cur.id);
    else if (a === 'void') {
      if (b.dataset.armed === '1') voidRec(cur.id);
      else { b.dataset.armed = '1'; b.textContent = t('sure'); setTimeout(() => { if (b.isConnected) { b.dataset.armed = ''; b.textContent = t('void'); } }, 3000); }
    }
  });

  function printBill(r) {
    if (c.printInvoice) { c.printInvoice(billHtml(r)); return; }      // Settings -> Invoice Printer (A4: browser / QZ Tray)
    E.print.innerHTML = billHtml(r);
    const off = () => { document.body.classList.remove('printing-rp'); window.removeEventListener('afterprint', off); };
    window.addEventListener('afterprint', off);
    document.addEventListener('pointerdown', off, { once: true, capture: true });   // print dialog ပိတ်ပြီး ပြန်နှိပ်ရင် screen ပြန်ပေါ်မယ့် အကာအကွယ်
    document.body.classList.add('printing-rp');
    window.print();
  }

  function text() {
    if (!cur) return '';
    const r = cur;
    const out = [SHOP.name, t('rRepair') + ' ' + r.no, dmy(r.doneTs || r.ts) + ' ' + hm(r.doneTs || r.ts), '',
      t('rpPlate') + ': ' + (r.plate || '-'), t('rpModel') + ': ' + (r.model || '-'), t('rpCust') + ': ' + (r.cust || '-'), ''];
    r.lines.forEach((l) => out.push(l.n + '  ' + fmt(l.q) + ' × ' + fmt(l.p) + ' = ' + fmt(r2(l.q * l.p))));
    out.push('');
    if (r.disc > 0) out.push(t('rpDisc') + ' -' + fmt(r.disc));
    out.push(t('total') + ': ' + money(r.total));
    if (r.warr > 0 && r.wend) out.push(t('rpWarr') + ': ' + warrLabel(r.warr) + ' · ' + t('rpWarrTill') + ': ' + dmy(r.wend));
    return out.join('\n');
  }

  /* ---------- စာရင်းများ (ဒီ screen အောက်မှာ) ---------- */
  function rowHtml(r) {
    const items = r.lines.map((l) => l.n + (l.q !== 1 ? ' ×' + fmt(l.q) : '')).join(', ');
    const bal = recBalance(r);
    return '<div class="hrow" data-id="' + esc(r.id) + '"' + (r.void ? ' style="opacity:.5;text-decoration:line-through"' : '') + '>' +
      '<span class="h-no">' + esc(hm(r.doneTs || r.ts)) + ' · ' + esc(r.no) + '</span>' +
      '<span class="h-it"><b>' + esc(r.plate || '—') + '</b> ' + esc(r.model || '') + ' · ' + esc(items) +
      (r.status === 'done' && !r.void && bal > 0 && (r.dep > 0 || r.rcv > 0) ? ' · <b class="h-rf">' + esc(t('rpOwed')) + ' ' + esc(money(bal)) + '</b>' : '') + '</span>' +
      '<span class="h-t">' + esc(money(r.total)) + '</span>' +
      '<button type="button" class="btn" data-ract="view">' + esc(t('view')) + '</button>' +
      (r.void ? '<span></span>' : '<button type="button" class="btn" data-ract="edit">' + esc(t('rpEdit')) + '</button>') + '</div>';
  }
  function renderLists() {
    const today = ymd(Date.now());
    const open = S.repairs.filter((r) => r.status === 'open' && !r.void).sort((a, b) => b.ts - a.ts);
    E.openSum.textContent = open.length ? String(open.length) : '';
    E.open.innerHTML = open.length ? open.map(rowHtml).join('') : '<p class="hint" style="padding:14px">—</p>';
    const done = S.repairs.filter((r) => ymd(r.doneTs || r.ts) === today && (r.status === 'done' || r.void)).sort((a, b) => (b.doneTs || b.ts) - (a.doneTs || a.ts));
    let sum = 0, n = 0; done.forEach((r) => { if (!r.void) { sum += r.total; n++; } });
    E.histSum.textContent = n + ' ' + t('times') + ' · ' + money(sum);
    E.hist.innerHTML = done.length ? done.map(rowHtml).join('') : '<p class="hint" style="padding:14px">' + esc(t('rpNoToday')) + '</p>';
    const used = {}; S.repairs.forEach((r) => { if (r.model) used[r.model] = 1; }); (S.models || MODELS).forEach((m) => { used[m] = 1; });
    E.models.innerHTML = Object.keys(used).map((m) => '<option value="' + esc(m) + '">').join('');
  }
  function onListClick(e) {
    const b = e.target.closest('[data-ract]'); if (!b) return;
    const id = b.closest('.hrow').dataset.id;
    if (b.dataset.ract === 'view') openVoucher(id); else edit(id);
  }
  E.open.addEventListener('click', onListClick);
  E.hist.addEventListener('click', onListClick);

  function renderPay() {
    const L = S.payTypes || ['cash'];
    if (L.indexOf(D.pay) < 0) D.pay = 'cash';
    E.pay.innerHTML = L.map((p) => '<option value="' + esc(p) + '">' + esc(payLabel(p)) + '</option>').join(''); E.pay.value = D.pay;
    const box = $('rp-paypills'); box.hidden = L.length < 2;
    box.innerHTML = L.map((p) => '<button type="button" data-p="' + esc(p) + '" aria-pressed="' + (D.pay === p) + '">' + esc(payLabel(p)) + '</button>').join('');
  }
  $('rp-paypills').addEventListener('click', (e) => { const b = e.target.closest('[data-p]'); if (!b) return; D.pay = b.dataset.p; renderPay(); });
  function renderAll() { renderPay(); renderRes(); renderCats(); renderKSum(); renderLines(); renderLists(); if (isMob()) syncPh(); syncBar(); }

  /* ---------- ဘောင်ချာများ screen ထဲက "ပြင်ဆင်ရေး" tab ---------- */
  function renderReceipts() {
    const listEl = $('r-list'), sumEl = $('r-sum');
    $('r-title').textContent = t('rRepair');
    const q = S.rq.trim().toLowerCase();
    let rows = S.repairs.slice().sort((a, b) => (b.doneTs || b.ts) - (a.doneTs || a.ts));
    if (q) rows = rows.filter((r) => (r.no + ' ' + (r.plate || '') + ' ' + (r.cust || '') + ' ' + (r.model || '') + ' ' + r.lines.map((l) => l.n).join(' ')).toLowerCase().indexOf(q) >= 0);
    let sum = 0; rows.forEach((r) => { if (!r.void) sum += r.total; });
    sumEl.textContent = rows.length + ' ' + t('rCount') + ' · ' + money(sum);
    if (!rows.length) { listEl.innerHTML = '<p class="hint" style="padding:14px">' + esc(t('rpNoRepairs')) + '</p>'; return; }
    const IC = '<svg class="rr-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6M9 16h4"/></svg>';
    let lastDay = '';
    listEl.innerHTML = rows.map((r) => {
      const ts = r.doneTs || r.ts, day = ymd(ts); let head = '';
      if (day !== lastDay) {
        lastDay = day;
        head = '<div class="rr-day">' + esc(new Date(ts).toLocaleDateString(S.lang === 'th' ? 'th-TH' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })) + '</div>';
      }
      const tag = r.void ? '<em class="rr-rf">' + esc(t('void')) + '</em>' : (r.status === 'open' ? '<em class="rr-rf">' + esc(t('rpStatusOpen')) + '</em>' : '');
      return head + '<div class="rrow' + (r.void ? ' is-void' : '') + '" data-id="' + esc(r.id) + '" data-kind="repair" role="button" tabindex="0">' + IC +
        '<div class="rr-main"><b>' + esc(money(r.total)) + '</b><small>' + esc(hm(ts)) + ' · ' + esc(r.plate || '') + ' ' + esc(r.model || '') + '</small></div>' +
        '<div class="rr-side"><span>#' + esc(r.no) + '</span>' + tag + '</div></div>';
    }).join('');
  }

  /* ---------- events ---------- */
  const textFields = { 'rp-plate': 'plate', 'rp-model': 'model', 'rp-cust': 'cust', 'rp-phone': 'phone', 'rp-odo': 'odo', 'rp-who': 'who', 'rp-note': 'note', 'rp-addr': 'addr', 'rp-date': 'date' };
  Object.keys(textFields).forEach((id) => $(id).addEventListener('input', (e) => { D[textFields[id]] = e.target.value; }));
  E.pay.addEventListener('change', () => { D.pay = E.pay.value; });
  [['disc', E.disc], ['dep', E.dep], ['rcv', E.rcv]].forEach(([k, el]) => el.addEventListener('input', () => {
    const r = parseNum(el.value); if (r.err) return; D[k] = r.v; updateTotals();
  }));

  E.q.addEventListener('input', renderRes);
  E.q.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { E.q.value = ''; renderRes(); return; }
    if (e.key !== 'Enter') return;
    e.preventDefault();
    const rows = match(E.q.value); if (rows.length) addProduct(rows[0]);
  });
  E.res.addEventListener('click', (e) => { const b = e.target.closest('button'); const p = b && byId(b.dataset.id); if (p) addProduct(p); });
  /* ဖုန်း: search ကို နှိပ်/ရိုက်တာနဲ့ list တန်းပေါ်၊ ရွေးတဲ့အခါ keyboard မပိတ် */
  E.q.addEventListener('focus', () => { if (isMob()) { syncPh(); renderRes(); } });
  E.q.addEventListener('blur', () => { if (isMob() && !E.q.value.trim()) setTimeout(() => { if (document.activeElement !== E.q) renderRes(); }, 150); });
  E.res.addEventListener('mousedown', (e) => { if (isMob()) e.preventDefault(); });

  /* ---------- ဖုန်း tab / sticky bar events ---------- */
  $('rp-tabs').addEventListener('click', (e) => { const b = e.target.closest('[data-rpt]'); if (b) setRpTab(b.dataset.rpt); });
  SB.go.addEventListener('click', () => { if (rpTab !== 'bill') setRpTab('bill'); else E.done.click(); });
  $('rb-go').addEventListener('click', () => { if (isMob()) setRpTab('bill'); });
  $('rb-jobs').addEventListener('click', () => {
    if (!isMob()) return;
    setRpTab('items', true);
    requestAnimationFrame(() => { const cd = E.open.closest('.card'); if (cd) cd.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
  });
  [E.done, E.total].forEach((el) => new MutationObserver(syncBar).observe(el, { childList: true, characterData: true, subtree: true, attributes: true, attributeFilter: ['disabled'] }));
  const onMQ = () => { syncPh(); renderRes(); syncBar(); };
  if (MQ) { if (MQ.addEventListener) MQ.addEventListener('change', onMQ); else if (MQ.addListener) MQ.addListener(onMQ); }
  E.labor.addEventListener('input', () => { const r = parseNum(E.labor.value); if (r.err) return; D.labor = r.v; renderLines(); });
  E.labor.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); E.q.focus(); } });
  E.exact.addEventListener('click', () => {           // ရတဲ့ငွေ = စုစုပေါင်း − ကြိုထည့်ငွေ
    const v = Math.max(0, r2(grand() - (D.dep || 0))); D.rcv = v || null; E.rcv.value = fmt(D.rcv); updateTotals();
  });

  E.lines.addEventListener('click', (e) => {
    const b = e.target.closest('[data-act]'); if (!b) return;
    if (b.dataset.act === 'rmlabor') { D.labor = null; E.labor.value = ''; renderLines(); return; }
    const i = +b.closest('.cl').dataset.i, l = D.lines[i]; if (!l) return;
    if (b.dataset.act === 'rm') D.lines.splice(i, 1);
    else if (b.dataset.act === 'inc') l.q = r2(l.q + 1);
    else if (b.dataset.act === 'dec') { if (l.q > 1) l.q = r2(l.q - 1); else D.lines.splice(i, 1); }
    renderLines();
  });
  E.lines.addEventListener('input', (e) => {
    const el = e.target, f = el.dataset.f; if (!f) return;
    const l = D.lines[+el.closest('.cl').dataset.i]; if (!l) return;
    if (f === 'n') { l.n = el.value; return; }
    const r = parseNum(el.value); if (r.err) return;
    if (f === 'q') { if (r.v != null && r.v > 0) l.q = r.v; } else l.p = r.v;
    updateTotals();
  });
  E.lines.addEventListener('change', (e) => {
    const el = e.target, f = el.dataset.f, l = D.lines[+el.closest('.cl').dataset.i]; if (!l || !f || f === 'n') return;
    const r = parseNum(el.value);
    if (f === 'q') { if (r.err || r.v == null || r.v <= 0) el.value = fmt(l.q); else { l.q = r.v; el.value = fmt(l.q); } }
    else { if (r.err) el.value = fmt(l.p); else { l.p = r.v; el.value = fmt(l.p); } }
    renderLines();
  });
  E.lines.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' || !e.target.matches('input')) return;
    e.preventDefault();
    const ins = Array.prototype.slice.call(e.target.closest('.cl').querySelectorAll('input'));
    const nxt = ins[ins.indexOf(e.target) + 1];
    if (nxt) { nxt.focus(); nxt.select(); } else { e.target.blur(); E.q.focus(); }
  });

  E.save.addEventListener('click', () => commit('open'));
  E.done.addEventListener('click', () => commit('done'));
  E.fresh.addEventListener('click', () => {
    if (D.lines.length && E.fresh.dataset.armed !== '1') {
      E.fresh.dataset.armed = '1'; E.fresh.textContent = t('sure');
      setTimeout(() => { if (E.fresh.dataset.armed === '1') { E.fresh.dataset.armed = ''; E.fresh.textContent = t('rpNew'); } }, 3000);
      return;
    }
    E.fresh.dataset.armed = ''; E.fresh.textContent = t('rpNew');
    D = blank(); fillForm(); renderAll();
  });

  fillForm();
  setRpTab('items', true);
  if (isMob()) syncPh();
  return {
    render: renderAll, renderReceipts, openVoucher, text,
    current: () => cur, clear: () => { cur = null; }, print: () => { if (cur) printBill(cur); },
  };
}