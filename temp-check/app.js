'use strict';
{
const S = Sheet, esc = S.esc, app = document.getElementById('app');
const hosted = !!window.claude || /claude/.test(location.hostname); // shown inside a claude.ai page: no server, no printing

/* ---- Text ---- */
const TEXT = {
  title: ['فحص حرارة Inbound', 'Inbound temp check'], name: ['اسم السايق', 'Driver name'], date: ['التاريخ', 'Date'], shift: ['الشفت', 'Shift'], day: ['نهاري', 'Day'], night: ['ليلي', 'Night'],
  start: ['ابدأ', 'Start'], resume: ['أكمل الشفت', 'Continue the shift'], needName: ['اكتب اسمك أولاً', 'Enter your name first'], old: ['التقارير السابقة', 'Past reports'], settings: ['الإعدادات', 'Settings'],
  home: ['الرئيسية', 'Home'], back: ['رجوع', 'Back'], prevDay: ['اليوم السابق', 'Previous day'], nextDay: ['اليوم التالي', 'Next day'], shiftOver: ['هذا شفت سابق. بدك تبدأ شفت جديد؟', 'This is an earlier shift. Start a new one?'], newShift: ['شفت جديد', 'New shift'],
  now: ['وقته الآن', 'Due now'], late: ['متأخر', 'Late'], inTime: ['بعد', 'in'], doneTag: ['تم ✓', 'Done ✓'], open: ['لم ينتهِ', 'Not finished'], trailers: ['تريلا', 'trailers'],
  fuelHead: ['الوقود الآن (تقريبي)', 'Fuel now (estimated)'], needFuel: ['بدها وقود', 'Needs fuel'], needFuelN: ['تريلات بدها تعبئة وقود', 'trailers need fuel'], perHour: ['لتر/ساعة', 'L/hour'],
  left: ['باقي', 'left'], newTr: ['إضافة تريلا جديدة', 'Add a new trailer'], pickType: ['اختر النوع', 'Choose the type'], newType: ['+ نوع جديد', '+ New type'], typeName: ['اسم النوع', 'Type name'],
  notRej: ['مش مرفوضة – أدخل الحرارة والوقود', 'Not rejected – enter temperature and fuel'],
  checked: ['تم فحصها', 'Checked'], gone: ['غير موجودة (خارج التقرير)', 'Gone (not on the report)'], restore: ['رجّعها', 'Bring back'],
  rejected: ['Rejected trailers', 'Rejected trailers'], addRej: ['+ إضافة Rejected', '+ Add rejected'], finish: ['تم – إنهاء الفحص', 'Done – finish check'], finishLeft: ['في تريلات ما انفحصت ولن تظهر بالتقرير. اضغط مرة ثانية للإنهاء', 'Some trailers are not checked and will not be on the report. Press again to finish'],
  here: ['هل التريلا موجودة؟', 'Is this trailer here?'], yes: ['✓ موجودة', '✓ Here'], no: ['✗ مش موجودة', '✗ Gone'], later: ['لاحقاً', 'Later'], editInfo: ['تعديل المعلومات', 'Change details'], of: ['من', 'of'], removed: ['انشالت من التقرير', 'Removed from the report'],
  num: ['رقم التريلا', 'Trailer number'], type: ['نوع التريلا', 'Trailer type'], zones: ['عدد الزون', 'Number of zones'], zone: ['زون', 'Zone'], set: ['الحرارة المثبتة (Temp set)', 'Temp set'], po: ['PO number', 'PO number'], read: ['القراءة الفعلية (Actual reading)', 'Actual reading'], fuel: ['نسبة الوقود', 'Fuel level'], setShort: ['المثبتة', 'Set'],
  next: ['التالي', 'Next'], save: ['حفظ', 'Save'], noPo: ['بدون PO', 'No PO'], needNum: ['أدخل الرقم', 'Enter the number'], badTemp: ['أدخل درجة حرارة صحيحة', 'Enter a valid temperature'], moveGauge: ['حدد نسبة الوقود', 'Set the fuel level'], dup: ['هذا الرقم موجود بالقائمة. اضغط مرة ثانية للإضافة', 'That number is already on the list. Press again to add it'],
  lowAsk: ['التريلا بدها تعبئة وقود', 'This trailer needs fuel'], lowNow: ['الوقود التقريبي', 'Estimated fuel'], filled: ['تم – سجّل النسبة الجديدة', 'Done – record the new level'], notYet: ['لسا ما تعبّت، ذكّرني', 'Not filled yet, remind me'],
  saved: ['تم الحفظ', 'Saved'], deleted: ['تم الحذف', 'Deleted'], del: ['حذف', 'Delete'], cancel: ['إلغاء', 'Cancel'], sure: ['اضغط مرة ثانية للتأكيد', 'Press again to confirm'], movedRej: ['انتقلت من القائمة إلى Rejected', 'Moved from the list to rejected'],
  reset: ['مسح الإدخال والبدء من جديد', 'Clear entries and start over'], resetPick: ['شو بدك تمسح؟', 'What do you want to clear?'], resetRound: ['فحص', 'Check'], resetShift: ['كل إدخالات هذا الشفت', 'Everything in this shift'], resetAll: ['كل الشفتات والتقارير', 'All shifts and reports'],
  resetSure: ['سيتم المسح ولا يمكن التراجع:', 'This will be cleared and cannot be undone:'], resetYes: ['نعم، امسح', 'Yes, clear it'], resetDone: ['تم المسح', 'Cleared'],
  resetRoundHelp: ['القراءات و Rejected والتريلات التي أضيفت بهذا الفحص. باقي الفحوصات تبقى.', 'Its readings, its rejected trailers, and the trailers first added in it. The other checks stay.'], resetShiftHelp: ['كل التريلات والفحوصات و Rejected بهذا الشفت. الشفتات السابقة تبقى.', 'All trailers, checks and rejected trailers of this shift. Earlier shifts stay.'], resetAllHelp: ['كل شيء محفوظ على هذا الجهاز. اسمك وأنواع التريلات وحسبة الوقود تبقى.', 'Everything saved on this device. Your name, trailer types and fuel numbers stay.'],
  both: ['فحص حرارة التريلات', 'Trailer temp check'], sys: ['Inbound أو Outbound؟', 'Inbound or outbound?'], pickSys: ['اختر Inbound أو Outbound أولاً', 'Choose Inbound or Outbound first'],
  startAt: ['ابدأ فحص', 'Start'], contAt: ['أكمل فحص', 'Continue'], fromPrev: ['تريلات من آخر تقرير', 'trailers from the last report'], more: ['المزيد', 'More'], stepOf: ['خطوة', 'Step'], tempT: ['الحرارة', 'Temperature'], setBox: ['الحرارة المثبتة', 'Set temp'], readBox: ['القراءة الآن', 'Reading now'],
  nextTr: ['إضافة تريلا ثانية', 'Add another trailer'], finishSend: ['إنهاء وإرسال', 'Finish and send'], showList: ['عرض أو تعديل', 'view or change'], keepOn: ['أكمل التريلات', 'Continue the trailers'],
  stale: ['لازم تحديث كود Google حتى تتزامن بيانات Outbound. لحد ما يتحدث، البيانات محفوظة على هذا الجهاز.', 'The Google script needs the new code before outbound data can sync. Until then it is kept on this device.'],
  noRead: ['الزون مطفي – بدون قراءة', 'Zone is off – no reading'], howReads: ['كم قراءة حرارة؟', 'How many temperature readings?'], dry: ['بدون حرارة ولا وقود', 'No temperature or fuel'], setOf: ['الحرارة المثبتة للقراءة', 'Set temp for reading'], offHelp: ['اتركها فاضية إذا الزون مطفي', 'Leave empty if the zone is off'],
  report: ['التقرير', 'Report'], allChecks: ['كل الشفت', 'Whole shift'], print: ['طباعة', 'Print'], email: ['إرسال بالإيميل', 'Send by email'], pdf: ['حفظ PDF', 'Save PDF'], share: ['مشاركة PDF', 'Share PDF'], zoom: ['تكبير', 'Zoom'], editCheck: ['تعديل الفحص', 'Change this check'], signHelp: ['اطبع الورقة ووقّعها، ثم وقّعها من موظف Kroger واحتفظ بنسخة.', 'Print and sign it, have the Kroger employee sign it, and keep a copy.'], nothing: ['لا يوجد فحص بعد', 'No check yet'],
  sending: ['جاري الإرسال…', 'Sending…'], sent: ['تم إرسال الإيميل إلى', 'Email sent to'], queued: ['لا يوجد اتصال. سيُرسل الإيميل تلقائياً عند رجوع الشبكة.', 'No connection. The email will go out when the signal returns.'], noAddr: ['أضف إيميل من الإعدادات أولاً', 'Add an email address in Settings first'], mailFail: ['فشل إرسال الإيميل', 'The email could not be sent'], noFile: ['تعذّر حفظ الملف', 'The file could not be saved'],
  types: ['أنواع التريلات', 'Trailer types'], fuelSet: ['حسبة الوقود', 'Fuel estimate'], fuelHelp: ['ما بين الدرجتين تُحسب بالتدريج. إذا الزونات أكثر من واحد، الأبرد هو المعتمد.', 'Between the two temperatures the use is scaled. With more than one zone, the coldest counts.'], tank: ['حجم التنك باللتر', 'Tank size in liters'], warm: ['لتر بالساعة على 34° أو أدفأ', 'Liters per hour at 34° or warmer'], cold: ['لتر بالساعة على 15-° أو أبرد', 'Liters per hour at -15° or colder'], low: ['تنبيه الوقود تحت (%)', 'Ask for fuel below (%)'], badNumber: ['في رقم غير صحيح', 'One of the numbers is not valid'],
  emails: ['إيميلات التقارير', 'Email addresses for the reports'], badMail: ['إيميل غير صحيح', 'That email address is not valid'], needNet: ['يلزم اتصال بالشبكة', 'This needs a connection'],
  staff: ['رابط الموظفين', 'Link for employees'], copy: ['نسخ الرابط', 'Copy link'], copied: ['تم النسخ', 'Copied'], gurl: ['رابط Google (Web app URL)', 'Google link (Web app URL)'], connect: ['ربط', 'Connect'], disconnect: ['فصل هذا الجهاز', 'Disconnect this device'], badLink: ['الرابط غير صحيح. انسخ Web app URL الذي ينتهي بـ /exec', 'That link is not right. Copy the Web app URL that ends in /exec'],
  checking: ['جاري الاتصال…', 'Connecting…'], noReach: ['لم يصل إلى Google. تأكد من الشبكة، ومن أن النشر على Anyone', 'Could not reach Google. Check the signal, and that the script is deployed for Anyone'], pin: ['رمز الدخول', 'Access code'], pinBad: ['الرمز غير صحيح', 'Wrong code'], pinLock: ['محاولات كثيرة، انتظر ١٠ دقائق', 'Too many tries, wait 10 minutes'], enter: ['دخول', 'Enter'],
  trial: ['نسخة تجربة: البيانات على هذا الجهاز فقط. الطباعة المباشرة والإيميل يعملان بعد التركيب؛ هنا احفظ PDF واطبعه.', 'Trial copy: data stays on this device only. Direct printing and email work once it is installed; here, save the PDF and print that.'], local: ['غير مربوط بـ Google: البيانات على هذا الجهاز فقط. اربطه من الإعدادات.', 'Not connected to Google: data stays on this device only. Connect it in Settings.'],
  offline: ['بدون اتصال – محفوظ على الجهاز', 'Offline – saved on this phone'], full: ['ذاكرة الجهاز ممتلئة، لم يتم الحفظ', 'This phone’s storage is full, not saved'], loadFail: ['تعذّر فتح التقرير', 'The report could not be opened'], none: ['لا يوجد', 'None yet'], finished: ['مكتمل', 'finished'], unfinished: ['غير مكتمل', 'not finished'],
  devs: ['الأجهزة والأشخاص', 'Devices and people'], devsHelp: ['كل جهاز يستخدم النظام يُضاف هنا لحاله أول ما يكتب السايق اسمه. الحذف يشيله من القائمة فقط، ويرجع إذا بدأ شفت جديد. لمنع شخص من الدخول غيّر رمز الدخول في Google.', 'Every device is added here by itself once its driver enters a name. Deleting only takes it off the list; it returns when it starts another shift. To keep someone out, change the access code in Google.'],
  thisDev: ['هذا الجهاز', 'this device'], pc: ['كمبيوتر', 'Computer'], lastUse: ['آخر استخدام', 'last used'], change: ['تغيير', 'Change'],
  editRep: ['تعديل التقرير', 'Edit report'], delRep: ['حذف التقرير', 'Delete report'], delRepHelp: ['ينحذف التقرير بكل فحوصاته من كل الأجهزة، ويمكن استرجاعه من أسفل "التقارير السابقة". التريلات الموجودة تبقى بالشفت الحالي.', 'The report goes from every device with all its checks. It can be brought back from the bottom of Past reports. Trailers still here stay in the current shift.'], goneReps: ['تقارير محذوفة', 'Deleted reports'], bringBack: ['استرجاع التقرير', 'Restore report'], restored: ['تم الاسترجاع', 'Restored'],
  oldEdit: ['أنت تعدّل تقرير قديم. كل تعديل يُحفظ لحاله.', 'You are editing an old report. Every change is saved by itself.'], backNow: ['رجوع للشفت الحالي', 'Back to the current shift'], backFirst: ['ارجع للشفت الحالي أولاً', 'Go back to the current shift first'],
  editName: ['تعديل الاسم', 'Edit name'], onRep: ['الاسم على التقرير', 'Name on the report'], onRepHelp: ['اختر اسم أو اكتبه. يظهر هذا الاسم فقط، والتريلات تبقى كما هي.', 'Choose a name or type it. Only this name will be shown; the trailers stay.'],
  hours: ['النهاري: 5 صباحاً – 5 مساءً. الليلي: 5 مساءً – 5 صباحاً.', 'Day: 5 AM – 5 PM. Night: 5 PM – 5 AM.'], notNow: ['حسب الساعة، الشفت الآن هو', 'By the clock, the shift now is'], resumeOld: ['أكمل الشفت السابق', 'Continue the earlier shift'],
  add: ['إضافة', 'Add'], mailTo: ['لمين بدك ترسله؟', 'Who should get it?'], mailNew: ['إضافة إيميل', 'Add an address'], sendNow: ['إرسال', 'Send'], pickOne: ['اختر إيميل واحد على الأقل', 'Choose at least one address'], oldCode: ['الإرسال لعناوين مختارة يحتاج نسخة Code.gs الجديدة في Google', 'Sending to chosen addresses needs the new Code.gs in Google'],
  mailListHelp: ['عند إنهاء كل فحص يُرسل التقرير لكل هذه الإيميلات. أضف قد ما بدك (حتى 20).', 'When a check is finished, its report goes to all of these addresses. Add as many as you need (up to 20).'], iosHint: ['للطباعة من الآيفون: اضغط طباعة، ثم اختر Print (طباعة) من القائمة.', 'To print from an iPhone: press Print, then choose Print in the menu.'], tapAgain: ['الملف جاهز. اضغط مرة ثانية.', 'The file is ready. Press again.'],
};
if (S.OUT) Object.assign(TEXT, {
  title: ['فحص حرارة Outbound', 'Outbound temp check'], po: ['Route number', 'Route number'], noPo: ['بدون Route', 'No route'],
 
});
const t = k => TEXT[k][cfg.lang === 'ar' ? 0 : 1];

/* ---- Saved on the phone; each list has its own names ---- */
const PRE = S.OUT ? 'out.' : 'temp.';
const store = {
  get(k, d) { try { const v = localStorage.getItem(PRE + k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(PRE + k, JSON.stringify(v)); return true; } catch { return false; } },
};
let seq = 0; // keeps records made in the same moment in the order they were made
const uid = () => Date.now().toString(36) + (seq++ % 1296).toString(36).padStart(2, '0') + Math.random().toString(36).slice(2, 8);
const cfg = store.get('cfg', null) || { lang: 'ar', name: '', pin: '', dev: uid(), api: '', emails: [], auto: false, outbox: [] };
if (!cfg.api) try { // a phone connected for one of the two checks is connected for the other too
  const o = JSON.parse(localStorage.getItem(S.OUT ? 'temp.cfg' : 'out.cfg')) || {};
  for (const k of ['api', 'pin', 'name', 'lang']) if (o[k] && (!cfg[k] || k === 'lang' || k === 'pin')) cfg[k] = o[k];
} catch {}
const saveCfg = () => store.set('cfg', cfg);
let id = store.get('cur', null), items = id ? store.get('r.' + id, {}) : {}, prev = null, stack = store.get('nav', null) || [{ v: 'start' }];
let online = true, stale = false, viewing = null, needPin = false, start = null, dupOk = '', history = null, zoom = false;
const nav = () => stack[stack.length - 1];
/* Inbound and outbound are two pages with one start screen: choosing the other one opens its page with the name and shift
   already entered. Nothing is chosen in advance, so nobody starts in the wrong one. */
const ME = S.OUT ? 'out' : 'in';
let picked = hosted ? ME : '';
const sysSeg = on => hosted ? '' : `<div class="seg sys">${[['in', 'Inbound'], ['out', 'Outbound']].map(([k, x]) => btn('sys', x, 'big' + (on === k ? ' on' : ''), k).replace('<button', `<button aria-pressed="${on === k}"`)).join('')}</div>`;
function handed() { // what the other page passed on
  let h; try { h = JSON.parse(sessionStorage.getItem('temp.hand')); sessionStorage.removeItem('temp.hand'); } catch {}
  if (!h || h.to !== ME) return;
  cfg.lang = h.lang; if (h.name) cfg.name = h.name; known = h.known; saveCfg();
  if (h.start || id !== shiftNow()) { picked = ME; start = h.start; stack = [{ v: 'start' }]; } else stack = [{ v: 'home' }];
  saveNav();
}

function reportIds() {
  const out = [];
  try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k.startsWith(PRE + 'r.')) out.push(k.slice(PRE.length + 2)); } } catch {}
  return out.sort().reverse();
}
const used = its => S.live(its).some(r => /^(tr|rd|rj):|^meta:clear$/.test(r.key));
function localPrev() {
  for (const i of reportIds()) if (i < id) { const its = store.get('r.' + i, {}); if (used(its)) return { id: i, items: its }; }
  return null;
}
function keep() { if (!store.set('r.' + id, items)) toast(t('full')); edits++; queueSync(); }
const GONE = '(deleted)', isGone = its => S.val(its, 'name:~') === GONE; // Google lists every report with its names, so this is how a deleted one is told apart
let back = store.get('back', null); // {id}: the shift to return to while an old report is being edited
function put(key, rec) { // every change goes through here
  if (/^(rd|rj|done):/.test(key) && isGone(items)) remove('name:~'); // the shift is used again
  // A trailer corrected in an old report keeps its old time, so it never replaces what a later shift has recorded about it
  const old = items[key], now = back && old && key.startsWith('tr:') ? old.t + 1 : Math.max(Date.now(), old ? old.t + 1 : 0);
  items[key] = { c: old && old.c || now, ...rec, t: now };
  keep();
}
const remove = key => put(key, { del: true });
const plain = r => { const { t: _t, c: _c, key: _k, ...rest } = r; return rest; };

