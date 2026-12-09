// Report screens (Loyverse-style): summary, by item/category/employee/payment, receipts, discounts.
// main.js ကနေ initReports({...}) နဲ့ ချိတ်သုံးတယ်။ ရှိပြီးသား code ကို မထိဘူး — S.sales / S.repairs ကို ဖတ်ရုံပဲ။

const TXT = {
  my: {
    tabReports: 'အစီရင်ခံစာ', xSummary: 'အရောင်း အကျဉ်းချုပ်', xItem: 'ပစ္စည်းအလိုက်', xCat: 'အမျိုးအစားအလိုက်', xEmp: 'ဝန်ထမ်းအလိုက်',
    xPay: 'ငွေပေးချေပုံအလိုက်', xRcpt: 'ဘောင်ချာများ', xDisc: 'လျှော့ဈေး',
    xGross: 'စုစုပေါင်း ရောင်းရငွေ', xRef: 'ပြန်အမ်း', xNet: 'အသားတင် ရောင်းရငွေ', xCost: 'ဝယ်ရင်း', xProfit: 'အမြတ်ကြမ်း', xMargin: 'အမြတ် %',
    xQty: 'ရောင်းရ အရေအတွက်', xCount: 'ဘောင်ချာ အရေအတွက်', xAvg: 'ပျမ်းမျှ', xDate: 'ရက်စွဲ', xName: 'အမည်', xTotal: 'စုစုပေါင်း',
    xPayType: 'ငွေပေးချေပုံ', xPayTx: 'ငွေရှင်း အကြိမ်', xPayAmt: 'ရငွေ', xRefTx: 'ပြန်အမ်း အကြိမ်', xRefAmt: 'ပြန်အမ်းငွေ', xNetAmt: 'အသားတင်',
    xNo: 'ဘောင်ချာ နံပါတ်', xEmpL: 'ဝန်ထမ်း/ပြင်သူ', xCust: 'ဖောက်သည်', xType: 'အမျိုးအစား', xTSale: 'အရောင်း', xTRepair: 'ပြင်ဆင်ရေး', xTRefund: 'ပြန်အမ်း',
    xAll: 'အားလုံး', xNoData: 'ဒီကာလမှာ data မရှိပါ', xTop5: 'ထိပ်ဆုံး ၅ ခု', xNone: 'မသတ်မှတ်', xCsv: 'CSV ထုတ်', xCustom: 'ရွေးထားသောရက်',
    xToday: 'ယနေ့', xYday: 'မနေ့က', x7d: 'ရက် ၇ ရက်', x30d: 'ရက် ၃၀ ရက်', xMonth: 'ဒီလ', xLastMonth: 'ပြီးခဲ့သောလ',
    xWarn14: 'သတိ: အရောင်း data ကို ရက် ၁၄ ရက်စာပဲ load လုပ်ထားလို့ ဒီကာလ အပြည့်အစုံ မပါနိုင်ပါ', xCostNote: 'ဝယ်ရင်းမသိတဲ့ ပစ္စည်းတွေ ပါနေလို့ အမြတ်ကြမ်း မြင့်နေနိုင်ပါတယ်',
    xApplied: 'အကြိမ်', xDiscName: 'လျှော့ဈေး (ပြင်ဆင်ရေး)', xPrev: 'ရှေ့', xNext: 'နောက်',
  },
  th: {
    tabReports: 'รายงาน', xSummary: 'สรุปยอดขาย', xItem: 'ตามสินค้า', xCat: 'ตามหมวดหมู่', xEmp: 'ตามพนักงาน',
    xPay: 'ตามประเภทการชำระเงิน', xRcpt: 'ใบเสร็จ', xDisc: 'ส่วนลด',
    xGross: 'ยอดขายรวม', xRef: 'คืนเงิน', xNet: 'ยอดขายสุทธิ', xCost: 'ต้นทุน', xProfit: 'กำไรขั้นต้น', xMargin: 'กำไร %',
    xQty: 'จำนวนที่ขาย', xCount: 'จำนวนใบเสร็จ', xAvg: 'เฉลี่ย', xDate: 'วันที่', xName: 'ชื่อ', xTotal: 'รวม',
    xPayType: 'ประเภทการชำระ', xPayTx: 'จำนวนครั้ง', xPayAmt: 'ยอดรับ', xRefTx: 'คืนเงิน (ครั้ง)', xRefAmt: 'ยอดคืนเงิน', xNetAmt: 'สุทธิ',
    xNo: 'เลขที่ใบเสร็จ', xEmpL: 'พนักงาน/ช่าง', xCust: 'ลูกค้า', xType: 'ประเภท', xTSale: 'ขาย', xTRepair: 'ซ่อม', xTRefund: 'คืนเงิน',
    xAll: 'ทั้งหมด', xNoData: 'ไม่มีข้อมูลในช่วงนี้', xTop5: '5 อันดับแรก', xNone: 'ไม่ระบุ', xCsv: 'ส่งออก CSV', xCustom: 'เลือกวันเอง',
    xToday: 'วันนี้', xYday: 'เมื่อวาน', x7d: '7 วัน', x30d: '30 วัน', xMonth: 'เดือนนี้', xLastMonth: 'เดือนที่แล้ว',
    xWarn14: 'หมายเหตุ: โหลดข้อมูลขายย้อนหลังเพียง 14 วัน ช่วงนี้อาจไม่ครบ', xCostNote: 'มีสินค้าที่ไม่ทราบต้นทุน กำไรขั้นต้นอาจสูงเกินจริง',
    xApplied: 'ครั้ง', xDiscName: 'ส่วนลด (งานซ่อม)', xPrev: 'ก่อนหน้า', xNext: 'ถัดไป',
  },
};
const SUBS = ['summary', 'item', 'cat', 'emp', 'pay', 'rcpt', 'disc'];
const SUBKEY = { summary: 'xSummary', item: 'xItem', cat: 'xCat', emp: 'xEmp', pay: 'xPay', rcpt: 'xRcpt', disc: 'xDisc' };
const r2 = (n) => Math.round(n * 100) / 100;

