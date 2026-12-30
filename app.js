'use strict';
{
const S = Sheet, esc = S.esc, app = document.getElementById('app');
const hosted = !!window.claude || /claude/.test(location.hostname); // shown inside a claude.ai page: no server, no printing

/* ---- Text ---- */
const TEXT = {
  title: ['تقرير الساحة', 'Yard report'], name: ['اسم الموظف', 'Employee name'], day: ['نهاري', 'Day'], night: ['ليلي', 'Night'], shift: ['الشفت', 'Shift'],
  start: ['ابدأ', 'Start'], resume: ['أكمل من حيث توقفت', 'Continue where you stopped'], needName: ['اكتب اسمك أولاً', 'Enter your name first'],
  old: ['التقارير السابقة', 'Past reports'], settings: ['الإعدادات', 'Settings'], home: ['الرئيسية', 'Home'], back: ['رجوع', 'Back'],
  pick: ['من وين بدك تبدأ؟', 'Where do you want to start?'], doneTag: ['تم ✓', 'Done ✓'], prevLeft: ['من الشفت السابق', 'from last shift'], recorded: ['مسجّل', 'recorded'],
  kload: ['Kroger محمّل', 'Kroger Loaded'], kempty: ['Kroger فاضي', 'Kroger Empty'], kfull: ['Kroger سالفج', 'Kroger Salvage'], out: ['Out Carrier', 'Out Carrier'], empty: ['فاضي شركات', 'Company Empty'], more: ['المزيد', 'More'],
  doors: ['In Doors – الأبواب', 'In Doors'], emptyBtn: ['Empty – الفاضي', 'Empty'], door: ['باب', 'Door'], recvAsk: ['في RTI بالأبواب من 401 إلى 409؟', 'Any RTI at doors 401 to 409?'], recvHelp: ['أدخل رقم التريلا فقط بدون رقم الباب. إذا ما في، اضغط التالي.', 'Enter only the trailer number, not the door. If there is none, press Next.'],
  trailer: ['رقم التريلا', 'Trailer number'], howMany: ['عدد التريلات', 'Number of trailers'], next: ['التالي', 'Next'], skip: ['تخطّي', 'Skip'], noTrailer: ['الباب فاضي Ø', 'No trailer Ø'],
  add: ['إضافة', 'Add'], save: ['حفظ', 'Save'], del: ['حذف', 'Delete'], cancel: ['إلغاء', 'Cancel'], finish: ['انتهاء', 'Done'], areaDone: ['انتهيت من المنطقة', 'Area finished'],
  who33: ['لمين التريلا؟', 'Whose trailer?'], other: ['أخرى', 'Other'], coName: ['اسم الشركة', 'Company name'], need33: ['اختر النوع أولاً', 'Choose the type first'],
  load: ['نوع الحمولة', 'Load'], otherLoad: ['حمولة أخرى', 'Other load'], whatLoad: ['شو محمّلة؟', 'What is it loaded with?'], needLoad: ['اكتب نوع الحمولة', 'Enter the load'],
  prevHead: ['من التقرير السابق – اختر الموجود', 'From the last report – tap what is still here'], prevElse: ['كانت بمكان آخر بالساحة', 'Was elsewhere in the yard'], badHead: ['التريلات الثابتة والسابقة – اختر الموجود', 'Known trailers – tap what is here'], allBad: ['اختيار كل Bad Plastic', 'Select all Bad Plastic'], addSel: ['إدخال المختار', 'Add selected'],
  dup: ['الرقم مسجّل مسبقاً في', 'Already recorded at'], again: ['اضغط مرة ثانية للإدخال', 'Press again to add it anyway'], added: ['تمت الإضافة', 'Added'], saved: ['تم الحفظ', 'Saved'], deleted: ['تم الحذف', 'Deleted'],
  total: ['المجموع', 'Total'], reserve: ['Reserve Trailer', 'Reserve trailer'], note: ['ملاحظة', 'Note'], power: ['Power Outage', 'Power outage'], noteText: ['المعلومات', 'Details'], otherTitle: ['اسم الشيء', 'What is it?'],
  numHelp: ['كل رقم = تريلا فاضية واحدة، ويُكتب بصف الفاضي على التقرير.', 'Each number is one empty trailer, written in the Empty row of the report.'], countHelp: ['عدد التريلات الفاضية بدون أرقام. إذا أدخلت الأرقام لا تعدّها هنا مرة ثانية.', 'Empty trailers without numbers. Do not count the ones whose number you entered.'],
  numOpt: ['رقم التريلا (اختياري)', 'Trailer number (optional)'], fillOne: ['اكتب المعلومات أولاً', 'Enter the details first'],
  review: ['إنهاء التقرير', 'Finish report'], preview: ['عرض التقرير', 'View report'], missing: ['مناطق لم تنتهِ', 'Areas not finished'], unconf: ['تريلات من الشفت السابق لم يتم تأكيدها', 'Last shift’s trailers not confirmed'],
  unconfHelp: ['ستُعتبر خارج الساحة ولن تظهر للشفت القادم.', 'They count as gone and will not be offered to the next shift.'], allGood: ['كل شيء مكتمل.', 'Everything is complete.'], finishNow: ['إنهاء وإرسال', 'Finish and send'], finishOnly: ['إنهاء', 'Finish'],
  email: ['إرسال بالإيميل', 'Send by email'], print: ['طباعة', 'Print'], pdf: ['حفظ PDF', 'Save PDF'], share: ['مشاركة PDF', 'Share PDF'], zoom: ['تكبير', 'Zoom'], edit: ['تعديل', 'Edit'], newShift: ['شفت جديد', 'New shift'],
  sending: ['جاري الإرسال…', 'Sending…'], sent: ['تم إرسال الإيميل إلى', 'Email sent to'], queued: ['لا يوجد اتصال. سيُرسل الإيميل تلقائياً عند رجوع الشبكة.', 'No connection. The email will go out when the signal returns.'],
  staff: ['رابط الموظفين', 'Link for employees'], copy: ['نسخ الرابط', 'Copy link'], copied: ['تم النسخ', 'Copied'], gurl: ['رابط Google (Web app URL)', 'Google link (Web app URL)'], connect: ['ربط', 'Connect'], disconnect: ['فصل هذا الجهاز', 'Disconnect this device'], badLink: ['الرابط غير صحيح. انسخ Web app URL الذي ينتهي بـ /exec', 'That link is not right. Copy the Web app URL that ends in /exec'],
  checkLink: ['فحص رابط Google', 'Check the Google link'], checkHelp: ['إذا لم يتصل، افتح الفحص. الصحيح أن تظهر صفحة فيها: "ready":true', 'If it does not connect, open the check. A working link shows a page with: "ready":true'],
  checking: ['جاري الاتصال…', 'Connecting…'], noReach: ['لم يصل إلى Google. تأكد من الشبكة، ومن أن النشر على Anyone', 'Could not reach Google. Check the signal, and that the script is deployed for Anyone'],
  noAddr: ['أضف إيميل من الإعدادات أولاً', 'Add an email address in Settings first'], mailFail: ['فشل إرسال الإيميل', 'The email could not be sent'],
  emails: ['إيميلات التقارير', 'Email addresses for the reports'], auto: ['إرسال نسخة تلقائياً عند الانتهاء', 'Send a copy automatically when finished'], badMail: ['إيميل غير صحيح', 'That email address is not valid'], needNet: ['يلزم اتصال بالشبكة', 'This needs a connection'],
  trial: ['نسخة تجربة: البيانات محفوظة على هذا الجهاز فقط، والإيميل والطباعة يعملان بعد الربط مع Google.', 'Trial copy: data stays on this device only. Email and printing work once it is connected to Google.'],
  local: ['غير مربوط بـ Google: البيانات على هذا الجهاز فقط. اربطه من الإعدادات.', 'Not connected to Google: data stays on this device only. Connect it in Settings.'], pin: ['رمز الدخول', 'Access code'], pinBad: ['الرمز غير صحيح', 'Wrong code'], pinLock: ['محاولات كثيرة، انتظر ١٠ دقائق', 'Too many tries, wait 10 minutes'], enter: ['دخول', 'Enter'],
  reset: ['إعادة ضبط', 'Reset'], resetPick: ['شو بدك تمسح؟', 'What do you want to clear?'], resetAll: ['كل إدخالات هذا الشفت', 'Everything in this shift'], resetWipe: ['مسح كل التقارير والبدء من جديد', 'Delete all reports and start over'],
  resetSure: ['سيتم المسح ولا يمكن التراجع:', 'This will be cleared and cannot be undone:'], resetYes: ['نعم، امسح', 'Yes, clear it'], resetKeep: ['التريلات المقترحة من الشفت السابق تبقى.', 'Trailers offered from the last shift stay.'], resetWarn: ['يشمل كل الشفتات المحفوظة على هذا الجهاز.', 'This includes every shift saved on this device.'], resetDone: ['تم المسح', 'Cleared'],
  finBanner: ['هذا التقرير مكتمل.', 'This report is finished.'], prevDay: ['اليوم السابق', 'Previous day'], nextDay: ['اليوم التالي', 'Next day'],
  editSheet: ['تعديل الشيت والأبواب', 'Edit sheet and doors'], editHelp: ['التعديل يطبّق على هذا الشفت والشفتات القادمة ولكل الأجهزة. التقارير القديمة تبقى كما هي.', 'Changes apply to this shift, the next ones, and every phone. Old reports stay as they were.'],
  companies: ['الشركات', 'Companies'], addCo: ['+ إضافة شركة', '+ Add company'], coHead: ['العنوان على الورقة', 'Title on the sheet'], doorsH: ['الأبواب', 'Doors'], addDoor: ['+ إضافة باب', '+ Add door'], loadsH: ['صفوف الحمولات', 'Load rows'], addLoad: ['+ إضافة صف', '+ Add row'],
  doorNo: ['رقم الباب', 'Door number'], area: ['المنطقة', 'Area'], printIn: ['يُطبع في', 'Printed in'], loadName: ['اسم الصف', 'Row name'], up: ['↑ لفوق', '↑ Move up'], down: ['↓ لتحت', '↓ Move down'], badList: ['تريلات Bad Plastic الثابتة', 'Permanent Bad Plastic trailers'], badHelp: ['رقم بكل سطر', 'One number per line'],
  hours: ['النهاري: 8 صباحاً – 3 مساءً. الليلي: 6 مساءً – 5 صباحاً.', 'Day: 8 AM – 3 PM. Night: 6 PM – 5 AM.'], askShift: ['هذا وقت تبديل الشفتات. اختر شفتك.', 'The shifts are changing now. Choose yours.'], notNow: ['حسب الساعة، الشفت الآن هو', 'By the clock, the shift now is'], shiftEnds: ['وقت تبديل الشفتات. إذا أنت من الشفت الجديد، ابدأ تقريرك.', 'The shifts are changing. If you are on the new shift, start your own report.'], resumeOld: ['أكمل تقرير الشفت السابق', 'Continue the earlier shift'], editName: ['تعديل الاسم', 'Edit name'],
  onRep: ['الأسماء على التقرير', 'Names on the report'], onRepHelp: ['اختر اسم أو اكتبه. يظهر على التقرير هذا الاسم فقط، والتريلات تبقى كما هي.', 'Choose a name or type it. Only this name will be on the report; the trailers stay.'],
  devs: ['الأجهزة والأشخاص', 'Devices and people'], devsHelp: ['كل جهاز يستخدم النظام يُضاف هنا لحاله أول ما يكتب الموظف اسمه. الحذف يشيله من القائمة فقط، ويرجع إذا بدأ شفت جديد. لمنع شخص من الدخول غيّر رمز الدخول في Google.', 'Every device is added here by itself once its employee enters a name. Deleting only takes it off the list; it returns when it starts another shift. To keep someone out, change the access code in Google.'],
  thisDev: ['هذا الجهاز', 'this device'], pc: ['كمبيوتر', 'Computer'], lastUse: ['آخر استخدام', 'last used'], change: ['تغيير', 'Change'],
  editRep: ['تعديل التقرير', 'Edit report'], delRep: ['حذف التقرير', 'Delete report'], delRepHelp: ['ينحذف من كل الأجهزة، ويمكن استرجاعه من أسفل "التقارير السابقة".', 'It goes from every device. It can be brought back from the bottom of Past reports.'], goneReps: ['تقارير محذوفة', 'Deleted reports'], restore: ['استرجاع التقرير', 'Restore report'], restored: ['تم الاسترجاع', 'Restored'],
  oldEdit: ['أنت تعدّل تقرير قديم. كل تعديل يُحفظ لحاله.', 'You are editing an old report. Every change is saved by itself.'], backNow: ['رجوع للشفت الحالي', 'Back to the current shift'], backFirst: ['ارجع للشفت الحالي أولاً', 'Go back to the current shift first'],
  defaults: ['استرجاع الشيت الأصلي', 'Restore the original sheet'], sure: ['اضغط مرة ثانية للتأكيد', 'Press again to confirm'], sureHelp: ['أي شيء مسجّل عليه بهذا الشفت ينتقل إلى هامش الورقة.', 'Anything recorded on it in this shift moves to the margin of the sheet.'],
  doorTaken: ['الباب موجود عند', 'That door already belongs to'], doorBad: ['اكتب رقم باب صحيح', 'Enter a door number'], doorMax: ['الورقة تتسع لـ 8 أبواب لكل شركة', 'The sheet holds 8 doors for each company'], nameBad: ['اكتب الاسم', 'Enter the name'], pickArea: ['اختر المنطقة', 'Choose the area'],
  offline: ['بدون اتصال – محفوظ على الجهاز', 'Offline – saved on this phone'], shiftOver: ['هذا تقرير شفت سابق. بدك تبدأ شفت جديد؟', 'This report is from an earlier shift. Start a new one?'], none: ['لا يوجد', 'None yet'],
  full: ['ذاكرة الجهاز ممتلئة، لم يتم الحفظ', 'This phone’s storage is full, not saved'], loadFail: ['تعذّر فتح التقرير', 'The report could not be opened'], trailers: ['تريلا', 'trailers'], finished: ['مكتمل', 'finished'], unfinished: ['غير مكتمل', 'not finished'], noFile: ['تعذّر حفظ الملف', 'The file could not be saved'],
  mailTo: ['لمين بدك ترسله؟', 'Who should get it?'], mailNew: ['إضافة إيميل', 'Add an address'], sendNow: ['إرسال', 'Send'], pickOne: ['اختر إيميل واحد على الأقل', 'Choose at least one address'], oldCode: ['الإرسال لعناوين مختارة يحتاج نسخة Code.gs الجديدة في Google', 'Sending to chosen addresses needs the new Code.gs in Google'],
  mailListHelp: ['كل تقرير يُرسل لكل هذه الإيميلات. أضف قد ما بدك (حتى 20).', 'Every report goes to all of these addresses. Add as many as you need (up to 20).'], iosHint: ['للطباعة من الآيفون: اضغط طباعة، ثم اختر Print (طباعة) من القائمة.', 'To print from an iPhone: press Print, then choose Print in the menu.'], tapAgain: ['الملف جاهز. اضغط مرة ثانية.', 'The file is ready. Press again.'],
};
const t = k => TEXT[k][cfg.lang === 'ar' ? 0 : 1];

/* ---- Saved on the phone ---- */
const store = {
  get(k, d) { try { const v = localStorage.getItem('yard.' + k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem('yard.' + k, JSON.stringify(v)); return true; } catch { return false; } },
};
let seq = 0; // keeps records made in the same moment in the order they were made
const uid = () => Date.now().toString(36) + (seq++ % 1296).toString(36).padStart(2, '0') + Math.random().toString(36).slice(2, 8);
const cfg = store.get('cfg', null) || { lang: /^ar/i.test(navigator.language) ? 'ar' : 'en', name: '', pin: '', dev: uid(), api: '', emails: [], auto: true, outbox: [] };
const saveCfg = () => store.set('cfg', cfg);
let id = store.get('cur', null), items = id ? store.get('r.' + id, {}) : {}, prev = null, stack = store.get('nav', null) || [{ v: 'start' }];
let online = true, viewing = null, needPin = false, start = null, dupOk = '', history = null, zoom = false;
const nav = () => stack[stack.length - 1];

function reportIds() {
  const out = [];
  try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k.startsWith('yard.r.')) out.push(k.slice(7)); } } catch {}
  return out.sort().reverse();
}
const used = its => S.live(its).some(r => /^(e|c|door):/.test(r.key));
function localPrev() {
  for (const i of reportIds()) if (i < id) { const its = store.get('r.' + i, {}); if (used(its)) return { id: i, items: its }; }
  return null;
}
const GONE = '(deleted)', isGone = its => S.val(its, 'name:~') === GONE; // Google lists every report with its names, so this is how a deleted one is told apart
let back = store.get('back', null); // {id}: the shift to return to while an old report is being edited
function put(key, rec) { // every change goes through here
  if (/^(e|c|door):/.test(key) && isGone(items)) remove('name:~'); // the shift is used again
  const old = items[key];
  const now = Math.max(Date.now(), old ? old.t + 1 : 0);
  items[key] = { c: old && old.c || now, ...rec, t: now };
  if (!store.set('r.' + id, items)) toast(t('full'));
  edits++; queueSync();
}
const remove = key => put(key, { del: true });