/* The next shift goes on with the trailers still here, and with the newest types and fuel numbers.
   Records keep the time of their last change, so two phones starting the same shift end up with the same list. */
function takeOver() {
  if (!id || back) return;
  let changed = false;
  for (const [k, r] of Object.entries(prev ? prev.items : {})) {
    if (!k.startsWith('tr:')) continue;
    if (items[k] ? r.t > items[k].t : !r.del && !r.gone) { items[k] = r; changed = true; }
  }
  let best = items['meta:setup'];
  for (const r of [store.get('setup', null), prev && prev.items['meta:setup']]) if (r && r.v && (!best || r.t > best.t)) best = r;
  if (best) { store.set('setup', best); if (best !== items['meta:setup']) { items['meta:setup'] = best; changed = true; } }
  if (changed) keep();
}
const setup = () => { // the original types are always offered, so none of them can get lost
  const v = id && !back ? S.setupOf(items) : (store.get('setup', null) || { v: S.DEFAULT }).v;
  return { ...v, types: [...S.DEFAULT.types, ...v.types.filter(x => !original(typeName(x)))] };
};
const typeName = x => x.name || x, original = name => S.DEFAULT.types.some(x => typeName(x) === name);
const setsOf = name => [...(setup().types.find(x => typeName(x) === name) || { sets: [] }).sets];
function changeSetup(work) {
  const v = JSON.parse(JSON.stringify(setup())), old = items['meta:setup'] || store.get('setup', null);
  work(v);
  const rec = { v, t: Math.max(Date.now(), old ? old.t + 1 : 0) };
  store.set('setup', rec);
  if (id && !back) { items['meta:setup'] = rec; keep(); }
}

/* ---- The devices. Their records travel from shift to shift in the reports themselves; the newest of each counts ---- */
const osName = () => { const u = navigator.userAgent; return /iPhone/.test(u) ? 'iPhone' : /iPad/.test(u) || (/Macintosh/.test(u) && navigator.maxTouchPoints > 1) ? 'iPad' : /Android/.test(u) ? 'Android' : 'pc'; };
function carryDevs() {
  const all = store.get('devs', {});
  let mine = false;
  for (const its of [prev && prev.items, items]) for (const k in its || {}) if (k.startsWith('dev:') && (!all[k] || its[k].t > all[k].t)) all[k] = its[k];
  store.set('devs', all);
  if (id && !back) for (const k in all) if (!items[k] || all[k].t > items[k].t) { items[k] = all[k]; mine = true; }
  if (mine) keep();
  return all;
}
function register(began) { // when a shift begins; a device that was already working is added after its first sync
  const all = carryDevs(), r = all['dev:' + cfg.dev];
  if (!id || back || !cfg.name || (r && !began) || (r && !r.del && r.v === cfg.name && r.at === id)) return;
  put('dev:' + cfg.dev, { v: cfg.name, os: osName(), at: id }); carryDevs();
}
const devices = () => Object.entries(carryDevs()).filter(([, r]) => !r.del && r.v).map(([key, r]) => ({ key, ...r })).sort((a, b) => a.at < b.at ? 1 : a.at > b.at ? -1 : a.v < b.v ? -1 : 1);

/* ---- The name: one on each check, and one for the shift in the list of reports ---- */
let known = !!cfg.name; // this device already has its name; it is asked for once
function sign(name = cfg.name) {
  S.live(items).filter(r => r.key.startsWith('name:') && r.key !== 'name:' + cfg.dev).forEach(r => remove(r.key));
  if (S.val(items, 'name:' + cfg.dev) !== name) put('name:' + cfg.dev, { v: name });
}
function signOpen(n = nav()) { // printed or sent before the check was finished: named after who did that
  if (n.id !== id || back) return;
  const open = roundsOf({ id, items }, n.r).filter(r => !doneAt(r) && S.val(items, 'by:' + r) !== cfg.name);
  if (open.length) { sign(); open.forEach(r => put('by:' + r, { v: cfg.name })); render(); }
}
const nameOn = (its, r) => { const d = its['done:' + r]; return (d && !d.del && d.name) || S.val(its, 'by:' + r) || ''; };
const namesOf = (rep, r) => { const l = [...new Set(roundsOf(rep, r).map(i => nameOn(rep.items, i)).filter(Boolean))]; return l.length ? l : [...new Set(S.list(rep.items, 'name:').map(x => x.v))]; };

