'use strict';
/* Monitor: reads the three systems and never writes to their reports.
   A shift is read from its Google Sheet with the same calls the drivers' apps use, and kept in this browser once it is over. */
const Data = (() => {
  const get = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
  const cfg = get('mon.cfg') || { lang: (get('temp.cfg') || get('yard.cfg') || {}).lang || 'ar', temp: {}, yard: {} };
  const saveCfg = () => save('mon.cfg', cfg);
  // link: where the connection comes from. Inbound and outbound share one Google Sheet.
  const SYS = {
    in: { link: 'temp', act: '', pre: 'temp.r.', S: SHEETS.in },
    out: { link: 'temp', act: 'outbound.', pre: 'out.r.', S: SHEETS.out },
    yard: { link: 'yard', act: '', pre: 'yard.r.', S: SHEETS.yard },
  };
  const KEYS = Object.keys(SYS);
  for (const k of KEYS) Object.assign(SYS[k], { index: {}, shifts: {}, error: '', at: 0 }); // index: id -> {finished, names}; shifts: id -> items
  const conn = link => cfg[link].api ? cfg[link] : (o => o && o.api && o.pin ? { api: o.api, pin: o.pin, auto: true } : null)(get(link + '.cfg')); // a phone already connected needs nothing
  const apiId = s => (/^AKfycb[\w-]{14,}$/.exec(s) || [])[0] || (/\/s\/(AKfycb[\w-]{14,})(?:\/|$)/.exec(s) || [])[1] || (/#s=(AKfycb[\w-]{14,})/.exec(s) || [])[1] || '';

  async function call(link, action, body = {}, ms = 60000) {
    const c = body.conn || conn(link), { conn: _c, ...rest } = body;
    const r = await fetch(`https://script.google.com/macros/s/${c.api}/exec`, { method: 'POST', signal: AbortSignal.timeout(ms), body: JSON.stringify({ ...rest, action, pin: c.pin }) });
    const j = await r.json();
    if (j.status !== 200) { const e = new Error(j.error); e.status = j.status; throw e; }
    return j;
  }

  /* ---- Finished shifts are kept in IndexedDB: localStorage is small and belongs to the drivers' apps ---- */
  let dbp;
  const db = () => dbp = dbp || new Promise((ok, no) => { const q = indexedDB.open('monitor', 1); q.onupgradeneeded = () => q.result.createObjectStore('s'); q.onsuccess = () => ok(q.result); q.onerror = no; });
  const idb = async (mode, work) => { try { const s = (await db()).transaction('s', mode).objectStore('s'), q = work(s); return await new Promise((ok, no) => { q.onsuccess = () => ok(q.result); q.onerror = no; }); } catch { return undefined; } };

  /* ---- Dates. A shift id is 2026-12-27-1D or -2N; a night belongs to the date it began ---- */
  const p2 = n => String(n).padStart(2, '0');
  const dayOf = d => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`;
  const dateOf = s => new Date(+s.slice(0, 4), +s.slice(5, 7) - 1, +s.slice(8, 10), 12);
  const addDays = (s, n) => { const d = dateOf(s); d.setDate(d.getDate() + n); return dayOf(d); };
  const workDay = ms => dayOf(new Date(ms - 5 * 36e5)); // before 5:00 still counts to the day before
  const shiftNow = () => { const h = new Date().getHours(); return workDay(Date.now()) + (h >= 5 && h < 17 ? '-1D' : '-2N'); };
  const settled = (id, at) => at > +dateOf(id) + (id.endsWith('N') ? 17 : 5) * 36e5 + 36 * 36e5; // read long enough after its end that no late phone is still sending

  /* ---- Reading ---- */
  let from = '', busy = 0, total = 0, onChange = () => {};
  const fail = (sys, e) => { SYS[sys].error = e.message === 'unknown action' ? 'old' : e.status === 401 ? 'pin' : e.status === 429 ? 'lock' : e.status ? e.message : 'net'; };
  async function readIndex(sys) {
    const s = SYS[sys], c = conn(s.link);
    if (!c) { // not connected: what this device holds
      s.local = true; s.index = {}; s.shifts = {};
      try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k.startsWith(s.pre)) take(sys, k.slice(s.pre.length), get(k) || {}); } } catch {}
      return;
    }
    s.local = false;
    const key = `i:${c.api}:${sys}`, old = await idb('readonly', o => o.get(key));
    s.index = { ...old, ...s.index };
    try {
      const { reports, emails, to } = await call(s.link, s.act + 'reports'), first = reports.length ? reports[reports.length - 1].id : '';
      for (const r of reports) if (sys === 'yard' && r.names[0] === '(deleted)') { delete s.index[r.id]; delete s.shifts[r.id]; idb('readwrite', o => o.delete(`r:${c.api}:${sys}:${r.id}`)); } else s.index[r.id] = { finished: r.finished, names: r.names };
      if (reports.length !== 200) for (const id of Object.keys(s.index)) if (id < first) { delete s.index[id]; delete s.shifts[id]; idb('readwrite', o => o.delete(`r:${c.api}:${sys}:${id}`)); } // deleted in the sheet after its months are over; exactly 200 is an old script's cut-off list
      s.emails = emails; s.anyTo = !!to; // an older script answers without them
      s.error = ''; s.at = Date.now();
      idb('readwrite', o => o.put(s.index, key));
    } catch (e) { fail(sys, e); }
  }
  function take(sys, id, items) {
    const s = SYS[sys], names = s.S.live(items).filter(r => r.key.startsWith('name:')).map(r => r.v);
    s.shifts[id] = items;
    s.index[id] = { finished: !!s.S.val(items, sys === 'yard' ? 'meta:finished' : 'done:3'), names: [...new Set(names)] };
  }
  async function readShift(sys, id, fresh, again) { // again: also one that is long over, it may have been corrected since
    const s = SYS[sys], c = conn(s.link);
    if (!c || (s.shifts[id] && !fresh)) return;
    const key = `r:${c.api}:${sys}:${id}`, kept = await idb('readonly', o => o.get(key));
    if (kept && !s.shifts[id]) take(sys, id, kept.items);
    if (kept && settled(id, kept.at) && !again) return;
    if (['pin', 'lock', 'old'].includes(s.error)) return; // asking again with a wrong code would lock everybody out
    try { const { items } = await call(s.link, s.act + 'report', { id }); take(sys, id, items); s.at = Date.now(); s.error = ''; await idb('readwrite', o => o.put({ items, at: Date.now() }, key)); }
    catch (e) { fail(sys, e); }
  }
  async function pool(jobs) { // a few at a time, newest first
    busy += jobs.length; total = busy; onChange();
    let paint = Date.now();
    await Promise.all([0, 1, 2, 3].map(async () => { for (let j; (j = jobs.shift());) { await j(); busy--; if (Date.now() - paint > 700) { paint = Date.now(); onChange(); } } }));
    if (!busy) total = 0;
    onChange();
  }
  const jobs = (test, fresh) => KEYS.flatMap(sys => Object.keys(SYS[sys].index).filter(test).map(id => [id, sys])).sort((a, b) => a[0] < b[0] ? 1 : -1).map(([id, sys]) => () => readShift(sys, id, fresh));
  async function ensure(day) { // everything from this day on
    if (from && from <= day) return;
    const was = from; from = day;
    await pool(jobs(id => id.slice(0, 10) >= day && (!was || id.slice(0, 10) < was)));
  }
  async function load() {
    const day = from || addDays(workDay(Date.now()), -30); from = '';
    for (const link of ['temp', 'yard']) { // one wrong code is tried once, not once per system
      const [first, ...rest] = KEYS.filter(k => SYS[k].link === link);
      SYS[first].error = ''; await readIndex(first);
      for (const k of rest) { SYS[k].error = ''; if (['pin', 'lock', 'net'].includes(SYS[first].error)) SYS[k].error = SYS[first].error; else await readIndex(k); }
    }
    await ensure(day);
  }
  async function poll() { // only the shift that is going on now, and the last one known
    const now = shiftNow(), early = new Date().getHours() >= 15 && now.endsWith('1D') ? now.slice(0, 10) + '-2N' : now; // a night yard check may begin at 15:00
    await pool(KEYS.filter(k => conn(SYS[k].link)).flatMap(k => [...new Set([now, k === 'yard' ? early : now, latest(k)])].filter(Boolean).filter(id => id === now || !settled(id, Date.now())).map(id => () => readShift(k, id, true))));
  }

  /* ---- Trips: one stay of one trailer. ----
     {key, sys, num, type, ref, sets, reads, readAt, fuel, est, inAt, inDay, outAt, outDay, here, rejected, checks[], lastDay} */
  const usedTemp = items => Object.entries(items).some(([k, r]) => !r.del && /^(tr|rd|rj):|^meta:clear$/.test(k));
  const usedYard = items => Object.entries(items).some(([k, r]) => !r.del && /^(e|c|door):/.test(k));
  const latest = sys => Object.keys(SYS[sys].shifts).filter(id => (sys === 'yard' ? usedYard : usedTemp)(SYS[sys].shifts[id])).sort().pop();
  const fuelCfg = sys => { const id = latest(sys); return SYS[sys].S.setupOf(id ? SYS[sys].shifts[id] : {}).fuel; };
  function tempTrips(sys) {
    const { S, shifts } = SYS[sys], ids = Object.keys(shifts).sort(), trips = {}, last = latest(sys), rejected = [];
    for (const id of ids) {
      const items = shifts[id];
      for (const r of S.list(items, 'tr:')) {
        const tid = r.key.slice(3), x = trips[tid] = trips[tid] || { key: `${sys}:${tid}`, sys, checks: [], rec: r };
        if (r.t >= x.rec.t) x.rec = r;
        x.lastDay = id.slice(0, 10);
      }
      for (const n of [0, 1, 2, 3]) for (const c of S.list(items, `rd:${n}:`)) { const x = trips[c.key.slice(5)]; if (x) x.checks.push({ id, n, ...c }); }
      for (const j of S.list(items, 'rj:')) rejected.push({ id, ...j });
    }
    const here = new Set(last ? S.active(shifts[last]).map(r => r.key.slice(3)) : []), f = fuelCfg(sys);
    const out = Object.entries(trips).map(([tid, x]) => {
      const r = x.rec, c = x.checks[x.checks.length - 1], at = r.c || r.t, isHere = here.has(tid) && !r.gone;
      return { key: x.key, sys, num: r.num, type: r.type, ref: r.po || '', sets: r.sets || [], reads: c ? c.reads : [], readAt: c ? c.at : 0, rec: r, checks: x.checks, inAt: at, inDay: workDay(at),
        outAt: r.gone ? r.gone.at : 0, outDay: r.gone ? r.gone.id ? r.gone.id.slice(0, 10) : workDay(r.gone.at) : '', here: isHere, lastDay: x.lastDay, rejected: false,
        fuel: isHere ? S.fuelNow(r, f) : c && c.fuel != null ? c.fuel : null, est: isHere || !!(c && c.est), rate: r.sets && r.sets.length ? S.burn(r.sets, f) : 0 };
    });
    for (const j of rejected) {
      const x = out.find(o => o.num === j.num && o.type === j.type && o.outDay === j.id.slice(0, 10));
      if (x) x.rejected = true; // it was followed first and refused later
      else out.push({ key: `${sys}:${j.key}`, sys, num: j.num, type: j.type, ref: '', sets: [], reads: [], readAt: 0, checks: [], inAt: j.c || j.t, inDay: j.id.slice(0, 10), outAt: 0, outDay: j.id.slice(0, 10), here: false, lastDay: j.id.slice(0, 10), rejected: true, fuel: null, rate: 0 });
    }
    return out;
  }
  function yardTrips() { // the yard check only says what was seen; a trailer missing from a finished check has left
    const { S, shifts, index } = SYS.yard, ids = Object.keys(shifts).filter(id => usedYard(shifts[id])).sort(), open = {}, out = [];
    const before = Object.keys(index).some(id => ids.length && id < ids[0]);
    ids.forEach((id, i) => {
      const items = shifts[id], V = S.viewOf(items), seen = {}, day = id.slice(0, 10);
      for (const r of S.live(items)) {
        if (!r.n || r.empty) continue;
        if (r.key.startsWith('e:')) seen[r.n] = { type: V.company(r.co).name, ref: r.cat === 'Other' ? r.txt : r.cat ? V.loadName(r.co, r.cat) : '', c: r.c || r.t };
        else if (r.key.startsWith('c:')) seen[r.n] = { type: V.company(r.k.startsWith('kempty.') ? 'kroger' : r.k).name, ref: 'Empty', c: r.c || r.t };
        else if (r.key.startsWith('door:')) { const d = r.key.slice(5), o = V.doors[d]; seen[r.n] = { type: r.type || (o ? o.co.name : 'Door ' + d), ref: 'Door ' + d, c: r.c || r.t }; }
      }
      if (S.val(items, 'meta:finished')) for (const n in open) if (!seen[n]) { Object.assign(open[n], { outDay: day, here: false }); delete open[n]; }
      for (const n in seen) {
        const { type, ref, c } = seen[n];
        if (!open[n]) out.push(open[n] = { key: `yard:${id}:${n}`, sys: 'yard', num: n, sets: [], reads: [], readAt: 0, checks: [], inAt: c, inDay: i || !before ? day : '', outAt: 0, outDay: '', here: true, rejected: false, fuel: null, rate: 0 });
        Object.assign(open[n], { type, ref, lastDay: day });
      }
    });
    return out;
  }
  const trips = () => [...tempTrips('in'), ...tempTrips('out'), ...yardTrips()];
  // How many trailers one shift's report shows
  function countOf(sys, id) {
    const items = SYS[sys].shifts[id]; if (!items) return null;
    if (sys !== 'yard') return new Set(Object.entries(items).filter(([k, r]) => !r.del && k.startsWith('rd:')).map(([k]) => k.slice(5))).size;
    return new Set(SYS.yard.S.live(items).filter(r => /^(e|c|door):/.test(r.key) && r.n && !r.empty).map(r => r.n)).size;
  }
  return { cfg, saveCfg, SYS, KEYS, conn, apiId, call, load, ensure, poll, trips, latest, fuelCfg, countOf, readShift, dayOf, dateOf, addDays, workDay, shiftNow,
    get from() { return from; }, get busy() { return busy; }, get total() { return total; }, set onChange(f) { onChange = f; } };
})();