/* ---- The devices. Their records travel from shift to shift in the reports themselves; the newest of each counts ---- */
const osName = () => { const u = navigator.userAgent; return /iPhone/.test(u) ? 'iPhone' : /iPad/.test(u) || (/Macintosh/.test(u) && navigator.maxTouchPoints > 1) ? 'iPad' : /Android/.test(u) ? 'Android' : 'pc'; };
function carryDevs() {
  const all = store.get('devs', {});
  let mine = false;
  for (const its of [prev && prev.items, items]) for (const k in its || {}) if (k.startsWith('dev:') && (!all[k] || its[k].t > all[k].t)) all[k] = its[k];
  store.set('devs', all);
  if (id && !back) for (const k in all) if (!items[k] || all[k].t > items[k].t) { items[k] = all[k]; mine = true; }
  if (mine) { store.set('r.' + id, items); edits++; queueSync(); }
  return all;
}
function register(began) { // when a shift begins; a device that was already working is added after its first sync
  const all = carryDevs(), key = 'dev:' + cfg.dev, r = all[key];
  if (!id || back || !cfg.name || (r && !began) || (r && !r.del && r.v === cfg.name && r.at === id)) return;
  put(key, { v: cfg.name, os: osName(), at: id }); carryDevs();
}
const devices = () => Object.entries(carryDevs()).filter(([, r]) => !r.del && r.v).map(([key, r]) => ({ key, ...r })).sort((a, b) => a.at < b.at ? 1 : a.at > b.at ? -1 : a.v < b.v ? -1 : 1);