/* ---- Old reports: changed, deleted, brought back. The trailers themselves (tr:) stay, the later shifts go on with them ---- */
const HELD = /^(rd|rj|done|by|name):/;
async function saveOld(rep, change) { // Google first: a deleted report must not come back from another phone
  const its = JSON.parse(JSON.stringify(rep.items)), now = Date.now();
  for (const k in its) if (HELD.test(k)) { const r = change(k, its[k]); if (r) its[k] = { ...r, t: Math.max(now, its[k].t + 1) }; }
  const mark = its['name:~'];
  its['name:~'] = { ...(isGone(rep.items) ? { del: true } : { v: GONE }), t: Math.max(now, mark ? mark.t + 1 : 0) };
  return pushOld(rep, its);
}
async function pushOld(rep, its) {
  if (cfg.api) try { S.merge(its, (await api('sync', { id: rep.id, items: its })).items); }
  catch (e) { if (e.status === 401) { needPin = true; render(); } else toast(e.status ? `${t('loadFail')} (${e.message})` : t('needNet')); return false; }
  if (!cfg.api || store.get('r.' + rep.id, null)) store.set('r.' + rep.id, its);
  if (rep.id === id) items = its;
  prev = id ? localPrev() : null;
  return true;
}
function openShift(target, its, r) {
  id = target; store.set('cur', id); items = its || store.get('r.' + id, {}); store.set('r.' + id, items); store.set('back', back);
  prev = localPrev(); viewing = null; start = null; takeOver(); goHome(); if (r != null) push({ v: 'round', r }); sync();
}
function leaveOld() { // back to the shift that was open before an old report was changed
  const to = back && back.id; back = null; store.set('back', null);
  if (to) return openShift(to);
  id = null; items = {}; prev = null; store.set('cur', null); ACT.toStart();
}

/* ---- Shift: 5:00 to 17:00 is day; a night shift belongs to the date it began ---- */
const pad2 = n => String(n).padStart(2, '0');
const shiftId = (d, k) => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}-${k === 'D' ? '1D' : '2N'}`;
function shiftNow() {
  const d = new Date(), h = d.getHours(), day = h >= 5 && h < 17;
  if (h < 5) d.setDate(d.getDate() - 1);
  return shiftId(d, day ? 'D' : 'N');
}
function moveDay(i, n) { const d = new Date(+i.slice(0, 4), +i.slice(5, 7) - 1, +i.slice(8, 10) + n, 12); return shiftId(d, i.slice(-1)); }
// A device left on an earlier shift opens on the start screen, so nobody goes on in the report of the shift before
const behind = () => id && !back && !needPin && id < shiftNow() && nav().v !== 'start';
const idText = i => `${i.slice(0, 10)} ${t(i.endsWith('N') ? 'night' : 'day')}`;

/* ---- The Google Sheet: cfg.api is the deployment id of its script ---- */
const apiId = s => /\/dev\b/.test(s) ? '' : (/^AKfycb[\w-]{14,}$/.exec(s) || [])[0] || (/\/s\/(AKfycb[\w-]{14,})(?:\/|$)/.exec(s) || [])[1] || ''; // not the /dev test link
const staffLink = () => location.origin + location.pathname + '#s=' + cfg.api;
async function api(action, body, ms = 40000) {
  // Plain text on purpose: Google Apps Script does not answer the extra check browsers make for JSON.
  const r = await fetch(`https://script.google.com/macros/s/${cfg.api}/exec`, { method: 'POST', signal: AbortSignal.timeout(ms), body: JSON.stringify({ ...body, action: (S.OUT ? 'outbound.' : '') + action, pin: cfg.pin }) });
  const j = await r.json(); // an error page from Google is not JSON and counts as no connection
  if (j.status !== 200) { const e = new Error(j.error); if (j.status !== 503) e.status = j.status; throw e; }
  return j;
}
let timer, syncing = null, edits = 0;
function queueSync() { clearTimeout(timer); timer = setTimeout(sync, 1500); }
function sync() { return syncing = syncing || doSync().finally(() => { syncing = null; }); }
/* Google keeps the reports; the phone keeps this shift and the one before it. An older one leaves the phone only
   after Google has answered that it holds all of it, so nothing recorded without a signal is lost. */
const sentOld = new Set();
async function sendOld() {
  const all = reportIds().filter(i => i !== id), list = [...all.filter(i => i < id), ...all.filter(i => i > id)], before = list[0];
  const i = list.find(x => !sentOld.has(x));
  if (!i) return;
  const its = store.get('r.' + i, {});
  let gone = !used(its);
  if (!gone) try { const r = await api('sync', { id: i, items: its }); S.merge(its, r.items); }
  catch (e) { if (e.status !== 400 || e.message === 'unknown action') throw e; if (e.message === 'too old') gone = true; else { sentOld.add(i); return; } }
  if (i === id) return; // opened meanwhile
  sentOld.add(i);
  if (gone || i !== before) localStorage.removeItem(PRE + 'r.' + i); else store.set('r.' + i, its);
}
async function doSync() {
  if (!cfg.api || !id || needPin) return false;
  const at = id, before = edits, wasOnline = online, was = JSON.stringify(items);
  try {
    await sendOld();
    if (id !== at) { queueSync(); return false; }
    const r = await api('sync', { id: at, items });
    online = true; stale = false;
    Object.assign(cfg, { emails: r.settings.emails, auto: r.settings.auto, anyTo: !!r.settings.to }); saveCfg();
    if (r.prev) store.set('r.' + r.prev.id, r.prev.items);
    if (id !== at) return false;
    prev = r.prev || localPrev();
    if (S.merge(items, r.items)) store.set('r.' + id, items);
    if (edits !== before) queueSync(); // typed while this was on its way
    takeOver(); register(false);
    if (!wasOnline || JSON.stringify(items) !== was) softRender();
    await flushOutbox();
    return true;
  } catch (e) {
    if (e.status === 401) { needPin = true; render(); }
    else if (e.message === 'unknown action') { stale = true; softRender(); }
    else if (online) { online = false; softRender(); }
    return false;
  }
}
async function flushOutbox() {
  for (const x of [...cfg.outbox]) {
    try { const to = await mail(x); toast(t('sent') + ' ' + to); }
    catch (e) { if (!e.status) return; toast(t('mailFail')); }
    cfg.outbox = cfg.outbox.filter(o => o.token !== x.token); saveCfg();
  }
}
const b64 = blob => new Promise((ok, no) => { const f = new FileReader(); f.onload = () => ok(f.result.split(',')[1]); f.onerror = no; f.readAsDataURL(blob); });
async function mail({ id: rid, r, token, to }) {
  const its = rid === id ? items : store.get('r.' + rid, null) || (await api('report', { id: rid })).items, rep = { id: rid, items: its };
  const a = await api('send', { id: rid, token, to: to || undefined, part: r === 'all' ? '' : S.roundName(rid, r), pdf: await b64(await S.toPDF(rep, roundsOf(rep, r))) }, 60000);
  return a.sent.join(', ');
}
async function sendMail(rid, r, to) { // to: chosen addresses, or nothing for all the saved ones
  if (!to && !cfg.emails.length) return toast(t('noAddr'));
  const job = { id: rid, r, to, token: uid() }; // the same token on a retry, so an email is never sent twice
  toast(t('sending'), 60000);
  if (rid === id) await sync();
  try { toast(t('sent') + ' ' + await mail(job), 5000); }
  catch (e) {
    if (e.status) return toast(t('mailFail') + ' (' + e.message + ')', 6000);
    cfg.outbox.push(job); saveCfg(); toast(t('queued'), 5000);
  }
}

/* ---- Moving between screens; the position and the unsaved entry are kept ---- */
const saveNav = () => store.set('nav', stack.filter(n => !['report', 'mail', 'people'].includes(n.v) || n.id === id));
function push(n) { dupOk = ''; stack.push(n); saveNav(); render(true); }
function pop() { dupOk = ''; if (stack.length > 1) stack.pop(); saveNav(); render(true); }
function swap(n) { dupOk = ''; stack[stack.length - 1] = n; saveNav(); render(true); }
function goHome() { dupOk = ''; stack = [{ v: 'home' }]; saveNav(); render(true); }
let toastTimer;
function toast(s, ms = 2200) { const el = document.getElementById('toast'); el.textContent = s; el.classList.add('on'); clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('on'), ms); }

/* ---- Lookups ---- */
const recOf = key => items[key] && !items[key].del ? items[key] : null;
const tr = tid => recOf('tr:' + tid);
const rd = (r, tid) => recOf(`rd:${r}:${tid}`);
const tidOf = r => r.key.slice(r.key.lastIndexOf(':') + 1);
const doneAt = r => S.val(items, 'done:' + r);
const pending = r => doneAt(r) ? [] : S.active(items).filter(x => !rd(r, tidOf(x)));
const fuelOf = x => S.fuelNow(x, setup().fuel);
const isLow = p => p != null && p < setup().fuel.low;
const roundsOf = (rep, r) => r === 'all' ? [0, 1, 2, 3].filter(i => S.usedRound(rep.items, i)) : [r];
const roundText = r => S.roundName(id, r);
function dueRound() { // the check to do now: the first unfinished one that is not long past, else the last missed one
  const open = [0, 1, 2, 3].filter(r => !doneAt(r)), now = Date.now();
  return open.find(r => +S.roundAt(id, r) + 3 * 36e5 > now) ?? open[open.length - 1];
}

/* ---- One trailer's entry goes through steps. n.d holds what is entered so far; n.mode:
   new = a trailer added now, check = one that is still here, edit = correct some fields, fuel = only record fuel ---- */
