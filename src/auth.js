// PIN login (ပိုင်ရှင် + ဝန်ထမ်း ၅ ယောက်အထိ) + အံဆွဲစာရင်း (shift) မှတ်တမ်း — ဒီစက်ရဲ့ localStorage ထဲမှာပဲ သိမ်းတယ်
// ⚠ ဒါက browser ထဲက အသုံးပြုသူ ခွဲခြားတဲ့ လုံခြုံမှုပေါ့ပေါ့ပဲ — server-side လုံခြုံရေး မဟုတ်ဘူး
const MAX_STAFF = 20;
// Google ခလုတ်ကို Supabase မှာ Google provider ဖွင့်ပြီးမှ ပြမယ် — .env ထဲ VITE_GOOGLE_LOGIN=1 ထည့်ရင် ပေါ်လာမယ်
const GOOGLE_ON = import.meta.env.VITE_GOOGLE_LOGIN === '1';
const TXT = {
  my: { tabShift: 'အံဆွဲစာရင်း', shLogout: 'ထွက်မည်', aSetupTitle: 'ပိုင်ရှင် အကောင့် ဖန်တီးပါ', aName: 'အမည်', aPin: 'PIN (ဂဏန်း ၄ လုံး)', aPin2: 'PIN ထပ်ရိုက်ပါ', aCreate: 'ဖန်တီးမည်',
    aPick: 'ဝင်မည့်သူ ရွေးပါ', aEnterPin: 'PIN ရိုက်ပါ', aWrong: 'PIN မှားနေပါတယ်', aBack: '← နောက်သို့', aMismatch: 'PIN နှစ်ခု မတူပါ', aPin4: 'PIN က ဂဏန်း ၄ လုံး ဖြစ်ရမယ်', aNeedName: 'အမည် ရိုက်ပါ',
    aOwner: 'ပိုင်ရှင်', aStaff: 'ဝန်ထမ်း', shOpenTitle: 'အံဆွဲစာရင်း စတင်ပါ', shStartCash: 'စတင်ငွေ ฿ (ဆိုင်ထဲက ငွေ)', shStart: 'အံဆွဲစာရင်း စတင်မည်', shCur: 'လက်ရှိ အံဆွဲစာရင်း', shSince: 'စတင်ချိန်', shOpenedBy: 'ဖွင့်ထားသူ', lockStaff: 'ဝန်ထမ်းမုဒ်သို့ ပြောင်း', gForgot: 'password မေ့နေလား?', gFTitle: 'password မေ့နေရင်', gSendCode: 'email ကို code ပို့မည်', gCodeSent: 'email ပို့ပြီး — email (spam ထဲလည်း) ထဲက "Reset password" link ကို ဒီ browser မှာပဲ နှိပ်ပါ။ (code ပါလာရင် အောက်မှာ ရိုက်ပါ)', gCode: 'email ထဲက code', gNewPw: 'password အသစ်', gChangePw: 'password အသစ် ပြောင်းမည်', gBackSignin: 'ဝင်ရန်စာမျက်နှာသို့ ပြန်မည်', gBadCode: 'code မှန်မှန် ရိုက်ပါ', gPwChanged: 'password ပြောင်းပြီး', ownBack: 'ပိုင်ရှင်အဖြစ် ပြန်ဝင်', ownPw: 'ပိုင်ရှင် password', ownGo: 'ဝင်မည်', ownWrong: 'password မှားနေတယ် (သို့) အင်တာနက်မရှိဘူး', noStaffYet: 'ဝန်ထမ်း မရှိသေးဘူး — ပိုင်ရှင်အဖြစ်ဝင်ပြီး Settings မှာ ထည့်ပါ',
    shCashSales: 'ငွေသား ရောင်းရငွေ', shCashRepair: 'ငွေသား ပြင်ဆင်ရေး', shExpected: 'ရှိရမယ့် ငွေ', shCounted: 'ရေတွက်ကြည့်တဲ့ ငွေ ฿', shDiff: 'ကွာခြားငွေ', shClose: 'အံဆွဲစာရင်း ပိတ်မည်',
    shNote: 'မှတ်ချက်', shHist: 'အံဆွဲစာရင်း မှတ်တမ်း', shNoHist: 'မှတ်တမ်း မရှိသေးပါ', shOpen: 'ဖွင့်ထား', shSigned: 'ဝင်ထားသူ', shClosed: 'အံဆွဲစာရင်း ပိတ်ပြီး', shStartCash0: 'စတင်ငွေ',
    alTitle: 'ပြင်/ဖျက်/ပြန်အမ်း မှတ်တမ်း', alvoid: 'ပယ်ဖျက်', aledit: 'ပြင်', alrefund: 'ပြန်အမ်း', alshift_open: 'အံဆွဲ ဖွင့်', alshift_close: 'အံဆွဲ ပိတ်', alNone: 'မှတ်တမ်း မရှိသေးဘူး', alsale: 'အရောင်း', alpurchase: 'အဝယ်', alrepair: 'ပြင်ဆင်ရေး', alshift: 'အံဆွဲ',
    sfTitle: 'ဝန်ထမ်း', sfAdd: 'ဝန်ထမ်း ထည့်ရန်', sfEdit: 'ဝန်ထမ်း ပြင်ရန်', sfMax: 'ဝန်ထမ်း ၅ ယောက်အထိပဲ ရတယ်', sfPinKeep: 'PIN မပြောင်းချင်ရင် ဗလာထား', sfDup: 'ဒီအမည် ရှိပြီးသား', sfSaved: 'သိမ်းပြီး', sfSave: 'သိမ်းမည်', sfDel: 'ဖျက်မည်', sfSure: 'သေချာလား? ထပ်နှိပ်ပါ',
    gSignupTitle: 'ဆိုင်အတွက် အကောင့်အသစ် ဖွင့်ပါ', gSigninTitle: 'ဆိုင်ထဲ ဝင်ပါ', gEmail: 'Gmail လိပ်စာ', gPassword: 'Password', gPassword2: 'Password ထပ်ရိုက်ပါ',
    gSignup: 'အကောင့်ဖွင့်မည်', gSignin: 'ဝင်မည်', gHaveAcc: 'အကောင့်ရှိပြီးသားလား? ဝင်ရန်', gNoAcc: 'အကောင့်မရှိသေးဘူးလား? အကောင့်အသစ် ဖွင့်ရန်',
    gBadEmail: 'Email လိပ်စာ မှန်အောင် ရိုက်ပါ', gShortPw: 'Password အနည်းဆုံး ၆ လုံး ရှိရမယ်', gMismatch: 'Password နှစ်ခု မတူပါ',
    gCheckEmail: 'Email ထဲကို confirm link ပို့ထားပါတယ် — နှိပ်ပြီးမှ ပြန်ဝင်ပါ', gSignOut: 'Gmail အကောင့် ထွက်ရန်',
    gGoogle: 'Google (Gmail) ဖြင့် ဝင်မည်', gOr: 'သို့မဟုတ်', sStoreTitle: 'ဆိုင် စတင်သတ်မှတ်ပါ', sStoreName: 'ဆိုင်အမည်', sOwnerName: 'ပိုင်ရှင် အမည်', sOwnerPin: 'ပိုင်ရှင် PIN (ဂဏန်း ၄ လုံး)',
    aRole: 'ရာထူး', rManager: 'မန်နေဂျာ', rCashier: 'ငွေကိုင်', aLocked: 'PIN အကြိမ်များစွာ မှားပြီ — ၁ မိနစ်စောင့်ပါ', sfOwnerPin: 'ပိုင်ရှင် PIN (အတည်ပြုဖို့)', sfOwnerWrong: 'ပိုင်ရှင် PIN မှားနေပါတယ်',
    sfBadRole: 'ရာထူး ရွေးပါ', sfNet: 'ချိတ်ဆက်မရပါ — ပြန်ကြိုးစားပါ', sfRetry: 'ပြန်ကြိုးစားမည်', sfLoading: 'ခဏစောင့်ပါ…', sfStore: 'ဆိုင်' },
  th: { tabShift: 'กะ', shLogout: 'ออกจากระบบ', aSetupTitle: 'สร้างบัญชีเจ้าของร้าน', aName: 'ชื่อ', aPin: 'PIN (ตัวเลข 4 หลัก)', aPin2: 'ใส่ PIN อีกครั้ง', aCreate: 'สร้าง',
    aPick: 'เลือกผู้ใช้', aEnterPin: 'ใส่ PIN', aWrong: 'PIN ไม่ถูกต้อง', aBack: '← ย้อนกลับ', aMismatch: 'PIN ทั้งสองไม่ตรงกัน', aPin4: 'PIN ต้องเป็นตัวเลข 4 หลัก', aNeedName: 'ใส่ชื่อ',
    aOwner: 'เจ้าของ', aStaff: 'พนักงาน', shOpenTitle: 'เริ่มกะ', shStartCash: 'เงินเริ่มต้น ฿ (เงินในลิ้นชัก)', shStart: 'เริ่มกะ', shCur: 'กะปัจจุบัน', shSince: 'เริ่มเมื่อ', shOpenedBy: 'เปิดโดย', lockStaff: 'เปลี่ยนเป็นโหมดพนักงาน', gForgot: 'ลืมรหัสผ่าน?', gFTitle: 'ลืมรหัสผ่าน', gSendCode: 'ส่งรหัสไปที่อีเมล', gCodeSent: 'ส่งอีเมลแล้ว — กดลิงก์ "Reset password" ในอีเมล (ดูในสแปมด้วย) ด้วยเบราว์เซอร์นี้ (ถ้ามีรหัส ให้กรอกด้านล่าง)', gCode: 'รหัสจากอีเมล', gNewPw: 'รหัสผ่านใหม่', gChangePw: 'เปลี่ยนรหัสผ่านใหม่', gBackSignin: 'กลับไปหน้าเข้าสู่ระบบ', gBadCode: 'กรอกรหัสให้ถูกต้อง', gPwChanged: 'เปลี่ยนรหัสผ่านแล้ว', ownBack: 'กลับเข้าเป็นเจ้าของ', ownPw: 'รหัสผ่านเจ้าของ', ownGo: 'เข้าสู่ระบบ', ownWrong: 'รหัสผ่านผิด หรือไม่มีอินเทอร์เน็ต', noStaffYet: 'ยังไม่มีพนักงาน — เข้าเป็นเจ้าของแล้วเพิ่มใน Settings',
    shCashSales: 'ยอดขายเงินสด', shCashRepair: 'งานซ่อมเงินสด', shExpected: 'เงินที่ควรมี', shCounted: 'เงินที่นับได้ ฿', shDiff: 'ส่วนต่าง', shClose: 'ปิดกะ',
    shNote: 'หมายเหตุ', shHist: 'ประวัติกะ', shNoHist: 'ยังไม่มีประวัติ', shOpen: 'เปิดอยู่', shSigned: 'ผู้ใช้', shClosed: 'ปิดกะแล้ว', shStartCash0: 'เงินเริ่มต้น',
    alTitle: 'ประวัติ แก้ไข/ยกเลิก/คืนเงิน', alvoid: 'ยกเลิก', aledit: 'แก้ไข', alrefund: 'คืนเงิน', alshift_open: 'เปิดลิ้นชัก', alshift_close: 'ปิดลิ้นชัก', alNone: 'ยังไม่มีประวัติ', alsale: 'ขาย', alpurchase: 'ซื้อเข้า', alrepair: 'ซ่อม', alshift: 'ลิ้นชัก',
    sfTitle: 'พนักงาน', sfAdd: 'เพิ่มพนักงาน', sfEdit: 'แก้ไขพนักงาน', sfMax: 'เพิ่มได้สูงสุด 5 คน', sfPinKeep: 'เว้นว่างถ้าไม่เปลี่ยน PIN', sfDup: 'มีชื่อนี้แล้ว', sfSaved: 'บันทึกแล้ว', sfSave: 'บันทึก', sfDel: 'ลบ', sfSure: 'แน่ใจไหม? กดอีกครั้ง',
    gSignupTitle: 'สร้างบัญชีร้านค้า', gSigninTitle: 'เข้าสู่ระบบ', gEmail: 'อีเมล Gmail', gPassword: 'รหัสผ่าน', gPassword2: 'ยืนยันรหัสผ่าน',
    gSignup: 'สร้างบัญชี', gSignin: 'เข้าสู่ระบบ', gHaveAcc: 'มีบัญชีแล้ว? เข้าสู่ระบบ', gNoAcc: 'ยังไม่มีบัญชี? สร้างบัญชีใหม่',
    gBadEmail: 'กรุณาใส่อีเมลให้ถูกต้อง', gShortPw: 'รหัสผ่านต้องมีอย่างน้อย 6 ตัว', gMismatch: 'รหัสผ่านไม่ตรงกัน',
    gCheckEmail: 'เราส่งลิงก์ยืนยันไปที่อีเมลแล้ว กดยืนยันก่อนเข้าสู่ระบบ', gSignOut: 'ออกจากบัญชี Gmail',
    gGoogle: 'เข้าสู่ระบบด้วย Google (Gmail)', gOr: 'หรือ', sStoreTitle: 'ตั้งค่าร้านค้า', sStoreName: 'ชื่อร้าน', sOwnerName: 'ชื่อเจ้าของ', sOwnerPin: 'PIN เจ้าของ (ตัวเลข 4 หลัก)',
    aRole: 'ตำแหน่ง', rManager: 'ผู้จัดการ', rCashier: 'แคชเชียร์', aLocked: 'ใส่ PIN ผิดหลายครั้ง — รอ 1 นาที', sfOwnerPin: 'PIN เจ้าของ (เพื่อยืนยัน)', sfOwnerWrong: 'PIN เจ้าของไม่ถูกต้อง',
    sfBadRole: 'เลือกตำแหน่ง', sfNet: 'เชื่อมต่อไม่ได้ — ลองอีกครั้ง', sfRetry: 'ลองอีกครั้ง', sfLoading: 'รอสักครู่…', sfStore: 'ร้าน' },
};
async function sha(s) {
  try { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)); return Array.from(new Uint8Array(b)).map((x) => x.toString(16).padStart(2, '0')).join(''); }
  catch (e) { return 'p:' + s; }
}
export function initAuth(c) {
  const { S, I18N, $, esc, t, money, fmt, parseNum, toast, hm, dmy, key, setTab, db } = c;
  Object.assign(I18N.my, TXT.my); Object.assign(I18N.th, TXT.th);
  let D = { users: [], shifts: [], uid: '' };
  try { const d = JSON.parse(localStorage.getItem(key) || 'null'); if (d && Array.isArray(d.users)) D = Object.assign(D, d); } catch (e) { /* ignore */ }
  const persist = () => { if (window.__wiping) return; try { localStorage.setItem(key, JSON.stringify(D)); } catch (e) { /* ignore */ } if (db && db.auth) schedShifts(); };
  /* A different Gmail account signed in on this device: drop the previous shop's local copy (sales, purchases, staff, cache...) and reload, so the new account starts clean. */
  function ownerChanged(uid) {
    const base = key.replace(/_auth$/, ''), K = base + '_owner';
    let prev = '';
    try { prev = localStorage.getItem(K) || ''; if (!prev) { const c = JSON.parse(localStorage.getItem(base + '_cache') || 'null'); prev = (c && c.uid) || ''; } } catch (e) { /* ignore */ }
    if (prev && prev !== uid) {
      window.__wiping = true;
      try { Object.keys(localStorage).filter((k) => k.indexOf(base) === 0).forEach((k) => localStorage.removeItem(k)); localStorage.setItem(K, uid); } catch (e) { /* ignore */ }
      location.reload();
      return true;
    }
    try { localStorage.setItem(K, uid); } catch (e) { /* ignore */ }
    return false;
  }
  /* ---- အံဆွဲ (shift) ကို Supabase ထဲ သိမ်း — စက်ဘယ်ဟာကမဆို ပိုင်ရှင်က အားလုံးကြည့်လို့ရ ---- */
  let shSnap = {}, shTimer = null, shBusy = false;
  const shRow = (x) => ({ id: x.id, uid: x.uid, name: x.name, open_ts: x.open, close_ts: x.close || null, data: x });
  function schedShifts() { clearTimeout(shTimer); shTimer = setTimeout(pushShifts, 600); }
  async function pushShifts() {
    if (!db || !db.auth || shBusy) return;
    shBusy = true;
    try {
      const up = [], snap = {};
      D.shifts.forEach((x) => { const j = JSON.stringify(x); snap[x.id] = j; if (shSnap[x.id] !== j) up.push(shRow(x)); });
      if (up.length) await db.upsert('shifts', up, 'store_id,id');
      shSnap = snap;
    } catch (e) { console.warn('shifts sync', e); clearTimeout(shTimer); shTimer = setTimeout(pushShifts, 8000); }
    shBusy = false;
  }
  async function pullShifts() {
    if (!db || !db.auth) return;
    const rows = await db.fetchTable('shifts', 'open_ts', false, { limit: 100 });
    rows.forEach((r) => {
      const x = r.data || {}; if (!x.id) return;
      const i = D.shifts.findIndex((y) => y.id === x.id);
      if (i < 0) D.shifts.push(x); else if (r.close_ts || !D.shifts[i].close) D.shifts[i] = x;
      shSnap[x.id] = JSON.stringify(D.shifts[i < 0 ? D.shifts.length - 1 : i]);
    });
    D.shifts.sort((a, b) => b.open - a.open);
    try { localStorage.setItem(key, JSON.stringify(D)); } catch (e) { /* ignore */ }
    pushShifts();
  }
  /* ---- ပြင်/ဖျက်/ပြန်အမ်း မှတ်တမ်း (အမြဲကျန် — app ထဲက ပြန်ဖျက်လို့မရ) ---- */
  const AQ = key + '_aq';
  const aqGet = () => { try { return JSON.parse(localStorage.getItem(AQ) || '[]'); } catch (e) { return []; } };
  const aqSet = (v) => { try { localStorage.setItem(AQ, JSON.stringify(v)); } catch (e) { /* ignore */ } };
  let aqBusy = false;
  async function flushAudit() {
    if (!db || !db.auth || aqBusy) return;
    aqBusy = true;
    try { let q = aqGet(); while (q.length) { await db.insert('audit_log', q[0]); q = q.slice(1); aqSet(q); } }
    catch (e) { console.warn('audit sync', e); setTimeout(flushAudit, 10000); }
    aqBusy = false;
  }
  function audit(action, kind, doc, detail) {
    const u = D.users.find((x) => x.id === D.uid) || null;
    const row = { ts: Date.now(), staff_id: u ? u.id : '', staff_name: u ? u.name : '', action, kind, doc_no: doc || '', detail: detail || {} };
    if (db && db.auth) { aqSet(aqGet().concat([row])); flushAudit(); }
    else { D.audit = [row].concat(D.audit || []).slice(0, 300); try { localStorage.setItem(key, JSON.stringify(D)); } catch (e) { /* ignore */ } }
  }
  const r2 = (n) => Math.round(n * 100) / 100;
  const cloud = !!(db && db.auth);                 // Supabase connected -> two-tier login; no .env -> local demo PIN system
  let CL = { store: null };                         // cloud: this Gmail account's store
  let ownerPin = '';                                // owner PIN kept in memory only (never stored) to authorise staff changes
  const me = () => D.users.find((u) => u.id === D.uid) || null;
  const isOwner = () => !!me() && me().role === 'owner';
  /* ONE shared open shift for the whole shop: whoever signs in with a PIN joins it; it stays open until someone closes it. */
  const myShift = () => (me() ? D.shifts.find((s) => !s.close) || null : null);
  // ခွင့်ပြုချက် ဇယား — ပိုင်ရှင်: အကုန် · မန်နေဂျာ: Settings မှလွဲပြီး အကုန် · ငွေကိုင်/ဝန်ထမ်း: အရောင်း၊ အဝယ်၊ ပြင်ဆင်ရေး၊ အံဆွဲစာရင်း၊ ဘောင်ချာများ (အကုန်မြင်ရ)
  const WORK = ['sales', 'purchase', 'repair', 'receipts', 'shift'];
  const PERMS = { manager: WORK.concat(['products', 'customers', 'reports']), cashier: WORK, staff: WORK };
  const can = (tab) => isOwner() || (!!me() && (PERMS[me().crole || 'staff'] || WORK).indexOf(tab) >= 0);
  const roleLbl = (u) => t(u.crole === 'manager' ? 'rManager' : u.crole === 'cashier' ? 'rCashier' : u.role === 'owner' ? 'aOwner' : 'aStaff');
  const mapStaff = (rows) => { D.users = rows.map((r) => ({ id: r.id, name: r.name, role: r.role === 'owner' ? 'owner' : 'staff', crole: r.role })); if (D.lp) Object.keys(D.lp).forEach((k) => { if (!D.users.some((u) => u.id === k)) delete D.lp[k]; }); persist(); };

  /* ---------- overlay ---------- */
  const ov = document.createElement('div'); ov.id = 'auth'; ov.className = 'auth'; ov.hidden = true; document.body.appendChild(ov);
  let pinBuf = '', pickUser = null;
  const initial = (n) => esc((n || '?').trim().charAt(0).toUpperCase());

  function stage() {
    ov.className = 'auth';
    document.body.classList.toggle('locked', true); ov.hidden = false; pinBuf = '';
    if (!D.users.length) return cloud ? cloudStage() : stageSetup();
    if (cloud && D.mode !== 'staff') {           // owner mode (signed in with email+password): straight to back office, no PIN, no shift
      const ow = D.users.find((x) => x.role === 'owner');
      if (ow) { if (D.uid !== ow.id) { D.uid = ow.id; persist(); } return unlock(); }
    }
    if (!me()) return stagePick();
    if (!myShift()) return stageOpen();
    unlock();
  }

  /* ---------- Gmail (email+password) gate — sits in front of the local PIN system above.
     On a device where no one is signed in to the shop's Gmail+password account, this shows
     first; only once that succeeds does the familiar PIN screen (stage()) run. Each device
     signs in to the cloud account once and stays signed in (persistSession) — the local PIN
     setup below still happens per-device, same as before, exactly like Loyverse's employee PIN. */
  let atCloudGate = false, cloudMode = 'signin';
  function showCloudGate(mode) {
    atCloudGate = true; cloudMode = mode || 'signin';
    document.body.classList.toggle('locked', true); ov.hidden = false;
    renderCloud();
  }
  function cloudMsg(text) { const m = $('cl-msg'); if (m) { m.textContent = text || ''; m.hidden = !text; } }
  function renderCloud() {
    ov.className = 'auth cloud';
    const isUp = cloudMode === 'signup';
    ov.innerHTML = '<div class="au-card">' +
      '<h2>' + esc(t(isUp ? 'gSignupTitle' : 'gSigninTitle')) + '</h2>' +
      (GOOGLE_ON ?       '<button type="button" class="btn big cl-google" id="cl-g"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M23 12.3c0-.8-.1-1.5-.2-2.2H12v4.2h6.2a5.3 5.3 0 0 1-2.3 3.5v2.9h3.7c2.2-2 3.4-5 3.4-8.4z"/><path fill="#34A853" d="M12 23.5c3.1 0 5.7-1 7.6-2.8l-3.7-2.9c-1 .7-2.3 1.1-3.9 1.1-3 0-5.5-2-6.4-4.8H1.8v3A11.5 11.5 0 0 0 12 23.5z"/><path fill="#FBBC05" d="M5.6 14.1a6.9 6.9 0 0 1 0-4.4v-3H1.8a11.5 11.5 0 0 0 0 10.4z"/><path fill="#EA4335" d="M12 5.4c1.7 0 3.2.6 4.4 1.7l3.3-3.3A11.5 11.5 0 0 0 1.8 6.7l3.8 3c.9-2.800 3.400-4.300 6.400-4.300z"/></svg>' + esc(t('gGoogle')) + '</button>' +
      '<div class="au-or"><span>' + esc(t('gOr')) + '</span></div>' : '') +
      '<label class="fld"><span>' + esc(t('gEmail')) + '</span><input id="cl-email" type="email" inputmode="email" autocomplete="username" placeholder="you@gmail.com"></label>' +
      '<label class="fld"><span>' + esc(t('gPassword')) + '</span><input id="cl-pw" type="password" autocomplete="' + (isUp ? 'new-password' : 'current-password') + '"></label>' +
      (isUp ? '<label class="fld"><span>' + esc(t('gPassword2')) + '</span><input id="cl-pw2" type="password" autocomplete="new-password"></label>' : '') +
      '<div class="hint warn" id="cl-msg" hidden></div>' +
      '<button type="button" class="btn primary big" id="cl-go">' + esc(t(isUp ? 'gSignup' : 'gSignin')) + '</button>' +
      '<button type="button" class="btn link" id="cl-sw">' + esc(t(isUp ? 'gHaveAcc' : 'gNoAcc')) + '</button>' + (isUp ? '' : '<button type="button" class="btn link" id="cl-fp">' + esc(t('gForgot')) + '</button>') + '</div>';
    if ($('cl-g')) $('cl-g').addEventListener('click', async () => {
      try { await db.auth.signInWithGoogle(); } catch (err) { cloudMsg((err && err.message) || String(err)); }
    });
    $('cl-go').addEventListener('click', cloudSubmit);
    if ($('cl-fp')) $('cl-fp').addEventListener('click', () => renderForgot(($('cl-email').value || '').trim()));
    $('cl-sw').addEventListener('click', () => { cloudMode = isUp ? 'signin' : 'signup'; renderCloud(); });
    ov.querySelectorAll('input').forEach((inp) => inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); cloudSubmit(); } }));
    $('cl-email').focus();
  }
  /* ---------- forgot password: e-mail code -> new password ---------- */
  let recovering = false;                                         // while true the new session (from the code) must not skip the new-password step
  function renderForgot(email0) {
    ov.className = 'auth cloud';
    ov.innerHTML = '<div class="au-card"><h2>' + esc(t('gFTitle')) + '</h2>' +
      '<label class="fld"><span>' + esc(t('gEmail')) + '</span><input id="fp-email" type="email" inputmode="email" autocomplete="username" value="' + esc(email0 || '') + '"></label>' +
      '<div class="hint warn" id="cl-msg" hidden></div><button type="button" class="btn primary big" id="fp-send">' + esc(t('gSendCode')) + '</button>' +
      '<button type="button" class="btn link" id="fp-have">' + esc(t('gCode')) + '</button><button type="button" class="btn link" id="fp-back">' + esc(t('gBackSignin')) + '</button></div>';
    $('fp-back').addEventListener('click', () => { cloudMode = 'signin'; renderCloud(); });
    const next = () => { const e = ($('fp-email').value || '').trim(); if (!/^\S+@\S+\.\S+$/.test(e)) { cloudMsg(t('gBadEmail')); return false; } renderForgotCode(e, ''); return true; };
    $('fp-have').addEventListener('click', next);
    $('fp-send').addEventListener('click', async () => {
      const e = ($('fp-email').value || '').trim(); if (!/^\S+@\S+\.\S+$/.test(e)) { cloudMsg(t('gBadEmail')); return; }
      const b = $('fp-send'); b.disabled = true; cloudMsg('');
      try { await db.auth.sendReset(e); renderForgotCode(e, t('gCodeSent')); }
      catch (err) { cloudMsg((err && err.message) || String(err)); b.disabled = false; }
    });
    $('fp-email').focus();
  }
  function renderNewPassword() {
    ov.hidden = false; document.body.classList.toggle('locked', true); ov.className = 'auth cloud';
    ov.innerHTML = '<div class="au-card"><h2>' + esc(t('gNewPw')) + '</h2>' +
      '<label class="fld"><span>' + esc(t('gNewPw')) + '</span><input id="np-pw" type="password" autocomplete="new-password"></label>' +
      '<label class="fld"><span>' + esc(t('gPassword2')) + '</span><input id="np-pw2" type="password" autocomplete="new-password"></label>' +
      '<div class="hint warn" id="cl-msg" hidden></div><button type="button" class="btn primary big" id="np-go">' + esc(t('gChangePw')) + '</button></div>';
    const go = async () => {
      const pw = $('np-pw').value || '';
      if (pw.length < 6) { cloudMsg(t('gShortPw')); return; }
      if (pw !== ($('np-pw2').value || '')) { cloudMsg(t('gMismatch')); return; }
      const b = $('np-go'); b.disabled = true; cloudMsg('');
      try { await db.auth.setPassword(pw); recovering = false; atCloudGate = false; D.uid = ''; ownerPin = ''; D.mode = 'owner'; persist(); toast(t('gPwChanged')); cloudStage(); }
      catch (err) { cloudMsg((err && err.message) || String(err)); b.disabled = false; }
    };
    $('np-go').addEventListener('click', go);
    ov.querySelectorAll('input').forEach((inp) => inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); go(); } }));
    $('np-pw').focus();
  }
  function renderForgotCode(email, note) {
    ov.className = 'auth cloud';
    ov.innerHTML = '<div class="au-card"><h2>' + esc(t('gFTitle')) + '</h2><p class="hint" style="text-align:center">' + esc(email) + (note ? '<br>' + esc(note) : '') + '</p>' +
      '<label class="fld"><span>' + esc(t('gCode')) + '</span><input id="fp-code" inputmode="numeric" autocomplete="one-time-code" maxlength="8"></label>' +
      '<label class="fld"><span>' + esc(t('gNewPw')) + '</span><input id="fp-pw" type="password" autocomplete="new-password"></label>' +
      '<label class="fld"><span>' + esc(t('gPassword2')) + '</span><input id="fp-pw2" type="password" autocomplete="new-password"></label>' +
      '<div class="hint warn" id="cl-msg" hidden></div><button type="button" class="btn primary big" id="fp-go">' + esc(t('gChangePw')) + '</button>' +
      '<button type="button" class="btn link" id="fp-resend">' + esc(t('gSendCode')) + '</button><button type="button" class="btn link" id="fp-back">' + esc(t('gBackSignin')) + '</button></div>';
    $('fp-back').addEventListener('click', () => { cloudMode = 'signin'; renderCloud(); });
    $('fp-resend').addEventListener('click', async () => { cloudMsg(''); try { await db.auth.sendReset(email); cloudMsg(t('gCodeSent')); } catch (err) { cloudMsg((err && err.message) || String(err)); } });
    const go = async () => {
      const code = ($('fp-code').value || '').replace(/\s/g, ''), pw = $('fp-pw').value || '';
      if (!/^\d{6,8}$/.test(code)) { cloudMsg(t('gBadCode')); return; }
      if (pw.length < 6) { cloudMsg(t('gShortPw')); return; }
      if (pw !== ($('fp-pw2').value || '')) { cloudMsg(t('gMismatch')); return; }
      const b = $('fp-go'); b.disabled = true; cloudMsg(''); recovering = true;
      try {
        await db.auth.verifyReset(email, code);
        await db.auth.setPassword(pw);
        recovering = false; atCloudGate = false; D.uid = ''; ownerPin = ''; D.mode = 'owner'; persist(); toast(t('gPwChanged')); cloudStage();
      } catch (err) { recovering = false; cloudMsg((err && err.message) || String(err)); b.disabled = false; }
    };
    $('fp-go').addEventListener('click', go);
    ov.querySelectorAll('input').forEach((inp) => inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); go(); } }));
    $('fp-code').focus();
  }
  async function cloudSubmit() {
    const email = ($('cl-email').value || '').trim(), pw = $('cl-pw').value || '';
    const isUp = cloudMode === 'signup';
    if (!/^\S+@\S+\.\S+$/.test(email)) { cloudMsg(t('gBadEmail')); return; }
    if (pw.length < 6) { cloudMsg(t('gShortPw')); return; }
    if (isUp && pw !== ($('cl-pw2').value || '')) { cloudMsg(t('gMismatch')); return; }
    cloudMsg('');
    const btn = $('cl-go'); btn.disabled = true;
    try {
      if (isUp) {
        const res = await db.auth.signUp(email, pw);
        if (!res.session) { cloudMsg(t('gCheckEmail')); btn.disabled = false; return; }
      } else {
        await db.auth.signIn(email, pw);
      }
      // db.auth.onChange below picks up the new session and moves on to stage()
    } catch (err) {
      cloudMsg((err && err.message) || String(err)); btn.disabled = false;
    }
  }
  async function boot() {
    document.body.classList.toggle('locked', true); ov.hidden = false; ov.className = 'auth';
    if (!db || !db.auth) { stage(); return; }   // demo mode (no .env): no cloud gate
    // registered up front (not only on first login) so a later sign-out always re-locks to this gate
    db.auth.onChange((sess, evt) => {
      if (sess && sess.user && ownerChanged(sess.user.id)) return;
      if (evt === 'PASSWORD_RECOVERY') { recovering = true; atCloudGate = true; renderNewPassword(); return; }   // came back from the e-mail link
      if (recovering) return;
      if (sess && atCloudGate) { atCloudGate = false; D.uid = ''; ownerPin = ''; D.mode = 'owner'; persist(); cloudStage(); }
      else if (!sess && !atCloudGate && navigator.onLine !== false) { D.uid = ''; D.linked = false; D.lp = {}; D.users = []; ownerPin = ''; CL.store = null; persist(); showCloudGate('signin'); }
    });
    let session = null;
    try { session = await db.auth.getSession(); } catch (e) { /* ignore, fall through to login */ }
    if (session && session.user && ownerChanged(session.user.id)) return;
    if (recovering) return;
    if (session) { D.uid = ''; persist(); cloudStage(); return; }      // app opened on a linked device -> straight to the PIN screen
    if (D.linked && D.users.length && navigator.onLine === false) { D.uid = ''; persist(); stage(); return; }   // offline: PIN screen from the saved staff list
    showCloudGate('signin');
  }
  function cloudSignOut() { if (db && db.auth) db.auth.signOut(); }
  function unlock() {
    ov.hidden = true; ov.innerHTML = ''; document.body.classList.remove('locked');
    applyRole(); if (!can(S.tab)) setTab('sales'); else c.render();
  }
  /* ---------- Tier 2 routing (cloud): Gmail ok -> store? -> PIN screen -> shift -> POS ---------- */
  async function loadCloud() {
    CL.store = await db.myStore();
    if (!CL.store) return false;
    mapStaff(await db.staffList());
    D.linked = true; persist();
    return true;
  }
  async function cloudStage() {
    document.body.classList.toggle('locked', true); ov.hidden = false; ov.className = 'auth';
    ov.innerHTML = '<div class="au-card"><p class="hint" style="text-align:center">' + esc(t('sfLoading')) + '</p></div>';
    try {
      if (!(await loadCloud())) { stageStoreSetup(); return; }
    } catch (err) {
      if (D.linked && D.users.length) { stage(); return; }                 // offline / Supabase unreachable: use the saved staff list
      ov.innerHTML = '<div class="au-card"><div class="hint warn" style="text-align:center">' + esc(t('sfNet')) + '</div><button type="button" class="btn primary big" id="cl-retry">' + esc(t('sfRetry')) + '</button><button type="button" class="btn link" id="cl-out2">' + esc(t('gSignOut')) + '</button></div>';
      $('cl-retry').addEventListener('click', cloudStage); $('cl-out2').addEventListener('click', cloudSignOut);
      return;
    }
    stage();
  }
  function stageStoreSetup() {
    ov.className = 'auth';
    ov.innerHTML = head(t('sStoreTitle')) + '<label class="fld"><span>' + esc(t('sStoreName')) + '</span><input id="au-store" autocomplete="off"></label>' +
      '<label class="fld"><span>' + esc(t('sOwnerName')) + '</span><input id="au-n" autocomplete="off"></label>' +
      '<div class="hint warn" id="au-msg" hidden></div><button type="button" class="btn primary big" id="au-go">' + esc(t('aCreate')) + '</button>' +
      '<button type="button" class="btn link" id="cl-out2">' + esc(t('gSignOut')) + '</button></div>';
    $('cl-out2').addEventListener('click', cloudSignOut);
    $('au-go').addEventListener('click', async () => {
      const sn = $('au-store').value.trim(), n = $('au-n').value.trim(), m = $('au-msg'), b = $('au-go');
      const p1 = String(1000 + Math.floor(Math.random() * 9000));   // owner has no PIN any more: a random one is stored and never used
      const bad = !sn ? t('sStoreName') : !n ? t('aNeedName') : '';
      if (bad) { m.textContent = bad; m.hidden = false; return; }
      b.disabled = true;
      try {
        const r = await db.rpc('setup_store', { p_store_name: sn, p_owner_name: n, p_pin: p1 });
        if (!r || !r.ok) { m.textContent = (r && r.reason) || t('sfNet'); m.hidden = false; b.disabled = false; return; }
        D.uid = r.owner_id; D.mode = 'owner'; persist();       // owner goes straight to the back office
        cloudStage();
      } catch (err) { m.textContent = t('sfNet'); m.hidden = false; b.disabled = false; }
    });
    $('au-store').focus();
  }
  function applyRole() {
    document.querySelectorAll('#nav [data-tab]').forEach((el) => { el.hidden = !can(el.dataset.tab); });   // မခွင့်ပြုတဲ့ menu ကို ဖျောက်
    const xs = $('nav-xsub'); if (xs && !can('reports')) xs.hidden = true;
    document.querySelectorAll('[data-logout] span').forEach((sp) => { const k = cloud && D.mode !== 'staff' ? 'lockStaff' : 'shLogout'; sp.dataset.t = k; sp.textContent = t(k); });
  }
  function head(title) { return '<div class="au-card"><h2>' + esc(title) + '</h2>'; }

  function stageSetup() {
    ov.innerHTML = head(t('aSetupTitle')) + '<label class="fld"><span>' + esc(t('aName')) + '</span><input id="au-n" autocomplete="off"></label>' +
      '<label class="fld"><span>' + esc(t('aPin')) + '</span><input id="au-p1" type="password" inputmode="numeric" maxlength="4" autocomplete="off"></label>' +
      '<label class="fld"><span>' + esc(t('aPin2')) + '</span><input id="au-p2" type="password" inputmode="numeric" maxlength="4" autocomplete="off"></label>' +
      '<div class="hint warn" id="au-msg" hidden></div><button type="button" class="btn primary big" id="au-go">' + esc(t('aCreate')) + '</button></div>';
    $('au-go').addEventListener('click', async () => {
      const n = $('au-n').value.trim(), p1 = $('au-p1').value, p2 = $('au-p2').value, m = $('au-msg');
      const bad = !n ? t('aNeedName') : !/^\d{4}$/.test(p1) ? t('aPin4') : p1 !== p2 ? t('aMismatch') : '';
      if (bad) { m.textContent = bad; m.hidden = false; return; }
      const id = 'u' + Date.now();
      D.users.push({ id, name: n, role: 'owner', pin: await sha(id + ':' + p1) }); D.uid = id; persist(); stage();
    });
    $('au-n').focus();
  }
  function stageOwnerBack() {
    ov.innerHTML = head(t('ownBack')) + '<label class="fld"><span>' + esc(t('ownPw')) + '</span><input id="ow-pw" type="password" autocomplete="current-password"></label>' +
      '<div class="hint warn" id="au-msg" hidden></div><button type="button" class="btn primary big" id="ow-go">' + esc(t('ownGo')) + '</button>' +
      '<button type="button" class="btn link" id="ow-x">' + esc(t('aBack')) + '</button><button type="button" class="btn link" id="ow-out">' + esc(t('gSignOut')) + '</button></div>';
    const go = async () => {
      const m = $('au-msg'), b = $('ow-go'); b.disabled = true;
      try { await db.auth.reauth($('ow-pw').value); D.mode = 'owner'; D.uid = ''; persist(); stage(); }
      catch (err) { m.textContent = t('ownWrong'); m.hidden = false; b.disabled = false; $('ow-pw').select(); }
    };
    $('ow-go').addEventListener('click', go); $('ow-pw').addEventListener('keydown', (e) => { if (e.key === 'Enter') go(); });
    $('ow-x').addEventListener('click', stagePick); $('ow-out').addEventListener('click', cloudSignOut); $('ow-pw').focus();
  }
  function stagePick() {
    const list = cloud ? D.users.filter((x) => x.role !== 'owner') : D.users;
    ov.innerHTML = head(t('aPick')) + (list.length ? '' : '<p class="hint" style="text-align:center">' + esc(t('noStaffYet')) + '</p>') + '<div class="au-users">' + list.map((u) => '<button type="button" data-u="' + esc(u.id) + '"><i>' + initial(u.name) + '</i><b>' + esc(u.name) + '</b><small>' + esc(roleLbl(u)) + '</small></button>').join('') + '</div>' + (cloud ? '<button type="button" class="btn link" id="au-own">' + esc(t('ownBack')) + '</button>' : '') + '</div>';
    if ($('au-own')) $('au-own').addEventListener('click', stageOwnerBack);
    ov.querySelectorAll('[data-u]').forEach((b) => b.addEventListener('click', () => { pickUser = D.users.find((u) => u.id === b.dataset.u); stagePin(); }));
  }
  function dots() { return '<div class="au-dots">' + [0, 1, 2, 3].map((i) => '<span class="' + (i < pinBuf.length ? 'on' : '') + '"></span>').join('') + '</div>'; }
  function stagePin() {
    pinBuf = '';
    ov.innerHTML = head(pickUser.name) + '<p class="hint" style="text-align:center">' + esc(t('aEnterPin')) + '</p><div id="au-dots">' + dots() + '</div><div class="hint warn" id="au-msg" hidden style="text-align:center">' + esc(t('aWrong')) + '</div>' +
      '<div class="au-pad">' + [1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => '<button type="button" data-k="' + n + '">' + n + '</button>').join('') +
      '<button type="button" data-k="back" class="alt">' + esc(t('aBack')) + '</button><button type="button" data-k="0">0</button><button type="button" data-k="del" class="alt">⌫</button></div></div>';
    ov.querySelector('.au-pad').addEventListener('click', (e) => { const b = e.target.closest('[data-k]'); if (b) key1(b.dataset.k); });
  }
  let pinBusy = false;
  async function key1(k) {
    if (pinBusy) return;
    if (k === 'back') { pickUser = null; stagePick(); return; }
    if (k === 'del') pinBuf = pinBuf.slice(0, -1); else if (pinBuf.length < 4) pinBuf += k;
    $('au-dots').innerHTML = dots(); $('au-msg').hidden = true;
    if (pinBuf.length === 4) {
      let ok = false, why = 'wrong';
      if (cloud) {
        pinBusy = true;
        try { const r = await db.rpc('verify_pin', { p_staff_id: pickUser.id, p_pin: pinBuf }); ok = !!(r && r.ok); why = (r && r.reason) || 'wrong'; if (ok) { D.lp = D.lp || {}; D.lp[pickUser.id] = await sha(pickUser.id + ':' + pinBuf); D.fails = 0; } }
        catch (err) { why = 'net'; }
        if (why === 'net' && D.lp && D.lp[pickUser.id]) {            // no internet: check against the copy saved at the last online login
          if ((D.lockUntil || 0) > Date.now()) why = 'locked';
          else {
            ok = (await sha(pickUser.id + ':' + pinBuf)) === D.lp[pickUser.id]; why = ok ? '' : 'wrong';
            if (ok) D.fails = 0; else { D.fails = (D.fails || 0) + 1; if (D.fails >= 5) { D.fails = 0; D.lockUntil = Date.now() + 60000; why = 'locked'; } }
            persist();
          }
        }
        pinBusy = false;
      } else ok = (await sha(pickUser.id + ':' + pinBuf)) === pickUser.pin;
      if (ok) { if (cloud) { try { await pullShifts(); } catch (e) { /* offline: local copy */ } flushAudit(); } D.uid = pickUser.id; ownerPin = pickUser.role === 'owner' ? pinBuf : ''; persist(); stage(); }
      else {
        pinBuf = ''; $('au-dots').innerHTML = dots();
        const m = $('au-msg'); m.textContent = t(why === 'locked' ? 'aLocked' : why === 'net' ? 'sfNet' : 'aWrong'); m.hidden = false;
        ov.classList.add('shake'); setTimeout(() => ov.classList.remove('shake'), 400);
      }
    }
  }
  document.addEventListener('keydown', (e) => {
    if (ov.hidden || !pickUser || !$('au-dots') || e.ctrlKey || e.metaKey) return;
    if (/^\d$/.test(e.key)) key1(e.key); else if (e.key === 'Backspace') key1('del');
  });
  function stageOpen() {
    const u = me();
    ov.innerHTML = head(t('shOpenTitle')) + '<p class="hint" style="text-align:center">' + esc(t('shSigned')) + ': <b>' + esc(u.name) + '</b></p>' +
      '<label class="fld"><span>' + esc(t('shStartCash')) + '</span><input id="au-cash" class="num" inputmode="decimal" autocomplete="off"></label>' +
      '<button type="button" class="btn primary big" id="au-go">' + esc(t('shStart')) + '</button><button type="button" class="btn link" id="au-out">' + esc(t('shLogout')) + '</button></div>';
    $('au-go').addEventListener('click', () => {
      if (myShift()) { stage(); return; }   // someone opened it meanwhile — just join it
      const r = parseNum($('au-cash').value); if (r.err) return;
      D.shifts.unshift({ id: 's' + Date.now(), uid: u.id, name: u.name, open: Date.now(), openCash: r.v || 0, close: null }); audit('shift_open', 'shift', '', { cash: r.v || 0 }); persist(); stage();
    });
    $('au-out').addEventListener('click', logout); $('au-cash').focus();
  }
  function logout() { D.uid = ''; ownerPin = ''; if (cloud) D.mode = 'staff'; persist(); stage(); }   // cloud: lock this device to staff PIN mode

  /* ---------- အံဆွဲစာရင်း screen (app ထဲ) ---------- */
  function cashIn(sh) {
    const to = sh.close || Date.now(); let s = 0, r = 0;
    S.sales.forEach((x) => { if (!x.void && (x.pay || 'cash') === 'cash' && x.ts >= sh.open && x.ts <= to) s += x.total || 0; });
    S.repairs.forEach((x) => { const ts = x.doneTs || x.ts; if (!x.void && x.status === 'done' && x.pay === 'cash' && ts >= sh.open && ts <= to) r += Math.max(0, Math.min(x.rcv || 0, (x.total || 0) - (x.dep || 0))); });
    return { s: r2(s), r: r2(r) };
  }
  const root = $('view-shift');
  let lastPull = 0;
  const detailTxt = (d) => Object.keys(d || {}).filter((k) => k !== 'by' && d[k] !== '' && d[k] != null).map((k) => k + ': ' + (Array.isArray(d[k]) ? d[k].join(', ') : d[k])).join(' · ');
  async function loadLog() {
    let rows = [];
    try { rows = cloud ? await db.fetchTable('audit_log', 'ts', false, { limit: 100 }) : (D.audit || []); } catch (e) { rows = []; }
    const box = $('au-log'); if (!box) return;
    box.innerHTML = '<div class="listhead"><b>' + esc(t('alTitle')) + '</b></div>' + (rows.length ? rows.map((r) =>
      '<div class="sh-h"><div><b>' + esc(t('al' + r.action) || r.action) + ' · ' + esc(t('al' + r.kind) || r.kind) + (r.doc_no ? ' ' + esc(r.doc_no) : '') + '</b><small>' + esc(dmy(Number(r.ts)) + ' ' + hm(Number(r.ts)) + ' · ' + (r.staff_name || '')) + '</small>' +
      '<small>' + esc(detailTxt(r.detail)) + '</small></div></div>').join('') : '<p class="hint" style="padding:14px">' + esc(t('alNone')) + '</p>');
  }
  function renderShift() {
    const u = me(); if (!u) return;
    const sh = myShift();
    let h = '<div class="card sp-form"><h2>' + esc(t('shCur')) + '</h2><p class="hint">' + esc(t('shSigned')) + ': <b>' + esc(u.name) + '</b> · ' + esc(t(u.role === 'owner' ? 'aOwner' : 'aStaff')) + '</p>';
    if (sh) {
      const ci = cashIn(sh), exp = r2(sh.openCash + ci.s + ci.r);
      h += '<div class="sh-rows"><div><span>' + esc(t('shOpenedBy')) + '</span><b>' + esc(sh.name) + '</b></div><div><span>' + esc(t('shSince')) + '</span><b>' + esc(dmy(sh.open) + ' ' + hm(sh.open)) + '</b></div>' +
        '<div><span>' + esc(t('shStartCash0')) + '</span><b>' + esc(money(sh.openCash)) + '</b></div>' +
        '<div><span>' + esc(t('shCashSales')) + '</span><b>' + esc(money(ci.s)) + '</b></div>' +
        '<div><span>' + esc(t('shCashRepair')) + '</span><b>' + esc(money(ci.r)) + '</b></div>' +
        '<div class="big"><span>' + esc(t('shExpected')) + '</span><b>' + esc(money(exp)) + '</b></div></div>' +
        '<label class="fld"><span>' + esc(t('shCounted')) + '</span><input id="sh-cnt" class="num" inputmode="decimal" autocomplete="off"></label>' +
        '<div class="sh-diff" id="sh-diff" hidden></div>' +
        '<label class="fld"><span>' + esc(t('shNote')) + '</span><input id="sh-note" autocomplete="off"></label>' +
        '<div class="sp-btns"><span class="sp"></span><button type="button" class="btn primary" id="sh-close">' + esc(t('shClose')) + '</button></div>';
    }
    h += '</div><section class="card"><div class="listhead"><b>' + esc(t('shHist')) + '</b></div>';
    const list = D.shifts.filter((x) => isOwner() || x.uid === u.id || !x.close).slice(0, 30);
    h += list.length ? list.map((x) => {
      const ci = cashIn(x), exp = r2(x.openCash + ci.s + ci.r);
      return '<div class="sh-h"><div><b>' + esc(x.name) + '</b><small>' + esc(dmy(x.open) + ' ' + hm(x.open) + ' → ' + (x.close ? hm(x.close) : t('shOpen'))) + '</small></div>' +
        '<div class="r">' + (x.close ? '<b>' + esc(money(x.counted)) + '</b><small' + (x.counted - exp !== 0 ? ' class="neg"' : '') + '>' + esc(t('shDiff')) + ' ' + esc(money(r2(x.counted - exp))) + '</small>' : '<b>' + esc(money(exp)) + '</b>') + '</div></div>';
    }).join('') : '<p class="hint" style="padding:14px">' + esc(t('shNoHist')) + '</p>';
    h += '</section>' + (isOwner() ? '<section class="card" id="au-log"><div class="listhead"><b>' + esc(t('alTitle')) + '</b></div><p class="hint" style="padding:14px">…</p></section>' : '') + '<div style="padding:12px 0"><button type="button" class="btn" id="sh-out">' + esc(t('shLogout')) + '</button></div>';
    root.innerHTML = h;
    $('sh-out').addEventListener('click', logout);
    if (cloud && Date.now() - lastPull > 15000) { lastPull = Date.now(); pullShifts().then(() => { if (S.tab === 'shift' && !(document.activeElement && /^(INPUT)$/.test(document.activeElement.tagName))) renderShift(); }).catch(() => {}); }
    if (isOwner()) loadLog();
    if (sh) {
      const exp = r2(sh.openCash + cashIn(sh).s + cashIn(sh).r);
      $('sh-cnt').addEventListener('input', () => {
        const r = parseNum($('sh-cnt').value), d = $('sh-diff'); if (r.err || r.v == null) { d.hidden = true; return; }
        d.hidden = false; d.textContent = t('shDiff') + ': ' + money(r2(r.v - exp)); d.className = 'sh-diff' + (r.v - exp !== 0 ? ' neg' : '');
      });
      $('sh-close').addEventListener('click', (e) => {
        const b = e.currentTarget, r = parseNum($('sh-cnt').value); if (r.err || r.v == null) { $('sh-cnt').focus(); return; }
        if (b.dataset.armed !== '1') { b.dataset.armed = '1'; b.textContent = t('sfSure'); setTimeout(() => { if (b.isConnected) { b.dataset.armed = ''; b.textContent = t('shClose'); } }, 3000); return; }
        Object.assign(sh, { close: Date.now(), counted: r.v, expected: exp, note: $('sh-note').value.trim() }); audit('shift_close', 'shift', '', { counted: r.v, expected: exp, diff: r2(r.v - exp), note: sh.note }); persist(); toast(t('shClosed')); logout();
      });
    }
  }

  /* ---------- ဝန်ထမ်း စီမံခန့်ခွဲ — cloud (Supabase RPC; ပိုင်ရှင် PIN နဲ့ အတည်ပြု) ---------- */
  const RSN = { owner_wrong: 'sfOwnerWrong', owner_locked: 'aLocked', owner_not_found: 'sfOwnerWrong', dup_name: 'sfDup', max_staff: 'sfMax', bad_pin: 'aPin4', need_name: 'aNeedName', bad_role: 'sfBadRole' };
  async function refreshStaff() { mapStaff(await db.staffList()); }
  function renderStaffCloud(el) {
    const staffN = D.users.filter((u) => u.role !== 'owner').length;
    el.innerHTML = '<div class="ptool"><div class="st-top"><button type="button" class="btn primary" id="sf-add"' + (staffN >= MAX_STAFF ? ' disabled' : '') + '>+ ' + esc(t('sfAdd')) + '</button></div>' +
      (staffN >= MAX_STAFF ? '<p class="hint">' + esc(t('sfMax')) + '</p>' : '') + '</div><section class="card listcard">' +
      D.users.map((u) => '<div class="stl-row" data-id="' + esc(u.id) + '"><button type="button" class="stl-name">' + esc(u.name) + ' <em>' + esc(roleLbl(u)) + '</em></button></div>').join('') + '</section>' +
      '<div style="padding:12px 0"><button type="button" class="btn" id="sf-cloudout">' + esc(t('gSignOut')) + '</button></div>';
    $('sf-add').addEventListener('click', () => staffFormCloud(el, null));
    el.querySelectorAll('.stl-row').forEach((r) => r.addEventListener('click', () => staffFormCloud(el, D.users.find((u) => u.id === r.dataset.id))));
    $('sf-cloudout').addEventListener('click', cloudSignOut);
  }
  function staffFormCloud(el, u) {
    const isOwn = !!u && u.role === 'owner';
    el.innerHTML = '<div class="qa-bar"><button type="button" class="btn link" id="sf-back">' + esc(t('aBack')) + '</button></div><form class="card sp-form" id="sf-form" autocomplete="off"><h2>' + esc(t(u ? 'sfEdit' : 'sfAdd')) + '</h2>' +
      '<label class="fld"><span>' + esc(t('aName')) + '</span><input id="sf-n" value="' + esc(u ? u.name : '') + '"></label>' +
      (isOwn ? '' : '<label class="fld"><span>' + esc(t('aRole')) + '</span><select id="sf-r"><option value="cashier"' + (u && u.crole === 'cashier' ? ' selected' : '') + '>' + esc(t('rCashier')) + '</option><option value="manager"' + (u && u.crole === 'manager' ? ' selected' : '') + '>' + esc(t('rManager')) + '</option></select></label>') +
      (isOwn ? '' : '<label class="fld"><span>PIN (4)</span><input id="sf-p" type="password" inputmode="numeric" maxlength="4" autocomplete="new-password"></label>') +
      (u && !isOwn ? '<p class="hint">' + esc(t('sfPinKeep')) + '</p>' : '') +
      '<div class="hint warn" id="sf-msg" hidden></div>' +
      '<div class="sp-btns">' + (u && !isOwn ? '<button type="button" class="btn qa-del" id="sf-del">' + esc(t('sfDel')) + '</button>' : '') + '<span class="sp"></span><button type="submit" class="btn primary" id="sf-save">' + esc(t('sfSave')) + '</button></div></form>';
    const msg = (x) => { const m = $('sf-msg'); m.textContent = x; m.hidden = !x; };
    async function call(fn, args, after) {
      try {
        const r = await db.rpc(fn, Object.assign({ p_owner_pin: '' }, args));   // owner is already signed in: no owner PIN
        if (!r || !r.ok) { msg(t(RSN[r && r.reason] || 'sfNet')); return; }
        if (after) after(); await refreshStaff(); toast(t('sfSaved')); renderStaffCloud(el);
      } catch (err) { msg(t('sfNet')); }
    }
    $('sf-back').addEventListener('click', () => renderStaffCloud(el));
    if ($('sf-del')) $('sf-del').addEventListener('click', (e) => {
      const b = e.currentTarget; if (b.dataset.armed !== '1') { b.dataset.armed = '1'; b.textContent = t('sfSure'); return; }
      call('delete_staff', { p_id: u.id });
    });
    $('sf-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const n = $('sf-n').value.trim(), p = $('sf-p') ? $('sf-p').value : '', role = $('sf-r') ? $('sf-r').value : 'owner';
      if (!n) { msg(t('aNeedName')); return; }
      if ((!u || p) && !/^\d{4}$/.test(p)) { msg(t('aPin4')); return; }
      if (u) call('update_staff', { p_id: u.id, p_name: n, p_role: role, p_new_pin: p }, null);
      else call('add_staff', { p_name: n, p_role: role, p_pin: p });
    });
  }

  /* ---------- ဝန်ထမ်း စီမံခန့်ခွဲ (Settings ထဲ — local demo mode) ---------- */
  function renderStaff(el) {
    if (!isOwner()) { el.innerHTML = ''; return; }
    if (cloud) { renderStaffCloud(el); return; }
    const staffN = D.users.filter((u) => u.role !== 'owner').length;
    el.innerHTML = '<div class="ptool"><div class="st-top"><button type="button" class="btn primary" id="sf-add"' + (staffN >= MAX_STAFF ? ' disabled' : '') + '>+ ' + esc(t('sfAdd')) + '</button></div>' +
      (staffN >= MAX_STAFF ? '<p class="hint">' + esc(t('sfMax')) + '</p>' : '') + '</div><section class="card listcard">' +
      D.users.map((u) => '<div class="stl-row" data-id="' + esc(u.id) + '"><button type="button" class="stl-name">' + esc(u.name) + ' <em>' + esc(t(u.role === 'owner' ? 'aOwner' : 'aStaff')) + '</em></button></div>').join('') + '</section>' +
      (db && db.auth ? '<div style="padding:12px 0"><button type="button" class="btn" id="sf-cloudout">' + esc(t('gSignOut')) + '</button></div>' : '');
    $('sf-add').addEventListener('click', () => staffForm(el, null));
    el.querySelectorAll('.stl-row').forEach((r) => r.addEventListener('click', () => staffForm(el, D.users.find((u) => u.id === r.dataset.id))));
    if ($('sf-cloudout')) $('sf-cloudout').addEventListener('click', cloudSignOut);
  }
  function staffForm(el, u) {
    el.innerHTML = '<div class="qa-bar"><button type="button" class="btn link" id="sf-back">' + esc(t('aBack')) + '</button></div><form class="card sp-form" id="sf-form" autocomplete="off"><h2>' + esc(t(u ? 'sfEdit' : 'sfAdd')) + '</h2>' +
      '<label class="fld"><span>' + esc(t('aName')) + '</span><input id="sf-n" value="' + esc(u ? u.name : '') + '"></label>' +
      '<label class="fld"><span>PIN (4)</span><input id="sf-p" type="password" inputmode="numeric" maxlength="4" autocomplete="new-password"></label>' +
      (u ? '<p class="hint">' + esc(t('sfPinKeep')) + '</p>' : '') + '<div class="hint warn" id="sf-msg" hidden></div>' +
      '<div class="sp-btns">' + (u && u.role !== 'owner' ? '<button type="button" class="btn qa-del" id="sf-del">' + esc(t('sfDel')) + '</button>' : '') + '<span class="sp"></span><button type="submit" class="btn primary">' + esc(t('sfSave')) + '</button></div></form>';
    $('sf-back').addEventListener('click', () => renderStaff(el));
    if ($('sf-del')) $('sf-del').addEventListener('click', (e) => {
      const b = e.currentTarget; if (b.dataset.armed !== '1') { b.dataset.armed = '1'; b.textContent = t('sfSure'); return; }
      D.users = D.users.filter((x) => x.id !== u.id); persist(); renderStaff(el);
    });
    $('sf-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const n = $('sf-n').value.trim(), p = $('sf-p').value, m = $('sf-msg');
      const bad = !n ? t('aNeedName') : D.users.some((x) => x.name.toLowerCase() === n.toLowerCase() && (!u || x.id !== u.id)) ? t('sfDup') : (!u || p) && !/^\d{4}$/.test(p) ? t('aPin4') : '';
      if (bad) { m.textContent = bad; m.hidden = false; return; }
      if (u) { u.name = n; if (p) u.pin = await sha(u.id + ':' + p); }
      else { const id = 'u' + Date.now(); D.users.push({ id, name: n, role: 'staff', pin: await sha(id + ':' + p) }); }
      persist(); toast(t('sfSaved')); renderStaff(el);
    });
  }
  document.querySelectorAll('[data-logout]').forEach((b) => b.addEventListener('click', logout));
  boot();
  return { can, isOwner, renderShift, renderStaff, user: me, audit, logout, relock: stage, cloudSignOut };
}