/* ---- Old reports: changed, deleted, brought back ---- */
const HELD = /^(e|c|door|x|name|done):|^meta:(finished|power)$/;
async function saveOld(rep, change) { // Google first: a deleted report must not come back from another phone
  const its = JSON.parse(JSON.stringify(rep.items)), now = Date.now();
  for (const k in its) if (HELD.test(k)) { const r = change(k, its[k]); if (r) its[k] = { ...r, t: Math.max(now, its[k].t + 1) }; }
  const mark = its['name:~'], gone = !isGone(rep.items);
  its['name:~'] = { ...(gone ? { v: GONE } : { del: true }), t: Math.max(now, mark ? mark.t + 1 : 0) };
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
function openShift(target, its) {
  id = target; store.set('cur', id); items = its || store.get('r.' + id, {}); store.set('r.' + id, items); store.set('back', back);
  prev = localPrev(); viewing = null; start = null; localStorage.removeItem('yard.last'); adoptLayout(); goHome(); sync();
}
function leaveOld() { // back to the shift that was open before an old report was changed
  const to = back && back.id; back = null; store.set('back', null);
  if (to) return openShift(to);
  id = null; items = {}; prev = null; store.set('cur', null); ACT.toStart();
}

/* ---- Changes to the sheet. They live in the report (meta:layout) and the next shift takes over the newest ---- */
function adoptLayout() {
  if (back) return; // an old report keeps the sheet it was made with
  const mine = items['meta:layout'];
  let best = mine;
  for (const r of [store.get('layout', null), prev && prev.items['meta:layout']]) if (r && r.v && (!best || r.t > best.t)) best = r;
  if (!best) return;
  store.set('layout', best);
  if (best === mine) return;
  items['meta:layout'] = best;
  if (id) { store.set('r.' + id, items); edits++; queueSync(); }
}
function changeLayout(work) {
  const def = JSON.parse(JSON.stringify(L().def)), old = items['meta:layout'], out = work(def) || def;
  items['meta:layout'] = { v: out, t: Math.max(Date.now(), old ? old.t + 1 : 0) };
  store.set('layout', items['meta:layout']);
  if (id) { if (!store.set('r.' + id, items)) toast(t('full')); edits++; queueSync(); }
}
// A new door goes after the nearest smaller number of its area, so the walk keeps its order
function placeDoor(def, d, site) {
  for (const k in def.steps) def.steps[k] = def.steps[k].filter(x => x !== d);
  if (!site) return;
  const list = def.steps[site]; let at = 0, best = -1;
  list.forEach((x, i) => { if (+x < +d && +x > best) { best = +x; at = i + 1; } });
  while (S.LISTS.includes(list[at])) at++;
  list.splice(at, 0, d);
}

/* ---- Shift: 8:00 to 15:00 is surely day, 18:00 to 5:00 surely night. Between them the shifts change, so the employee is asked.
   A night report belongs to the date it began ---- */
const pad2 = n => String(n).padStart(2, '0');
const shiftId = (d, k) => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}-${k === 'D' ? '1D' : '2N'}`;
function shiftNow() {
  const d = new Date(), h = d.getHours(); // during the change the shift before it still counts
  if (h < 8) d.setDate(d.getDate() - 1);
  return shiftId(d, h >= 8 && h < 18 ? 'D' : 'N');
}
const changing = () => { const h = new Date().getHours(); return (h >= 5 && h < 8) || (h >= 15 && h < 18); };
function moveDay(i, n) { const d = new Date(+i.slice(0, 4), +i.slice(5, 7) - 1, +i.slice(8, 10) + n, 12); return shiftId(d, i.slice(-1)); }
const nextShift = i => i.endsWith('D') ? i.slice(0, 10) + '-2N' : moveDay(i, 1).slice(0, 10) + '-1D';
// '' while the shifts change: the employee chooses. If this device finished the one that is ending, the next one follows.
function suggestShift() { const now = shiftNow(); return !changing() ? now : id === now && S.val(items, 'meta:finished') ? nextShift(id) : ''; }
// A device left on an earlier shift opens on the start screen, so nobody goes on in the report of the shift before
const stale = () => id && !back && !needPin && id < shiftNow() && nav().v !== 'start';
const idText = i => `${i.slice(0, 10)} ${t(i.endsWith('N') ? 'night' : 'day')}`;

/* ---- The Google Sheet: cfg.api is the deployment id of its script ---- */
const apiId = s => /\/dev\b/.test(s) ? '' : (/^AKfycb[\w-]{14,}$/.exec(s) || [])[0] || (/\/s\/(AKfycb[\w-]{14,})(?:\/|$)/.exec(s) || [])[1] || ''; // not the /dev test link
const staffLink = () => location.origin + location.pathname + '#s=' + cfg.api;
async function api(action, body, ms = 40000) {
  // Plain text on purpose: Google Apps Script does not answer the extra check browsers make for JSON.
  const r = await fetch(`https://script.google.com/macros/s/${cfg.api}/exec`, { method: 'POST', signal: AbortSignal.timeout(ms), body: JSON.stringify({ ...body, action, pin: cfg.pin }) });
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
  if (gone || i !== before) localStorage.removeItem('yard.r.' + i); else store.set('r.' + i, its);
}
async function doSync() {
  if (!cfg.api || !id || needPin) return false;
  const at = id, before = edits, wasOnline = online;
  try {
    await sendOld();
    if (id !== at) { queueSync(); return false; }
    const r = await api('sync', { id: at, items });
    online = true;
    Object.assign(cfg, { emails: r.settings.emails, auto: r.settings.auto, anyTo: !!r.settings.to }); saveCfg();
    if (r.prev) { store.set('r.' + r.prev.id, r.prev.items); }
    if (id !== at) return false;
    const prevChanged = JSON.stringify(prev) !== JSON.stringify(r.prev || localPrev());
    prev = r.prev || localPrev();
    const changed = S.merge(items, r.items);
    if (changed) store.set('r.' + id, items);
    adoptLayout(); register(false);
    if (edits !== before) queueSync(); // typed while this was on its way
    if (changed || prevChanged || !wasOnline) softRender();
    await flushOutbox();
    return true;
  } catch (e) {
    if (e.status === 401) { needPin = true; render(); }
    else if (online) { online = false; softRender(); }
    return false;
  }
}
async function flushOutbox() {
  for (const { id: rid, token, to: list } of [...cfg.outbox]) {
    try { const to = await mail(rid, token, list); toast(t('sent') + ' ' + to); }
    catch (e) { if (!e.status) return; toast(t('mailFail')); }
    cfg.outbox = cfg.outbox.filter(x => x.token !== token); saveCfg();
  }
}
const b64 = blob => new Promise((ok, no) => { const f = new FileReader(); f.onload = () => ok(f.result.split(',')[1]); f.onerror = no; f.readAsDataURL(blob); });
async function mail(rid, token, to) {
  const its = rid === id ? items : store.get('r.' + rid, null) || (await api('report', { id: rid })).items;
  const r = await api('send', { id: rid, token, to: to || undefined, pdf: await b64(await S.toPDF({ id: rid, items: its })) }, 60000);
  return r.sent.join(', ');
}
async function sendMail(rid, to) { // to: chosen addresses, or nothing for all the saved ones
  if (!to && !cfg.emails.length) return toast(t('noAddr'));
  const token = uid(); // the same token on a retry, so an email is never sent twice
  toast(t('sending'), 60000);
  if (rid === id) await sync();
  try { toast(t('sent') + ' ' + await mail(rid, token, to), 5000); }
  catch (e) {
    if (e.status) return toast(t('mailFail') + ' (' + e.message + ')', 6000);
    cfg.outbox.push({ id: rid, token, to });
    saveCfg(); toast(t('queued'), 5000);
  }
}

/* ---- Moving between screens; the position and the unsaved number are kept ---- */
const saveNav = () => store.set('nav', stack.filter(n => !['report', 'mail', 'people'].includes(n.v) || n.id === id));
function push(n) { dupOk = ''; stack.push(n); saveNav(); render(true); }
function pop() { dupOk = ''; if (stack.length > 1) stack.pop(); saveNav(); render(true); }
function swap(n) { dupOk = ''; stack[stack.length - 1] = n; saveNav(); render(true); }
function goHome() { dupOk = ''; stack = [{ v: 'home' }]; saveNav(); render(true); }
let toastTimer;
function toast(s, ms = 2200) { const el = document.getElementById('toast'); el.textContent = s; el.classList.add('on'); clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('on'), ms); }

/* ---- Lookups ---- */
const L = () => S.viewOf(items); // the sheet in use: companies, doors, loads
const asks = d => !!(L().doors[d] || {}).ask;
const siteOf = s => L().sites.find(x => x.id === s);
const siteName = s => s === 'yard' ? '400 Site – Yard' : s === 'recv' ? '400 Site' : s === 'reserve' ? 'Reserve' : siteOf(s) ? siteOf(s).name : '';
const doorName = d => `${t('door')} ${d}`;
const doorRec = d => { const r = items['door:' + d]; return r && !r.del ? r : null; };
const done = s => !!S.val(items, 'done:' + s);
function whereIs(n, except) {
  for (const r of S.live(items)) if (r.n === n && r.key !== except) {
    if (r.key.startsWith('door:')) return doorName(r.key.slice(5));
    if (r.key.startsWith('e:')) return [siteName(r.site), L().company(r.co).name].filter(Boolean).join(' – ');
    if (r.key.startsWith('c:')) return `${siteName(r.site)} – ${r.k.startsWith('kempty.') ? 'Kroger' : L().company(r.k).name} – Empty`;
  }
  return '';
}
const prevEntries = () => prev ? S.carried(prev.items) : [];
// What to offer on a list: last shift's trailers, and in the yard also the permanent ones.
function offered(co) {
  const old = prevEntries().filter(r => r.co === co), known = new Set(old.map(r => r.n));
  return co !== 'yard' ? old : [...L().def.bad.filter(n => !known.has(n)).map(n => ({ key: 'fix:' + n, co, cat: S.BAD, n, site: 'yard' })), ...old];
}
const hereNow = n => entriesNow().some(r => r.n === n);
const entriesNow = () => S.live(items).filter(r => r.key.startsWith('e:') || r.key.startsWith('door:') || (r.key.startsWith('c:') && r.n));
const unconfirmed = () => prevEntries().filter(r => !hereNow(r.n));
const coEntries = (co, site) => S.entries(items).filter(r => r.co === co && r.site === site);
const label = r => r.cat === 'Other' ? r.txt : L().loadName(r.co, r.cat);

/* ---- Pieces of a screen ---- */
const btn = (a, text, cls = '', x = '') => `<button type="button" data-a="${a}" data-x="${esc(x)}" class="${cls}">${text}</button>`;
const head = (title, sub = '') => `<header>${stack.length > 1 ? btn('back', cfg.lang === 'ar' ? '→' : '←', '', '').replace('<button', `<button aria-label="${t('back')}"`) : ''}<h1><bdi>${esc(title)}</bdi>${sub ? `<small><bdi>${esc(sub)}</bdi></small>` : ''}</h1>${nav().v !== 'home' ? btn('home', t('home')) : btn('lang', cfg.lang === 'ar' ? 'English' : 'العربية')}</header>${cfg.api && !online ? `<div class="note">${t('offline')}</div>` : ''}`;
const krogerLoaded = () => S.entries(items).filter(r => r.co === 'kroger');
function quick() {
  const kc = k => S.total(items, k + '.multi') + S.total(items, k + '.dry');
  const co = L().companies.reduce((s, c) => s + S.total(items, c.id), 0);
  return `<nav class="quick">${[...(L().known('kroger') ? [['kload', krogerLoaded().length]] : []), ['kempty', kc('kempty')], ['kfull', kc('kfull')], ['out', S.total(items, 'out')], ['empty', co], ['more', '+']].map(([k, n]) => btn('quick', `<b class="num">${n}</b>${t(k)}`, '', k)).join('')}</nav>`;
}
// The number pad is part of the page, so digits are always ready and the phone keyboard never opens here.
function pad(hint, enter, acts = '', cls = 'primary') {
  const n = nav();
  return `<div class="pad">${dupOk ? `<p class="warn" role="alert">${t('dup')} ${esc(dupOk)}. ${t('again')}</p>` : ''}<div class="show" id="show" data-hint="${esc(hint)}" aria-label="${esc(hint)}">${esc(n.draft || '')}</div>
  <div class="keys">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(k => btn('key', k, '', k)).join('')}${btn('key', '⌫', '', 'back').replace('<button', `<button aria-label="${t('del')}"`)}${btn('key', 0, '', 0)}${btn('enter', enter, cls)}</div>${acts ? `<div class="acts">${acts}</div>` : ''}</div>`;
}
const selAct = () => (nav().sel || []).length ? btn('addSel', `${t('addSel')} (${nav().sel.length})`, 'primary') : '';
const delBtn = (a, n) => `<p style="margin-top:14px">${btn(a, t(n.sure ? 'sure' : 'del'), 'danger wide')}</p>${n.sure ? `<p class="mute" style="margin-top:6px">${t('sureHelp')}</p>` : ''}`;
const editActs = () => btn('del', t('del'), 'danger') + btn('cancelEdit', t('cancel'));

function loadBody(n) { // adding loaded trailers: last shift's list, kind of load, what is recorded
  const c = L().company(n.co), at = loadSite(n), mine = n.all ? krogerLoaded() : coEntries(n.co, at), old = offered(n.co), seen = new Set();
  const chip = r => { if (seen.has(r.n)) return ''; seen.add(r.n); const got = hereNow(r.n); return btn(got ? 'noop' : 'sel', `<span class="num">${esc(r.n)}</span>${label(r) ? `<small>${esc(label(r))}</small>` : ''}`, got ? 'got' : (n.sel || []).includes(r.key) ? 'on' : '', r.key).replace('<button', `<button aria-pressed="${got || (n.sel || []).includes(r.key)}"`); };
  const here = old.filter(r => n.all || r.site === at).map(chip).join(''), away = old.filter(r => !n.all && r.site !== at).map(chip).join('');
  const badLeft = old.filter(r => r.cat === S.BAD && !hereNow(r.n) && !(n.sel || []).includes(r.key)).length && n.co === 'yard';
  const cats = ['reserve', 'recv'].includes(n.co) ? [] : [...c.loads, { id: 'Other', name: t('otherLoad') }];
  return (n.co === 'recv' ? `<h2>${t('recvAsk')}</h2><p class="mute">${t('recvHelp')}</p>` : '')
    + (here ? `<h2>${t(n.co === 'yard' ? 'badHead' : 'prevHead')}</h2>${badLeft ? `<p style="margin-bottom:10px">${btn('allBad', t('allBad'), 'primary wide')}</p>` : ''}<div class="chips">${here}</div>` : '') + (away ? `<h2>${t('prevElse')}</h2><div class="chips">${away}</div>` : '')
    + (cats.length ? `<h2>${t('load')}</h2><div class="chips">${cats.map(k => btn('cat', esc(k.name), n.cat === k.id ? 'on' : '', k.id)).join('')}</div>` : '')
    + (n.cat === 'Other' ? `<label for="txt">${t('whatLoad')}</label><input id="txt" data-f="txt" value="${esc(n.txt || '')}" autocomplete="off">` : '')
    + (mine.length ? `<h2>${t('recorded')} (${mine.length})</h2><div class="chips">${mine.map(r => btn('edit', `<span class="num">${esc(r.n)}</span>${label(r) ? `<small>${esc(label(r))}</small>` : ''}`, n.edit === r.key ? 'on' : '', r.key)).join('')}</div>` : '');
}
const hasNumbers = k => k !== 'out' && !k.startsWith('kfull.'); // the empties of a company or of Kroger: a count, trailer numbers, or both
function countBody(n) {
  const list = S.counts(items, n.k);
  return `<div class="door"><b class="num">${S.total(items, n.k)}</b><span>${t('total')}</span></div>` + (list.length ? `<div class="chips">${list.map(r => btn('edit', `<span class="num">${r.n ? '# ' + esc(r.n) : r.q}</span>${siteName(r.site) ? `<small><bdi>${esc(siteName(r.site))}</bdi></small>` : ''}`, n.edit === r.key ? 'on' : '', r.key)).join('')}</div>` : '');
}