const zs = (d, k) => Array.from({ length: S.OUT ? d.sets.length : d.zones || 1 }, (_, i) => k + i);
function stepsOf(n) {
  const d = n.d;
  if (n.mode === 'fuel') return ['fuel'];
  if (n.mode === 'edit') return { sets: zs(d, 'set'), reads: zs(d, 'read'), zones: ['zones', ...zs(d, 'set'), ...(n.has ? zs(d, 'read') : [])] }[n.f] || (S.OUT && n.f === 'type' && n.changed ? ['type', ...(n.has ? zs(d, 'read') : []), ...(d.zones && n.has && n.dry ? ['fuel'] : [])] : [n.f]);
  if (S.OUT) return ['type', 'num', 'po', ...zs(d, 'read'), ...(d.zones ? ['fuel'] : [])];
  return ['type', 'num', 'po', 'zones', ...zs(d, 'set').flatMap((s, i) => [s, 'read' + i]), 'fuel'];
}
const onForm = n => n.mode === 'new' || n.mode === 'check'; // one page after the other
function valueOf(d, s) { if (isTemp(s)) { const [k, i] = slot(s); return d[k][i] ?? undefined; } return s === 'zones' || s === 'type' ? d[s] || undefined : d[s] ?? undefined; }
const estimated = (n, s) => s === 'fuel' && n.mode === 'check' && n.est != null; // fuel is followed, so it is not asked again
function applyType(d, name) { // outbound: the type brings the set temperatures
  const sets = setsOf(name), changed = JSON.stringify(sets) !== JSON.stringify(d.sets);
  d.type = name;
  if (changed) Object.assign(d, { sets, zones: sets.length, reads: [], fuel: null });
  return changed;
}
function nextMissing(n) { // the first field still to be filled
  const open = s => valueOf(n.d, s) === undefined && !estimated(n, s);
  return stepsOf(n).find(open) || (n.low && !n.told && n.d.fuel == null ? 'low' : undefined);
}
function before(n) { // the page before this one in the entry; a trailer that was already here has only its readings
  const list = stepsOf(n), i = n.s === 'low' ? list.length - 1 : list.indexOf(n.s);
  return list.slice(0, i).reverse().find(s => n.mode === 'new' || s.startsWith('read'));
}
const isTemp = s => /^(set|read)\d$/.test(s);
const slot = s => [s.slice(0, -1) + 's', +s.slice(-1)]; // 'set1' -> ['sets', 1]
function openStep(n, s) { // the field opens with what is already in it; the first key replaces it
  n.s = s; n.fresh = true; n.draft = ''; dupOk = '';
  if (isTemp(s)) { const [k, i] = slot(s); n.draft = String((n.d[k] || [])[i] ?? ''); }
  else if (s === 'num' || s === 'po') n.draft = n.d[s] || '';
  return n;
}
function advance() {
  const n = nav(), list = stepsOf(n), i = list.indexOf(n.s);
  if (onForm(n)) { const s = nextMissing(n); return s ? swap(openStep(n, s)) : commit(n); }
  if (i + 1 < list.length) return swap(openStep(n, list[i + 1]));
  commit(n);
}
function commit(n) {
  const now = back && n.r != null ? +S.roundAt(id, n.r) : Date.now(), d = n.d, f = setup().fuel; // in an old report it counts from the time of that check
  if (n.mode === 'fuel') { const x = tr(n.tid); if (x) put('tr:' + n.tid, { ...plain(x), fuel: { pct: d.fuel, at: now } }); pop(); return toast(t('saved')); }
  const tid = n.tid || uid(), old = tr(tid), was = rd(n.r, tid), at = was ? was.at : now;
  const base = { type: d.type, num: d.num, zones: d.zones, sets: d.sets.slice(0, d.zones), po: d.po || '' };
  let fuel = old && old.fuel;
  if (!base.zones) fuel = null;
  else if (d.fuel != null) { if (!fuel || at >= fuel.at) fuel = { pct: d.fuel, at }; }
  else if (fuel && String(old.sets) !== String(base.sets)) fuel = { pct: S.fuelNow(old, f, now), at: now }; // another set temp burns at another rate from now on
  const next = { ...base, fuel };
  if (old && old.gone) next.gone = old.gone;
  put('tr:' + tid, next);
  if (n.mode !== 'edit' || was) put(`rd:${n.r}:${tid}`, { ...base, reads: d.reads.slice(0, d.zones), at,
    fuel: !base.zones ? null : d.fuel ?? (was ? was.fuel : S.fuelNow(next, f, at)), est: d.fuel != null || !base.zones ? false : was ? was.est : true });
  if (n.mode === 'edit') // a corrected type, number or PO is corrected on the shift's other checks too
    for (const r of [0, 1, 2, 3]) { const x = r !== n.r && rd(r, tid); if (x && (x.type !== base.type || x.num !== base.num || x.po !== base.po)) put(`rd:${r}:${tid}`, { ...plain(x), type: base.type, num: base.num, po: base.po }); }
  if (d.rej && recOf(d.rej)) remove(d.rej);
  if (n.mode === 'check') { toast(`${d.num} ✓`, 1300); stack.pop(); return walk(n.r); }
  pop(); toast(`${d.num} – ${t(n.mode === 'new' && isLow(d.fuel) ? 'needFuel' : 'saved')}`);
}
function walk(r, skip) { // shows the next trailer of the last check, or the list when none is left
  const top = nav();
  if (skip) top.skip = [...(top.skip || []), skip];
  const left = pending(r), gone = (top.v === 'walk' && top.skip) || [], next = left.find(x => !gone.includes(tidOf(x)));
  if (top.v !== 'walk') { if (next) return push({ v: 'walk', r, tid: tidOf(next) }); saveNav(); return render(true); }
  if (!next) return pop();
  top.tid = tidOf(next); saveNav(); render(true);
}

/* ---- Pieces of a screen ---- */
const btn = (a, text, cls = '', x = '') => `<button type="button" data-a="${a}" data-x="${esc(x)}" class="${cls}">${text}</button>`;
const num = s => `<span class="num">${esc(s)}</span>`;
const deg = S.deg;
const temps = l => num(l.map(deg).join(' / ')), setsText = l => temps(S.same(l) ? l.slice(0, 1) : l);
const fuelText = (p, est) => p == null ? '' : `${est ? '~' : ''}${Math.round(p)}%`;
const head = (title, sub = '') => `<header>${stack.length > 1 ? btn('back', cfg.lang === 'ar' ? '→' : '←').replace('<button', `<button aria-label="${t('back')}"`) : ''}<h1><bdi>${esc(title)}</bdi>${sub ? `<small><bdi>${esc(sub)}</bdi></small>` : ''}</h1>${nav().v !== 'home' ? btn('home', t('home')) : btn('lang', cfg.lang === 'ar' ? 'English' : 'العربية')}</header>${cfg.api && !online ? `<div class="note">${t('offline')}</div>` : ''}${stale ? `<div class="note">${t('stale')}</div>` : ''}`;
const tank = p => `<span class="tank"><i style="width:${Math.min(100, p)}%"></i></span>`;
const trailerRow = (a, x, p, est, x2) => btn(a, `<span class="t"><b class="num">${esc(x.num)}</b> <small><bdi>${esc(x.type)}</bdi></small>${p == null ? '' : tank(p)}</span><small>${x2}</small><em class="num">${fuelText(p, est)}</em>`, isLow(p) ? 'low' : '', x.key);
// The number pad is part of the page, so digits are always ready and the phone keyboard never opens here.
function pad(hint, enter, temp) {
  const n = nav(), key = (k, label = k, aria = '') => btn('key', label, '', k).replace('<button', aria ? `<button aria-label="${aria}"` : '<button');
  const del = key('back', '⌫', t('del'));
  return `<div class="pad">${dupOk ? `<p class="warn" role="alert">${t('dup')}</p>` : ''}<div class="show" id="show" data-hint="${esc(hint)}" aria-label="${esc(hint)}">${esc(n.draft || '')}</div>
  ${temp ? `<div class="keys four">${[1, 2, 3].map(k => key(k)).join('')}${del}${[4, 5, 6].map(k => key(k)).join('')}${key('-', '±', '±')}${[7, 8, 9].map(k => key(k)).join('')}${key('.')}</div><div class="acts keys" style="display:flex">${key(0)}${btn('enter', enter, 'primary')}</div>`
    : `<div class="keys">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(k => key(k)).join('')}${del}${key(0)}${btn('enter', enter, 'primary')}</div>`}</div>`;
}
const needle = p => `rotate(${(p ?? 0) * 1.8 - 90} 110 112)`;
function gauge(p) {
  const pt = (a, r) => { const x = (180 - a * 1.8) * Math.PI / 180; return `${(110 + r * Math.cos(x)).toFixed(1)} ${(112 - r * Math.sin(x)).toFixed(1)}`; };
  const arc = (a, b, c) => `<path d="M${pt(a, 84)}A84 84 0 0 1 ${pt(b, 84)}" fill="none" stroke="${c}" stroke-width="16"/>`, low = setup().fuel.low;
  return `<svg class="gauge" viewBox="0 0 220 134" direction="ltr" aria-hidden="true">${arc(0, low, 'var(--bad)')}${arc(low, 100, 'var(--ok)')}${[0, 25, 50, 75, 100].map(a => `<path d="M${pt(a, 70)}L${pt(a, 62)}" stroke="var(--ink)" stroke-width="2"/>`).join('')}
  <text x="26" y="130" text-anchor="middle" font-weight="700" font-size="14" fill="var(--ink)">E</text><text x="194" y="130" text-anchor="middle" font-weight="700" font-size="14" fill="var(--ink)">F</text>
  <g id="needle" transform="${needle(p)}"><path d="M106 112L110 40L114 112z" fill="var(--ink)"/></g><circle cx="110" cy="112" r="8" fill="var(--ink)"/></svg>`;
}
function paintFuel(p) { nav().d.fuel = p; saveNav(); document.getElementById('needle').setAttribute('transform', needle(p)); document.getElementById('pct').textContent = p + '%'; document.getElementById('range').value = p; }
function tempBoxes(n, i) { // one zone: what it is set to and what it reads now
  const d = n.d, set = 'set' + i, read = 'read' + i, show = s => s === n.s ? n.draft : valueOf(d, s) === undefined ? (S.OUT && s === set ? 'OFF' : '') : deg(valueOf(d, s));
  const box = (s, label) => `<small>${label}</small><b class="num" ${s === n.s ? 'id="cell"' : ''}>${esc(show(s) || '…')}</b>`;
  const fixed = S.OUT || n.mode === 'check';
  return `<div class="boxes">${fixed ? `<div>${box(set, t('setBox'))}</div>` : btn('jump', box(set, t('setBox')), n.s === set ? 'cur' : '', set)}${btn('jump', box(read, t('readBox')), n.s === read ? 'cur' : '', read)}</div>`;
}
function stepLine(n) { // how far the entry is; the pages of one zone count as one
  const pages = [...new Set(stepsOf(n).filter(s => n.mode === 'new' || s.startsWith('read')).map(s => s.replace(/^set/, 'read')))], k = pages.indexOf(n.s.replace(/^set/, 'read')) + 1;
  return k && pages.length > 1 ? `<div class="line" role="img" aria-label="${t('stepOf')} ${k} / ${pages.length}">${pages.map((_, i) => `<i class="${i < k ? 'on' : ''}"></i>`).join('')}</div>` : '';
}
const fuelList = () => S.active(items).filter(x => x.fuel).map(x => ({ x, p: fuelOf(x) })).sort((a, b) => a.p - b.p);
const typeChips = (a, on) => setup().types.map(typeName).map(x => btn(a, `<bdi>${esc(x)}</bdi>`, x === on ? 'on' : '', x)).join('');
const roundTag = r => {
  if (doneAt(r)) return t('doneTag');
  const m = Math.round((S.roundAt(id, r) - Date.now()) / 60000);
  return m > 45 ? `${t('inTime')} <span class="num">${Math.floor(m / 60)}:${pad2(m % 60)}</span>` : m > -90 ? t('now') : S.usedRound(items, r) ? t('open') : t('late');
};

/* ---- Email addresses ---- */
const addrField = (n, act) => `<label for="addr">${t('mailNew')}</label><div class="addr"><input id="addr" data-f="addr" class="num" type="email" inputmode="email" autocomplete="email" autocapitalize="off" spellcheck="false" placeholder="name@example.com" value="${esc(n.addr || '')}">${btn(act, t('add'), 'primary')}</div>`;
const devBox = n => { const list = devices(); return list.length ? `<h2>${t('devs')} (${list.length})</h2><p class="mute">${t('devsHelp')}</p>${list.map(r => `<div class="row"><span><b><bdi>${esc(r.v)}</bdi></b><br><small class="mute">${r.os === 'pc' ? t('pc') : esc(r.os)}${r.key === 'dev:' + cfg.dev ? ` (${t('thisDev')})` : ''} · ${t('lastUse')} ${idText(r.at)}</small></span>${btn('devDel', t(n.dev === r.key ? 'sure' : 'del'), 'danger', r.key)}</div>`).join('')}` : ''; };
const emailBox = n => `<p class="mute">${t('mailListHelp')}</p>${cfg.emails.map(a => `<div class="row"><span class="num">${esc(a)}</span>${btn('addrDel', t('del'), 'danger', a)}</div>`).join('')}${addrField(n, 'addrAdd')}
`;
function typedAddresses() { // [] when nothing is typed, null when it is not an address
  const list = (nav().addr || '').split(/[\s,;]+/).filter(Boolean);
  if (list.some(a => !/^[^@\s<>]+@[^@\s<>]+\.[^@\s<>]+$/.test(a))) { toast(t('badMail')); return null; }
  return list;
}
async function saveAddresses(emails, auto) {
  try { const r = await api('settings', { emails: [...new Set(emails)], auto }); Object.assign(cfg, { emails: r.emails, auto: r.auto }); saveCfg(); nav().addr = ''; saveNav(); render(); toast(t('saved')); }
  catch (e) { if (e.status === 401) { needPin = true; render(); } else toast(t(e.status === 400 ? 'badMail' : 'needNet')); }
}

