'use strict';
{
const D = Data, { SYS, cfg } = D, app = document.getElementById('app'), topBar = document.getElementById('top'), esc = SHEETS.in.esc, P = SHEETS.in;

/* ---- Text ---- */
const TEXT = {
  title: ['مراقبة التريلات', 'Trailer monitor'], live: ['الآن', 'Now'], days: ['الأيام', 'Days'], stats: ['التحليل', 'Analysis'], settings: ['الإعدادات', 'Settings'], back: ['رجوع', 'Back'], refresh: ['تحديث', 'Refresh'],
  in: ['Inbound', 'Inbound'], out: ['Outbound', 'Outbound'], yard: ['Yard', 'Yard'], both: ['Inbound + Outbound', 'Inbound + Outbound'],
  find: ['ابحث برقم التريلا', 'Find a trailer number'], found: ['نتائج البحث', 'Search results'], loading: ['جاري تحميل التقارير', 'Loading reports'], left: ['باقي', 'left'], updated: ['آخر تحديث', 'Updated'], localOnly: ['من هذا الجهاز فقط', 'this device only'], notConn: ['غير مربوط', 'not connected'],
  hereNow: ['موجودة الآن', 'Here now'], running: ['شغالة على ديزل', 'Running on diesel'], low: ['بدها وقود', 'Need fuel'], low1: ['بدها وقود', 'Needs fuel'], all: ['الكل', 'All'], fuelOnly: ['التريلات الشغالة فقط', 'Running trailers only'], none: ['لا يوجد', 'Nothing here'],
  num: ['رقم التريلا', 'Trailer #'], type: ['النوع', 'Type'], sys: ['النظام', 'System'], ref: ['PO / Route', 'PO / Route'], refY: ['الباب / الحمولة', 'Door / load'], set: ['المثبتة', 'Set'], read: ['القراءة', 'Reading'], fuel: ['الوقود', 'Fuel'], lasts: ['يوصل حد التعبئة بعد', 'Until refuel level'], hours: ['ساعة', 'h'], arrived: ['دخلت', 'Arrived'], departed: ['طلعت', 'Left'], status: ['الحالة', 'Status'], stay: ['مدة البقاء', 'Stay'], day1: ['يوم', 'd'],
  sIn: ['دخلت', 'Arrived'], sOut: ['طلعت', 'Left'], sInOut: ['دخلت وطلعت', 'Arrived and left'], sHere: ['موجودة', 'Here'], sRej: ['Rejected', 'Rejected'], sSeen: ['آخر ظهور', 'Last seen'], before: ['قبل', 'before'],
  runList: ['التريلات الشغالة وفيها وقود', 'Trailers running on fuel'], printList: ['طباعة القائمة', 'Print this list'], empReports: ['تقارير الموظفين', 'Employees’ reports'], allReports: ['كل التقارير', 'All reports'],
  reports: ['التقارير', 'Reports'], dayShift: ['نهاري', 'Day'], nightShift: ['ليلي', 'Night'], date: ['التاريخ', 'Date'], goto: ['اذهب إلى يوم', 'Go to a day'], openDay: ['قائمة اليوم', 'Day list'], prevM: ['الشهر السابق', 'Previous month'], nextM: ['الشهر التالي', 'Next month'], prevD: ['اليوم السابق', 'Previous day'], nextD: ['اليوم التالي', 'Next day'], trailersOf: ['تريلات يوم', 'Trailers on'], present: ['موجودة خلال اليوم', 'Here that day'], unfinished: ['غير مكتمل', 'not finished'], daysHelp: ['الرقم = عدد التريلات بالتقرير. اضغط عليه لفتح التقرير.', 'The number is how many trailers the report has. Tap it to open the report.'],
  print: ['طباعة', 'Print'], pdf: ['حفظ PDF', 'Save PDF'], email: ['إرسال بالإيميل', 'Send by email'], printDay: ['طباعة كل تقارير اليوم', 'Print all reports of the day'], wholeShift: ['كل الشفت', 'Whole shift'], sending: ['جاري الإرسال…', 'Sending…'], sent: ['تم إرسال الإيميل إلى', 'Email sent to'], mailFail: ['فشل إرسال الإيميل', 'The email could not be sent'], noMail: ['لا يوجد إيميل محفوظ. أضفه من إعدادات برنامج', 'No email address is saved. Add one in the settings of'], needConn: ['الإيميل يحتاج ربط Google من الإعدادات', 'Email needs the Google connection in Settings'], noReport: ['التقرير غير متوفر', 'This report is not available'], noRounds: ['لا يوجد فحص بهذا الشفت', 'No check in this shift'],
  last7: ['٧ أيام', '7 days'], last30: ['٣٠ يوم', '30 days'], last90: ['٩٠ يوم', '90 days'], inPerDay: ['التريلات الداخلة كل يوم', 'Trailers arriving each day'], outPerDay: ['التريلات الطالعة كل يوم', 'Trailers leaving each day'], byType: ['حسب النوع', 'By type'], byTypeHelp: ['اضغط على النوع لجدوله وتحليله.', 'Tap a type for its own table and charts.'], avgDay: ['معدل الدخول باليوم', 'Arrivals per day'], avgStay: ['معدل البقاء', 'Average stay'], offSet: ['قراءات بعيدة أكثر من 5° عن المثبتة', 'Readings more than 5° off the set temp'], rejected: ['Rejected', 'Rejected'], table: ['عرض الأرقام كجدول', 'Show the numbers as a table'], listOf: ['كل التريلات من هذا النوع', 'All trailers of this type'], list: ['القائمة', 'List'],
  trip: ['سجل التريلا', 'Trailer record'], fuelChart: ['الوقود عند كل فحص', 'Fuel at each check'], checks: ['الفحوصات', 'Checks'], when: ['الوقت', 'Time'], est: ['~ محسوب، والباقي مقروء من العداد', '~ is estimated; the others were read from the gauge'],
  connT: ['Temp Check (Inbound و Outbound)', 'Temp Check (Inbound and Outbound)'], connY: ['Yard Report', 'Yard Report'], link: ['رابط Google (/exec) أو رابط الموظفين', 'Google link (/exec) or the employees’ link'], pin: ['رمز الدخول', 'Access code'], connect: ['ربط', 'Connect'], disconnect: ['فصل', 'Disconnect'], connected: ['مربوط ✓', 'Connected ✓'], connAuto: ['مربوط من البرنامج على نفس الجهاز ✓', 'Connected through the app on this device ✓'], badLink: ['الرابط غير صحيح', 'That link is not right'], checking: ['جاري الاتصال…', 'Connecting…'], setHelp: ['للمراقبة فقط: هذه الصفحة لا تغيّر أي شيء في الأنظمة الثلاثة.', 'For viewing only: this page changes nothing in the three systems.'],
  e_pin: ['رمز الدخول غير صحيح. أدخله من الإعدادات', 'Wrong access code. Enter it in Settings'], e_lock: ['محاولات كثيرة، انتظر ١٠ دقائق', 'Too many tries, wait 10 minutes'], e_net: ['لا يوجد اتصال بـ Google. المعروض آخر بيانات محفوظة', 'No connection to Google. Showing the last saved data'], e_old: ['كود Google قديم. الصق النسخة الجديدة من Code.gs وانشر New version', 'The Google script is old. Paste the new Code.gs and deploy a New version'],
  yardNote: ['تريلات الـ Yard تُحسب لوحدها لأنها ممكن تكون نفس التريلات بالأنظمة الثانية.', 'Yard trailers are counted on their own, because they can be the same trailers as in the other systems.'], printed: ['Printed', 'Printed'],
  mailTo: ['لمين بدك ترسله؟', 'Who should get it?'], mailNew: ['إضافة إيميل', 'Add an address'], add: ['إضافة', 'Add'], cancel: ['إلغاء', 'Cancel'], sendNow: ['إرسال', 'Send'], pickOne: ['اختر إيميل واحد على الأقل', 'Choose at least one address'], badMail: ['إيميل غير صحيح', 'That email address is not valid'], mailSaved: ['العناوين المحفوظة في', 'Addresses saved in'], oldCode: ['الإرسال لعناوين مختارة يحتاج نسخة Code.gs الجديدة في Google', 'Sending to chosen addresses needs the new Code.gs in Google'], tapAgain: ['الملف جاهز. اضغط طباعة مرة ثانية.', 'The file is ready. Press Print again.'], iosHint: ['للطباعة من الآيفون: اضغط طباعة، ثم اختر Print (طباعة) من القائمة.', 'To print from an iPhone: press Print, then choose Print in the menu.'],
  check: ['فحص الأنظمة', 'Check the systems'], checkHelp: ['يتأكد من الاتصال والرمز وكود Google والإيميل لكل نظام. لا يكتب أي شيء.', 'Tests the connection, access code, Google script and email of each system. It writes nothing.'], cLink: ['الاتصال والرمز', 'Connection and code'], cCode: ['كود Google الجديد', 'New Google script'], cMail: ['إيميلات الاستلام', 'Email addresses'], cReports: ['التقارير المحفوظة', 'Reports saved'], cAll: ['كل شيء جاهز ✓', 'Everything is ready ✓'], cBad: ['في أشياء بدها تصليح', 'Some things need fixing'], cOld: ['لا، بعده القديم: الصق Code.gs ثم New version', 'No, still the old one: paste Code.gs, then New version'], cNoMail: ['لا يوجد. أضفها من إعدادات البرنامج', 'None. Add them in the app’s settings'], e_nopin: ['الرمز فارغ داخل الكود. اكتبه في سطر const PIN ثم New version', 'The code is empty in the script. Write it in the const PIN line, then New version'], noFile: ['تعذّر حفظ الملف', 'The file could not be saved'],
};
const ar = () => cfg.lang === 'ar', t = k => TEXT[k][ar() ? 0 : 1], en = k => TEXT[k][1];

/* ---- Pieces ---- */
const btn = (a, text, cls = '', x = '') => `<button type="button" data-a="${a}" data-x="${esc(x)}" class="${cls}">${text}</button>`;
const go = (hash, text, cls = '') => `<a href="#${esc(hash)}" class="${cls}">${text}</a>`;
const n = s => `<span class="num">${esc(s)}</span>`;
const badge = sys => `<span class="sys ${sys}">${t(sys)}</span>`;
const loc = () => ar() ? 'ar-u-nu-latn' : 'en-US';
const dayText = d => { const x = D.dateOf(d); return `${x.toLocaleDateString(loc(), { weekday: 'long' })} ${n(`${x.getMonth() + 1}/${x.getDate()}/${x.getFullYear()}`)}`; };
const dShort = d => { const x = D.dateOf(d); return `${x.getMonth() + 1}/${x.getDate()}`; };
const stamp = ms => { const d = new Date(ms); return `${d.getMonth() + 1}/${d.getDate()} ${d.getHours() % 12 || 12}:${String(d.getMinutes()).padStart(2, '0')} ${d.getHours() < 12 ? 'AM' : 'PM'}`; };
const temps = l => l.length ? l.map(P.deg).join(' / ') : '–';
const setText = x => temps(SHEETS[x.sys].same && SHEETS[x.sys].same(x.sets) ? x.sets.slice(0, 1) : x.sets);
const pct = x => x.fuel == null ? '–' : `${x.est ? '~' : ''}${Math.round(x.fuel)}%`;
const lowAt = sys => D.fuelCfg(sys).low;
const isLow = x => x.fuel != null && x.fuel < lowAt(x.sys);
const hoursLeft = x => { if (x.fuel == null || !x.rate) return null; const f = D.fuelCfg(x.sys); return Math.max(0, (x.fuel - f.low) / 100 * f.tank / x.rate); };
const stayDays = x => { if (x.rejected) return null; const end = x.outAt || (x.outDay ? +D.dateOf(x.outDay) : x.here ? Date.now() : 0); return end && x.inDay ? Math.max(0, end - x.inAt) / 864e5 : null; };
const stayText = s => s == null ? '–' : s < 2 ? `${Math.round(s * 24)} ${t('hours')}` : `${s.toFixed(1)} ${t('day1')}`;
const inText = x => x.inDay ? stamp(x.inAt) : `< ${dShort(D.from)}`;
const outText = x => x.outAt ? stamp(x.outAt) : x.outDay ? dShort(x.outDay) : '–';
const tile = (label, v, cls = '') => `<div class="tile ${cls}"><small>${label}</small><b><bdi>${v}</bdi></b></div>`;
let toastTimer;
function toast(s, ms = 2500) { const el = document.getElementById('toast'); el.textContent = s; el.classList.toggle('on', !!s); clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('on'), ms); }