/* ---- Email addresses ---- */
const addrField = (n, act) => `<label for="addr">${t('mailNew')}</label><div class="addr"><input id="addr" data-f="addr" class="num" type="email" inputmode="email" autocomplete="email" autocapitalize="off" spellcheck="false" placeholder="name@example.com" value="${esc(n.addr || '')}">${btn(act, t('add'), 'primary')}</div>`;
const devBox = n => { const list = devices(); return list.length ? `<h2 style="font-size:18px;margin:26px 0 6px">${t('devs')} (${list.length})</h2><p class="mute">${t('devsHelp')}</p>${list.map(r => `<div class="row"><span><b><bdi>${esc(r.v)}</bdi></b><br><small class="mute">${r.os === 'pc' ? t('pc') : esc(r.os)}${r.key === 'dev:' + cfg.dev ? ` (${t('thisDev')})` : ''} · ${t('lastUse')} ${idText(r.at)}</small></span>${btn('devDel', t(n.dev === r.key ? 'sure' : 'del'), 'danger', r.key)}</div>`).join('')}` : ''; };
const emailBox = n => `<p class="mute">${t('mailListHelp')}</p>${cfg.emails.map(a => `<div class="row"><span class="num">${esc(a)}</span>${btn('addrDel', t('del'), 'danger', a)}</div>`).join('')}${addrField(n, 'addrAdd')}
    <p style="margin-top:14px">${btn('autoSet', `${cfg.auto ? '☑' : '☐'} ${t('auto')}`, 'wide').replace('<button', `<button role="checkbox" aria-checked="${!!cfg.auto}"`)}</p>`;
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

