/**
 * Temp Check – data, sync and email, inside a Google Sheet.
 * Paste into Extensions > Apps Script of an empty sheet. Setup steps: README.md
 * @OnlyCurrentDoc
 */

// رمز الدخول للموظفين: اكتبه بين علامتي الاقتباس، ٦ خانات أو أكثر
// Access code for the employees: between the quotes, 6 characters or more
const PIN = '';

const COLS = ['report', 'used', 'finished', 'names', 'updated', 'data']; // data continues in the next columns
const CELL = 45000; // a cell holds at most 50,000 characters
const MONTHS = 3; // full months to keep besides the current one; when a new month begins, the oldest is deleted

let area = ''; // '' the regular list, 'Outbound' the outbound list: each has its own page and settings

function doGet() {
  return reply_({ app: 'temp-check', ready: PIN.length >= 6, outbound: true });
}

function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents);
    checkPin_(body.pin);
    const name = String(body.action).replace(/^outbound\./, () => { area = 'Outbound'; return ''; });
    const action = { sync: sync_, reports: reports_, report: report_, settings: settings_, send: send_ }[name];
    if (!action) fail_(400, 'unknown action');
    return reply_(Object.assign({ status: 200 }, action(body)));
  } catch (err) {
    return reply_({ status: err.status || 500, error: String(err.message || err) });
  }
}

function reply_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function fail_(status, message) { throw Object.assign(new Error(message), { status: status }); }

// 20 wrong codes within 10 minutes lock sign-in, so the code cannot be guessed. Phones keep recording meanwhile.
function checkPin_(pin) {
  if (PIN.length < 6) fail_(500, 'PIN is not set in the script');
  const cache = CacheService.getScriptCache(), key = 'wrong' + Math.floor(Date.now() / 600000), wrong = Number(cache.get(key) || 0);
  if (wrong >= 20) fail_(429, 'too many wrong codes');
  if (String(pin) !== PIN) { cache.put(key, String(wrong + 1), 700); fail_(401, 'wrong code'); }
}

function locked_(work) { // one phone at a time, so nothing is overwritten
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(25000)) fail_(503, 'busy');
  try { return work(); } finally { lock.releaseLock(); }
}

/* ---- One row per report ---- */
function table_() {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = book.getSheetByName(area || 'Reports');
  if (!sheet) {
    sheet = book.insertSheet(area || 'Reports');
    sheet.getRange(1, 1, 1, COLS.length).setValues([COLS]);
    sheet.setFrozenRows(1);
  }
  return sheet;
}
function index_(sheet) { // [{id, used, finished, names, row}], newest first
  const n = sheet.getLastRow() - 1;
  if (n < 1) return [];
  return sheet.getRange(2, 1, n, 4).getValues()
    .map((r, i) => ({ id: String(r[0]), used: r[1] === 'yes', finished: r[2] === 'yes', names: String(r[3]), row: i + 2 }))
    .filter(r => r.id).sort((a, b) => a.id < b.id ? 1 : -1);
}
function read_(sheet, row) {
  const width = sheet.getLastColumn() - COLS.length + 1;
  const text = sheet.getRange(row, COLS.length, 1, width).getValues()[0].map(c => String(c).slice(1)).join('');
  return text ? JSON.parse(text) : {};
}
function write_(sheet, row, id, items) {
  const text = JSON.stringify(items), cells = [];
  for (let i = 0; i < text.length; i += CELL) cells.push('|' + text.slice(i, i + CELL)); // the mark keeps Sheets from reading it as a number or formula
  const live = Object.keys(items).filter(k => !items[k].del);
  const names = live.filter(k => k.indexOf('name:') === 0).map(k => items[k].v).join(', ');
  const line = [id, live.some(k => /^(tr|rd|rj):|^meta:clear$/.test(k)) ? 'yes' : '', items['done:3'] && !items['done:3'].del ? 'yes' : '', names, new Date().toISOString()].concat(cells);
  const width = Math.max(line.length, sheet.getLastColumn());
  while (line.length < width) line.push('');
  if (sheet.getMaxColumns() < width) sheet.insertColumnsAfter(sheet.getMaxColumns(), width - sheet.getMaxColumns());
  if (sheet.getMaxRows() < row) sheet.insertRowsAfter(sheet.getMaxRows(), row - sheet.getMaxRows());
  sheet.getRange(row, 1, 1, width).setNumberFormat('@').setValues([line]);
}
function checkId_(id) { if (!/^\d{4}-\d\d-\d\d-(1D|2N)$/.test(id)) fail_(400, 'bad report id'); return id; }