/* ---- The report as a file. An iPhone opens its menu only right after a tap, so the file is made as soon as the report is shown ---- */
let made = { key: '', file: null };
function reportFile() {
  const key = document.querySelector('.sheets')?.innerHTML || '';
  if (made.key !== key || !key) made = { key, file: pdfFile() };
  return made.file;
}
async function handOver() { // true when the phone took it
  try { await navigator.share({ files: [await reportFile()] }); return true; }
  catch (e) { if (e.name === 'NotAllowedError') toast(t('tapAgain'), 5000); else if (e.name !== 'AbortError') return false; return true; }
}

/* ---- Screens ---- */
const oldNote = () => `<div class="note">${t('oldEdit')}<br>${btn('backNow', t('backNow'))}</div>`;
const seen = n => n.id === id ? { id, items } : viewing;
const VIEWS = {
  start() {
    start = start || shiftNow();
    const begun = picked === ME && (start === id || reportIds().includes(start)), k = start.slice(-1);
    return `<header><h1>${t('both')}</h1>${btn('lang', cfg.lang === 'ar' ? 'English' : 'العربية')}</header><div class="body"><label for="name" style="margin-top:0">${t('name')}</label>${known ? `<div class="row" style="border:0;padding-top:0"><b style="font-size:22px"><bdi>${esc(cfg.name)}</bdi></b>${btn('rename', t('change'))}</div>` : `<input id="name" data-f="name" value="${esc(cfg.name)}" autocomplete="name">`}
    <label>${t('date')}</label><div class="row" style="border:0;padding:0">${btn('day', '−', '', -1).replace('<button', `<button aria-label="${t('prevDay')}"`)}<b class="num" style="font-size:22px">${start.slice(0, 10)}</b>${btn('day', '+', '', 1).replace('<button', `<button aria-label="${t('nextDay')}"`)}</div>
    ${hosted ? '' : `<label>${t('sys')}</label>${sysSeg(picked)}`}
    <label>${t('shift')}</label><div class="seg">${btn('shift', t('day'), k === 'D' ? 'on' : '', 'D')}${btn('shift', t('night'), k === 'N' ? 'on' : '', 'N')}</div><p class="mute" style="margin-top:8px">${t('hours')}</p>
    <p style="margin-top:18px">${btn('begin', t(nav().wrong === start ? 'sure' : begun ? 'resume' : 'start') + (picked ? ` – ${S.OUT ? 'Outbound' : 'Inbound'}` : ''), (picked ? 'go' : '') + ' wide big')}</p>${id && id !== start && used(items) && !doneAt(3) ? `<p style="margin-top:12px">${btn('resumeOld', `${t('resumeOld')}: <bdi>${S.OUT ? 'Outbound' : 'Inbound'} ${idText(id)}</bdi>`, 'wide')}</p>` : ''}<div class="two" style="margin-top:12px">${btn('history', t('old'))}${btn('settings', t('settings'))}</div>
    ${hosted || !cfg.api ? `<p class="mute" style="margin-top:20px">${t(hosted ? 'trial' : 'local')}</p>` : ''}</div>`;
  },
  home() { // only the four checks; everything else is behind More
    const due = dueRound(), low = back ? 0 : fuelList().filter(a => isLow(a.p)).length;
    return head(t('title'), `${idText(id)} – ${cfg.name}`) + (back ? oldNote() : shiftNow() > id ? `<div class="note">${t('shiftOver')}<br>${btn('toStart', t('newShift'))}</div>` : '')
    + `<div class="body">${back ? '' : sysSeg(ME)}<div class="checks">${[0, 1, 2, 3].map(r => {
      const c = S.list(items, `rd:${r}:`).length, fin = doneAt(r), wait = !fin && !c && r === due ? pending(r).length : 0;
      return btn('round', `<span><strong>${fin ? '' : t(c ? 'contAt' : 'startAt') + ' '}<span class="num">${roundText(r)}</span></strong>${c ? `<small>${c} ${t('trailers')}</small>` : wait ? `<small>${wait} ${t('fromPrev')}</small>` : ''}</span><em>${roundTag(r)}</em>`, fin ? 'fin' : r === due ? 'go' : '', r);
    }).join('')}</div>${low ? `<p style="margin-top:14px">${btn('fuelView', `${low} ${t('needFuelN')}`, 'no wide')}</p>` : ''}
    <div class="two" style="margin-top:20px">${btn('report', t('report'), 'primary')}${btn('more', t('more'))}</div></div>`;
  },
  more() {
    return head(t('more'), idText(id)) + `<div class="body"><div class="list">${!back && fuelList().length ? btn('fuelView', t('fuelHead')) : ''}${btn('history', t('old'))}${btn('settings', t('settings'))}${back ? '' : btn('toStart', t('newShift')) + btn('reset', t('reset'), 'danger')}</div></div>`;
  },
  fuel() {
    const f = setup().fuel;
    return head(t('fuelHead'), idText(id)) + `<div class="body"><div class="list">${fuelList().map(({ x, p }) => trailerRow('fuelOnly', x, p, true, isLow(p) ? t('needFuel') : `<span class="num">${S.burn(x.sets, f).toFixed(1)}</span> ${t('perHour')}`)).join('') || t('none')}</div></div>`;
  },
  round({ r }) {
    const left = pending(r), got = S.list(items, `rd:${r}:`), rej = S.list(items, 'rj:'), gone = S.list(items, 'tr:').filter(x => x.gone && x.gone.r === r && x.gone.id === id);
    return head(`${t('title')} ${roundText(r)}`, idText(id)) + (back ? oldNote() : '') + `<div class="body">
    ${left.length ? `<p style="margin-bottom:6px">${btn('walk', `${t('keepOn')} (${left.length} ${t('left')})`, 'go wide big')}</p>` : ''}
    <p>${btn('add', `+ ${t(got.length ? 'nextTr' : 'newTr')}`, (left.length ? 'primary' : 'go') + ' wide big')}</p>
    ${got.length ? `<details ${nav().list || back || doneAt(r) ? 'open' : ''}><summary data-a="listOpen">${t('checked')} (${got.length}) <small>${t('showList')}</small></summary><div class="list">${got.map(x => trailerRow('edit', x, x.fuel, x.est, x.reads.length ? temps(x.reads) : `Route ${num(x.po || '–')}`)).join('')}</div></details>` : ''}
    <h2 style="margin-top:30px">${t('rejected')}${rej.length ? ` (${rej.length})` : ''}</h2><div class="list">${rej.map(x => btn('editRej', `${num(x.num)}<small><bdi>${esc(x.type)}</bdi></small>`, '', x.key)).join('')}${btn('addRej', t('addRej'))}</div>
    ${gone.length ? `<h2>${t('gone')}</h2>${gone.map(x => `<div class="row"><span>${num(x.num)} <small class="mute"><bdi>${esc(x.type)}</bdi></small></span>${btn('restore', t('restore'), '', tidOf(x))}</div>`).join('')}` : ''}</div>
    <div class="pad">${nav().sure ? `<p class="warn" role="alert">${t('finishLeft')}</p>` : ''}${btn('finish', t(cfg.api && cfg.emails.length && !back ? 'finishSend' : 'finish'), 'primary wide big')}</div>`;
  },
  walk({ r, tid }) {
    const x = tr(tid), all = S.list(items, `rd:${r}:`).length, left = pending(r).length;
    return head(roundText(r), `${all + 1} ${t('of')} ${all + left}`) + `<div class="body"><div class="hero"><span><bdi>${esc(x.type)}</bdi></span><b class="num">${esc(x.num)}</b></div>
    <p class="mute" style="text-align:center;margin-bottom:14px">${x.sets.length ? `${t('setShort')}: ${setsText(x.sets)} &nbsp; ` : ''}${S.OUT ? 'Route' : 'PO'}: ${num(x.po || '–')}</p>
    <h2 style="text-align:center">${t('here')}</h2><div class="two">${btn('here', t('yes'), 'yes big')}${btn('gone', t('no'), 'no big')}</div><div class="acts" style="margin-top:12px">${btn('editWalk', t('editInfo'))}${btn('later', t('later'))}</div><p style="margin-top:22px">${btn('add', `+ ${t('newTr')}`, 'primary wide')}</p></div>`;
  },
  step(n) {
    const d = n.d, s = n.s, list = stepsOf(n), form = onForm(n), last = form ? !list.some(x => x !== s && !estimated(n, x) && valueOf(d, x) === undefined) : list.indexOf(s) === list.length - 1, go = t(last ? 'save' : 'next');
    const sub = n.mode === 'fuel' ? '' : roundText(n.r), top = (form ? stepLine(n) : '') + `<div class="hero"><span><bdi>${esc(d.type)}</bdi></span>${s !== 'num' && d.num ? `<b class="num" style="font-size:32px">${esc(d.num)}</b>` : ''}</div>`;
    const h = text => `<h2 style="text-align:center">${text}</h2>`;
    if (isTemp(s)) {
      const [k, i] = slot(s), label = t(k === 'sets' ? 'set' : 'read') + (S.OUT ? ` ${S.mark(d.sets, i)}` : d.zones > 1 ? ` – ${t('zone')} ${i + 1}` : '');
      const zone = d.zones > 1 ? `${t('zone')} ${i + 1} / ${d.zones}` : '';
      return head(form ? t('tempT') : label, sub) + `<div class="body">${top}${form ? (zone ? h(zone) : '') + tempBoxes(n, i) : h(label) + (k === 'reads' ? `<p style="text-align:center;font-size:20px">${t('setShort')}: <b class="num">${deg(d.sets[i])}</b></p>` : '')}${k === 'reads' && S.OUT && d.sets[i] == null ? `<p style="text-align:center;margin-top:12px">${btn('noRead', t('noRead'), 'wide')}</p>` : ''}</div>` + pad('°F', go, true);
    }
    if (s === 'num' || s === 'po') return head(t(s), sub) + `<div class="body">${top}${h(t(s))}${s === 'po' ? `<p style="text-align:center">${btn('noPo', t('noPo'))}</p>` : ''}</div>` + pad(t(s), go);
    if (s === 'type') return head(form ? t('newTr') : t('type'), sub) + `<div class="body">${stepLine(n)}<h2>${t('pickType')}</h2><div class="list types">${typeChips('setType', d.type)}${btn('newType', t('newType'), 'quiet', 'edit')}</div></div>`;
    if (s === 'zones') return head(t('zones'), sub) + `<div class="body">${top}${h(t('zones'))}<div class="seg">${[1, 2, 3].map(z => btn('zones', z, 'big' + (d.zones === z ? ' on' : ''), z)).join('')}</div></div>`;
    if (s === 'low') return head(t('needFuel'), sub) + `<div class="body">${top}<div class="note" style="border-radius:10px;text-align:center;font-size:20px">${t('lowAsk')}<br>${t('lowNow')}: <span class="num">~${Math.round(fuelOf(tr(n.tid)))}%</span></div><p style="margin-top:18px">${btn('filled', t('filled'), 'yes wide big')}</p><p style="margin-top:10px">${btn('notYet', t('notYet'), 'wide')}</p></div>`;
    const p = d.fuel ?? (n.fill ? null : n.est);
    return head(t('fuel'), sub) + `<div class="body">${top}${gauge(p)}<div class="door"><b class="num" id="pct">${p ?? '–'}${p != null ? '%' : ''}</b></div>
    <input type="range" id="range" data-f="fuel" min="0" max="100" value="${p ?? 0}" aria-label="${t('fuel')}"><div class="q">${[['E ¼', 25], ['½', 50], ['¾', 75], ['F', 100]].map(([a, b]) => btn('pct', a.replace('E ', ''), '', b)).join('')}</div><div class="q">${[-5, -1, 1, 5].map(b => btn('nudge', (b > 0 ? '+' : '−') + Math.abs(b), '', b)).join('')}</div>
    ${btn('enter', go, 'go wide big')}</div>`;
  },
  edit({ r, tid }) {
    const x = tr(tid), z = rd(r, tid), v = z || x, line = (f, label, val) => btn('field', `<span>${label}</span><small style="font-size:17px;color:inherit">${val}</small>`, '', f);
    return head(x.num, x.type) + `<div class="body"><div class="list">${line('type', t('type'), `<bdi>${esc(v.type)}</bdi>`)}${line('num', t('num'), num(v.num))}${S.OUT ? '' : line('zones', t('zones'), v.zones) + line('sets', t('set'), temps(v.sets))}${line('po', t('po'), num(v.po || '–'))}
    ${z && z.reads.length ? line('reads', t('read'), temps(z.reads)) + line('fuel', t('fuel'), num(fuelText(z.fuel, z.est))) : ''}</div>${z && !x.gone ? `<p style="margin-top:22px">${btn('goneEdit', t('no'), 'danger wide')}</p>` : ''}</div>`;
  },
  rej(n) { return head(t('rejected'), roundText(n.r)) + `<div class="body"><h2>${t('pickType')}</h2><div class="chips">${typeChips('rejType', n.type)}${btn('newType', t('newType'), 'quiet', 'rej')}</div>${n.key ? `<p style="margin-top:18px">${btn('notRej', t('notRej'), 'go wide')}</p><p style="margin-top:10px">${btn('delRej', t(n.sure ? 'sure' : 'del'), 'danger wide')}</p>` : ''}</div>` + pad(t('num'), t('save')); },
  newType(n) { return head(t('newType').slice(2)) + `<form class="body" data-go="saveType"><label for="tname" style="margin-top:0">${t('typeName')}</label><input id="tname" data-f="tname" value="${esc(n.tname || '')}" autocomplete="off">${S.OUT ? `<label>${t('howReads')}</label><div class="seg">${[0, 1, 2, 3].map(k => btn('reads', k, (n.k || 0) === k ? 'on' : '', k)).join('')}</div>${n.k ? `<p class="mute" style="margin-top:12px">${t('offHelp')}</p>` : `<p class="mute" style="margin-top:8px">${t('dry')}</p>`}${Array.from({ length: n.k || 0 }, (_, i) => `<label for="s${i}">${t('setOf')} ${i + 1} (°F)</label><input id="s${i}" data-f="s${i}" class="num" autocomplete="off" placeholder="-15" value="${esc(n['s' + i] || '')}">`).join('')}` : ''}<p style="margin-top:14px"><button class="go wide">${t('save')}</button></p></form>`; },
  report(n) {
    const rep = n.id === id ? { id, items } : viewing;
    if (!rep) return head(idText(n.id)) + '<div class="body">…</div>';
    if (isGone(rep.items)) return head(idText(n.id)) + `<div class="body"><h2>${t('goneReps')}</h2><p style="margin-top:14px">${btn('restoreRep', t('bringBack'), 'go wide big')}</p></div>`;
    const have = roundsOf(rep, 'all'), past = n.id !== id || (id < shiftNow() && !back);
    if (!have.length) return head(t('report'), idText(n.id)) + `<div class="body">${t('nothing')}</div>`;
    if (n.r !== 'all' && !have.includes(n.r)) n.r = have[have.length - 1];
    const canShare = !hosted && navigator.canShare && navigator.canShare({ files: [new File(['x'], 'a.pdf', { type: 'application/pdf' })] });
    return head(t('report'), idText(n.id)) + `<div class="body" style="flex:none"><div class="seg" style="margin-bottom:12px">${have.map(r => btn('repRound', num(S.roundName(n.id, r)), n.r === r ? 'on' : '', r)).join('')}${have.length > 1 ? btn('repRound', t('allChecks'), n.r === 'all' ? 'on' : '', 'all') : ''}</div>
    <div class="two">${hosted ? '' : btn('print', t('print'), 'primary')}${cfg.api ? btn('email', t('email'), 'go') : ''}${btn('pdf', t('pdf'), hosted ? 'primary' : '')}${canShare ? btn('share', t('share')) : ''}${btn('zoom', t('zoom'))}${n.id === id && n.r !== 'all' ? btn('round', t('editCheck'), '', n.r + '!') : ''}${n.id !== id ? btn('editRep', t('editRep')) : ''}${btn('people', t('editName'))}${past ? btn('delRep', t(n.sure ? 'sure' : 'delRep'), 'danger') : ''}</div>${n.sure ? `<p class="mute" style="margin-top:10px">${t('delRepHelp')}</p>` : ''}<p class="mute" style="margin-top:12px">${S.ios && !hosted ? t('iosHint') + ' ' : ''}${t('signHelp')}</p></div>
    <div class="sheets${zoom ? ' zoom' : ''}">${S.toSVG(rep, roundsOf(rep, n.r))}</div>`;
  },
  mail(n) { // the saved addresses are chosen from the start; others can be added for this one email
    const all = [...new Set([...cfg.emails, ...(cfg.recent || []), ...n.to])];
    return head(t('email'), idText(n.id)) + `<div class="body"><h2>${t('mailTo')}</h2>${all.length ? `<div class="chips">${all.map(a => btn('mailPick', `<span class="num">${n.to.includes(a) ? '✓ ' : ''}${esc(a)}</span>`, n.to.includes(a) ? 'on' : '', a).replace('<button', `<button aria-pressed="${n.to.includes(a)}"`)).join('')}</div>` : ''}
    ${addrField(n, 'mailAdd')}<p style="margin-top:22px">${btn('mailSend', `${t('sendNow')} (${n.to.length})`, 'go wide big')}</p></div>`;
  },
  people(n) { // the name on the check, or on every check of the shift
    const rep = seen(n); if (!rep) return head(t('editName')) + '<div class="body">…</div>';
    const now = namesOf(rep, n.r), all = [...new Set([...now, ...devices().map(r => r.v)])], val = (n.nm || '').trim();
    return head(t('editName'), `${idText(n.id)} – ${n.r === 'all' ? t('allChecks') : S.roundName(n.id, n.r)}`) + `<div class="body"><p class="mute">${t('onRepHelp')}</p><p style="margin:10px 0">${t('onRep')}: <b><bdi>${esc(now.join(', ')) || '–'}</bdi></b></p>
    ${all.length ? `<div class="chips">${all.map(x => btn('pickName', `<bdi>${esc(x)}</bdi>`, val === x ? 'on' : '', x)).join('')}</div>` : ''}
    <label for="nm">${t('name')}</label><input id="nm" data-f="nm" value="${esc(n.nm || '')}" maxlength="40" autocomplete="off"><p style="margin-top:18px">${btn('saveName', t('save'), 'go wide big')}</p></div>`;
  },
  reset({ ask }) {
    const name = x => x === 'shift' ? t('resetShift') : x === 'all' ? t('resetAll') : `${t('resetRound')} ${roundText(+x)}`;
    if (ask != null) return head(t('reset'), idText(id)) + `<div class="body"><h2>${t('resetSure')}</h2><p style="font-size:24px;font-weight:750;margin:6px 0 10px"><bdi>${name(ask)}</bdi></p><p class="mute">${t(ask === 'shift' ? 'resetShiftHelp' : ask === 'all' ? 'resetAllHelp' : 'resetRoundHelp')}</p><div class="acts" style="margin-top:20px">${btn('back', t('cancel'))}${btn('resetYes', t('resetYes'), 'no')}</div></div>`;
    return head(t('reset'), idText(id)) + `<div class="body"><h2>${t('resetPick')}</h2><div class="list">${[0, 1, 2, 3].filter(r => S.usedRound(items, r)).map(r => btn('askReset', name(r), '', r)).join('')}${btn('askReset', name('shift'), 'danger', 'shift')}${cfg.api ? '' : btn('askReset', name('all'), 'danger', 'all')}</div></div>`;
  },
  history() {
    const list = history || reportIds().filter(i => { const x = store.get('r.' + i, {}); return used(x) || isGone(x); }).map(i => { const x = store.get('r.' + i, {}); return { id: i, finished: !!S.val(x, 'done:3'), names: S.list(x, 'name:').map(r => r.v) }; });
    const gone = list.filter(r => r.names[0] === GONE), rows = l => l.map(r => btn('open', `<span>${idText(r.id)}</span><small>${esc(r.names.join(', '))}<br>${t(r.finished ? 'finished' : 'unfinished')}</small>`, '', r.id)).join('');
    return head(t('old'), S.OUT ? 'Outbound' : 'Inbound') + `<div class="body"><div class="list">${rows(list.filter(r => !gone.includes(r))) || t('none')}</div>${gone.length ? `<h2 style="margin-top:26px">${t('goneReps')}</h2><div class="list">${rows(gone.map(r => ({ ...r, names: [] })))}</div>` : ''}</div>`;
  },
  settings(n) {
    const c = setup(), field = (k, v) => `<label for="${k}">${t(k)}</label><input id="${k}" data-f="${k}" class="num" inputmode="decimal" autocomplete="off" value="${esc(n[k] ?? v)}">`;
    return head(t('settings'), S.OUT ? 'Outbound' : 'Inbound') + `<div class="body"><div class="seg">${btn('lang', 'العربية', cfg.lang === 'ar' ? 'on' : '', 'ar')}${btn('lang', 'English', cfg.lang === 'en' ? 'on' : '', 'en')}</div>
    ${devBox(n)}<h2>${t('types')}</h2>${c.types.map(y => ({ x: typeName(y), y })).map(({ x, y }) => `<div class="row"><span><bdi>${esc(x)}</bdi>${S.OUT ? `<br><small class="mute">${y.sets.length ? temps(y.sets) : t('dry')}</small>` : ''}</span>${original(x) ? '' : btn('delType', t(n.sure === x ? 'sure' : 'del'), 'danger', x)}</div>`).join('')}<p style="margin-top:10px">${btn('newType', t('newType'), 'wide', 'settings')}</p>
    <h2>${t('fuelSet')}</h2><p class="mute">${t('fuelHelp')}</p>${['tank', 'warm', 'cold', 'low'].map(k => field(k, c.fuel[k])).join('')}<p style="margin-top:14px">${btn('saveFuel', t('save'), 'go wide')}</p>
    ${cfg.api ? `<h2>${t('emails')}</h2>${emailBox(n)}
    <h2>${t('staff')}</h2><p class="mute num" style="overflow-wrap:anywhere">${esc(staffLink())}</p><p style="margin-top:10px">${btn('copyLink', t('copy'), 'wide')}</p><p style="margin-top:8px">${btn('disconnect', t('disconnect'), 'danger quiet wide')}</p>`
    : hosted ? `<p style="margin-top:20px" class="mute">${t('trial')}</p>` : `<h2>Google</h2><label for="gurl">${t('gurl')}</label><input id="gurl" data-f="gurl" class="num" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="https://script.google.com/macros/s/…/exec" value="${esc(n.gurl || '')}"><p style="margin-top:14px">${btn('connect', t('connect'), 'go wide')}</p>`}</div>`;
  },
};
const anywhere = ['start', 'history', 'settings', 'report', 'mail', 'people', 'newType'];
function render(top) {
  document.documentElement.lang = cfg.lang; document.documentElement.dir = cfg.lang === 'ar' ? 'rtl' : 'ltr';
  if (needPin) { app.innerHTML = `<header><h1>${t('title')}</h1></header><form class="body" data-go="pin"><label for="pin">${t('pin')}</label><input id="pin" type="password" autocomplete="current-password"><p style="margin-top:14px"><button class="go wide">${t('enter')}</button></p><p style="margin-top:8px">${btn('disconnect', t('cancel'), 'quiet wide')}</p></form>`; return; }
  if (!id && !anywhere.includes(nav().v)) stack = [{ v: 'start' }];
  if (!VIEWS[nav().v]) stack = [{ v: id ? 'home' : 'start' }];
  while (stack.length > 1 && gonePlace(nav())) stack.pop(); // another phone may have changed it meanwhile
  app.innerHTML = VIEWS[nav().v](nav());
  if (S.ios && nav().v === 'report') setTimeout(reportFile, 60);
  if (top) window.scrollTo(0, 0);
}
const gonePlace = n => n.v === 'walk' ? !pending(n.r).some(x => tidOf(x) === n.tid) : n.v === 'edit' || (n.v === 'step' && n.tid) ? !tr(n.tid) : false;
// A change arriving from another phone must not disturb someone typing text or moving the gauge.
const softRender = () => { if (!app.contains(document.activeElement) || !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) render(); };