let known = !!cfg.name; // this device already has its name; it is asked for once
const people = (its = items) => S.val(its, 'meta:finished') && its['meta:finished'].by ? [its['meta:finished'].by] : [...new Set(S.live(its).filter(r => r.key.startsWith('name:') && r.v).map(r => r.v))]; // one name; older reports have one for each device that opened the shift
function sign(name = cfg.name) { // the report carries one name: whoever finishes it
  S.live(items).filter(r => r.key.startsWith('name:') && r.key !== 'name:' + cfg.dev).forEach(r => remove(r.key));
  if (S.val(items, 'name:' + cfg.dev) !== name) put('name:' + cfg.dev, { v: name });
}
const signOpen = () => { if (nav().id !== id || S.val(items, 'meta:finished')) return; sign(); if (!back && Date.now() - (S.val(items, 'meta:signed') || 0) > 3e5) put('meta:signed', { v: Date.now() }); render(); }; // printed or sent before it was finished: carries the name of who did that, and the time
/* ---- Screens ---- */
const VIEWS = {
  start() {
    start = start ?? suggestShift();
    const target = start, exists = target === id || reportIds().includes(target);
    return `<header><h1>${t('title')}<small>Kroger GLRDC</small></h1>${btn('lang', cfg.lang === 'ar' ? 'English' : 'العربية')}</header>${cfg.api ? '' : `<div class="note">${t(hosted ? 'trial' : 'local')}</div>`}
    <div class="body"><label for="name">${t('name')}</label>${known ? `<div class="row" style="border:0;padding-top:0"><b style="font-size:22px"><bdi>${esc(cfg.name)}</bdi></b>${btn('rename', t('change'))}</div>` : `<input id="name" data-f="name" value="${esc(cfg.name)}" autocomplete="name">`}
    <label>${t('shift')}</label><div class="seg">${['D', 'N'].map(k => btn('shift', t(k === 'D' ? 'day' : 'night'), start.endsWith(k) ? 'on' : '', k)).join('')}</div><p class="mute" style="margin-top:8px">${t(start ? 'hours' : 'askShift')}</p>
    ${start ? `<div class="row" style="border:0;margin-bottom:8px">${btn('day', cfg.lang === 'ar' ? '→' : '←', '', -1).replace('<button', `<button aria-label="${t('prevDay')}"`)}<b class="num" id="day" style="font-size:20px">${target.slice(5, 7)}-${target.slice(8, 10)}-${target.slice(2, 4)}</b>${btn('day', cfg.lang === 'ar' ? '←' : '→', '', 1).replace('<button', `<button aria-label="${t('nextDay')}"`)}</div>
    ${btn('begin', nav().wrong === target ? t('sure') : exists ? t('resume') : t('start'), 'go wide big')}` : ''}
    ${id && id !== target && used(items) && !S.val(items, 'meta:finished') ? `<p style="margin-top:12px">${btn('resumeOld', `${t('resumeOld')}: <bdi>${idText(id)}</bdi>`, 'wide')}</p>` : ''}
    <div class="two" style="margin-top:12px">${btn('history', t('old'))}${btn('settings', t('settings'))}</div></div>`;
  },
  home() {
    const left = unconfirmed();
    return head(t('title'), `${cfg.name} · ${idText(id)}`) + quick() + (back ? `<div class="note">${t('oldEdit')}<br>${btn('backNow', t('backNow'))}</div>` : id < shiftNow() || S.val(items, 'meta:finished') || (changing() && id === shiftNow()) ? `<div class="note">${t(S.val(items, 'meta:finished') ? 'finBanner' : id < shiftNow() ? 'shiftOver' : 'shiftEnds')}<br>${btn('toStart', t('newShift'))}</div>` : '')
    + `<div class="body"><h2>${t('pick')}</h2><ol class="stops">${L().sites.map(s => {
      const got = s.steps ? s.steps.filter(d => doorRec(d)).length : S.entries(items).filter(r => r.site === s.id).length;
      const old = left.filter(r => r.site === s.id || (s.id === '400' && r.site === 'yard')).length, yard = s.id === '400' ? S.entries(items).filter(r => r.site === 'yard').length : 0;
      const sub = [s.steps ? `${got}/${s.steps.filter(d => !S.LISTS.includes(d)).length} ${t('door')}` : got ? `${got} ${t('trailers')}` : '', yard ? `${yard} Yard` : '', old ? `${old} ${t('prevLeft')}` : ''].filter(Boolean).join(' · ');
      return `<li class="${done(s.id) ? 'done' : ''}">${btn('site', `<span class="dot">${done(s.id) ? '✓' : ''}</span><span><strong><bdi>${s.name}</bdi></strong><small>${sub}</small></span><span class="tag">${done(s.id) ? t('doneTag') : ''}</span>`, '', s.id)}</li>`;
    }).join('')}</ol><div class="two" style="margin-top:14px">${btn('preview', t('preview'))}${back && S.val(items, 'meta:finished') ? btn('backNow', t('backNow'), 'go') : btn('review', t('review'), 'go')}</div>
    <div class="two" style="margin-top:8px;grid-template-columns:repeat(3,1fr)">${btn('reset', t('reset'), 'quiet')}${btn('history', t('old'), 'quiet')}${btn('settings', t('settings'), 'quiet')}</div>${people().length > 1 ? `<p style="margin-top:8px">${btn('people', `${t('onRep')}: <bdi>${esc(people().join(', '))}</bdi>`, 'quiet wide')}</p>` : ''}</div>`;
  },
  salvage() {
    return head('Salvage') + quick() + `<div class="body two" style="align-content:start">${btn('salvDoors', t('doors') + (done('salvage.d') ? ' ✓' : ''), 'primary big')}${btn('salvEmpty', t('emptyBtn') + (done('salvage.e') ? ' ✓' : ''), 'go big')}</div>`;
  },
  step(n) {
    const site = siteOf(n.site), d = site.steps[n.i];
    if (d === undefined || (n.list || '') !== (S.LISTS.includes(d) ? d : '')) return site.steps.length ? (stack[stack.length - 1] = stepNav(n.site, 0), VIEWS[nav().v](nav())) : head(site.name) + quick() + `<div class="body">${t('none')}</div>`;
    const strip = `<div class="strip">${site.steps.map((x, i) => btn('jump', x === 'yard' ? 'Yard' : x === 'recv' ? 'RTI' : x, (i === n.i ? 'on ' : '') + ((S.LISTS.includes(x) ? S.entries(items).some(r => r.site === x) : doorRec(x)) ? 'has' : ''), i)).join('')}</div>`;
    if (n.list) return head(d === 'yard' ? 'Yard Trailer' : 'RTI', `${site.name} · ${coEntries(d, d).length} ${t('recorded')}`) + quick() + strip + `<div class="body">${loadBody(n)}</div>` + pad(t('trailer'), n.edit ? t('save') : t('add'), n.edit ? editActs() : selAct() + btn('nextStep', t('next'), 'go'));
    const who = asks(d) ? `<h2>${t('who33')}</h2><div class="seg">${['Kroger', 'RTI', 'Other'].map(k => btn('type', k === 'Other' ? t('other') : k, n.type === k ? 'on' : '', k)).join('')}</div>${n.type === 'Other' ? `<label for="txt">${t('coName')}</label><input id="txt" data-f="txt" value="${esc(n.txt || '')}" autocomplete="off">` : ''}` : '';
    return head(site.name, `${n.i + 1} / ${site.steps.length}`) + quick() + strip + `<div class="body"><div class="door"><b class="num">${d}</b><span>${esc(L().doorOwner(d))}</span>${doorRec(d) && doorRec(d).empty ? `<p class="mute">${t('noTrailer')}</p>` : ''}</div>${who}</div>`
      + pad(t('trailer'), n.draft ? t('next') : t('skip'), btn('noTrailer', t('noTrailer')) + (doorRec(d) ? btn('clearDoor', t('del'), 'danger') : ''), 'go');
  },
  site(n) {
    const left = unconfirmed();
    return head(siteName(n.site)) + quick() + `<div class="body"><div class="list">${L().companies.map(c => {
      const got = coEntries(c.id, n.site).length, old = left.filter(r => r.co === c.id && r.site === n.site).length;
      return btn('co', `<span>${esc(c.name)}</span><small>${got ? `${got} ${t('recorded')}` : ''}${got && old ? '<br>' : ''}${old ? `<span class="hot">${old} ${t('prevLeft')}</span>` : ''}</small>`, '', c.id);
    }).join('')}</div><p style="margin-top:14px">${btn('siteDone', t('areaDone'), 'go wide')}</p></div>`;
  },
  load(n) {
    return head(L().company(n.co).name, [siteName(n.site), `${(n.all ? krogerLoaded() : coEntries(n.co, n.site)).length} ${t('recorded')}`].filter(Boolean).join(' · ')) + quick() + `<div class="body">${loadBody(n)}</div>` + pad(t('trailer'), n.edit ? t('save') : t('add'), n.edit ? editActs() : selAct() + btn('finishLoad', t('finish'), 'go'));
  },
  empties(n) {
    return head(t('empty'), siteName(n.site)) + (n.flow ? quick() : '') + `<div class="body"><div class="list">${L().companies.filter(c => !c.noCount).map(c => btn('countCo', `<span>${esc(c.name)}</span><small class="num" style="font-size:19px">${S.total(items, c.id) || ''}</small>`, '', c.id)).join('')}</div><p style="margin-top:14px">${btn('emptyDone', t('finish'), 'go wide')}</p></div>`;
  },
  count(n) {
    const [g, sub] = n.k.split('.');
    const title = g === 'out' ? 'Out Carrier' : sub ? (g === 'kempty' ? 'Kroger Empty' : 'Kroger Salvage') : L().company(n.k).name + ' – Empty';
    return head(title, siteName(n.site)) + `<div class="body">${sub ? `<div class="seg">${[['multi', 'Multi'], ['dry', 'Dry Van']].map(([k, x]) => btn('kind', `${x} (${S.total(items, g + '.' + k)})`, sub === k ? 'on' : '', g + '.' + k)).join('')}</div>` : ''}${hasNumbers(n.k) ? `<div class="seg" style="margin-top:8px">${btn('mode', t('howMany'), n.mode ? '' : 'on')}${btn('mode', t('trailer'), n.mode ? 'on' : '', 'n')}</div><p class="mute" style="margin-top:8px">${t(n.mode ? 'numHelp' : 'countHelp')}</p>` : ''}${countBody(n)}</div>` + pad(t(n.mode ? 'trailer' : 'howMany'), n.edit ? t('save') : t('add'), n.edit ? editActs() : btn('finishCount', t('finish'), 'go'));
  },
  more() {
    const xs = S.extras(items);
    return head(t('more')) + `<div class="body"><div class="list">${btn('reserve', `<span>${t('reserve')}</span><small>${S.loadNumbers(items, 'reserve', '').length || ''}</small>`)}${btn('extra', t('note'), '', 'note')}${btn('extra', t('other'), '', 'other')}${btn('power', `<span>${t('power')}</span><small>${esc((S.val(items, 'meta:power') || '').slice(0, 24))}</small>`)}</div>
    ${xs.length ? `<h2>${t('recorded')} (${xs.length})</h2><div class="list">${xs.map(r => btn('editExtra', `<span>${esc([r.title, r.n].filter(Boolean).join(' ') || t('note'))}</span><small>${esc((r.txt || '').slice(0, 40))}</small>`, '', r.key)).join('')}</div>` : ''}</div>`;
  },
  extra(n) {
    return head(t(n.kind)) + `<div class="body">${n.kind === 'other' ? `<label for="title">${t('otherTitle')}</label><input id="title" data-f="title" value="${esc(n.title || '')}" autocomplete="off">` : ''}
    <label for="num">${t('numOpt')}</label><input id="num" data-f="draft" class="num" inputmode="numeric" pattern="[0-9]*" value="${esc(n.draft || '')}" autocomplete="off">
    <label for="txt">${t('noteText')}</label><textarea id="txt" data-f="txt">${esc(n.txt || '')}</textarea>
    <div class="acts" style="margin-top:14px">${n.edit ? btn('delExtra', t('del'), 'danger') : ''}${btn('saveExtra', t('save'), 'go')}</div></div>`;
  },
  power(n) { return head(t('power')) + `<div class="body"><label for="txt">${t('noteText')}</label><textarea id="txt" data-f="txt">${esc(n.txt || '')}</textarea><p style="margin-top:14px">${btn('savePower', t('save'), 'go wide')}</p></div>`; },
  review() {
    const miss = L().sites.filter(s => !done(s.id)), left = unconfirmed();
    return head(t('review')) + `<div class="body">${cfg.api && !cfg.emails.length ? `<p style="margin-bottom:16px">${btn('settings', t('noAddr'), 'primary wide')}</p>` : ''}${miss.length ? `<h2>${t('missing')}</h2><div class="chips">${miss.map(s => btn('site', `<bdi>${s.name}</bdi>`, '', s.id)).join('')}</div>` : ''}
    ${left.length ? `<h2>${t('unconf')} (${left.length})</h2><p class="mute">${t('unconfHelp')}</p>${left.map(r => `<div class="row"><b class="num">${esc(r.n)}</b><span class="mute">${esc([L().company(r.co).name, label(r), siteName(r.site)].filter(Boolean).join(' – '))}</span></div>`).join('')}` : ''}
    ${!miss.length && !left.length ? `<h2>${t('allGood')}</h2>` : ''}<p style="margin-top:18px">${btn('finishNow', t(cfg.api && cfg.auto && cfg.emails.length ? 'finishNow' : 'finishOnly'), 'go wide big')}</p></div>`;
  },
  report(n) {
    const rep = n.id === id ? { id, items } : viewing;
    if (!rep) return head(idText(n.id)) + '<div class="body">…</div>';
    if (isGone(rep.items)) return head(idText(n.id)) + `<div class="body"><h2>${t('goneReps')}</h2><p style="margin-top:14px">${btn('restoreRep', t('restore'), 'go wide big')}</p></div>`;
    const past = n.id !== id || (id < shiftNow() && !back);
    const canShare = !hosted && navigator.canShare && navigator.canShare({ files: [new File(['x'], 'a.pdf', { type: 'application/pdf' })] });
    return head(idText(n.id)) + `<div class="body" style="flex:none"><div class="two">${cfg.api ? btn('email', t('email'), 'go') : ''}${hosted ? '' : btn('print', t('print'), 'primary')}${btn('pdf', t('pdf'))}${canShare ? btn('share', t('share')) : ''}${btn('zoom', t('zoom'))}${n.fin ? btn('toStart', t('newShift')) : ''}${past && !n.fin ? btn('editRep', t('editRep')) + btn('delRep', t(n.sure ? 'sure' : 'delRep'), 'danger') : ''}${past || S.val(items, 'meta:finished') ? btn('people', t('editName')) : ''}</div>${n.sure ? `<p class="mute" style="margin-top:10px">${t('delRepHelp')}</p>` : ''}${S.ios && !hosted ? `<p class="mute" style="margin-top:10px">${t('iosHint')}</p>` : ''}</div>
    <div class="sheets${zoom ? ' zoom' : ''}">${S.toSVG(rep)}</div>`;
  },
  mail(n) { // the saved addresses are chosen from the start; others can be added for this one email
    const all = [...new Set([...cfg.emails, ...(cfg.recent || []), ...n.to])];
    return head(t('email'), idText(n.id)) + `<div class="body"><h2>${t('mailTo')}</h2>${all.length ? `<div class="chips">${all.map(a => btn('mailPick', `<span class="num">${n.to.includes(a) ? '✓ ' : ''}${esc(a)}</span>`, n.to.includes(a) ? 'on' : '', a).replace('<button', `<button aria-pressed="${n.to.includes(a)}"`)).join('')}</div>` : ''}
    ${addrField(n, 'mailAdd')}<p style="margin-top:22px">${btn('mailSend', `${t('sendNow')} (${n.to.length})`, 'go wide big')}</p></div>`;
  },
  people(n) { // the one name on a report, also an old one
    const rep = n.id === id ? { id, items } : viewing; if (!rep) return head(t('editName')) + '<div class="body">…</div>';
    const now = people(rep.items), all = [...new Set([...now, ...devices().map(r => r.v)])], val = (n.nm || '').trim();
    return head(t('editName'), idText(n.id)) + `<div class="body"><p class="mute">${t('onRepHelp')}</p><p style="margin:10px 0">${t('onRep')}: <b><bdi>${esc(now.join(', ')) || '–'}</bdi></b></p>
    ${all.length ? `<div class="chips">${all.map(x => btn('pickName', `<bdi>${esc(x)}</bdi>`, val === x ? 'on' : '', x)).join('')}</div>` : ''}
    <label for="nm">${t('name')}</label><input id="nm" data-f="nm" value="${esc(n.nm || '')}" maxlength="40" autocomplete="off"><p style="margin-top:18px">${btn('saveName', t('save'), 'go wide big')}</p></div>`;
  },
  reset(n) {
    const names = { all: t('resetAll'), wipe: t('resetWipe') }, name = x => names[x] || siteName(x);
    if (n.ask) return head(t('reset')) + `<div class="body"><h2>${t('resetSure')}</h2><p style="font-size:24px;font-weight:750;margin:6px 0 10px"><bdi>${esc(name(n.ask))}</bdi></p><p class="mute">${t(n.ask === 'wipe' ? 'resetWarn' : 'resetKeep')}</p><div class="acts" style="margin-top:20px">${btn('back', t('cancel'))}${btn('resetYes', t('resetYes'), 'danger')}</div></div>`;
    return head(t('reset'), idText(id)) + `<div class="body"><h2>${t('resetPick')}</h2><div class="list">${L().sites.map(s => btn('askReset', `<bdi>${s.name}</bdi>`, '', s.id)).join('')}${btn('askReset', t('resetAll'), 'danger', 'all')}${cfg.api ? '' : btn('askReset', t('resetWipe'), 'danger', 'wipe')}</div></div>`;
  },
  edit() {
    const doors = c => c.doors.map(d => d.d).join(', ');
    return head(t('editSheet')) + `<div class="body"><p class="mute" style="margin-bottom:12px">${t('editHelp')}</p><h2>${t('companies')}</h2><div class="list">${L().companies.map(c => btn('editCo', `<span>${esc(c.name)}</span><small class="num">${esc(doors(c))}</small>`, '', c.id)).join('')}${btn('addCo', t('addCo'), 'primary')}</div>
    <h2>${t('more')}</h2><div class="list">${btn('editBad', `<span>${t('badList')}</span><small>${L().def.bad.length}</small>`)}${id ? btn('preview', t('preview')) : ''}${btn('defaults', nav().sure ? t('sure') : t('defaults'), 'danger')}</div></div>`;
  },
  editCo(n) {
    const c = n.co && L().known(n.co);
    if (n.co && !c) return head(t('companies')) + `<div class="body">${t('none')}</div>`;
    return head(c ? c.name : t('addCo')) + `<div class="body"><label for="name2">${t('coName')}</label><input id="name2" data-f="name2" value="${esc(n.name2 ?? (c ? c.name : ''))}" autocomplete="off">
    <label for="head">${t('coHead')}</label><input id="head" data-f="head" value="${esc(n.head ?? (c ? c.head : ''))}" placeholder="${c && c.noCount ? '' : '…/Empty'}" autocomplete="off"><p style="margin-top:12px">${btn('saveCo', t('save'), 'go wide')}</p>
    ${c ? `<h2 style="font-size:18px;margin:24px 0 8px">${t('doorsH')}</h2><div class="chips">${c.doors.map(d => btn('editDoor', `<span class="num">${d.d}</span><small><bdi>${esc(siteName(d.site))}</bdi></small>`, '', d.d)).join('')}${btn('editDoor', t('addDoor'), 'primary', '')}</div>
    <h2 style="font-size:18px;margin:24px 0 8px">${t('loadsH')}</h2><div class="list">${c.loads.map(l => btn('editLoad', esc(l.name), '', l.id)).join('')}${btn('editLoad', t('addLoad'), 'primary', '')}</div>
    <div class="two" style="margin-top:24px">${btn('moveCo', t('up'), '', -1)}${btn('moveCo', t('down'), '', 1)}</div>${delBtn('delCo', n)}` : ''}</div>`;
  },
  editDoor(n) {
    const c = L().company(n.co), d = c.doors.find(x => x.d === n.d);
    return head(n.d ? `${t('door')} ${n.d}` : t('addDoor'), c.name) + `<div class="body"><label for="num2">${t('doorNo')}</label><input id="num2" data-f="num2" class="num" inputmode="numeric" pattern="[0-9]*" value="${esc(n.num2 || '')}" autocomplete="off">
    <label>${t('area')}</label><div class="seg">${Object.keys(L().def.steps).sort((a, b) => a === 'salvage' ? -1 : b === 'salvage' ? 1 : a - b).map(k => btn('pickSite', `<bdi>${siteName(k)}</bdi>`, n.at === k ? 'on' : '', k)).join('')}</div>
    ${c.loads.length && !(d && d.own) ? `<label>${t('printIn')}</label><div class="chips">${[{ id: '', name: c.label || 'In Door' }, ...c.loads].map(l => btn('pickTo', esc(l.name), (n.to || '') === l.id ? 'on' : '', l.id)).join('')}</div>` : ''}
    <p style="margin-top:18px">${btn('saveDoor', t('save'), 'go wide')}</p>${n.d ? delBtn('delDoor', n) : ''}</div>`;
  },
  editLoad(n) {
    return head(n.l ? L().loadName(n.co, n.l) : t('addLoad'), L().company(n.co).name) + `<div class="body"><label for="name2">${t('loadName')}</label><input id="name2" data-f="name2" value="${esc(n.name2 || '')}" autocomplete="off"><p style="margin-top:14px">${btn('saveLoad', t('save'), 'go wide')}</p>
    ${n.l ? `<div class="two" style="margin-top:14px">${btn('moveLoad', t('up'), '', -1)}${btn('moveLoad', t('down'), '', 1)}</div>${delBtn('delLoad', n)}` : ''}</div>`;
  },
  editBad(n) { return head(t('badList')) + `<div class="body"><label for="bad">${t('badHelp')}</label><textarea id="bad" data-f="bad" class="num" inputmode="numeric" style="min-height:260px">${esc(n.bad ?? L().def.bad.join('\n'))}</textarea><p style="margin-top:14px">${btn('saveBad', t('save'), 'go wide')}</p></div>`; },
  history() {
    const list = history || reportIds().map(i => { const x = store.get('r.' + i, {}); return { id: i, finished: !!S.val(x, 'meta:finished'), names: S.live(x).filter(r => r.key.startsWith('name:')).map(r => r.v) }; });
    const gone = list.filter(r => r.names[0] === GONE), rows = l => l.map(r => btn('open', `<span>${idText(r.id)}</span><small>${esc(r.names.join(', '))}<br>${t(r.finished ? 'finished' : 'unfinished')}</small>`, '', r.id)).join('');
    return head(t('old')) + `<div class="body"><div class="list">${rows(list.filter(r => !gone.includes(r))) || t('none')}</div>${gone.length ? `<h2 style="margin-top:26px">${t('goneReps')}</h2><div class="list">${rows(gone.map(r => ({ ...r, names: [] })))}</div>` : ''}</div>`;
  },
  settings(n) {
    return head(t('settings')) + `<div class="body"><div class="seg">${btn('lang', 'العربية', cfg.lang === 'ar' ? 'on' : '', 'ar')}${btn('lang', 'English', cfg.lang === 'en' ? 'on' : '', 'en')}</div>
    <p style="margin-top:16px">${btn('edit0', t('editSheet'), 'primary wide')}</p>
    ${devBox(n)}${cfg.api ? `<h2 style="font-size:18px;margin:26px 0 6px">${t('emails')}</h2>${emailBox(n)}` + `<h2 style="font-size:18px;margin:26px 0 6px">${t('staff')}</h2><p class="mute num" style="overflow-wrap:anywhere">${esc(staffLink())}</p><p style="margin-top:10px">${btn('copyLink', t('copy'), 'wide')}</p><p style="margin-top:8px">${btn('disconnect', t('disconnect'), 'danger quiet wide')}</p>`
    : hosted ? `<p style="margin-top:16px" class="mute">${t('trial')}</p>` : `<label for="gurl">${t('gurl')}</label><input id="gurl" data-f="gurl" class="num" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="https://script.google.com/macros/s/…/exec" value="${esc(n.gurl || '')}"><p style="margin-top:14px">${btn('connect', t('connect'), 'go wide')}</p>`}</div>`;
  },
};
function render(top) {
  document.documentElement.lang = cfg.lang; document.documentElement.dir = cfg.lang === 'ar' ? 'rtl' : 'ltr';
  if (needPin) { app.innerHTML = `<header><h1>${t('title')}</h1></header><form class="body" id="pinform"><label for="pin">${t('pin')}</label><input id="pin" type="password" autocomplete="current-password"><p style="margin-top:14px"><button class="go wide">${t('enter')}</button></p><p style="margin-top:8px"><button type="button" data-a="disconnect" class="quiet wide">${t('cancel')}</button></p><p class="mute" style="margin-top:22px">${t('checkHelp')}</p><p style="margin-top:8px"><a style="color:var(--link);font-weight:650" target="_blank" rel="noopener" href="https://script.google.com/macros/s/${esc(cfg.api)}/exec">${t('checkLink')}</a></p></form>`; return; }
  if (!id && !['start', 'history', 'settings', 'report', 'mail', 'people'].includes(nav().v) && !nav().v.startsWith('edit')) stack = [{ v: 'start' }];
  if (!VIEWS[nav().v]) stack = [{ v: id ? 'home' : 'start' }];
  app.innerHTML = VIEWS[nav().v](nav());
  if (S.ios && nav().v === 'report') setTimeout(reportFile, 60);
  if (top) { window.scrollTo(0, 0); app.querySelector('.strip .on')?.scrollIntoView({ inline: 'center', block: 'nearest' }); }
}
// A change arriving from another phone must not disturb someone typing text.
const softRender = () => { if (!app.contains(document.activeElement) || !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) render(); };