function oldest_() { // the first day that is kept, like 2026-09-01
  const now = new Date(), d = new Date(now.getFullYear(), now.getMonth() - MONTHS, 1, 12);
  return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-01';
}

/* ---- Actions ---- */
function sync_(body) { // the latest change of every record wins
  const id = checkId_(body.id), limit = Date.now() + 600000, oldest = oldest_(); // a phone with a wrong clock must not win forever
  if (id < oldest) fail_(400, 'too old');
  return locked_(() => {
    const sheet = table_(), list = index_(sheet), at = list.find(r => r.id === id), items = at ? read_(sheet, at.row) : {};
    let changed = false;
    Object.keys(body.items || {}).forEach(key => {
      const rec = body.items[key];
      if (key.length > 80 || !rec || typeof rec.t !== 'number') fail_(400, 'bad record');
      rec.t = Math.min(rec.t, limit);
      if (!items[key] || rec.t > items[key].t) { items[key] = rec; changed = true; }
    });
    if (Object.keys(items).length > 5000) fail_(400, 'too many records');
    if (changed) write_(sheet, at ? at.row : sheet.getLastRow() + 1, id, items);
    const last = list.find(r => r.id < id && r.used); // a shift that was only opened does not count
    const prev = last ? { id: last.id, items: read_(sheet, last.row) } : null;
    if (changed && !at) list.filter(r => /^\d{4}-\d\d-\d\d-(1D|2N)$/.test(r.id) && r.id < oldest).sort((a, b) => b.row - a.row).forEach(r => sheet.deleteRow(r.row)); // once per new shift, from the bottom up
    if (changed) SpreadsheetApp.flush();
    return { items: items, prev: prev, settings: Object.assign(getSettings_(), { to: true }) };
  });
}
function reports_() {
  return { reports: index_(table_()).slice(0, 300).map(r => ({ id: r.id, finished: r.finished, names: r.names ? [r.names] : [] })), emails: getSettings_().emails, to: true };
}
function report_(body) {
  const sheet = table_(), at = index_(sheet).find(r => r.id === checkId_(body.id));
  return { id: body.id, items: at ? read_(sheet, at.row) : {} };
}
function getSettings_() {
  return JSON.parse(PropertiesService.getScriptProperties().getProperty('settings' + area) || '{"emails":[],"auto":false}');
}
function emails_(list) {
  const emails = (list || []).map(e => String(e).trim()).filter(Boolean);
  if (emails.length > 20 || !emails.every(e => /^[^@\s,;<>]+@[^@\s,;<>]+\.[^@\s,;<>]+$/.test(e))) fail_(400, 'bad email address');
  return emails;
}
function settings_(body) {
  const emails = emails_(body.emails);
  const saved = { emails: emails, auto: !!body.auto };
  PropertiesService.getScriptProperties().setProperty('settings' + area, JSON.stringify(saved));
  return saved;
}
function send_(body) { // from the sheet owner's Gmail, to the addresses chosen in the app, or else to all the saved ones
  const chosen = emails_(body.to), id = checkId_(body.id), key = 'sent' + String(body.token).slice(0, 60);
  return locked_(() => {
    const cache = CacheService.getScriptCache(), before = cache.get(key);
    if (before) return { sent: JSON.parse(before) }; // the phone lost the answer and asked again: do not send twice
    const to = chosen.length ? chosen : getSettings_().emails;
    if (!to.length) fail_(400, 'no email address saved');
    const pdf = Utilities.base64Decode(body.pdf), shift = id.slice(-1) === 'N' ? 'Night' : 'Day', part = String(body.part || '').replace(/[^\w ]/g, '').slice(0, 20), title = ((area || part === 'Trailer list' ? '' : 'Inbound ') + 'Temp Check ' + (area && area + ' ') + id.slice(0, 10) + ' ' + shift + ' ' + part).trim();
    if (String.fromCharCode(pdf[0], pdf[1], pdf[2], pdf[3]) !== '%PDF') fail_(400, 'bad file');
    MailApp.sendEmail({ to: to.join(','), subject: title, body: title + ' is attached.', name: 'Temp Check',
      attachments: [Utilities.newBlob(pdf, 'application/pdf', 'temp-check-' + (area && 'outbound-') + id + '.pdf')] });
    cache.put(key, JSON.stringify(to), 21600);
    return { sent: to };
  });
}