/* ---- Actions ---- */
const sure = (x = true) => { const n = nav(); if (n.sure === x) return true; n.sure = x; saveNav(); render(); return false; }; // these buttons need a second press
const newTrailer = (r, d) => {
  if (S.OUT) { const e = { sets: [], reads: [], zones: 0, type: '', fuel: null, ...d }; if (d) applyType(e, d.type); return openStep({ v: 'step', mode: 'new', r, d: e }, d ? 'po' : 'type'); }
  return openStep({ v: 'step', mode: 'new', r, d: { type: '', zones: 0, sets: [], reads: [], ...d } }, d ? 'po' : 'type');
};
function markGone(r, tid) {
  put('tr:' + tid, { ...plain(tr(tid)), gone: { at: back ? +S.roundAt(id, r) : Date.now(), r, id } });
  if (rd(r, tid)) remove(`rd:${r}:${tid}`);
}
const pdfFile = async () => { const n = nav(), rep = n.id === id ? { id, items } : viewing; return new File([await S.toPDF(rep, roundsOf(rep, n.r))], `temp-check-${S.OUT ? 'outbound-' : ''}${rep.id}${n.r === 'all' ? '' : '-' + S.roundName(rep.id, n.r).replace(' ', '')}.pdf`, { type: 'application/pdf' }); };
function take(n) { // puts what was typed into the entry; false when it is not usable
  const bad = k => { toast(t(k)); return false; };
  if (isTemp(n.s)) {
    const v = Number(n.draft), [k, i] = slot(n.s);
    if (!/\d/.test(n.draft || '') || !(v >= -60 && v <= 130)) return bad('badTemp');
    n.d[k][i] = v;
  } else if (n.s === 'num') {
    if (!n.draft) return bad('needNum');
    if (S.active(items).some(x => x.num === n.draft && tidOf(x) !== n.tid) && dupOk !== n.draft) { dupOk = n.draft; render(); return false; }
    n.d.num = n.draft;
  } else if (n.s === 'po') n.d.po = n.draft || '';
  else if (n.s === 'fuel' && n.d.fuel == null && (!estimated(n, 'fuel') || n.fill)) return bad('moveGauge');
  return true;
}
const ACT = {
  back() {
    const n = nav(), s = n.v === 'step' && onForm(n) && before(n);
    if (s) swap(openStep(n, s)); else pop();
  },
  home() { id ? goHome() : (stack = [{ v: 'start' }], render(true)); },
  lang(x) { cfg.lang = x || (cfg.lang === 'ar' ? 'en' : 'ar'); saveCfg(); render(); },
  shift(x) { start = start.slice(0, 10) + (x === 'D' ? '-1D' : '-2N'); render(); },
  day(x) { start = moveDay(start, +x); render(); },
  sys(x) {
    const from = nav().v === 'start';
    if (x === ME) { if (from) { picked = ME; render(); } return; }
    sessionStorage.setItem('temp.hand', JSON.stringify({ to: x, name: cfg.name, known, lang: cfg.lang, start: from ? start : null }));
    location.href = S.OUT ? '../' : 'outbound/';
  },
  more() { push({ v: 'more' }); },
  toStart() { picked = hosted ? ME : ''; start = null; stack = [{ v: 'start' }]; saveNav(); render(true); },
  rename() { known = false; render(); document.getElementById('name').focus(); },
  resumeOld() { goHome(); },
  begin() {
    cfg.name = cfg.name.trim(); saveCfg();
    if (!cfg.name) { toast(t('needName')); document.getElementById('name').focus(); return; }
    if (picked !== ME) return toast(t('pickSys'), 4000);
    if (start !== shiftNow() && nav().wrong !== start) { nav().wrong = start; render(); return toast(`${t('notNow')} ${idText(shiftNow())}`, 6000); }
    known = true; back = null; store.set('back', null);
    id = start; store.set('cur', id); items = store.get('r.' + id, {}); prev = localPrev(); start = null; takeOver(); register(true);
    goHome(); sync();
  },
  round(x) { // a finished check opens as its report; "!" opens it for changes
    const r = parseInt(x, 10);
    if (doneAt(r) && !String(x).endsWith('!')) return push({ v: 'report', id, r });
    stack = [{ v: 'home' }, { v: 'round', r }];
    if (!back && !doneAt(r)) { // straight to work: the trailers of the last report one by one, or the first new one
      if (pending(r).length) return walk(r);
      if (!S.list(items, `rd:${r}:`).length && !S.list(items, 'rj:').some(x => x.r === r)) return ACT.add();
    }
    saveNav(); render(true);
  },
  walk() { walk(nav().r); },
  listOpen() { const n = nav(); n.list = !n.list; saveNav(); setTimeout(render); },
  here() {
    const n = nav(), x = tr(n.tid), p = fuelOf(x);
    if (S.OUT && !x.sets.length) { const s = { mode: 'check', r: n.r, tid: n.tid, d: { ...plain(x), reads: [], fuel: null } }; stack.push(s); return commit(s); } // a dry trailer only has to be here
    push(openStep({ v: 'step', mode: 'check', r: n.r, tid: n.tid, low: isLow(p), est: p == null ? null : Math.round(p), d: { ...plain(x), fuel: null, sets: [...x.sets], reads: [] } }, 'read0'));
  },
  gone() { const n = nav(), x = tr(n.tid); markGone(n.r, n.tid); toast(`${x.num} – ${t('removed')}`); walk(n.r); },
  goneEdit() { if (!sure()) return toast(t('sure')); const n = nav(); markGone(n.r, n.tid); pop(); toast(t('removed')); },
  later() { const n = nav(); walk(n.r, n.tid); },
  restore(x) { const { gone, ...rest } = plain(tr(x)); put('tr:' + x, rest); render(); if (doneAt(nav().r)) remove('done:' + nav().r); render(); },
  add() { push(newTrailer(nav().r)); },
  notRej() { const n = nav(), v = recOf(n.key); swap(newTrailer(n.r, { type: v.type, num: v.num, rej: n.key })); }, // leaves the rejected list once it is saved
  edit(x) { push({ v: 'edit', r: nav().r, tid: x.slice(x.lastIndexOf(':') + 1) }); },
  editWalk() { push({ v: 'edit', r: nav().r, tid: nav().tid }); },
  field(f) {
    const { r, tid } = nav(), z = rd(r, tid), v = z || tr(tid), d = { type: v.type, num: v.num, zones: v.zones, sets: [...v.sets], po: v.po, reads: z ? [...z.reads] : [], fuel: null };
    const n = { v: 'step', mode: 'edit', f, r, tid, has: !!z, dry: !v.sets.length, d };
    if (f === 'fuel') d.fuel = Math.round(z.fuel);
    push(openStep(n, stepsOf(n)[0]));
  },
  fuelOnly(x) { const tid = x.slice(3), v = tr(tid); push(openStep({ v: 'step', mode: 'fuel', tid, d: { type: v.type, num: v.num, zones: v.zones, sets: v.sets, fuel: Math.round(fuelOf(v)) } }, 'fuel')); },
  setType(x) { const n = nav(); if (S.OUT) n.changed = applyType(n.d, x); else n.d.type = x; advance(); },
  noRead() { const n = nav(); n.d.reads[slot(n.s)[1]] = 'OFF'; advance(); },
  reads(x) { nav().k = +x; saveNav(); render(); },
  zones(x) { nav().d.zones = +x; advance(); },
  noPo() { nav().d.po = ''; advance(); },
  notYet() { nav().told = true; advance(); },
  filled() { const n = nav(); n.fill = true; swap(openStep(n, 'fuel')); },
  pct(x) { paintFuel(+x); },
  nudge(x) { paintFuel(Math.min(100, Math.max(0, (nav().d.fuel ?? (nav().fill ? 0 : nav().est) ?? 0) + +x))); },
  key(x) {
    const n = nav(), max = n.v === 'step' && isTemp(n.s) ? 6 : 14; let s = n.draft || '';
    if (x === 'back') s = s.slice(0, -1);
    else if (x === '-') s = s.startsWith('-') ? s.slice(1) : '-' + s;
    else { if (n.fresh) s = ''; if (!(x === '.' && s.includes('.'))) s = (s + x).slice(0, max); }
    n.draft = s; n.fresh = false; saveNav();
    if (dupOk) { dupOk = ''; render(); } else { document.getElementById('show').textContent = s; const c = document.getElementById('cell'); if (c) c.textContent = s || '…'; }
  },
  enter() {
    const n = nav();
    if (n.v === 'rej') return ACT.saveRej();
    if (take(n)) advance();
  },
  jump(s) { // to another field; what was typed is kept
    const n = nav();
    if (s === n.s || (n.draft && !n.fresh && ['num', 'po'].concat(stepsOf(n).filter(isTemp)).includes(n.s) && !take(n))) return;
    swap(openStep(n, s));
  },
  addRej() { push({ v: 'rej', r: nav().r, type: '', draft: '' }); },
  editRej(x) { const v = recOf(x); push({ v: 'rej', r: nav().r, key: x, type: v.type, draft: v.num, fresh: true }); },
  rejType(x) { nav().type = x; saveNav(); render(); },
  saveRej() {
    const n = nav(), old = n.key && recOf(n.key);
    if (!n.type) return toast(t('pickType'));
    if (!n.draft) return toast(t('needNum'));
    put(n.key || 'rj:' + uid(), { type: n.type, num: n.draft, r: old ? old.r : n.r });
    const same = S.active(items).find(x => x.num === n.draft && x.type === n.type); // a rejected trailer is not followed any more
    if (same) markGone(n.r, tidOf(same));
    pop(); toast(t(same ? 'movedRej' : 'saved'), 3000);
  },
  delRej() { if (!sure()) return; remove(nav().key); pop(); toast(t('deleted')); },
  newType(x) { push({ v: 'newType', from: x }); },
  saveType() {
    const n = nav(), name = (n.tname || '').trim().slice(0, 40);
    if (!name) return toast(t('typeName'));
    const same = setup().types.map(typeName).find(x => x.toLowerCase() === name.toLowerCase()), type = same || name;
    const sets = Array.from({ length: n.k || 0 }, (_, i) => (n['s' + i] || '').trim().replace('−', '-')).map(x => x && !/^off$/i.test(x) ? Number(x) : null);
    if (sets.some(x => x !== null && !(x >= -60 && x <= 130))) return toast(t('badTemp'));
    if (!same) changeSetup(v => { v.types.push(S.OUT ? { name, sets } : name); });
    pop(); toast(t('saved'));
    if (n.from === 'rej') ACT.rejType(type); else if (n.from === 'edit') ACT.setType(type);
  },
  delType(x) { if (!sure(x)) return; nav().sure = null; changeSetup(v => { v.types = v.types.filter(y => typeName(y) !== x); }); render(); toast(t('deleted')); },
  saveFuel() {
    if (back) return toast(t('backFirst'));
    const n = nav(), cur = setup().fuel, v = {};
    for (const k of ['tank', 'warm', 'cold', 'low']) v[k] = Number(String(n[k] ?? cur[k]).replace(',', '.'));
    if (!(v.tank > 0 && v.warm > 0 && v.cold > 0 && v.low >= 0 && v.low < 100)) return toast(t('badNumber'));
    const now = Date.now(); // what was used until now stays as it was estimated; the new numbers count from here
    if (id) for (const x of S.active(items).filter(x => x.fuel)) put(x.key, { ...plain(x), fuel: { pct: S.fuelNow(x, cur, now), at: now } });
    changeSetup(s => { s.fuel = v; }); toast(t('saved'));
  },
  finish() {
    const n = nav();
    if (pending(n.r).length && !n.sure) { n.sure = true; return render(); }
    const old = items['done:' + n.r];
    const again = old && !old.del, name = back && again && old.name || cfg.name; // correcting an old report does not change whose it is
    if (!back) sign();
    put('done:' + n.r, { v: again ? old.v : back ? +S.roundAt(id, n.r) : Date.now(), name });
    stack = [{ v: 'home' }, { v: 'report', id, r: n.r }]; zoom = false; saveNav(); render(true);
    if (cfg.api && cfg.emails.length && !back) sendMail(id, n.r); else toast(t('saved'));
  },
  report() { zoom = false; push({ v: 'report', id, r: -1 }); },
  repRound(x) { nav().r = x === 'all' ? x : +x; saveNav(); render(); },
  history() { history = null; push({ v: 'history' }); if (cfg.api) api('reports').then(r => { history = r.reports; if (nav().v === 'history') render(); }).catch(() => {}); },
  async open(x) {
    zoom = false; viewing = x === id ? null : { id: x, items: store.get('r.' + x, null) };
    if (viewing && (cfg.api || !viewing.items)) { const local = viewing.items; viewing = null; push({ v: 'report', id: x, r: 'all' });
      try { viewing = await api('report', { id: x }); } catch { if (local) viewing = { id: x, items: local }; else return toast(t('loadFail')); }
      if (nav().v === 'report' && nav().id === x) render(); return; }
    push({ v: 'report', id: x, r: 'all' });
  },
  email() { push({ v: 'mail', id: nav().id, r: nav().r, to: [...cfg.emails] }); },
  mailPick(x) { const n = nav(); n.to = n.to.includes(x) ? n.to.filter(a => a !== x) : [...n.to, x]; saveNav(); render(); },
  mailAdd() { const n = nav(), list = typedAddresses(); if (!list) return false; n.to = [...new Set([...n.to, ...list])]; n.addr = ''; saveNav(); render(); return true; },
  mailSend() {
    if (!ACT.mailAdd()) return;
    const { id: rid, r, to } = nav(), usual = to.length === cfg.emails.length && to.every(a => cfg.emails.includes(a));
    if (!to.length) return toast(t('pickOne'));
    if (!usual && !cfg.anyTo) return toast(t('oldCode'), 7000);
    cfg.recent = [...new Set([...to.filter(a => !cfg.emails.includes(a)), ...(cfg.recent || [])])].filter(a => !cfg.emails.includes(a)).slice(0, 6); saveCfg();
    signOpen(); pop(); sendMail(rid, r, usual ? null : to);
  },
  addrAdd() { const list = typedAddresses(); if (list && list.length) saveAddresses([...cfg.emails, ...list], !!cfg.auto); },
  addrDel(x) { saveAddresses(cfg.emails.filter(a => a !== x), !!cfg.auto); },
  async print() { signOpen(); if (!S.ios || !navigator.canShare || !await handOver()) window.print(); },
  zoom() { zoom = !zoom; render(); },
  async pdf() {
    signOpen();
    try {
      const f = await reportFile();
      if (hosted) { const d = await window.claude.use('downloads'); if (!d) return toast(t('noFile')); await d.save({ filename: f.name, data: f }); return; }
      const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = f.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 60000);
    } catch (e) { if (e.code !== 'declined') toast(t('noFile')); }
  },
  async share() { signOpen(); if (!await handOver()) toast(t('noFile')); },
  settings() { push({ v: 'settings' }); },
  devDel(key) {
    const n = nav();
    if (n.dev !== key) { n.dev = key; return render(); }
    n.dev = ''; const all = carryDevs(), rec = { del: true, t: Math.max(Date.now(), all[key].t + 1) };
    store.set('devs', { ...all, [key]: rec });
    if (id && !back) { items[key] = rec; keep(); }
    render(); toast(t('deleted'));
  },
  people() { const n = nav(), now = namesOf(seen(n), n.r); push({ v: 'people', id: n.id, r: n.r, nm: now.length === 1 ? now[0] : '' }); },
  pickName(x) { nav().nm = x; saveNav(); render(); },
  async saveName() {
    const n = nav(), name = (n.nm || '').trim().slice(0, 40), rep = seen(n); if (!rep) return;
    if (!name) return toast(t('needName'));
    const its = JSON.parse(JSON.stringify(rep.items)), here = n.id === id;
    const set = (k, r) => { if (here) put(k, r); else its[k] = { ...r, t: Math.max(Date.now(), its[k] ? its[k].t + 1 : 0) }; };
    for (const r of S.list(its, 'name:')) if (r.key !== 'name:' + cfg.dev) set(r.key, { del: true });
    set('name:' + cfg.dev, { v: name });
    for (const r of roundsOf(rep, n.r)) { const d = its['done:' + r]; if (d && !d.del) set('done:' + r, { v: d.v, name }); else set('by:' + r, { v: name }); }
    if (!here) { if (!await pushOld(rep, its)) return; viewing = { id: rep.id, items: its }; }
    if (nav() === n) pop();
    toast(t('saved'));
  },
  editRep() {
    const n = nav(), rep = seen(n); if (!rep) return;
    if (back && back.id === rep.id) return leaveOld();
    back = back || { id }; openShift(rep.id, rep.items, n.r === 'all' ? null : n.r);
  },
  backNow() { leaveOld(); },
  async delRep() {
    if (!sure()) return;
    const n = nav(), rep = seen(n); if (!rep) return;
    if (syncing) await syncing;
    if (!await saveOld(rep, (k, r) => r.del ? null : { ...r, del: true, gone: 1 })) return;
    if (rep.id === id) { id = null; items = {}; prev = null; store.set('cur', null); ACT.toStart(); } else { viewing = null; pop(); if (nav().v === 'history') { pop(); ACT.history(); } }
    toast(t('deleted'));
  },
  async restoreRep() {
    const rep = seen(nav()); if (!rep) return;
    if (!await saveOld(rep, (k, r) => { if (!r.gone) return null; const { del, gone, ...x } = r; return x; })) return;
    viewing = null; pop(); if (nav().v === 'history') { pop(); ACT.history(); }
    toast(t('restored'));
  },
  fuelView() { push({ v: 'fuel' }); },
  reset() { push({ v: 'reset' }); },
  askReset(x) { push({ v: 'reset', ask: x }); },
  resetYes() {
    const x = nav().ask;
    if (x === 'all') { // only without a server, where the reports are this device's own
      for (const i of reportIds()) localStorage.removeItem(PRE + 'r.' + i);
      localStorage.removeItem(PRE + 'cur');
      id = null; items = {}; prev = null; ACT.toStart(); return toast(t('resetDone'));
    }
    if (x === 'shift') {
      for (const r of S.live(items)) if (/^(tr|rd|rj|done):/.test(r.key)) remove(r.key);
      put('meta:clear', { v: Date.now() }); // the next shift starts from this empty list, not from an older one
    } else {
      const r = +x, mine = S.list(items, `rd:${r}:`).map(tidOf);
      for (const e of S.live(items)) if (e.key.startsWith(`rd:${r}:`) || e.key === 'done:' + r || (e.key.startsWith('rj:') && e.r === r)) remove(e.key);
      for (const e of S.list(items, 'tr:')) {
        const tid = tidOf(e);
        if (e.gone && e.gone.r === r && e.gone.id === id) { const { gone, ...rest } = plain(e); put(e.key, rest); }
        else if (mine.includes(tid) && ![0, 1, 2, 3].some(q => rd(q, tid)) && !(prev && prev.items[e.key])) remove(e.key);
      }
    }
    goHome(); toast(t('resetDone'));
  },
  connect() { const x = apiId((nav().gurl || '').trim()); if (!x) return toast(t('badLink')); Object.assign(cfg, { api: x, pin: '' }); saveCfg(); needPin = true; render(true); },
  disconnect() { Object.assign(cfg, { api: '', pin: '', emails: [], outbox: [] }); saveCfg(); location.hash = ''; needPin = false; online = true; render(true); },
  async copyLink() { try { await navigator.clipboard.writeText(staffLink()); toast(t('copied')); } catch { toast(t('noFile')); } },
  async pin() {
    cfg.pin = document.getElementById('pin').value; toast(t('checking'), 40000);
    try { await api('reports'); toast('✓'); needPin = false; saveCfg(); render(true); sync(); }
    catch (err) { if (err.message === 'unknown action') { stale = true; needPin = false; saveCfg(); toast(''); return render(true); } toast(err.status === 500 ? err.message : t(err.status === 401 ? 'pinBad' : err.status === 429 ? 'pinLock' : 'noReach'), 6000); }
  },
};