/* ---- Actions ---- */
const stepNav = (site, i) => { // a door opens with what is already recorded on it
  const d = siteOf(site).steps[i], n = { v: 'step', site, i };
  if (S.LISTS.includes(d)) return { ...n, co: d, cat: L().company(d).loads[0].id, list: d };
  const r = doorRec(d);
  if (r) { n.draft = r.empty ? '' : r.n; if (r.type) { n.type = ['Kroger', 'RTI'].includes(r.type) ? r.type : 'Other'; if (n.type === 'Other') n.txt = r.type; } }
  return n;
};
const loadSite = n => n.list || n.site;
function advance() {
  const n = nav(), steps = siteOf(n.site).steps;
  if (n.i + 1 < steps.length) return swap(stepNav(n.site, n.i + 1));
  if (n.site === 'salvage') {
    put('done:salvage.d', { v: true });
    if (done('salvage.e')) return finishSite('salvage');
    return swap({ v: 'empties', site: 'salvage', flow: true });
  }
  finishSite(n.site);
}
function finishSite(s) { put('done:' + s, { v: true }); goHome(); toast(`${siteName(s)} ✓`); }
function checkDup(n, except) { // true = stop and warn; a second press goes through
  const at = whereIs(n, except);
  if (at && dupOk !== at) { dupOk = at; render(); return true; }
  dupOk = ''; return false;
}
function saveLoad() { // returns false when something is still missing
  const n = nav(), num = n.draft;
  if (!num) { toast(t('trailer')); return false; }
  if (n.cat === 'Other' && !(n.txt || '').trim()) { toast(t('needLoad')); return false; }
  if (checkDup(num, n.edit)) return false;
  const rec = { co: n.co, cat: n.cat, n: num, site: n.edit ? items[n.edit].site : loadSite(n) };
  if (n.cat === 'Other') rec.txt = n.txt.trim();
  put(n.edit || 'e:' + uid(), rec);
  toast(`${num} – ${t(n.edit ? 'saved' : 'added')}`, 1300);
  n.draft = ''; n.edit = null; saveNav(); render();
  return true;
}
function saveCount() {
  const n = nav();
  if (n.mode) {
    if (!n.draft) { toast(t('trailer')); return false; }
    if (checkDup(n.draft, n.edit)) return false;
    put(n.edit || 'c:' + uid(), { k: n.k, q: 1, n: n.draft, site: n.edit ? items[n.edit].site : n.site || '' });
    toast(`${n.draft} – ${t(n.edit ? 'saved' : 'added')}`, 1300);
    n.draft = ''; n.edit = null; saveNav(); render();
    return true;
  }
  if (!n.draft) { toast(t('howMany')); return false; }
  const q = Number(n.draft);
  if (q === 0 && n.edit) remove(n.edit);
  else put(n.edit || 'c:' + uid(), { k: n.k, q, site: n.edit ? items[n.edit].site : n.site || '' });
  toast(`${q} – ${t(n.edit ? 'saved' : 'added')}`, 1300);
  n.draft = ''; n.edit = null; saveNav(); render();
  return true;
}
const hereSite = () => { for (let i = stack.length - 1; i >= 0; i--) if (stack[i].site) return stack[i].site; return ''; };
async function pdfFile() { const n = nav(), rep = n.id === id ? { id, items } : viewing; return new File([await S.toPDF(rep)], `yard-report-${rep.id}.pdf`, { type: 'application/pdf' }); }