/* ---- State of the screens. The address says which screen: #live #days #day/<date> #report/<sys>/<shift>/<check|all> #stats #type/<name> #trip/<key> #search/<number> #settings ---- */
let recheck = ''; // an old report is read again each time it is opened
const ui = { sys: 'both', type: '', fuel: true, rep: '', round: '', state: '', range: 30, sort: {}, month: '' };
const route = () => { const [v, ...a] = location.hash.slice(1).split('/').map(decodeURIComponent); return { v: v || 'live', a }; };
const inSys = x => ui.sys === 'both' ? x.sys !== 'yard' : x.sys === ui.sys;
let checked = null, all = [], listDocs = null, docs = null; // docs: what Print, PDF and Email use on this screen
const sysChips = () => `<div class="chips">${['both', 'in', 'out', 'yard'].map(k => btn('sys', t(k), ui.sys === k ? 'on' : '', k)).join('')}</div>`;

/* ---- A table that can be sorted on every column, and the same table as a paper ---- */
const COL = {
  num: { h: 'num', v: x => x.num, sort: x => x.num.padStart(14, '0'), html: x => go('trip/' + encodeURIComponent(x.key), n(x.num), 'strong'), w: 74 },
  type: { h: 'type', v: x => x.type, w: 118 },
  sys: { h: 'sys', v: x => en(x.sys), html: x => badge(x.sys), w: 66 },
  ref: { h: 'ref', v: x => x.ref || '–', w: 78 },
  set: { h: 'set', v: setText, w: 90 },
  read: { h: 'read', v: x => temps(x.reads), html: x => `${n(temps(x.reads))}${x.readAt ? `<br><small class="mute num">${stamp(x.readAt)}</small>` : ''}`, w: 90 },
  fuel: { h: 'fuel', v: pct, sort: x => x.fuel ?? 999, html: x => x.fuel == null ? '–' : `<span class="fuel${isLow(x) ? ' low' : ''}"><b class="num">${pct(x)}</b><i><u style="width:${Math.min(100, x.fuel)}%"></u></i>${isLow(x) ? `<small>⚠ ${t('low1')}</small>` : ''}</span>`, w: 50 },
  lasts: { h: 'lasts', v: x => { const h = hoursLeft(x); return h == null ? '–' : `${Math.round(h)} h`; }, sort: x => hoursLeft(x) ?? 1e9, html: x => { const h = hoursLeft(x); return h == null ? '–' : `${n(Math.round(h))} ${t('hours')}`; }, w: 60 },
  arrived: { h: 'arrived', v: inText, sort: x => x.inDay ? x.inAt : 0, w: 84 },
  departed: { h: 'departed', v: outText, sort: x => x.outAt || (x.outDay ? +D.dateOf(x.outDay) : 9e15), w: 84 },
  stay: { h: 'stay', v: x => { const s = stayDays(x); return s == null ? '–' : s < 2 ? Math.round(s * 24) + ' h' : s.toFixed(1) + ' d'; }, sort: x => stayDays(x) ?? -1, html: x => stayText(stayDays(x)), w: 44 },
};
const statusOn = (x, day) => x.rejected && x.outDay === day ? 'sRej' : x.inDay === day && x.outDay === day ? 'sInOut' : x.inDay === day ? 'sIn' : x.outDay === day ? 'sOut' : 'sHere';
const statusNow = x => x.rejected ? 'sRej' : x.here ? 'sHere' : x.outDay ? 'sOut' : 'sSeen';
const status = f => ({ h: 'status', v: x => en(f(x)), html: x => `<span class="st ${f(x)}">${t(f(x))}</span>${f(x) === 'sSeen' ? ` ${n(dShort(x.lastDay))}` : ''}`, w: 66 });
function table(id, cols, rows) {
  const s = ui.sort[id];
  if (s) { const c = cols.find(k => k.h === s.h); if (c) { const f = c.sort || c.v; rows = [...rows].sort((a, b) => { const p = f(a), q = f(b); return (p < q ? -1 : p > q ? 1 : 0) * s.d; }); } }
  if (!rows.length) return { rows, html: `<p class="mute empty">${t('none')}</p>` };
  return { rows, html: `<div class="scroll"><table><thead><tr>${cols.map(c => `<th aria-sort="${s && s.h === c.h ? s.d > 0 ? 'ascending' : 'descending' : 'none'}">${btn('sort', t(c.h) + (s && s.h === c.h ? s.d > 0 ? ' ↑' : ' ↓' : ''), '', id + '|' + c.h)}</th>`).join('')}</tr></thead><tbody>${rows.map(x => `<tr>${cols.map((c, i) => `<td${i ? '' : ' class="name"'}>${c.html ? c.html(x) : `<bdi>${esc(c.v(x))}</bdi>`}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` };
}
function paper(title, sub, cols, rows) { // US Letter pages in the drawing operations that sheet.js shows, prints and saves
  const W = 612, H = 792, X = 36, room = W - 2 * X, NO = 24, sum = cols.reduce((s, c) => s + c.w, 0), ws = cols.map(c => c.w / sum * (room - NO)), pages = [];
  let page, y;
  const text = (s, x, yy, size, max, o = {}) => { s = String(s); while (max && size > 5 && P.width(s, size, o.b) > max) size -= 0.25; page.push(['text', s, x, yy, size, o]); };
  const line = (x1, y1, x2, y2, w = 0.5) => page.push(['line', x1, y1, x2, y2, w, '#444']);
  const start = () => {
    pages.push(page = []); y = 46; text(title, W / 2, y, 16, room, { a: 'm', b: 1 }); y += 18; text(sub, W / 2, y, 10, room, { a: 'm' }); y += 14;
    page.push(['rect', X, y, room, 18, '#dedede']); let x = X + NO; text('#', X + NO / 2, y + 12.5, 9, 0, { a: 'm', b: 1 });
    cols.forEach((c, i) => { text(en(c.h), x + ws[i] / 2, y + 12.5, 9, ws[i] - 4, { a: 'm', b: 1 }); x += ws[i]; });
    line(X, y, X + room, y, 1); y += 18; line(X, y, X + room, y, 1);
  };
  start();
  rows.forEach((r, k) => {
    if (y + 17 > H - 40) start();
    let x = X + NO; text(k + 1, X + NO / 2, y + 12, 9, 0, { a: 'm' });
    cols.forEach((c, i) => { text(c.v(r), x + ws[i] / 2, y + 12, 9.5, ws[i] - 4, { a: 'm', b: i === 0, c: '#0b2560' }); x += ws[i]; });
    y += 17; line(X, y, X + room, y);
  });
  pages.forEach((p, i) => p.push(['text', `${en('printed')} ${stamp(Date.now())}   –   ${i + 1} / ${pages.length}`, W / 2, H - 30, 8.5, { a: 'm' }]));
  return pages;
}
/* docs = {svg(), pdf(), name, mail: {sys, id, part}} */
const listDoc = (title, sub, cols, tb, day, name) => { const pages = () => paper(title, sub, cols, tb.rows); return { svg: () => P.svgOf(pages()), pdf: () => P.pdfOf(pages()), name, mail: { sys: ui.sys === 'yard' ? 'yard' : 'in', id: day + '-1D', part: 'Trailer list' } }; };
const docButtons = () => `<div class="acts">${btn('print', t('print'), 'primary')}${btn('pdf', t('pdf'))}${btn('email', t('email'), 'go')}</div>${P.ios ? `<p class="mute">${t('iosHint')}</p>` : ''}`;

/* ---- Charts: daily columns stacked by system, and one line for fuel. Colours follow the system ---- */
const charts = []; // drawn after the page is in place, at the width it really has
function daily(label, days, count, systems) {
  const id = 'c' + charts.length, rows = days.map(d => ({ d, v: systems.map(s => count(d, s)) }));
  charts.push(() => drawDaily(document.getElementById(id), rows, systems));
  return `<section class="card"><h3>${label}</h3>${systems.length > 1 ? `<p class="legend">${systems.map(s => `<span><i class="sw ${s}"></i>${t(s)}</span>`).join('')}</p>` : ''}<svg id="${id}" class="chart" role="img" aria-label="${label}"></svg>
  <details><summary>${t('table')}</summary><div class="scroll"><table class="small"><thead><tr><th>${t('date')}</th>${systems.map(s => `<th>${t(s)}</th>`).join('')}</tr></thead><tbody>${[...rows].reverse().map(r => `<tr><td>${go('day/' + r.d, n(dShort(r.d)))}</td>${r.v.map(v => `<td>${n(v)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></details></section>`;
}
function axis(max) { const step = [1, 2, 5, 10, 20, 25, 50, 100, 200, 500].find(s => max / s <= 4) || 1000; return { step, top: Math.max(step, Math.ceil(max / step) * step) }; }
function drawDaily(svg, rows, systems) {
  const W = svg.clientWidth, H = 190, L = 30, B = 24, T = 16, band = (W - L - 4) / rows.length, bar = Math.min(24, Math.max(2, band - 2)), { step, top } = axis(Math.max(...rows.map(r => r.v.reduce((a, b) => a + b, 0)), 1));
  const y = v => T + (H - T - B) * (1 - v / top), every = Math.ceil(rows.length / Math.max(2, Math.floor((W - L) / 48)));
  let s = '';
  for (let v = 0; v <= top; v += step) s += `<line x1="${L}" x2="${W}" y1="${y(v)}" y2="${y(v)}" class="grid"/><text x="${L - 6}" y="${y(v) + 4}" text-anchor="end">${v}</text>`;
  rows.forEach((r, i) => {
    const x = L + band * i + (band - bar) / 2, sum = r.v.reduce((a, b) => a + b, 0), lastOn = r.v.reduce((a, v, k) => v ? k : a, -1); let at = 0;
    r.v.forEach((v, k) => {
      if (!v) return;
      const y1 = y(at) - (at ? 2 : 0), y2 = y(at + v), h = Math.max(1, y1 - y2), q = k === lastOn ? Math.min(4, bar / 2, h) : 0;
      s += `<path class="f-${systems[k]}" d="M${x} ${y1}V${y1 - h + q}Q${x} ${y1 - h} ${x + q} ${y1 - h}H${x + bar - q}Q${x + bar} ${y1 - h} ${x + bar} ${y1 - h + q}V${y1}Z"/>`; at += v;
    });
    if ((rows.length - 1 - i) % every === 0) s += `<text x="${Math.min(x + bar / 2, W - 18)}" y="${H - 7}" text-anchor="middle">${dShort(r.d)}</text>`;
    s += `<rect class="hit" tabindex="0" x="${L + band * i}" y="${T}" width="${band}" height="${H - T - B}" data-tip="${esc(`${dShort(r.d)} · ${systems.map((k, j) => `${t(k)}: ${r.v[j]}`).join(' · ')}${systems.length > 1 ? ` · ${sum}` : ''}`)}" data-go="day/${r.d}"/>`;
  });
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.innerHTML = s;
}
function fuelChart(x) {
  const pts = x.checks.filter(c => c.fuel != null).sort((a, b) => a.at - b.at); if (pts.length < 2) return '';
  const id = 'c' + charts.length;
  charts.push(() => {
    const svg = document.getElementById(id), W = svg.clientWidth, H = 190, L = 40, B = 24, T = 12, R = 14, a = pts[0].at, z = pts[pts.length - 1].at, X = m => L + (W - L - R) * (m - a) / (z - a || 1), Y = v => T + (H - T - B) * (1 - v / 100), low = lowAt(x.sys);
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.innerHTML = [0, 50, 100].map(v => `<line x1="${L}" x2="${W}" y1="${Y(v)}" y2="${Y(v)}" class="grid"/><text x="${L - 6}" y="${Y(v) + 4}" text-anchor="end">${v}%</text>`).join('')
      + `<line x1="${L}" x2="${W}" y1="${Y(low)}" y2="${Y(low)}" class="limit"/><text x="${W - 2}" y="${Y(low) - 5}" text-anchor="end">${low}%</text><path class="l-${x.sys}" d="M${pts.map(p => `${X(p.at)} ${Y(p.fuel)}`).join('L')}"/>`
      + pts.map(p => `<circle class="f-${x.sys} dot" cx="${X(p.at)}" cy="${Y(p.fuel)}" r="4"/><circle class="hit" tabindex="0" cx="${X(p.at)}" cy="${Y(p.fuel)}" r="14" data-tip="${esc(`${stamp(p.at)} · ${pct({ ...p })}`)}"/>`).join('')
      + `<text x="${L}" y="${H - 7}">${stamp(a)}</text><text x="${W - 2}" y="${H - 7}" text-anchor="end">${stamp(z)}</text>`;
  });
  return `<section class="card"><h3>${t('fuelChart')}</h3><svg id="${id}" class="chart" role="img" aria-label="${t('fuelChart')}"></svg></section>`;
}

/* ---- Analysis of a list of trips over the chosen days ---- */
const rangeDays = () => { const end = D.workDay(Date.now()); return Array.from({ length: ui.range }, (_, i) => D.addDays(end, i - ui.range + 1)); };
const rangeChips = () => `<div class="chips">${[7, 30, 90].map(r => btn('range', t('last' + r), ui.range === r ? 'on' : '', r)).join('')}</div>`;
const inRange = (x, a) => (x.outDay || (x.here ? '9' : x.lastDay)) >= a;
function measure(list, a) {
  const came = list.filter(x => x.inDay >= a).length, left = list.filter(x => x.outDay >= a).length, stays = list.filter(x => !x.here && !x.rejected && x.outDay >= a).map(stayDays).filter(s => s != null);
  let off = 0, reads = 0;
  for (const x of list) for (const c of x.checks) if (c.id >= a) c.reads.forEach((v, i) => { if (typeof v === 'number' && c.sets[i] != null) { reads++; if (Math.abs(v - c.sets[i]) > 5) off++; } });
  return { came, left, here: list.filter(x => x.here).length, rej: list.filter(x => x.rejected).length, stay: stays.length ? stays.reduce((p, q) => p + q, 0) / stays.length : null, off, reads };
}
const systemsOf = list => ['in', 'out', 'yard'].filter(s => list.some(x => x.sys === s));
function flow(list) {
  const days = rangeDays(), sy = systemsOf(list), by = k => { const m = {}; for (const x of list) if (x[k]) m[x[k] + x.sys] = (m[x[k] + x.sys] || 0) + 1; return (d, s) => m[d + s] || 0; };
  return sy.length ? `<div class="grid2">${daily(t('inPerDay'), days, by('inDay'), sy)}${daily(t('outPerDay'), days, by('outDay'), sy)}</div>` : '';
}

/* ---- The reports the employees made ---- */
const checksOf = (k, id) => { const S = SYS[k].S, items = SYS[k].shifts[id]; return k === 'yard' || !items ? [] : [0, 1, 2, 3].filter(i => S.usedRound(items, i)); };
function lastCheck(k, id) { // the newest finished check, else the newest one begun
  const have = checksOf(k, id), done = have.filter(i => SYS[k].S.val(SYS[k].shifts[id], 'done:' + i));
  return k === 'yard' || !have.length ? 'all' : String((done.length ? done : have).pop());
}
function reportList(keys) { // the newest eight of each system: {key, k, id, fin: whole shift finished, done: something is finished, names}
  return keys.flatMap(k => Object.keys(SYS[k].index).sort().reverse().filter(id => !SYS[k].shifts[id] || (k === 'yard' ? D.countOf(k, id) : checksOf(k, id).length)).slice(0, 8).map(id => {
    const { finished, names } = SYS[k].index[id], items = SYS[k].shifts[id];
    return { key: `${k}|${id}`, k, id, fin: finished, done: finished || checksOf(k, id).some(i => SYS[k].S.val(items, 'done:' + i)), names: (names || []).join(', ') };
  })).sort((a, b) => a.id < b.id ? 1 : a.id > b.id ? -1 : 0);
}
function showReport(k, id, r, link) { // the paper with its buttons; link(check, text, on) chooses a check of the shift
  const s = SYS[k], items = s.shifts[id];
  if (!items) { if (!D.busy) D.readShift(k, id).then(() => { if (s.shifts[id]) refresh(); }); return `<p class="mute empty">${D.busy ? t('loading') + '…' : t('noReport')}</p>`; }
  if (!s.local && recheck !== k + id) { recheck = k + id; const was = JSON.stringify(items); D.readShift(k, id, true, true).then(() => { if (JSON.stringify(s.shifts[id]) !== was) refresh(); }); }
  const rep = { id, items }, have = checksOf(k, id);
  if (k !== 'yard' && !have.length) return `<p class="mute empty">${t('noRounds')}</p>`;
  if (r !== 'all' && !have.includes(+r)) r = 'all';
  const rounds = r === 'all' ? have : [+r];
  docs = { svg: () => s.S.toSVG(rep, rounds), pdf: () => s.S.toPDF(rep, rounds), name: `${k === 'yard' ? 'yard-report' : k === 'out' ? 'temp-check-outbound' : 'temp-check'}-${id}`, mail: { sys: k, id, part: r === 'all' || k === 'yard' ? '' : s.S.roundName(id, +r) } };
  return `${have.length > 1 ? `<div class="chips">${link('all', t('wholeShift'), r === 'all')}${have.map(i => link(i, n(s.S.roundName(id, i)), r === String(i))).join('')}</div>` : ''}${docButtons()}<div class="sheets">${docs.svg()}</div>`;
}

/* ---- Screens ---- */
const VIEWS = {
  live() { // Yard: the reports as they were made. Inbound and outbound: the trailers running on fuel, and then their reports
    const yard = ui.sys === 'yard', keys = ui.sys === 'both' ? ['in', 'out'] : [ui.sys];
    let live = '';
    if (!yard) {
      const here = all.filter(x => x.here && inSys(x)), fuel = here.filter(x => x.fuel != null), list = ui.fuel ? fuel : here, types = {};
      for (const x of list) types[x.type] = (types[x.type] || 0) + 1;
      if (ui.type && ui.type !== '*multi' && !types[ui.type]) ui.type = '';
      const multi = list.filter(x => /multi/i.test(x.type)).length, rows = list.filter(x => !ui.type || (ui.type === '*multi' ? /multi/i.test(x.type) : x.type === ui.type)).sort((a, b) => (a.fuel ?? 999) - (b.fuel ?? 999));
      const cols = [COL.num, COL.fuel, COL.type, COL.sys, COL.lasts, COL.set, COL.read, COL.ref, COL.arrived], tb = table('live', cols, rows);
      listDocs = listDoc(ui.fuel ? 'Trailers running on fuel' : 'Trailers here now', stamp(Date.now()), cols, tb, D.workDay(Date.now()), 'trailers-now');
      live = `<div class="tiles">${tile(t('running'), fuel.length)}${tile(t('low'), here.filter(isLow).length, here.some(isLow) ? 'bad' : '')}${tile(t('hereNow'), here.length)}</div>${sysChips()}<h3>${t(ui.fuel ? 'runList' : 'hereNow')}</h3>
      <div class="chips">${btn('fuel', t('fuelOnly'), ui.fuel ? 'on' : '').replace('<button', `<button aria-pressed="${ui.fuel}"`)}${btn('type', `${t('all')} ${n(list.length)}`, ui.type ? '' : 'on')}${multi ? btn('type', `Multi ${n(multi)}`, ui.type === '*multi' ? 'on' : '', '*multi') : ''}${Object.keys(types).sort().map(k => btn('type', `<bdi>${esc(k)}</bdi> ${n(types[k])}`, ui.type === k ? 'on' : '', k)).join('')}</div>${tb.html}<div class="acts">${btn('print', t('printList'), '', 'list')}</div>`;
    }
    const list = reportList(keys), pick = list.find(x => x.key === ui.rep) || list.find(x => x.done) || list[0];
    return `${yard ? sysChips() : live}<h3>${t('empReports')}</h3>` + (pick ? `<div class="chips">${list.map(x => btn('rep', `${keys.length > 1 ? t(x.k) + ' ' : ''}${n(dShort(x.id.slice(0, 10)))} ${t(x.id.endsWith('N') ? 'nightShift' : 'dayShift')}${x.fin ? ' ✓' : ''}`, x === pick ? 'on' : '', x.key)).join('')}${go('days', t('allReports'), 'b')}</div>
    <p style="margin:10px 0"><strong>${keys.length > 1 ? badge(pick.k) + ' ' : ''}${dayText(pick.id.slice(0, 10))} – ${t(pick.id.endsWith('N') ? 'nightShift' : 'dayShift')}</strong>${pick.names ? ` – <bdi>${esc(pick.names)}</bdi>` : ''}${pick.fin ? '' : ` <span class="mute">(${t('unfinished')})</span>`}</p>`
      + showReport(pick.k, pick.id, ui.rep === pick.key && ui.round || lastCheck(pick.k, pick.id), (x, text, on) => btn('round', text, on ? 'on' : '', `${pick.key}|${x}`)) : `<p class="mute empty">${t(D.busy ? 'loading' : 'noReport')}</p>`);
  },
  days() {
    const m = ui.month = ui.month || D.workDay(Date.now()).slice(0, 7), days = {};
    for (const k of D.KEYS) for (const id of Object.keys(SYS[k].index)) if (id.startsWith(m)) (days[id.slice(0, 10)] = days[id.slice(0, 10)] || {})[k + id.slice(-1)] = id;
    const cell = (k, id) => { if (!id) return '<span class="mute">·</span>'; const c = D.countOf(k, id), f = SYS[k].index[id].finished; return go(`report/${k}/${id}/all`, `${n(c ?? '…')}${f ? ' ✓' : ''}`, 'cell ' + k); };
    const first = D.dateOf(m + '-01');
    return `<div class="bar">${btn('month', ar() ? '→' : '←', '', -1).replace('<button', `<button aria-label="${t('prevM')}"`)}<h2>${first.toLocaleDateString(loc(), { month: 'long', year: 'numeric' })}</h2>${btn('month', ar() ? '←' : '→', '', 1).replace('<button', `<button aria-label="${t('nextM')}"`)}<label>${t('goto')} <input type="date" id="goto" value="${D.workDay(Date.now())}"></label></div><p class="mute">${t('daysHelp')}</p>
    ${Object.keys(days).length ? `<div class="scroll"><table class="cal"><thead><tr><th rowspan="2">${t('date')}</th>${D.KEYS.map(k => `<th colspan="2">${badge(k)}</th>`).join('')}</tr><tr>${D.KEYS.map(() => `<th>${t('dayShift')}</th><th>${t('nightShift')}</th>`).join('')}</tr></thead><tbody>
    ${Object.keys(days).sort().reverse().map(d => `<tr><td class="name">${go('day/' + d, `${D.dateOf(d).toLocaleDateString(loc(), { weekday: 'short' })} ${n(dShort(d))}`, 'strong')}</td>${D.KEYS.map(k => `<td>${cell(k, days[d][k + 'D'])}</td><td>${cell(k, days[d][k + 'N'])}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : `<p class="mute empty">${t('none')}</p>`}`;
  },
  day([d]) {
    const list = all.filter(x => inSys(x) && (!x.inDay || x.inDay <= d) && (x.outDay ? x.outDay >= d : x.here || x.lastDay >= d)), on = x => statusOn(x, d), c = {};
    for (const x of list) c[on(x)] = (c[on(x)] || 0) + 1;
    const rows = list.filter(x => !ui.state || (ui.state === 'in' ? x.inDay === d : ui.state === 'out' ? x.outDay === d : on(x) === ui.state)).sort((a, b) => a.sys.localeCompare(b.sys) || a.type.localeCompare(b.type) || a.inAt - b.inAt);
    const cols = [COL.num, COL.type, COL.sys, status(on), ui.sys === 'yard' ? { ...COL.ref, h: 'refY' } : COL.ref, COL.arrived, COL.departed, ...(ui.sys === 'yard' ? [] : [COL.set])], tb = table('day', cols, rows), shifts = D.KEYS.flatMap(k => ['1D', '2N'].map(s => [k, `${d}-${s}`])).filter(([k, id]) => SYS[k].index[id]);
    const cameN = list.filter(x => x.inDay === d).length, leftN = list.filter(x => x.outDay === d).length;
    docs = listDoc(`Trailer list – ${dShort(d)}/${d.slice(0, 4)}`, `${en(ui.sys)}   Arrived: ${cameN}   Left: ${leftN}   Listed: ${tb.rows.length}`, cols, tb, d, 'trailers-' + d);
    const chip = (k, label, v) => btn('state', `${label} ${n(v)}`, ui.state === k ? 'on' : '', k);
    return `<div class="bar">${go('day/' + D.addDays(d, -1), ar() ? '→' : '←', 'b').replace('<a', `<a aria-label="${t('prevD')}"`)}<h2>${dayText(d)}</h2>${go('day/' + D.addDays(d, 1), ar() ? '←' : '→', 'b').replace('<a', `<a aria-label="${t('nextD')}"`)}<label>${t('goto')} <input type="date" id="goto" value="${d}"></label></div>
    <h3>${t('reports')}</h3>${shifts.length ? `<div class="chips">${shifts.map(([k, id]) => go(`report/${k}/${id}/all`, `${t(k)} – ${t(id.endsWith('N') ? 'nightShift' : 'dayShift')} ${n(D.countOf(k, id) ?? '…')}${SYS[k].index[id].finished ? ' ✓' : ''}`, 'b ' + k)).join('')}${btn('printDay', t('printDay'), '', d)}</div>` : `<p class="mute">${t('none')}</p>`}
    <h3>${t('trailersOf')} ${dayText(d)}</h3><div class="tiles">${tile(t('sIn'), cameN)}${tile(t('sOut'), leftN)}${tile(t('present'), list.length)}</div>${sysChips()}
    <div class="chips">${chip('', t('all'), list.length)}${chip('in', t('sIn'), cameN)}${chip('out', t('sOut'), leftN)}${chip('sHere', t('sHere'), c.sHere || 0)}${c.sRej ? chip('sRej', t('sRej'), c.sRej) : ''}</div>${tb.html}${docButtons()}`;
  },
  report([k, id, r]) {
    const title = `<div class="bar"><h2>${k in SYS ? badge(k) : ''} ${go('day/' + id.slice(0, 10), dayText(id.slice(0, 10)))} ${t(id.endsWith('N') ? 'nightShift' : 'dayShift')}</h2></div>`;
    return title + (k in SYS ? showReport(k, id, r, (x, text, on) => go(`report/${k}/${id}/${x}`, text, 'b' + (on ? ' on' : ''))) : `<p class="mute empty">${t('noReport')}</p>`);
  },
  stats() {
    const a = rangeDays()[0], list = all.filter(x => inSys(x) && inRange(x, a)), m = measure(list, a), types = {};
    for (const x of list) (types[x.sys + '/' + x.type] = types[x.sys + '/' + x.type] || []).push(x);
    const rows = Object.entries(types).map(([k, l]) => ({ k, sys: l[0].sys, type: l[0].type, ...measure(l, a) })).sort((p, q) => q.came - p.came || q.here - p.here), max = Math.max(1, ...rows.map(r => r.came));
    return `${rangeChips()}${sysChips()}${ui.sys === 'yard' ? `<p class="mute">${t('yardNote')}</p>` : ''}<div class="tiles">${tile(t('sIn'), m.came)}${tile(t('sOut'), m.left)}${tile(t('hereNow'), m.here)}${tile(t('avgDay'), (m.came / ui.range).toFixed(1))}${tile(t('avgStay'), stayText(m.stay))}</div>${flow(list)}
    <section class="card"><h3>${t('byType')}</h3><p class="mute">${t('byTypeHelp')}</p>${rows.length ? `<div class="scroll"><table class="types"><thead><tr><th>${t('type')}</th><th class="wide">${t('sIn')}</th><th>${t('sOut')}</th><th>${t('hereNow')}</th><th>${t('rejected')}</th><th>${t('avgStay')}</th></tr></thead><tbody>${rows.map(r => `<tr><td class="name">${go('type/' + encodeURIComponent(r.sys) + '/' + encodeURIComponent(r.type), `<bdi>${esc(r.type)}</bdi>`, 'strong')}<br>${badge(r.sys)}</td><td><span class="hbar"><i class="sw ${r.sys}" style="width:${r.came / max * 100}%"></i><b class="num">${r.came}</b></span></td><td>${n(r.left)}</td><td>${n(r.here)}</td><td>${n(r.rej)}</td><td>${stayText(r.stay)}</td></tr>`).join('')}</tbody></table></div>` : `<p class="mute empty">${t('none')}</p>`}</section>`;
  },
  type([k, name]) {
    const a = rangeDays()[0], list = all.filter(x => x.sys === k && x.type === name && inRange(x, a)).sort((p, q) => q.inAt - p.inAt), m = measure(list, a);
    const cols = k === 'yard' ? [COL.num, { ...COL.ref, h: 'refY' }, status(statusNow), COL.arrived, COL.departed, COL.stay] : [COL.num, status(statusNow), COL.arrived, COL.departed, COL.stay, COL.ref, COL.read, COL.fuel], tb = table('type', cols, list);
    docs = listDoc(`${en(k)} – ${name}`, `${dShort(a)} – ${dShort(D.workDay(Date.now()))}   Arrived: ${m.came}   Left: ${m.left}   Here now: ${m.here}`, cols, tb, D.workDay(Date.now()), 'type-' + name.replace(/[^\w]+/g, '-'));
    docs.mail.sys = k;
    return `<div class="bar"><h2><bdi>${esc(name)}</bdi> ${badge(k)}</h2></div>${rangeChips()}<div class="tiles">${tile(t('sIn'), m.came)}${tile(t('sOut'), m.left)}${tile(t('hereNow'), m.here)}${tile(t('avgStay'), stayText(m.stay))}${m.reads ? tile(t('offSet'), `${Math.round(m.off / m.reads * 100)}%`) : ''}${m.rej ? tile(t('rejected'), m.rej) : ''}</div>${flow(list)}<h3>${t('listOf')}</h3>${tb.html}${docButtons()}`;
  },
  trip([key]) {
    const x = all.find(y => y.key === key); if (!x) return `<p class="mute empty">${D.busy ? t('loading') + '…' : t('none')}</p>`;
    const others = all.filter(y => y.num === x.num && y !== x);
    return `<div class="bar"><h2>${n(x.num)} – <bdi>${esc(x.type)}</bdi> ${badge(x.sys)}</h2></div><div class="tiles">${tile(t('status'), t(statusNow(x)))}${tile(t('arrived'), inText(x))}${x.outDay ? tile(t('departed'), outText(x)) : ''}${tile(t('stay'), stayText(stayDays(x)))}${tile(x.sys === 'yard' ? t('refY') : x.sys === 'out' ? 'Route' : 'PO', esc(x.ref || '–'))}${x.fuel != null ? tile(t('fuel'), pct(x), isLow(x) ? 'bad' : '') : ''}</div>${fuelChart(x)}
    ${x.checks.length ? `<h3>${t('checks')}</h3><div class="scroll"><table><thead><tr>${['when', 'set', 'read', 'fuel'].map(k => `<th>${t(k)}</th>`).join('')}</tr></thead><tbody>${[...x.checks].reverse().map(c => `<tr><td class="name">${go(`report/${x.sys}/${c.id}/${c.n}`, n(stamp(c.at)))}</td><td>${n(setText({ sys: x.sys, sets: c.sets }))}</td><td>${n(temps(c.reads))}</td><td>${n(pct(c))}</td></tr>`).join('')}</tbody></table></div><p class="mute">${t('est')}</p>` : ''}
    ${others.length ? `<h3>${t('found')} ${n(x.num)}</h3>${table('oth', [COL.num, COL.type, COL.sys, status(statusNow), COL.arrived, COL.departed], others).html}` : ''}`;
  },
  search([q]) { const list = all.filter(x => x.num.includes(q)).sort((a, b) => b.inAt - a.inAt); return `<div class="bar"><h2>${t('found')} ${n(q)} (${list.length})</h2></div>${table('find', [COL.num, COL.type, COL.sys, status(statusNow), COL.arrived, COL.departed, COL.fuel], list.slice(0, 300)).html}`; },
  settings() {
    const box = (link, title) => { const c = D.conn(link); return `<form class="card" data-link="${link}"><h3>${title}</h3>${c ? `<p class="okay">${t(c.auto ? 'connAuto' : 'connected')}</p>` : ''}<label for="u-${link}">${t('link')}</label><input id="u-${link}" class="num" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="https://script.google.com/macros/s/…/exec" value="${c ? `https://script.google.com/macros/s/${esc(c.api)}/exec` : ''}"><label for="p-${link}">${t('pin')}</label><input id="p-${link}" type="password" autocomplete="off"><p class="acts"><button class="go">${t('connect')}</button>${c && !c.auto ? btn('disconnect', t('disconnect'), 'danger', link) : ''}</p></form>`; };
    return `<div class="chips">${btn('lang', 'العربية', ar() ? 'on' : '', 'ar')}${btn('lang', 'English', ar() ? '' : 'on', 'en')}</div><p class="mute">${t('setHelp')}</p><div class="grid2">${box('temp', t('connT'))}${box('yard', t('connY'))}</div>
    <section class="card"><h3>${t('check')}</h3><p class="mute">${t('checkHelp')}</p><p class="acts">${btn('check', t('check'), 'primary')}</p>${checked ? `<p class="${checked.every(c => c.ok) ? 'okay' : 'warn'}">${t(checked.every(c => c.ok) ? 'cAll' : 'cBad')}</p>${checked.map(c => `<h4>${badge(c.k)}</h4><ul class="check">${c.bad ? `<li class="warn">✗ ${c.bad}</li>` : `<li class="okay">✓ ${t('cLink')}</li><li class="${c.fresh ? 'okay' : 'warn'}">${c.fresh ? `✓ ${t('cCode')}` : `✗ ${t('cCode')}: ${t('cOld')}`}</li><li class="${c.mails ? 'okay' : 'warn'}">${c.mails ? `✓ ${t('cMail')}: ${n(c.mails)}` : `✗ ${t('cMail')}: ${t('cNoMail')}`}</li><li>${t('cReports')}: ${n(c.count)}</li>`}</ul>`).join('')}` : ''}</section>`;
  },
};
function render(top) {
  const { v, a } = route(), view = VIEWS[v] ? v : 'live', old = document.getElementById('q'), typed = old && document.activeElement === old;
  document.documentElement.lang = cfg.lang; document.documentElement.dir = ar() ? 'rtl' : 'ltr'; document.title = t('title');
  const tab = { day: 'days', report: 'days', type: 'stats', trip: '', search: '' }[view] ?? view, sub = !['live', 'days', 'stats', 'settings'].includes(view);
  if (!typed) topBar.innerHTML = `<div class="in"><div class="line">${sub ? btn('back', ar() ? '→' : '←').replace('<button', `<button aria-label="${t('back')}"`) : ''}<h1>${t('title')}</h1>${btn('refresh', '↻').replace('<button', `<button aria-label="${t('refresh')}"`)}</div><nav>${['live', 'days', 'stats', 'settings'].map(k => go(k, t(k), tab === k ? 'on' : '')).join('')}</nav><form id="find"><input id="q" type="search" inputmode="numeric" placeholder="${t('find')}" aria-label="${t('find')}" value="${view === 'search' ? esc(a[0] || '') : ''}"></form></div>`;
  charts.length = 0; docs = null;
  const notes = [...new Set(D.KEYS.filter(k => SYS[k].error).map(k => `${t(k)}: ${TEXT['e_' + SYS[k].error] ? t('e_' + SYS[k].error) : esc(SYS[k].error)}`))];
  app.innerHTML = `${D.busy ? `<div class="load"><progress max="${D.total}" value="${D.total - D.busy}"></progress> ${t('loading')} (${n(D.busy)} ${t('left')})</div>` : ''}${notes.map(x => `<p class="note">${x}</p>`).join('')}${VIEWS[view](a)}
  <p class="mute foot">${D.KEYS.map(k => `${t(k)}: ${SYS[k].at ? `${t('updated')} ${n(stamp(SYS[k].at))}` : t(Object.keys(SYS[k].shifts).length && SYS[k].local ? 'localOnly' : 'notConn')}`).join(' – ')}</p>`;
  for (const f of charts) f();
  if (P.ios && docs) { const d = docs; setTimeout(() => { if (docs === d) fileOf(d.svg(), d.pdf, d.name); }, 80); }
  if (top) window.scrollTo(0, 0);
}
const refresh = () => { all = D.trips(); if (!(app.contains(document.activeElement) && /INPUT/.test(document.activeElement.tagName))) render(); };
D.onChange = refresh;

/* ---- Actions ---- */
/* An iPhone gets the PDF through its own menu, which has Print. It opens that menu only right after a tap,
   so the file is made as soon as the page shows something to print. */
let made = { key: '', file: null };
function fileOf(key, pdf, name) { if (made.key !== key) made = { key, file: Promise.resolve(pdf()).then(b => new File([b], name + '.pdf', { type: 'application/pdf' })) }; return made.file; }
async function printPages(svg, pdf, name) {
  if (P.ios && navigator.canShare) try { return await navigator.share({ files: [await fileOf(svg, pdf, name)] }); }
  catch (e) { if (e.name === 'AbortError') return; if (e.name === 'NotAllowedError') return toast(t('tapAgain'), 5000); }
  document.getElementById('print').innerHTML = svg; window.print();
}
const mailBox = document.getElementById('mail'); let mailing = null;
const mailSay = x => { document.getElementById('mailnote').textContent = x; };
function drawMail() {
  const m = mailing, typed = document.getElementById('addr')?.value || '';
  mailBox.innerHTML = `<h3>${t('mailTo')}</h3><div class="chips">${m.all.map(a => btn('mailPick', `<bdi>${m.to.includes(a) ? '✓ ' : ''}${esc(a)}</bdi>`, m.to.includes(a) ? 'on' : '', a)).join('')}</div><label for="addr">${t('mailNew')}</label><div class="addr"><input id="addr" class="num" type="email" inputmode="email" autocomplete="email" autocapitalize="off" spellcheck="false" placeholder="name@example.com">${btn('mailAdd', t('add'))}</div><p id="mailnote" class="warn" role="alert"></p><div class="acts">${btn('mailClose', t('cancel'))}${btn('mailSend', `${t('sendNow')} (${m.to.length})`, 'go')}</div>`;
  if (m.typed !== '') document.getElementById('addr').value = typed; m.typed = null;
}
const b64 = blob => new Promise((ok, no) => { const f = new FileReader(); f.onload = () => ok(f.result.split(',')[1]); f.onerror = no; f.readAsDataURL(blob); });
const ACT = {
  back() { if (window.history.length > 1) window.history.back(); else location.hash = 'live'; },
  refresh() { D.load(); },
  lang(x) { cfg.lang = x; D.saveCfg(); render(); },
  sys(x) { ui.sys = x; ui.type = ''; ui.state = ''; ui.rep = ''; ui.round = ''; render(); },
  rep(x) { ui.rep = x; ui.round = ''; render(); },
  round(x) { const at = x.lastIndexOf('|'); ui.rep = x.slice(0, at); ui.round = x.slice(at + 1); render(); },
  type(x) { ui.type = x; render(); },
  fuel() { ui.fuel = !ui.fuel; render(); },
  state(x) { ui.state = x; render(); },
  range(x) { ui.range = +x; render(); D.ensure(rangeDays()[0]); },
  sort(x) { const [id, h] = x.split('|'), s = ui.sort[id]; ui.sort[id] = s && s.h === h ? s.d > 0 ? { h, d: -1 } : null : { h, d: 1 }; render(); },
  month(x) { const d = D.dateOf(ui.month + '-01'); d.setMonth(d.getMonth() + +x); ui.month = D.dayOf(d).slice(0, 7); render(); D.ensure(ui.month + '-01'); },
  print(x) { const d = x === 'list' ? listDocs : docs; if (d) printPages(d.svg(), d.pdf, d.name); },
  printDay(d) {
    const parts = D.KEYS.flatMap(k => ['1D', '2N'].map(x => { const id = `${d}-${x}`, items = SYS[k].shifts[id], S = SYS[k].S; return items && D.countOf(k, id) ? [S, { id, items }, k === 'yard' ? undefined : [0, 1, 2, 3].filter(i => S.usedRound(items, i))] : null; })).filter(Boolean);
    if (parts.length) printPages(parts.map(([S, rep, r]) => S.toSVG(rep, r)).join(''), () => P.pdfOf(parts.flatMap(([S, rep, r]) => S.layout(rep, r))), 'reports-' + d); else toast(t('noReport'));
  },
  async pdf() {
    if (!docs) return;
    try { const a = document.createElement('a'); a.href = URL.createObjectURL(await docs.pdf()); a.download = docs.name + '.pdf'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); } catch { toast(t('noFile')); }
  },
  email() {
    if (!docs) return;
    const s = SYS[docs.mail.sys]; if (!D.conn(s.link)) return toast(t('needConn'), 5000);
    const saved = s.emails || [t('mailSaved') + ' ' + t(docs.mail.sys)]; // an older script does not tell the addresses
    mailing = { doc: docs, saved, to: s.emails || saved, all: [...new Set([...saved, ...(cfg.recent || [])])] };
    drawMail(); mailBox.showModal();
  },
  mailClose() { mailBox.close(); },
  mailPick(x) { const m = mailing; m.to = m.to.includes(x) ? m.to.filter(a => a !== x) : [...m.to, x]; drawMail(); },
  mailAdd() {
    const m = mailing, list = document.getElementById('addr').value.split(/[\s,;]+/).filter(Boolean);
    if (list.some(a => !/^[^@\s<>]+@[^@\s<>]+\.[^@\s<>]+$/.test(a))) { mailSay(t('badMail')); return false; }
    m.to = [...new Set([...m.to, ...list])]; m.all = [...new Set([...m.all, ...list])]; m.typed = ''; drawMail(); return true;
  },
  async mailSend() {
    if (!ACT.mailAdd()) return;
    const { doc, saved, to } = mailing, { sys, id, part } = doc.mail, s = SYS[sys], usual = to.length === saved.length && to.every(a => saved.includes(a));
    if (!to.length) return mailSay(t('pickOne'));
    if (!usual && !s.anyTo) return mailSay(t('oldCode'));
    if (!usual) { cfg.recent = [...new Set([...to.filter(a => !saved.includes(a)), ...(cfg.recent || [])])].slice(0, 6); D.saveCfg(); }
    mailBox.close(); toast(t('sending'), 60000);
    try { const r = await D.call(s.link, s.act + 'send', { id, part, to: usual ? undefined : to, token: Date.now().toString(36) + Math.random().toString(36).slice(2), pdf: await b64(await doc.pdf()) }); toast(`${t('sent')} ${r.sent.join(', ')}`, 6000); }
    catch (e) { toast(e.message === 'no email address saved' ? `${t('noMail')} ${t(sys)}` : `${t('mailFail')} (${e.message})`, 7000); }
  },
  async check(_, b) { // asks only; an empty sync changes nothing in the sheet
    b.disabled = true; toast(t('checking'), 90000);
    const stop = {}, one = async k => {
      const s = SYS[k], ask = (a, body) => D.call(s.link, s.act + a, body);
      if (!D.conn(s.link)) return { k, bad: t('notConn') };
      if (stop[s.link]) return { k, bad: stop[s.link] };
      try {
        const r = await ask('reports'), count = r.reports.length, { settings } = await ask('sync', { id: D.shiftNow(), items: {} }), fresh = !!r.to; // only the newest script answers with this
        return { k, count, fresh, mails: settings.emails.length, ok: fresh && settings.emails.length > 0 };
      } catch (e) {
        const bad = e.message === 'unknown action' ? t('e_old') : e.status === 401 ? t('e_pin') : e.status === 429 ? t('e_lock') : e.message === 'PIN is not set in the script' ? t('e_nopin') : e.status ? esc(e.message) : t('e_net');
        if (e.message !== 'unknown action') stop[s.link] = bad; // a wrong code is tried once
        return { k, bad };
      }
    };
    const out = []; for (const k of D.KEYS) out.push(await one(k));
    checked = out; toast(''); render();
  },
  disconnect(x) { cfg[x] = {}; D.saveCfg(); D.load(); render(); },
};
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b) return ACT[b.dataset.a](b.dataset.x, b); const h = e.target.closest('[data-go]'); if (h && matchMedia('(hover:hover)').matches) location.hash = h.dataset.go; });
document.addEventListener('keydown', e => { if (e.target.id === 'addr' && e.key === 'Enter') { e.preventDefault(); ACT.mailAdd(); } });
document.addEventListener('submit', async e => {
  e.preventDefault();
  if (e.target.id === 'find') { const q = document.getElementById('q').value.replace(/\D/g, ''); document.activeElement.blur(); if (q) location.hash = 'search/' + q; return; }
  const link = e.target.dataset.link, api = D.apiId(document.getElementById('u-' + link).value.trim()), pin = document.getElementById('p-' + link).value;
  if (!api) return toast(t('badLink'), 4000);
  toast(t('checking'), 60000);
  try { await D.call(link, 'reports', { conn: { api, pin } }); document.activeElement.blur(); cfg[link] = { api, pin }; D.saveCfg(); toast('✓'); D.load(); render(); }
  catch (err) { toast(t(err.status === 401 ? 'e_pin' : err.status === 429 ? 'e_lock' : 'e_net'), 6000); }
});
document.addEventListener('change', e => { if (e.target.id === 'goto' && /^\d{4}-\d\d-\d\d$/.test(e.target.value)) { const d = e.target.value; e.target.blur(); location.hash = 'day/' + d; } });
const tip = document.getElementById('tip');
function showTip(e) {
  const h = e.target.closest && e.target.closest('[data-tip]'); tip.classList.toggle('on', !!h); if (!h) return;
  tip.textContent = h.dataset.tip; const r = h.getBoundingClientRect(), w = tip.offsetWidth;
  tip.style.left = Math.min(innerWidth - w - 8, Math.max(8, r.left + r.width / 2 - w / 2)) + 'px'; tip.style.top = Math.max(8, r.top - tip.offsetHeight - 6) + 'px';
}
for (const ev of ['pointerover', 'focusin', 'pointerdown']) document.addEventListener(ev, showTip);
addEventListener('scroll', () => tip.classList.remove('on'), { passive: true });
addEventListener('hashchange', () => {
  const { v, a } = route(); ui.state = ''; recheck = ''; render(true);
  const d = v === 'day' ? a[0] : v === 'report' ? a[1].slice(0, 10) : ''; if (d && D.from && d < D.from) D.ensure(d);
});
let width = innerWidth; addEventListener('resize', () => { if (innerWidth !== width) { width = innerWidth; for (const f of charts) f(); } });
let read = Date.now();
const again = () => { if (!document.hidden && !D.busy && Date.now() - read > 590000) { read = Date.now(); D.poll(); } }; // every ten minutes while it is on screen
setInterval(again, 60000); document.addEventListener('visibilitychange', again);
setInterval(() => { if (!document.hidden && !D.busy && route().v === 'live') refresh(); }, 60000); // the fuel estimate moves on
if (!D.conn('temp') && !D.conn('yard') && !location.hash && !Object.keys(localStorage).some(k => /^(temp|out|yard)\.r\./.test(k))) location.hash = 'settings';
render(); D.load();
}