app.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b) ACT[b.dataset.a](b.dataset.x); });
app.addEventListener('submit', e => { e.preventDefault(); ACT[e.target.dataset.go](); });
app.addEventListener('input', e => {
  const f = e.target.dataset.f; if (!f) return;
  if (f === 'name') { cfg.name = e.target.value.slice(0, 40); return saveCfg(); }
  if (f === 'fuel') return paintFuel(+e.target.value);
  nav()[f] = e.target.type === 'checkbox' ? e.target.checked : e.target.value.slice(0, 500); saveNav();
});
document.addEventListener('keydown', e => { // a real keyboard works too
  if (e.target.id === 'addr' && e.key === 'Enter') { e.preventDefault(); return e.target.nextElementSibling.click(); }
  if (/INPUT|TEXTAREA/.test(e.target.tagName) || !document.getElementById('show')) return;
  const temp = nav().v === 'step' && isTemp(nav().s);
  if (/^\d$/.test(e.key) || (temp && /^[-.]$/.test(e.key))) ACT.key(e.key); else if (e.key === 'Backspace') ACT.key('back'); else if (e.key === 'Enter' && e.target.tagName !== 'BUTTON') ACT.enter(); else return;
  e.preventDefault();
});
addEventListener('online', sync);
document.addEventListener('visibilitychange', () => { if (!document.hidden) { freshen(); softRender(); sync(); } });
let touched = Date.now();
const freshen = () => { if (Date.now() - touched > 3600000 && behind()) ACT.toStart(); }; // only when nobody is working on it
setInterval(freshen, 60000);
for (const e of ['pointerdown', 'keydown']) addEventListener(e, () => { if (Date.now() - touched > 600000) sync(); touched = Date.now(); }, true);
setInterval(() => { if (!document.hidden && Date.now() - touched < 600000) sync(); }, 30000); // a phone left open does not keep asking
setInterval(() => { if (!document.hidden && nav().v === 'home') softRender(); }, 60000); // times and fuel move on

async function boot() {
  if (!cfg.api && !hosted) { cfg.api = apiId(new URLSearchParams(location.hash.slice(1)).get('s') || ''); saveCfg(); } // the link given to the employees
  if (back) { id = back.id; back = null; store.set('back', null); store.set('cur', id); items = id ? store.get('r.' + id, {}) : {}; stack = [{ v: id ? 'home' : 'start' }]; } // an old report is not left open by accident
  if (id) { prev = localPrev(); takeOver(); }
  if (behind()) { start = null; stack = [{ v: 'start' }]; saveNav(); }
  handed();
  if (cfg.api && !cfg.pin) needPin = true;
  render(true);
  if (hosted) return;
  if ('serviceWorker' in navigator) navigator.serviceWorker.register(S.OUT ? '../sw.js' : 'sw.js').catch(() => {});
  sync();
}
boot();
}