const sure = () => { const n = nav(); if (n.sure) return true; n.sure = true; saveNav(); render(); return false; }; // delete buttons need a second press
const shift = (list, find, by) => { const i = list.findIndex(find), j = i + by; if (i >= 0 && j >= 0 && j < list.length) list.splice(j, 0, ...list.splice(i, 1)); };
const ACT = {
  noop() {},
  back() { pop(); },
  home() { id ? goHome() : (stack = [{ v: 'start' }], render(true)); },
  lang(x) { cfg.lang = x || (cfg.lang === 'ar' ? 'en' : 'ar'); saveCfg(); render(); },
  shift(x) { start = start ? start.slice(0, 10) + (x === 'D' ? '-1D' : '-2N') : x === 'N' && new Date().getHours() < 8 ? shiftNow() : shiftId(new Date(), x); render(); }, // at 6:00 the night is the one that began yesterday
  resumeOld() { goHome(); },
  day(x) { start = moveDay(start, +x); render(); },
  toStart() { start = null; stack = [{ v: 'start' }]; saveNav(); render(true); },
  rename() { known = false; render(); document.getElementById('name').focus(); },
  begin() {
    cfg.name = cfg.name.trim(); saveCfg();
    if (!cfg.name) { toast(t('needName')); document.getElementById('name').focus(); return; }
    const target = start, same = target === id;
    if (!changing() && target !== shiftNow() && nav().wrong !== target) { nav().wrong = target; render(); return toast(`${t('notNow')} ${idText(shiftNow())}`, 6000); }
    known = true; back = null; store.set('back', null);
    id = target; store.set('cur', id); items = store.get('r.' + id, {}); prev = localPrev(); start = null; adoptLayout(); register(true);
    if (!S.val(items, 'meta:start')) put('meta:start', { v: Date.now() });
    const last = same && store.get('last', null);
    stack = last && last.length ? last : [{ v: 'home' }];
    saveNav(); render(true); sync();
  },
  history() { history = null; push({ v: 'history' }); if (cfg.api) api('reports').then(r => { history = r.reports; if (nav().v === 'history') render(); }).catch(() => {}); },
  people() { const rid = nav().v === 'report' ? nav().id : id, now = people(rid === id ? items : viewing.items); push({ v: 'people', id: rid, nm: now.length === 1 ? now[0] : '' }); },
  pickName(x) { nav().nm = x; saveNav(); render(); },
  async saveName() {
    const n = nav(), name = (n.nm || '').trim().slice(0, 40), rep = n.id === id ? { id, items } : viewing; if (!rep) return;
    if (!name) return toast(t('nameBad'));
    const mine = 'name:' + cfg.dev, fin = rep.items['meta:finished'], signed = fin && !fin.del;
    if (n.id === id) { sign(name); if (signed) put('meta:finished', { v: fin.v, by: name }); }
    else {
      const its = JSON.parse(JSON.stringify(rep.items)), t2 = k => Math.max(Date.now(), its[k] ? its[k].t + 1 : 0);
      for (const r of S.live(its)) if (r.key.startsWith('name:')) its[r.key] = { del: true, t: t2(r.key) };
      its[mine] = { v: name, t: t2(mine) };
      if (signed) its['meta:finished'] = { ...fin, by: name, t: t2('meta:finished') };
      if (!await pushOld(rep, its)) return;
      viewing = { id: rep.id, items: its };
    }
    if (nav() === n) pop();
    toast(t('saved'));
  },
  settings() { push({ v: 'settings' }); },
  devDel(key) {
    const n = nav();
    if (n.dev !== key) { n.dev = key; return render(); }
    n.dev = ''; const all = carryDevs(), rec = { del: true, t: Math.max(Date.now(), all[key].t + 1) };
    store.set('devs', { ...all, [key]: rec });
    if (id && !back) { items[key] = rec; store.set('r.' + id, items); edits++; queueSync(); }
    render(); toast(t('deleted'));
  },
  editRep() {
    const rep = nav().id === id ? { id, items } : viewing; if (!rep) return;
    if (rep.id === id) return goHome();
    if (back && back.id === rep.id) return leaveOld();
    back = back || { id }; openShift(rep.id, rep.items);
  },
  backNow() { leaveOld(); },
  async delRep() {
    if (!sure()) return;
    const n = nav(), rep = n.id === id ? { id, items } : viewing; if (!rep) return;
    if (syncing) await syncing;
    if (!await saveOld(rep, (k, r) => r.del ? null : { ...r, del: true, gone: 1 })) return;
    if (rep.id === id) { id = null; items = {}; prev = null; store.set('cur', null); ACT.toStart(); } else { viewing = null; pop(); if (nav().v === 'history') { pop(); ACT.history(); } }
    toast(t('deleted'));
  },
  async restoreRep() {
    const n = nav(), rep = n.id === id ? { id, items } : viewing; if (!rep) return;
    if (!await saveOld(rep, (k, r) => { if (!r.gone) return null; const { del, gone, ...x } = r; return x; })) return;
    viewing = null; pop(); if (nav().v === 'history') { pop(); ACT.history(); }
    toast(t('restored'));
  },
  connect() { const x = apiId((nav().gurl || '').trim()); if (!x) return toast(t('badLink')); Object.assign(cfg, { api: x, pin: '' }); saveCfg(); needPin = true; render(true); },
  disconnect() { Object.assign(cfg, { api: '', pin: '', emails: [], outbox: [] }); saveCfg(); location.hash = ''; needPin = false; online = true; render(true); },
  async copyLink() { try { await navigator.clipboard.writeText(staffLink()); toast(t('copied')); } catch { toast(t('noFile')); } },
  edit0() { if (back) return toast(t('backFirst')); push({ v: 'edit' }); },
  defaults() { if (!sure()) return; changeLayout(() => JSON.parse(JSON.stringify(S.DEFAULT))); nav().sure = false; saveNav(); render(true); toast(t('saved')); },
  addCo() { push({ v: 'editCo' }); },
  editCo(x) { push({ v: 'editCo', co: x }); },
  saveCo() {
    const n = nav(), c = n.co && L().known(n.co), name = (n.name2 ?? (c ? c.name : '')).trim().slice(0, 40), title = (n.head ?? (c ? c.head : '')).trim().slice(0, 40);
    if (!name) return toast(t('nameBad'));
    if (c) { changeLayout(def => { Object.assign(def.companies.find(x => x.id === c.id), { name, head: title || name }); }); pop(); return toast(t('saved')); }
    let key = name.replace(/\./g, ' ').trim() || uid(); // the id is also the name shown if the company is removed later
    if (L().known(key) || S.DEFAULT.companies.some(x => x.id === key) || ['out', 'kempty', 'kfull'].includes(key)) key += ' ' + uid();
    changeLayout(def => { def.companies.push({ id: key, name, head: title || name + '/Empty', doors: [], loads: [] }); });
    swap({ v: 'editCo', co: key }); toast(t('saved'));
  },
  moveCo(x) { const k = nav().co; changeLayout(def => { shift(def.companies, c => c.id === k, +x); }); pop(); toast(t('saved')); },
  delCo() { if (!sure()) return; const k = nav().co; changeLayout(def => { for (const d of def.companies.find(c => c.id === k).doors) placeDoor(def, d.d); def.companies = def.companies.filter(c => c.id !== k); }); pop(); toast(t('deleted')); },
  editDoor(x) { const d = L().company(nav().co).doors.find(y => y.d === x); push({ v: 'editDoor', co: nav().co, d: x, num2: x, at: d ? d.site : '', to: d ? d.to : '' }); },
  pickSite(x) { nav().at = x; saveNav(); render(); },
  pickTo(x) { nav().to = x; saveNav(); render(); },
  saveDoor() {
    const n = nav(), num = String(+(n.num2 || '').replace(/\D/g, '') || ''), c = L().company(n.co), old = c.doors.find(d => d.d === n.d), other = L().doors[num];
    if (!num || num.length > 4) return toast(t('doorBad'));
    if (other && num !== n.d) return toast(`${t('doorTaken')} ${other.co.name}`, 4000);
    if (!n.at) return toast(t('pickArea'));
    if (!n.to && !(old && old.own) && c.doors.filter(d => d.d !== n.d && !d.to && !d.own).length >= S.MAX_DOORS) return toast(t('doorMax'), 4000);
    changeLayout(def => {
      const co = def.companies.find(x => x.id === n.co), next = { ...old, d: num, site: n.at };
      delete next.to; if (n.to) next.to = n.to;
      if (old) co.doors[co.doors.findIndex(d => d.d === n.d)] = next; else co.doors.push(next);
      if (!old || old.d !== num || old.site !== n.at) { if (old) placeDoor(def, old.d); placeDoor(def, num, n.at); }
    });
    const rec = old && num !== n.d && doorRec(n.d); // the trailer goes along with the new number
    if (rec && !doorRec(num)) { const { n: tr, empty, type } = rec; put('door:' + num, JSON.parse(JSON.stringify({ n: tr, empty, type }))); remove('door:' + n.d); }
    pop(); toast(t('saved'));
  },
  delDoor() { if (!sure()) return; const n = nav(); changeLayout(def => { const co = def.companies.find(x => x.id === n.co); co.doors = co.doors.filter(d => d.d !== n.d); placeDoor(def, n.d); }); pop(); toast(t('deleted')); },
  editLoad(x) { push({ v: 'editLoad', co: nav().co, l: x, name2: x ? L().loadName(nav().co, x) : '' }); },
  saveLoad() {
    const n = nav(), name = (n.name2 || '').trim().slice(0, 40);
    if (!name) return toast(t('nameBad'));
    changeLayout(def => {
      const loads = def.companies.find(x => x.id === n.co).loads;
      if (n.l) loads.find(l => l.id === n.l).name = name;
      else loads.push({ id: name === 'Other' || loads.some(l => l.id === name) ? name + ' ' + uid() : name, name });
    });
    pop(); toast(t('saved'));
  },
  moveLoad(x) { const n = nav(); changeLayout(def => { shift(def.companies.find(c => c.id === n.co).loads, l => l.id === n.l, +x); }); pop(); toast(t('saved')); },
  delLoad() { if (!sure()) return; const n = nav(); changeLayout(def => { const co = def.companies.find(x => x.id === n.co); co.loads = co.loads.filter(l => l.id !== n.l); for (const d of co.doors) if (d.to === n.l) delete d.to; }); pop(); toast(t('deleted')); },
  editBad() { push({ v: 'editBad' }); },
  saveBad() { const list = [...new Set((nav().bad ?? L().def.bad.join(' ')).split(/\D+/).filter(Boolean).map(x => x.slice(0, 12)))].slice(0, 60); changeLayout(def => { def.bad = list; }); pop(); toast(t('saved')); },
  reset() { push({ v: 'reset' }); },
  askReset(x) { push({ v: 'reset', ask: x }); },
  resetYes() {
    const x = nav().ask;
    if (x === 'wipe') { // only without a server, where the reports are this device's own
      for (const i of reportIds()) localStorage.removeItem('yard.r.' + i);
      for (const k of ['cur', 'nav', 'last']) localStorage.removeItem('yard.' + k);
      id = null; items = {}; prev = null; adoptLayout(); ACT.toStart(); return toast(t('resetDone'));
    }
    const s = siteOf(x), places = s && [x, ...(x === '400' ? S.LISTS : [])];
    for (const r of S.live(items)) {
      const [kind, rest] = [r.key.split(':')[0], r.key.slice(r.key.indexOf(':') + 1)];
      const hit = !s ? !['name', 'dev'].includes(kind) && !['meta:start', 'meta:layout'].includes(r.key)
        : kind === 'door' ? (s.steps || []).some(d => String(d) === rest) : kind === 'done' ? rest.split('.')[0] === x : (kind === 'e' || kind === 'c') && places.includes(r.site);
      if (hit) remove(r.key);
    }
    goHome(); toast(t('resetDone'));
  },
  site(x) {
    const s = siteOf(x);
    push(x === 'salvage' ? { v: 'salvage', site: x } : s.steps ? stepNav(x, firstOpen(s)) : { v: 'site', site: x });
  },
  salvDoors() { push(stepNav('salvage', firstOpen(siteOf('salvage')))); },
  salvEmpty() { push({ v: 'empties', site: 'salvage', flow: true }); },
  jump(x) { swap(stepNav(nav().site, +x)); },
  key(x) { // only the number changes; the page is not redrawn
    const n = nav(), max = n.v === 'count' && !n.mode ? 4 : 12, was = !!n.draft;
    n.draft = x === 'back' ? (n.draft || '').slice(0, -1) : ((n.draft || '') + x).slice(0, max);
    saveNav();
    if (dupOk || was !== !!n.draft) { dupOk = ''; render(); } else document.getElementById('show').textContent = n.draft;
  },
  enter() {
    const n = nav();
    if (n.v === 'count') { const many = n.k.includes('.') || !!n.mode, edit = n.edit; if (saveCount() && !many && !edit) pop(); return; }
    if (n.v === 'load' || n.list) return saveLoad();
    const d = siteOf(n.site).steps[n.i];
    if (!n.draft) return advance();
    if (asks(d) && (!n.type || (n.type === 'Other' && !(n.txt || '').trim()))) return toast(t(n.type ? 'coName' : 'need33'));
    if (checkDup(n.draft, 'door:' + d)) return;
    const type = asks(d) ? (n.type === 'Other' ? n.txt.trim() : n.type) : undefined, r = doorRec(d);
    if (!r || r.n !== n.draft || r.type !== type) put('door:' + d, type ? { n: n.draft, type } : { n: n.draft });
    advance();
  },
  type(x) { nav().type = x; saveNav(); render(); if (x === 'Other') document.getElementById('txt').focus(); },
  noTrailer() { put('door:' + siteOf(nav().site).steps[nav().i], { empty: true }); advance(); },
  clearDoor() { const n = nav(); remove('door:' + siteOf(n.site).steps[n.i]); swap(stepNav(n.site, n.i)); },
  nextStep() { if ((nav().sel || []).length) ACT.addSel(); if (nav().draft && !saveLoad()) return; advance(); },
  co(x) { push({ v: 'load', site: nav().site, co: x, cat: (L().company(x).loads[0] || { id: 'Other' }).id }); },
  cat(x) { const n = nav(); n.cat = x; saveNav(); render(); if (x === 'Other') document.getElementById('txt').focus(); },
  sel(x) { const n = nav(); n.sel = (n.sel || []).includes(x) ? n.sel.filter(k => k !== x) : [...(n.sel || []), x]; saveNav(); render(); },
  allBad() { const n = nav(); n.sel = [...new Set([...(n.sel || []), ...offered('yard').filter(r => r.cat === S.BAD && !hereNow(r.n)).map(r => r.key)])]; saveNav(); render(); },
  addSel() {
    const n = nav(), pick = offered(n.co).filter(r => (n.sel || []).includes(r.key) && !hereNow(r.n));
    for (const r of pick) { const rec = { co: r.co, cat: r.cat, n: r.n, site: loadSite(n) }; if (r.txt) rec.txt = r.txt; put('e:' + uid(), rec); }
    n.sel = []; saveNav(); render(); toast(`${pick.length} – ${t('added')}`);
  },
  edit(x) { const n = nav(), r = items[x]; n.edit = x; dupOk = ''; if (n.v === 'count') { n.mode = r.n ? 'n' : ''; n.draft = r.n || String(r.q); } else Object.assign(n, { draft: r.n, cat: r.cat, txt: r.txt || '' }); saveNav(); render(); },
  del() { const n = nav(); remove(n.edit); ACT.cancelEdit(); toast(t('deleted')); },
  cancelEdit() { const n = nav(); n.edit = null; n.draft = ''; dupOk = ''; saveNav(); render(); },
  finishLoad() { const n = nav(); if ((n.sel || []).length) ACT.addSel(); if (n.draft && !saveLoad()) return; pop(); },
  siteDone() { finishSite(nav().site); },
  mode(x) { const n = nav(); if ((n.mode || '') === x) return; Object.assign(n, { mode: x, edit: null, draft: '' }); dupOk = ''; saveNav(); render(); },
  countCo(x) { push({ v: 'count', k: x, site: nav().site }); },
  finishCount() { if (nav().draft && !saveCount()) return; pop(); },
  emptyDone() {
    const n = nav();
    if (!n.flow) return pop();
    put('done:salvage.e', { v: true });
    if (done('salvage.d')) finishSite('salvage'); else { stack = [{ v: 'home' }, { v: 'salvage', site: 'salvage' }]; saveNav(); render(true); }
  },
  quick(x) {
    const site = hereSite();
    if (x === 'kload') { // from anywhere: all of Kroger's loaded trailers, wherever they were recorded
      if (nav().v === 'load' && nav().all) return;
      return push({ v: 'load', site, co: 'kroger', cat: (L().company('kroger').loads[0] || { id: 'Other' }).id, all: 1 });
    }
    push(x === 'more' ? { v: 'more', site } : x === 'empty' ? { v: 'empties', site } : { v: 'count', k: x === 'out' ? 'out' : x + '.multi', site });
  },
  kind(x) { const n = nav(); n.k = x; n.edit = null; saveNav(); render(); },
  reserve() { push({ v: 'load', site: 'reserve', co: 'reserve', cat: '' }); },
  extra(x) { push({ v: 'extra', kind: x }); },
  editExtra(x) { const r = items[x]; push({ v: 'extra', kind: r.title ? 'other' : 'note', edit: x, title: r.title, draft: r.n, txt: r.txt }); },
  saveExtra() {
    const n = nav(), rec = { title: (n.title || '').trim(), n: n.draft || '', txt: (n.txt || '').trim() };
    if (!rec.txt && !(n.kind === 'other' && rec.title)) return toast(t('fillOne'));
    put(n.edit || 'x:' + uid(), rec); pop(); toast(t('saved'));
  },
  delExtra() { remove(nav().edit); pop(); toast(t('deleted')); },
  power() { push({ v: 'power', txt: S.val(items, 'meta:power') || '' }); },
  savePower() { put('meta:power', { v: (nav().txt || '').trim() }); pop(); toast(t('saved')); },
  preview() { zoom = false; push({ v: 'report', id }); },
  review() { push({ v: 'review' }); },
  finishNow() {
    sign(); put('meta:finished', { v: Date.now(), by: cfg.name });
    stack = [{ v: 'home' }, { v: 'report', id, fin: true }]; zoom = false; saveNav(); render(true);
    if (cfg.api && cfg.auto && cfg.emails.length) sendMail(id); else toast(t('saved'));
  },
  async open(x) {
    zoom = false; viewing = x === id ? null : { id: x, items: store.get('r.' + x, null) };
    if (viewing && (cfg.api || !viewing.items)) { const local = viewing.items; viewing = null; push({ v: 'report', id: x });
      try { viewing = await api('report', { id: x }); } catch { if (local) viewing = { id: x, items: local }; else return toast(t('loadFail')); }
      if (nav().v === 'report' && nav().id === x) render(); return; }
    push({ v: 'report', id: x });
  },
  email() { push({ v: 'mail', id: nav().id, to: [...cfg.emails] }); },
  mailPick(x) { const n = nav(); n.to = n.to.includes(x) ? n.to.filter(a => a !== x) : [...n.to, x]; saveNav(); render(); },
  mailAdd() { const n = nav(), list = typedAddresses(); if (!list) return false; n.to = [...new Set([...n.to, ...list])]; n.addr = ''; saveNav(); render(); return true; },
  mailSend() {
    if (!ACT.mailAdd()) return;
    const { id: rid, to } = nav(), usual = to.length === cfg.emails.length && to.every(a => cfg.emails.includes(a));
    if (!to.length) return toast(t('pickOne'));
    if (!usual && !cfg.anyTo) return toast(t('oldCode'), 7000);
    cfg.recent = [...new Set([...to.filter(a => !cfg.emails.includes(a)), ...(cfg.recent || [])])].filter(a => !cfg.emails.includes(a)).slice(0, 6); saveCfg();
    signOpen(); pop(); sendMail(rid, usual ? null : to);
  },
  addrAdd() { const list = typedAddresses(); if (list && list.length) saveAddresses([...cfg.emails, ...list], !!cfg.auto); },
  addrDel(x) { saveAddresses(cfg.emails.filter(a => a !== x), !!cfg.auto); },
  autoSet() { saveAddresses(cfg.emails, !cfg.auto); },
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
};
const firstOpen = s => { const i = s.steps.findIndex(d => !S.LISTS.includes(d) && !doorRec(d)); return done(s.id) || i < 0 ? 0 : i; };