export function initReports(c) {
  const { S, I18N, $, esc, money, t, ymd, dmy, hm, byId, catLabel } = c;
  Object.assign(I18N.my, TXT.my);
  Object.assign(I18N.th, TXT.th);
  const X = { sub: 'summary', preset: '7d', from: 0, to: 0, metric: 'net', rtab: 'all' };
  const DAY = 86400000;
  const sod = (ts) => { const d = new Date(ts); d.setHours(0, 0, 0, 0); return d.getTime(); };
  const eod = (ts) => sod(ts) + DAY - 1;
  const iso = (ts) => { const d = new Date(ts); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const parseIso = (v) => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v || ''); return m ? new Date(+m[1], +m[2] - 1, +m[3]).getTime() : NaN; };

  function applyPreset(p) {
    const now = Date.now(), d = new Date(now);
    X.preset = p;
    if (p === 'today') { X.from = sod(now); X.to = eod(now); }
    else if (p === 'yday') { X.from = sod(now - DAY); X.to = eod(now - DAY); }
    else if (p === '7d') { X.from = sod(now - 6 * DAY); X.to = eod(now); }
    else if (p === '30d') { X.from = sod(now - 29 * DAY); X.to = eod(now); }
    else if (p === 'month') { X.from = new Date(d.getFullYear(), d.getMonth(), 1).getTime(); X.to = eod(now); }
    else if (p === 'lastmonth') { X.from = new Date(d.getFullYear(), d.getMonth() - 1, 1).getTime(); X.to = new Date(d.getFullYear(), d.getMonth(), 1).getTime() - 1; }
  }
  applyPreset('7d');

  /* ---------- data ---------- */
  function lineCost(l) { if (l.k != null) return l.k; const p = l.pid ? byId(l.pid) : null; return p && p.k != null ? p.k : null; }
  function docs() {
    const out = [];
    S.sales.forEach((s) => {
      if (s.void) return;
      const lines = (s.lines || []).map((l) => { const p = l.pid ? byId(l.pid) : null; return { n: l.n, pid: l.pid, p: l.p, q: l.q, k: lineCost(l), cat: p ? p.c : null, kind: 'item' }; });
      out.push({ kind: 'sale', id: s.id, no: s.no, ts: s.ts, who: s.by || '', pay: s.pay || 'cash', cust: '', lines, disc: 0, total: s.total, paid: s.total, refunds: s.refunds || [] });
    });
    S.repairs.forEach((r) => {
      if (r.void || r.status !== 'done') return;
      const lines = (r.lines || []).map((l) => { const p = l.pid ? byId(l.pid) : null; return { n: l.n, pid: l.pid, p: l.p, q: l.q, k: lineCost(l), cat: p ? p.c : null, kind: l.type || 'part' }; });
      out.push({ kind: 'repair', id: r.id, no: r.no, ts: r.doneTs || r.ts, who: r.who || r.by || '', pay: r.pay || 'cash', cust: r.cust || '', lines, disc: r.disc || 0, total: r.total,
        paid: Math.min(r.total, (r.dep || 0) + (r.rcv || 0)), refunds: [] });
    });
    return out;
  }
  function events() {
    const ev = [], from = X.from, to = X.to;
    docs().forEach((d) => {
      const gsum = d.lines.reduce((a, l) => a + l.p * l.q, 0);
      d.lines.forEach((l) => {
        const g = l.p * l.q;
        if (d.ts >= from && d.ts <= to) ev.push({ ts: d.ts, d, l, gross: g, qty: l.q, disc: gsum > 0 ? d.disc * g / gsum : 0, ref: 0, cost: (l.k || 0) * l.q });
      });
      d.refunds.forEach((r) => {
        const l = d.lines[r.li];
        if (l && r.ts >= from && r.ts <= to) ev.push({ ts: r.ts, d, l, gross: 0, qty: -r.q, disc: 0, ref: r.amt, cost: -(l.k || 0) * r.q, rid: r.id });
      });
    });
    return ev;
  }
  const net = (a) => a.gross - a.ref - a.disc;
  function blank(label) { return { label, qty: 0, gross: 0, ref: 0, disc: 0, cost: 0, docs: new Set() }; }
  function add(a, e) { a.qty += e.qty; a.gross += e.gross; a.ref += e.ref; a.disc += e.disc; a.cost += e.cost; if (e.gross > 0) a.docs.add(e.d.id); return a; }
  function group(ev, keyFn, labelFn) {
    const m = new Map();
    ev.forEach((e) => { const k = keyFn(e); if (!m.has(k)) m.set(k, blank(labelFn(e, k))); add(m.get(k), e); });
    return Array.from(m.values());
  }
  const total = (rows) => rows.reduce((a, r) => { a.qty += r.qty; a.gross += r.gross; a.ref += r.ref; a.disc += r.disc; a.cost += r.cost; r.docs.forEach((x) => a.docs.add(x)); return a; }, blank(''));
  const profit = (a) => net(a) - a.cost;

  /* ---------- table / csv helpers ---------- */
  const M = (v) => ({ v: r2(v), s: money(r2(v)), r: true });
  const N = (v) => ({ v: r2(v), s: String(r2(v)), r: true });
  const P = (v, base) => { const x = base > 0 ? Math.round(v / base * 1000) / 10 : null; return { v: x == null ? '' : x, s: x == null ? '—' : x + '%', r: true }; };
  const T = (s) => ({ v: s, s: String(s) });
  let csvRows = [];
  function table(heads, rows, tot, opts) {
    opts = opts || {};
    csvRows = [heads.map((h) => t(h)).concat([])];
    let h = '<div class="xr-tools"><button type="button" class="btn" data-xcsv>' + esc(t('xCsv')) + '</button></div>';
    h += '<div class="xr-wrap"><table class="rt"><thead><tr>' + heads.map((x, i) => '<th' + (i ? ' class="r"' : '') + '>' + esc(t(x)) + '</th>').join('') + '</tr></thead><tbody>';
    rows.forEach((row) => {
      csvRows.push(row.cells.map((c) => c.v));
      h += '<tr' + (row.kind ? ' class="click" data-kind="' + row.kind + '" data-id="' + esc(row.id) + '"' : '') + '>' + row.cells.map((c, i) => '<td' + (c.r ? ' class="r"' : '') + '>' + esc(c.s) + '</td>').join('') + '</tr>';
    });
    if (tot) { csvRows.push(tot.map((c) => c.v)); h += '<tr class="tot">' + tot.map((c) => '<td' + (c.r ? ' class="r"' : '') + '>' + esc(c.s) + '</td>').join('') + '</tr>'; }
    if (!rows.length) h += '<tr><td colspan="' + heads.length + '" class="xr-empty">' + esc(t('xNoData')) + '</td></tr>';
    return h + '</tbody></table></div>';
  }
  function csvCell(v) { const s = v == null ? '' : String(v); return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; }
  function downloadCsv() {
    const csv = '﻿' + csvRows.map((r) => r.map(csvCell).join(',')).join('\n');
    try {
      const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
      const a = document.createElement('a'); a.href = url; a.download = 'report-' + X.sub + '-' + iso(X.from) + '_' + iso(X.to) + '.csv';
      document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000);
      c.toast(t('exported'));
    } catch (e) { c.toast(t('exportFail')); }
  }
  const unnamed = (e) => e.l.n || t('otherLine');

  /* ---------- screens ---------- */
  function sSummary(ev) {
    const tot = total([].concat(ev.length ? group(ev, () => 'all', () => '') : []));
    const days = Math.round((X.to - X.from) / DAY);
    const monthly = days > 62;
    const key = (e) => monthly ? ymd(e.ts).slice(0, 6) : ymd(e.ts);
    const m = new Map();
    // empty buckets so the chart shows every day
    if (!monthly) for (let ts = sod(X.from); ts <= X.to; ts += DAY) { const d = new Date(ts); m.set(ymd(d.getTime()), blank(dmy(d.getTime()).slice(0, 5))); }
    ev.forEach((e) => { const k = key(e); if (!m.has(k)) m.set(k, blank(monthly ? k.slice(4) + '/' + k.slice(0, 4) : dmy(e.ts).slice(0, 5))); add(m.get(k), e); });
    const rows = Array.from(m.entries()).sort((a, b) => a[0] < b[0] ? -1 : 1).map((x) => x[1]);
    const val = { gross: (a) => a.gross, ref: (a) => a.ref, disc: (a) => a.disc, net, profit };
    const tiles = [['gross', 'xGross'], ['ref', 'xRef'], ['disc', 'xDisc'], ['net', 'xNet'], ['profit', 'xProfit']];
    let h = '<div class="xr-tiles">' + tiles.map((x) => {
      const v = val[x[0]](tot);
      return '<button type="button" class="xr-tile" data-metric="' + x[0] + '" aria-pressed="' + (X.metric === x[0]) + '"><span>' + esc(t(x[1])) + '</span><b>' + esc(money(r2(v))) + '</b></button>';
    }).join('') + '</div>';
    const vals = rows.map((a) => val[X.metric](a)), mx = Math.max.apply(null, vals.concat([1]));
    h += '<section class="card xr-chart"><h3>' + esc(t(tiles.filter((x) => x[0] === X.metric)[0][1])) + '</h3><div class="xr-bars">' +
      rows.map((a, i) => '<div class="xr-col" title="' + esc(a.label + ': ' + money(r2(vals[i]))) + '"><i style="height:' + Math.max(0, Math.round(vals[i] / mx * 100)) + '%"></i><span>' + esc(a.label) + '</span></div>').join('') + '</div></section>';
    const body = rows.map((a) => ({ cells: [T(a.label), M(a.gross), M(a.ref), M(a.disc), M(net(a)), M(a.cost), M(profit(a)), P(profit(a), net(a))] }));
    h += table(['xDate', 'xGross', 'xRef', 'xDisc', 'xNet', 'xCost', 'xProfit', 'xMargin'], body,
      [T(t('xTotal')), M(tot.gross), M(tot.ref), M(tot.disc), M(net(tot)), M(tot.cost), M(profit(tot)), P(profit(tot), net(tot))]);
    return h;
  }
  function itemRows(ev, keyFn, labelFn, withTop) {
    const rows = group(ev, keyFn, labelFn).sort((a, b) => net(b) - net(a));
    const tot = total(rows);
    let h = '';
    if (withTop && rows.length) {
      const top = rows.slice(0, 5), mx = Math.max(net(top[0]), 1);
      h += '<section class="card xr-top"><h3>' + esc(t('xTop5')) + '</h3>' + top.map((a) => '<div class="xr-hb"><span>' + esc(a.label) + '</span><div><i style="width:' + Math.max(0, Math.round(net(a) / mx * 100)) + '%"></i></div><b>' + esc(money(r2(net(a)))) + '</b></div>').join('') + '</section>';
    }
    const body = rows.map((a) => ({ cells: [T(a.label), N(a.qty), M(a.gross), M(a.ref), M(a.disc), M(net(a)), M(a.cost), M(profit(a)), P(profit(a), net(a))] }));
    return h + table(['xName', 'xQty', 'xGross', 'xRef', 'xDisc', 'xNet', 'xCost', 'xProfit', 'xMargin'], body,
      [T(t('xTotal')), N(tot.qty), M(tot.gross), M(tot.ref), M(tot.disc), M(net(tot)), M(tot.cost), M(profit(tot)), P(profit(tot), net(tot))]);
  }
  function sItem(ev) { return itemRows(ev, (e) => e.l.pid || ('n:' + unnamed(e) + '|' + e.l.kind), (e) => unnamed(e), true); }
  function catKey(e) {
    if (e.l.kind === 'labor') return 'k:labor';
    if (e.l.kind === 'out') return 'k:out';
    return e.l.cat ? 'c:' + e.l.cat : 'k:none';
  }
  function sCat(ev) {
    return itemRows(ev, catKey, (e, k) => k === 'k:labor' ? t('rpLabor') : k === 'k:out' ? t('rpOut') : k === 'k:none' ? t('xNone') : catLabel(e.l.cat), false);
  }
  function sEmp(ev) {
    const rows = group(ev, (e) => e.d.who || '', (e, k) => k || t('xNone')).sort((a, b) => net(b) - net(a));
    const tot = total(rows);
    const body = rows.map((a) => ({ cells: [T(a.label), M(a.gross), M(a.ref), M(a.disc), M(net(a)), N(a.docs.size), M(a.docs.size ? net(a) / a.docs.size : 0)] }));
    return table(['xEmpL', 'xGross', 'xRef', 'xDisc', 'xNet', 'xCount', 'xAvg'], body,
      [T(t('xTotal')), M(tot.gross), M(tot.ref), M(tot.disc), M(net(tot)), N(tot.docs.size), M(tot.docs.size ? net(tot) / tot.docs.size : 0)]);
  }
  function sPay() {
    const m = new Map();
    const get = (k) => { if (!m.has(k)) m.set(k, { k, n: 0, amt: 0, rn: new Set(), ramt: 0 }); return m.get(k); };
    docs().forEach((d) => {
      if (d.ts >= X.from && d.ts <= X.to) { const a = get(d.pay); a.n++; a.amt += d.paid; }
      d.refunds.forEach((r) => { if (r.ts >= X.from && r.ts <= X.to) { const a = get(d.pay); a.rn.add(r.id); a.ramt += r.amt; } });
    });
    const label = (k) => t(k === 'transfer' ? 'rpPayTrans' : 'rpPayCash');
    const rows = Array.from(m.values()).sort((a, b) => b.amt - a.amt);
    const body = rows.map((a) => ({ cells: [T(label(a.k)), N(a.n), M(a.amt), N(a.rn.size), M(a.ramt), M(a.amt - a.ramt)] }));
    const s = rows.reduce((o, a) => ({ n: o.n + a.n, amt: o.amt + a.amt, rn: o.rn + a.rn.size, ramt: o.ramt + a.ramt }), { n: 0, amt: 0, rn: 0, ramt: 0 });
    return table(['xPayType', 'xPayTx', 'xPayAmt', 'xRefTx', 'xRefAmt', 'xNetAmt'], body, [T(t('xTotal')), N(s.n), M(s.amt), N(s.rn), M(s.ramt), M(s.amt - s.ramt)]);
  }
  function sRcpt() {
    const list = [];
    docs().forEach((d) => {
      if (d.ts >= X.from && d.ts <= X.to) list.push({ ts: d.ts, d, type: d.kind, amt: d.total });
      d.refunds.forEach((r) => { if (r.ts >= X.from && r.ts <= X.to) list.push({ ts: r.ts, d, type: 'refund', amt: -r.amt }); });
    });
    list.sort((a, b) => b.ts - a.ts);
    const cnt = { all: list.length, sale: list.filter((x) => x.type !== 'refund').length, refund: list.filter((x) => x.type === 'refund').length };
    const shown = list.filter((x) => X.rtab === 'all' || (X.rtab === 'sale' ? x.type !== 'refund' : x.type === 'refund'));
    let h = '<div class="xr-tiles three">' + [['all', 'xAll'], ['sale', 'xTSale'], ['refund', 'xTRefund']].map((x) =>
      '<button type="button" class="xr-tile" data-rtab="' + x[0] + '" aria-pressed="' + (X.rtab === x[0]) + '"><span>' + esc(t(x[1])) + '</span><b>' + cnt[x[0]] + '</b></button>').join('') + '</div>';
    const tl = { sale: 'xTSale', repair: 'xTRepair', refund: 'xTRefund' };
    const body = shown.map((x) => ({ kind: x.d.kind, id: x.d.id, cells: [T(x.d.no), T(dmy(x.ts) + ' ' + hm(x.ts)), T(x.d.who || '—'), T(x.d.cust || '—'), T(t(tl[x.type])), M(x.amt)] }));
    return h + table(['xNo', 'xDate', 'xEmpL', 'xCust', 'xType', 'xTotal'], body, null);
  }
  function sDisc() {
    const list = docs().filter((d) => d.disc > 0 && d.ts >= X.from && d.ts <= X.to).sort((a, b) => b.ts - a.ts);
    const sum = list.reduce((a, d) => a + d.disc, 0);
    const head = table(['xName', 'xApplied', 'xTotal'], list.length ? [{ cells: [T(t('xDiscName')), N(list.length), M(sum)] }] : [], null);
    const rows = list.map((d) => ({ kind: d.kind, id: d.id, cells: [T(d.no), T(dmy(d.ts) + ' ' + hm(d.ts)), T(d.cust || '—'), M(d.disc)] }));
    const first = csvRows;
    const second = table(['xNo', 'xDate', 'xCust', 'xDisc'], rows, rows.length ? [T(t('xTotal')), T(''), T(''), M(sum)] : null);
    return head.replace('<div class="xr-tools"><button type="button" class="btn" data-xcsv>' + esc(t('xCsv')) + '</button></div>', '') + second;
  }

  /* ---------- render ---------- */
  const root = $('view-reports');
  root.innerHTML = '<div class="xr-bar"><button type="button" class="btn" id="xr-prev" aria-label="prev">‹</button>' +
    '<select id="xr-preset" aria-label="Period"></select>' +
    '<input type="date" id="xr-from" aria-label="From"><span>–</span><input type="date" id="xr-to" aria-label="To">' +
    '<button type="button" class="btn" id="xr-next" aria-label="next">›</button></div>' +
    '<div class="hint warn" id="xr-warn" hidden></div><h2 class="xr-title" id="xr-title"></h2><div id="xr-body"></div>';

  function render() {
    const opts = [['today', 'xToday'], ['yday', 'xYday'], ['7d', 'x7d'], ['30d', 'x30d'], ['month', 'xMonth'], ['lastmonth', 'xLastMonth'], ['custom', 'xCustom']];
    $('xr-preset').innerHTML = opts.map((o) => '<option value="' + o[0] + '">' + esc(t(o[1])) + '</option>').join('');
    $('xr-preset').value = X.preset;
    $('xr-from').value = iso(X.from); $('xr-to').value = iso(X.to);
    $('xr-title').textContent = t(SUBKEY[X.sub]);
    const oldest = S.sales.reduce((m, s) => Math.min(m, s.ts), Infinity);
    const warn = $('xr-warn');
    warn.hidden = !(S.sales.length && X.from < Date.now() - 14 * DAY && oldest > X.from && oldest > Date.now() - 15 * DAY);
    warn.textContent = t('xWarn14');
    const ev = events();
    let h = '';
    if (X.sub === 'summary') h = sSummary(ev);
    else if (X.sub === 'item') h = sItem(ev);
    else if (X.sub === 'cat') h = sCat(ev);
    else if (X.sub === 'emp') h = sEmp(ev);
    else if (X.sub === 'pay') h = sPay();
    else if (X.sub === 'rcpt') h = sRcpt();
    else h = sDisc();
    if (ev.some((e) => e.gross > 0 && e.l.kind !== 'labor' && e.l.k == null) && (X.sub === 'summary' || X.sub === 'item' || X.sub === 'cat')) h += '<div class="hint">' + esc(t('xCostNote')) + '</div>';
    $('xr-body').innerHTML = h;
    Array.prototype.forEach.call(document.querySelectorAll('#nav [data-xnav]'), (b) => {
      if (b.dataset.xnav === X.sub) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
    });
  }
  function setSub(s) { X.sub = SUBS.indexOf(s) >= 0 ? s : 'summary'; }
  function shift(dir) {
    const n = Math.round((sod(X.to) - sod(X.from)) / DAY) + 1;
    X.from = sod(X.from + dir * n * DAY + 3600000); X.to = eod(X.from + (n - 1) * DAY + 3600000); X.preset = 'custom'; render();
  }
  $('xr-prev').addEventListener('click', () => shift(-1));
  $('xr-next').addEventListener('click', () => shift(1));
  $('xr-preset').addEventListener('change', (e) => { if (e.target.value !== 'custom') applyPreset(e.target.value); else X.preset = 'custom'; render(); });
  function dateChange() {
    const a = parseIso($('xr-from').value), b = parseIso($('xr-to').value);
    if (isNaN(a) || isNaN(b)) return;
    X.from = sod(Math.min(a, b)); X.to = eod(Math.max(a, b)); X.preset = 'custom'; render();
  }
  $('xr-from').addEventListener('change', dateChange);
  $('xr-to').addEventListener('change', dateChange);
  root.addEventListener('click', (e) => {
    const tile = e.target.closest('[data-metric]'); if (tile) { X.metric = tile.dataset.metric; render(); return; }
    const tab = e.target.closest('[data-rtab]'); if (tab) { X.rtab = tab.dataset.rtab; render(); return; }
    if (e.target.closest('[data-xcsv]')) { downloadCsv(); return; }
    const row = e.target.closest('tr[data-kind]'); if (row) c.openDoc(row.dataset.kind, row.dataset.id);
  });
  return { render, setSub };
}