app.addEventListener('click', e => {
  const b = e.target.closest('[data-a]'); if (!b) return;
  ACT[b.dataset.a](b.dataset.x);
  if (id && !['start', 'report', 'history', 'settings', 'mail', 'people'].includes(nav().v) && !nav().v.startsWith('edit')) store.set('last', stack);
});
app.addEventListener('input', e => {
  const f = e.target.dataset.f; if (!f) return;
  if (f === 'name') { cfg.name = e.target.value.slice(0, 40); return saveCfg(); }
  if (f === 'draft') e.target.value = e.target.value.replace(/\D/g, '').slice(0, 12);
  nav()[f] = e.target.type === 'checkbox' ? e.target.checked : e.target.value.slice(0, 500); saveNav();
});
app.addEventListener('submit', async e => {
  e.preventDefault(); cfg.pin = document.getElementById('pin').value;
  toast(t('checking'), 40000);
  try { await api('reports'); toast('✓'); needPin = false; saveCfg(); render(true); sync(); }
  catch (err) { toast(err.status === 500 ? err.message : t(err.status === 401 ? 'pinBad' : err.status === 429 ? 'pinLock' : 'noReach'), 6000); }
});
document.addEventListener('keydown', e => { // a real keyboard works too
  if (e.target.id === 'addr' && e.key === 'Enter') { e.preventDefault(); return e.target.nextElementSibling.click(); }
  if (/INPUT|TEXTAREA/.test(e.target.tagName) || !document.getElementById('show')) return;
  if (/^\d$/.test(e.key)) ACT.key(e.key); else if (e.key === 'Backspace') ACT.key('back'); else if (e.key === 'Enter' && e.target.tagName !== 'BUTTON') ACT.enter(); else return;
  e.preventDefault();
});
addEventListener('online', sync);
document.addEventListener('visibilitychange', () => { if (!document.hidden) { freshen(); sync(); } });
let touched = Date.now();
const freshen = () => { if (Date.now() - touched > 3600000 && stale()) ACT.toStart(); }; // only when nobody is working on it
for (const e of ['pointerdown', 'keydown']) addEventListener(e, () => { if (Date.now() - touched > 600000) sync(); touched = Date.now(); }, true);
setInterval(freshen, 60000);
setInterval(() => { if (!document.hidden && Date.now() - touched < 600000) sync(); }, 30000); // a phone left open does not keep asking

async function boot() {
  if (!cfg.api && !hosted) { cfg.api = apiId(new URLSearchParams(location.hash.slice(1)).get('s') || ''); saveCfg(); } // the link given to the employees
  if (back) { id = back.id; back = null; store.set('back', null); store.set('cur', id); items = id ? store.get('r.' + id, {}) : {}; stack = [{ v: id ? 'home' : 'start' }]; } // an old report is not left open by accident
  if (id) prev = localPrev();
  adoptLayout();
  if (stale()) { start = null; stack = [{ v: 'start' }]; saveNav(); }
  render(true);
  if (hosted) return;
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
  if (!cfg.api) return;
  if (!cfg.pin) needPin = true;
  softRender(); sync();
}
boot();
}
