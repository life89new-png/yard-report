/* Definition of the paper "Kroger GLRDC Yard Report", and its drawing.
   One layout() produces drawing operations; toSVG() shows/prints them and toPDF()
   saves/emails them, so every output is the same sheet.
   Labels keep the spelling of the paper form on purpose. */
(function (root) {
  'use strict';

  /* The sheet as printed today. The employees can change it in the app (Settings > Edit sheet and doors);
     the changed copy is kept in the report itself (meta:layout), so old reports still print as they were.
     ids never change when something is renamed, so what is already recorded stays in its row.
     A company:  head  title on the sheet     doors [{d, site, to, own, ask}]     loads [{id, name}] one row each
       to: print the door's trailer in that load row     own: the door has a row of its own with this label
       ask: ask whose trailer it is     inline: a single door is named in the row label     recv: receiving door row */
  const load = (name, o) => ({ id: name, name, ...o }), at = (site, ...list) => list.map(d => ({ d: String(d), site }));
  const DEFAULT = {
    companies: [
      { id: 'city', name: 'City Dash', head: 'City Dash/Empty', doors: [...at('salvage', 34), ...at('300', 328)], loads: [load('Meat Try')] },
      { id: 'rti', name: 'RTI', head: 'RTI/Empty', recv: 1, doors: [{ d: '33', site: 'salvage', own: 'Salvage', ask: 1 }], loads: [load('Milk Cartes')] },
      { id: 'steppy', name: 'Steppy', head: 'Steppy/Empty', label: 'In doors', doors: [...at('salvage', 45), ...at('400', 431)], loads: [load('IGPS')] },
      { id: 'jb', name: 'JB Hunt', head: 'JB Hunt/Empty', blank: 1, doors: [...at('salvage', 37), ...at('300', 168, 329), ...at('400', 432)], loads: [load('Chep Pallets', { gray: 1, shade: 1 })] },
      { id: 'rcs', name: 'RCS', head: 'RCS/Empty', doors: [...at('salvage', 36), ...at('300', 170, 331), ...at('400', 433)], loads: [load('White Pallet')] },
      { id: 'ven', name: 'Venture / Tran', head: 'Ven/Tran/Empty', label: 'IN Door', shade: 1, doors: [...at('salvage', 42), ...at('400', 434), ...at('300', 330)], loads: [load('Peco Pallet')] },
      { id: 'glm', name: 'GLM / TMX / Greif', head: 'GLM/TMX/Greif/Empty', shade: 1, doors: at('salvage', 41), loads: [load('RPC')] },
      { id: 'ff', name: 'First Fleet', head: 'First Fleet/Empty', label: 'IN Door', inline: 1, shade: 1, doors: at('salvage', 40), loads: [load('Pyton Totes'), load('Chep Pallets')] },
      { id: 'step', name: 'Stepanov', head: 'Stepanov/Empty', shade: 1, doors: [...at('salvage', 32), ...at('400', 435)], loads: [load('Baled Pallet')] },
      { id: 'grief', name: 'Grief', head: 'Grief/Empty', doors: [...at('salvage', 31, 38), ...at('300', 101), ...at('400', 436)], loads: [load('Cardboard', { lines: 2 })] },
      { id: 'kroger', name: 'Kroger Trailers', head: 'Kroger Trailers', noCount: 1, doors: [{ d: '35', site: 'salvage', to: 'BREAD Trys' }], loads: ['Meat Trays', 'RPC', 'Tamarac Milk', 'Milk Carts', 'BREAD Trys',
        'Plastic Pallet', 'Stackers Pallet', 'Chep Pallets', 'Mix Pallet', 'Peco Pallet', 'IGPS Pallet', 'Cardboard', 'Faciltey Trailer', 'Reclamation', 'Peyton totes'].map(n => load(n)) },
      { id: 'divert', name: 'Divert', head: 'Divert/Empty', shade: 1, doors: [...at('salvage', 39), ...at('400', 240)], loads: [load('Clean pins'), load('Salvage Loaded', { shade: 1 })] },
    ],
    // The order in which the doors are walked; yard and recv take a list of trailers instead of one door.
    steps: { salvage: ['31', '32', '33', '34', '35', '36', '37', '38', '39', '40', '41', '42', '45'], 300: ['328', '329', '330', '331', '170', '168', '101'],
      400: ['240', 'yard', 'recv', '431', '432', '433', '434', '435', '436'] },
    // The bad plastic pallet trailers that stay in the yard: always offered, whatever the last shift recorded.
    bad: ['305026', '305027', '301145', '301131', '305022', '303587', '305021', '301133'],
  };
  const LISTS = ['yard', 'recv'], BAD = 'Bad Plastic pallets', MAX_DOORS = 8;
  // Trailers recorded here are offered again to the next shift.
  const CARRY = ['', 'salvage', 'buckeye', '300', '400', '700', 'yard', 'reserve']; // '' is Kroger Loaded opened from the home screen

  // Everything the screens and the drawing look up in one layout
  function makeView(def) {
    const one = [{ id: '', name: '' }], kroger = def.companies.find(c => c.id === 'kroger');
    const special = {
      yard: { id: 'yard', name: 'Yard Trailer', doors: [], loads: [...(kroger ? kroger.loads.filter(l => /^(Plastic|Stackers) Pallet$/.test(l.id)) : []), { id: BAD, name: BAD }] },
      reserve: { id: 'reserve', name: 'Reserve Trailer', doors: [], loads: one },
      recv: { id: 'recv', name: 'RTI – Receiving Door', doors: [], loads: one },
    };
    const known = id => special[id] || def.companies.find(c => c.id === id);
    const doors = {};
    for (const c of def.companies) for (const d of c.doors) doors[d.d] = { ...d, co: c };
    const view = {
      def, companies: def.companies, known, doors,
      // A company that was removed from the sheet can still have trailers in this report
      company: id => known(id) || { ...(DEFAULT.companies.find(c => c.id === id) || { id, name: id }), doors: [], loads: [] },
      loadName(co, id) { const l = view.company(co).loads.find(x => x.id === id); return l ? l.name : id; },
      doorOwner(d) { const x = doors[d]; return !x ? '' : x.own || (x.to ? `${x.co.name} – ${view.loadName(x.co.id, x.to)}` : x.co.name); },
      sites: [['salvage', 'Salvage'], ['buckeye', 'Buckeye'], ['300', '300 Site'], ['400', '400 Site'], ['700', '700 Site']].map(([id, name]) => {
        const hasRecv = def.companies.some(c => c.recv);
        return { id, name, steps: def.steps[id] && def.steps[id].filter(d => d === 'yard' || (d === 'recv' ? hasRecv : doors[d])) };
      }),
    };
    return view;
  }
  const views = new WeakMap();
  function viewOf(items) {
    const r = items['meta:layout'], def = r && !r.del && r.v && Array.isArray(r.v.companies) && r.v.steps && Array.isArray(r.v.bad) ? r.v : DEFAULT;
    if (!views.has(def)) views.set(def, makeView(def));
    return views.get(def);
  }
  // Rows of one company on the sheet: {label, kind, ...}
  function rowsOf(c) {
    const plain = c.doors.filter(d => !d.own && !d.to), label = c.label || 'In Door', rows = [];
    if (c.recv) rows.push({ label: 'In Reciving Door', kind: 'recv' });
    for (const d of c.doors) if (d.own) rows.push({ label: `${d.own} (${d.d})`, kind: 'door', d: d.d, gray: 1 });
    if (c.inline && plain.length === 1) rows.push({ label: `${label}(${plain[0].d})`, kind: 'door', d: plain[0].d });
    else if (plain.length) rows.push({ label, kind: 'doors', list: plain }, { label: 'Trailer Number', kind: 'nums', list: plain });
    for (const l of c.loads) rows.push({ label: l.name, kind: 'load', load: l.id, gray: l.gray, shade: l.shade, lines: l.lines || 1 });
    if (c.blank) rows.push({ label: '', kind: 'blank', shade: 1 });
    return rows;
  }

  /* ---- Data. A report is a flat map: key -> {t: last change, ...}. Deleted records stay with del:true,
     so two phones, or a phone that was offline, can be merged record by record. ----
     door:<d>  {n, empty, type}              e:<id>  {co, cat, n, site, txt}   loaded trailer
     c:<id>    {k, q, site, n}  a count; one empty trailer with its number n counts 1        x:<id>  {title, n, txt}           note / other
     meta:layout {v} the sheet, when it was changed
     dev:<device> {v, os, at}   who uses the system, taken over by every new shift        name:~ {v}  the report was deleted (what it held has gone:1)
     done:<area> {v}   name:<device> {v}   meta:start {v}   meta:signed {v} printed or sent before it was finished   meta:power {v}   meta:finished {v} */
  const live = items => Object.entries(items).filter(([, r]) => !r.del).map(([key, r]) => ({ key, ...r }));
  const byAge = (a, b) => (a.c || a.t) - (b.c || b.t) || (a.key < b.key ? -1 : 1);
  function merge(into, from) {
    let changed = false;
    for (const [k, r] of Object.entries(from || {}))
      if (!into[k] || r.t > into[k].t) { into[k] = r; changed = true; }
    return changed;
  }
  const entries = items => live(items).filter(r => r.key.startsWith('e:')).sort(byAge);
  const counts = (items, k) => live(items).filter(r => r.key.startsWith('c:') && r.k === k).sort(byAge);
  const total = (items, k) => counts(items, k).reduce((s, r) => s + r.q, 0);
  const emptyNumbers = (items, k) => counts(items, k).filter(r => r.n).map(r => r.n);
  const krogerNumbers = items => [...emptyNumbers(items, 'kempty.multi'), ...emptyNumbers(items, 'kempty.dry')];
  const extras = items => live(items).filter(r => r.key.startsWith('x:')).sort(byAge);
  const carried = items => entries(items).filter(r => CARRY.includes(r.site));
  const val = (items, k) => items[k] && !items[k].del ? items[k].v : undefined;

  const doorRec = (items, d) => { const x = items['door:' + d]; return x && !x.del ? x : null; };
  function loadNumbers(items, co, cat) {
    const c = viewOf(items).company(co), fromDoors = c.doors.filter(d => d.to === cat && cat).map(d => doorRec(items, d.d)).filter(x => x && !x.empty).map(x => x.n);
    return [...fromDoors, ...entries(items).filter(r => r.cat === cat && (r.co === co || (co === 'kroger' && r.co === 'yard'))).map(r => r.n)];
  }
  // What was handwritten in the margin of the paper. Anything recorded for a door, load or company
  // that has since been taken off the sheet is written here too, so no trailer goes missing.
  function marginNotes(items) {
    const V = viewOf(items), hasRow = r => { const c = V.known(r.co); return c && c.loads.some(l => l.id === r.cat) && (r.co !== 'recv' || V.companies.some(x => x.recv)); };
    const gone = {};
    for (const r of live(items)) if (r.key.startsWith('c:') && !/^(out|kempty|kfull)(\.|$)/.test(r.k) && !V.known(r.k)) gone[r.k] = (gone[r.k] || 0) + r.q;
    return [
      ...entries(items).filter(r => !hasRow(r)).map(r => [V.company(r.co).name, r.n, r.cat === 'Other' ? 'Loaded ' + r.txt : r.cat ? 'Loaded ' + r.cat : '']),
      ...live(items).filter(r => r.key.startsWith('door:') && !r.empty && !V.doors[r.key.slice(5)]).map(r => ['Door ' + r.key.slice(5), r.n]),
      ...Object.entries(gone).filter(([, q]) => q).map(([k, q]) => [V.company(k).name, 'Empty: ' + q, emptyNumbers(items, k).join(' ')]),
      ...(V.known('kroger') ? [] : krogerNumbers(items).map(n => ['Kroger Empty', n])),
      ...extras(items).map(r => [r.title, r.n, r.txt]),
    ].map(a => a.filter(Boolean));
  }
  function stamp(ms) {
    const d = new Date(ms), h = d.getHours();
    return `${d.getMonth() + 1}-${d.getDate()}-${String(d.getFullYear()).slice(2)}  ${h % 12 || 12}:${String(d.getMinutes()).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`;
  }

  /* ---- Layout, in points on US Letter ---- */
  const W = 612, H = 792, X0 = 18, LEFT = 84, LABEL = 76, COL = 52, N = 8, X1 = X0 + LEFT, X2 = X1 + LABEL, XR = X2 + COL * N;
  const Y0 = 18, INK = '#0b2560', LINE = '#444', GRAY = '#8f8f8f', SHADE = '#dedede';
  let ctx;
  function width(s, size, bold) {
    if (!root.document) return s.length * size * 0.56;
    ctx = ctx || document.createElement('canvas').getContext('2d');
    ctx.font = `${bold ? 'bold ' : ''}${size}px Arial, Helvetica, sans-serif`;
    return ctx.measureText(s).width;
  }
  function wrap(text, size, max) {
    const out = [];
    for (const para of String(text).split('\n')) {
      let line = '';
      for (let w of para.split(/\s+/)) {
        while (width(w, size, 1) > max) { // one word longer than the column
          let n = w.length - 1;
          while (n > 1 && width(w.slice(0, n), size, 1) > max) n--;
          if (line) { out.push(line); line = ''; }
          out.push(w.slice(0, n)); w = w.slice(n);
        }
        if (line && width(line + ' ' + w, size, 1) > max) { out.push(line); line = w; }
        else line = line ? line + ' ' + w : w;
      }
      if (line) out.push(line);
    }
    return out;
  }

  function layout(report) {
    const items = report.items, V = viewOf(items), page = [], over = []; // over = [heading, text] that did not fit on the sheet
    const SHEET = V.companies.map(c => ({ c, rows: rowsOf(c) }));
    const totalRows = Math.max(2 + SHEET.reduce((s, x) => s + 1 + x.rows.reduce((a, r) => a + (r.lines || 1), 0), 0) + 1, 40);
    const R = (H - 2 * Y0) / totalRows, F = Math.min(1, R / 11.4); // more rows: lower rows and smaller letters, still one page
    const rect = (x, y, w, h, fill, stroke) => page.push(['rect', x, y, w, h, fill, stroke]);
    const line = (x1, y1, x2, y2, w = 0.5, c = LINE) => page.push(['line', x1, y1, x2, y2, w, c]);
    const text = (s, x, y, size, max, o = {}) => {
      s = String(s);
      if (!s) return;
      size *= F;
      while (max && size > 4 && width(s, size, o.b) > max) size -= 0.25;
      page.push(['text', s, x, y + R / 2 + size * 0.36, size, o]);
    };
    const small = (s, x, yy, size, max) => { while (width(s, size, 1) > max && size > 3) size -= 0.2; page.push(['text', s, x, yy, size, { b: 1, c: INK, a: 'm' }]); };
    const ink = (s, x, y, max, size = 9.5) => text(s, x + max / 2, y, size, max - 3, { b: 1, c: INK, a: 'm' });
    const numbers = (list, y, lines, name, from = 0) => { // from: the first column used
      // One number in a cell, then two, then four on two small lines; only beyond that a second page
      const cols = N - from, cells = cols * lines, per = list.length <= cells ? 1 : list.length <= cells * 2 ? 2 : 4;
      let shown = list;
      if (list.length > cells * 4) {
        shown = list.slice(0, cells * 4 - 1).concat('+' + (list.length - cells * 4 + 1) + ' p.2');
        over.push([name, list.join('   ')]);
      }
      shown.forEach((n, i) => {
        const cell = Math.floor(i / per), x = X2 + (from + cell % cols) * COL, yy = y + Math.floor(cell / cols) * R, w = COL / 2, k = i % per;
        if (per === 1) ink(n, x, yy, COL);
        else if (per === 2) ink(n, x + k * w, yy, w, 7);
        else small(n, x + (k % 2 + 0.5) * w, yy + R * (k < 2 ? 0.44 : 0.92), R * 0.5, w - 2);
      });
    };
    const doorText = d => { const r = doorRec(items, d); return r ? (r.empty ? 'Ø' : r.n) : ''; };

    // Heading
    let y = Y0;
    const fin = items['meta:finished'], names = fin && !fin.del && fin.by ? [fin.by] : live(items).filter(r => r.key.startsWith('name:') && r.v).sort(byAge).map(r => r.v); // whoever finished it
    text('Kroger GLRDC Yard Report', X0 + (XR - X0) * 0.56, y, 9, 0, { a: 'm' });
    text('Name', X0 + 3, y, 8);
    text([...new Set(names)].join(', '), X0 + 50, y, 10, 170, { b: 1, c: INK });
    y += R;
    text('Date/Time', X0 + 3, y, 8);
    text(stamp(val(items, 'meta:finished') || val(items, 'meta:signed') || val(items, 'meta:start') || 0) + // when it was finished; before that, when it was printed or sent
       '  ' + (report.id.endsWith('N') ? 'Night' : 'Day'), X0 + 50, y, 9, 170, { b: 1, c: INK });
    line(X0, y, XR, y); 
    y += R;
    const top = y;

    // Right side: the company table
    const krogerEmpty = krogerNumbers(items);
    for (const { c, rows } of SHEET) {
      if (c.shade) rect(X2, y, COL * N, R, SHADE);
      rect(X1, y, LABEL, R, GRAY);
      text(c.head || c.name, X1 + LABEL / 2, y, 8, LABEL - 4, { a: 'm', b: 1, u: 1 });
      if (!c.noCount) {
        const q = total(items, c.id);
        if (q) ink(q, X2, y, COL, 10.5);
        numbers(emptyNumbers(items, c.id), y, 1, (c.head || c.name) + ' – Trailer Number', 1);
      }
      if (c.id === 'kroger') numbers(krogerEmpty, y, 1, 'Kroger Empty – Trailer Number'); // their count is on the left, under Empty/Clean
      line(X1, y, XR, y, 1);
      y += R;
      for (const row of rows) {
        const lines = row.lines || 1;
        if (row.shade) rect(X2, y, COL * N, R * lines, SHADE);
        if (row.gray) rect(X1, y, LABEL, R, GRAY);
        text(row.label, X1 + LABEL / 2, y, 8, LABEL - 4, { a: 'm', b: 1, u: row.gray });
        if (row.kind === 'doors') row.list.forEach((d, i) => text(`Door(${d.d})`, X2 + COL * (i + 0.5), y, 7.5, COL - 3, { a: 'm', b: 1 }));
        if (row.kind === 'nums') row.list.forEach((d, i) => ink(doorText(d.d), X2 + COL * i, y, COL));
        if (row.kind === 'door') { ink(doorText(row.d), X2, y, COL); if (doorText(row.d) && items['door:' + row.d].type) ink(items['door:' + row.d].type, X2 + COL, y, COL, 8); }
        if (row.kind === 'load') numbers(loadNumbers(items, c.id, row.load), y, lines, c.name + ' – ' + row.label);
        if (row.kind === 'recv') numbers(loadNumbers(items, 'recv', ''), y, 1, 'RTI – ' + row.label);
        for (let i = 0; i < lines; i++, y += R) line(X1, y, XR, y);
      }
    }
    const bottom = y;
    line(X1, bottom, XR, bottom, 1);
    for (let i = 0; i <= N; i++) line(X2 + COL * i, top, X2 + COL * i, bottom);
    line(X1, top, X1, bottom, 1);
    line(XR, Y0, XR, bottom); line(X0, Y0, XR, Y0);
    const bad = loadNumbers(items, 'yard', BAD);
    if (bad.length) { // written below the table on the paper, not a printed row
      text('Bad Plastic pallets', X1 + LABEL / 2, bottom, 9, LABEL - 4, { a: 'm', b: 1, c: INK });
      numbers(bad, bottom, 1, 'Bad Plastic pallets');
    }

    // Left side: totals, power outage, reserve. Counted in rows from the top, whatever the companies are
    const Y = n => top + n * R;
    const L = X0 + 3, put = (label, v, yy) => { text(label, L, yy, 8, 40, { b: 1 }); if (v !== '') text(v, X0 + 48, yy, 10.5, 34, { b: 1, c: INK }); line(X0, yy + R, X1, yy + R); };
    const bar = (label, yy) => { rect(X0, yy, LEFT, R, GRAY); text(label, L, yy, 8, LEFT - 6, { b: 1, c: '#fff' }); };
    const group = (title, k, yy) => {
      const m = total(items, k + '.multi'), d = total(items, k + '.dry'), any = counts(items, k + '.multi').length + counts(items, k + '.dry').length;
      bar(title, yy); put('Multi:', any ? m : '', yy + R); put('Dry:', any ? d : '', yy + 2 * R); put('Totlal:', any ? m + d : '', yy + 3 * R);
    };
    group('Salvage Full', 'kfull', Y(0));
    group('Empty/Clean', 'kempty', Y(4));
    bar('Out Career', Y(8));
    put('Empty:', counts(items, 'out').length ? total(items, 'out') : '', Y(9));
    line(X0, Y(11), X1, Y(11));
    bar('**Power Outage', Y(12));
    const fill = (lines, yy, rows, name, all, size = 8.5) => {
      for (let i = 1; i <= rows; i++) line(X0, yy + i * R, X1, yy + i * R);
      const cut = lines.length > rows;
      lines.slice(0, cut ? rows - 1 : rows).forEach((s, i) => text(s, L, yy + i * R, size, LEFT - 6, { b: 1, c: INK }));
      if (cut) { text('… p.2', L, yy + (rows - 1) * R, 8, 0, { b: 1, c: INK }); over.push([name, all]); }
    };
    const power = val(items, 'meta:power') || '';
    let ps = 8.5; while (power && ps > 5 && wrap(power, ps * F, LEFT - 6).length > 4) ps -= 0.5;
    fill(power ? wrap(power, ps * F, LEFT - 6) : [], Y(13), 4, 'Power Outage', power, ps);
    const reserve = loadNumbers(items, 'reserve', '');
    text('reserve trailer count', L, Y(17), 7.5, 64, { b: 1 });
    if (reserve.length) text(reserve.length, X1 - 10, Y(17), 9.5, 14, { b: 1, c: INK, a: 'm' });
    line(X0, Y(17), X1, Y(17), 1); line(X0, Y(18), X1, Y(18));
    const pairs = [], each = Math.min(4, Math.max(1, Math.ceil(reserve.length / 7)));
    for (let i = 0; i < reserve.length; i += each) pairs.push(reserve.slice(i, i + each).join('  '));
    fill(pairs, Y(18), 7, 'Reserve trailers', reserve.join('   '));
    line(X0, Y0, X0, Y(25));

    // Margin notes, each circled as on the paper; many notes are written smaller to stay on the page
    const notes = marginNotes(items), room = H - Y0 - Y(25) - 5;
    let ns = 8, spill = false, ny = Y(25) + 5;
    const lay = () => notes.map(n => n.flatMap(s => wrap(s, ns, LEFT - 12)));
    const high = n => n.length * ns * 1.19 + ns * 0.75;
    while (ns > 5 && lay().reduce((sum, n) => sum + high(n) + 5, 0) > room) ns -= 0.5;
    lay().forEach((ls, k) => {
      const note = notes[k], h = high(ls);
      if (spill || ny + h > H - Y0) { spill = true; over.push([note[0], note.slice(1).join(' – ') || note[0]]); return; }
      page.push(['round', X0, ny, LEFT - 5, h]);
      ls.forEach((s, i) => page.push(['text', s, X0 + (LEFT - 5) / 2, ny + ns * (1.31 + i * 1.19), ns, { b: 1, c: INK, a: 'm' }]));
      ny += h + 5;
    });

    // Whatever did not fit continues on the next page(s)
    const pages = [page];
    let p, py = H;
    const next = () => { p = []; pages.push(p); p.push(['text', 'Kroger GLRDC Yard Report – continued', 36, 48, 13, { b: 1 }], ['text', `${names.join(', ')}   ${report.id.slice(0, 10)}`, 36, 64, 9, {}]); py = 92; };
    for (const [h, body] of over) {
      const ls = wrap(body, 10, W - 72);
      if (py + 14 + 14 > H - 36) next();
      p.push(['text', h, 36, py, 10, { b: 1 }]); py += 14;
      for (const s of ls) { if (py > H - 36) next(); p.push(['text', s, 36, py, 10, { b: 1, c: INK }]); py += 13; }
      py += 8;
    }
    return pages;
  }

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const r2 = n => Math.round(n * 100) / 100;
  function toSVG(report) {
    return layout(report).map(ops => `<svg class="sheet" viewBox="12 12 ${W - 24} ${H - 24}" direction="ltr" font-family="Arial, Helvetica, sans-serif" role="img" aria-label="Kroger GLRDC Yard Report"><rect width="${W}" height="${H}" fill="#fff"/>` + ops.map(o => {
      if (o[0] === 'rect') return `<rect x="${r2(o[1])}" y="${r2(o[2])}" width="${r2(o[3])}" height="${r2(o[4])}" fill="${o[5]}"/>`;
      if (o[0] === 'round') return `<rect x="${r2(o[1])}" y="${r2(o[2])}" width="${r2(o[3])}" height="${r2(o[4])}" rx="9" fill="none" stroke="${INK}"/>`;
      if (o[0] === 'line') return `<line x1="${r2(o[1])}" y1="${r2(o[2])}" x2="${r2(o[3])}" y2="${r2(o[4])}" stroke="${o[6]}" stroke-width="${o[5]}"/>`;
      const s = o[5];
      return `<text x="${r2(o[2])}" y="${r2(o[3])}" font-size="${o[4]}" fill="${s.c || '#111'}"${s.b ? ' font-weight="700"' : ''}${s.a ? ' text-anchor="middle"' : ''}${s.u ? ' text-decoration="underline"' : ''}>${esc(o[1])}</text>`;
    }).join('') + '</svg>').join('');
  }

  // Each page is drawn on a canvas (so any language prints correctly) and wrapped in a small PDF.
  async function toPDF(report) {
    const K = 3.4, jpgs = [];
    for (const ops of layout(report)) {
      const cv = document.createElement('canvas'); cv.width = Math.round(W * K); cv.height = Math.round(H * K);
      const g = cv.getContext('2d'); g.scale(K, K); g.direction = 'ltr';
      g.fillStyle = '#fff'; g.fillRect(0, 0, W, H);
      for (const o of ops) {
        if (o[0] === 'rect') { g.fillStyle = o[5]; g.fillRect(o[1], o[2], o[3], o[4]); }
        else if (o[0] === 'line') { g.strokeStyle = o[6]; g.lineWidth = o[5]; g.beginPath(); g.moveTo(o[1], o[2]); g.lineTo(o[3], o[4]); g.stroke(); }
        else if (o[0] === 'round') {
          const [, x, y, w, h] = o, r = 9; g.strokeStyle = INK; g.lineWidth = 1; g.beginPath(); g.moveTo(x + r, y);
          g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); g.stroke();
        } else {
          const s = o[5]; g.fillStyle = s.c || '#111'; g.font = `${s.b ? 'bold ' : ''}${o[4]}px Arial, Helvetica, sans-serif`; g.textAlign = s.a ? 'center' : 'left';
          g.fillText(o[1], o[2], o[3]);
          if (s.u) { const w = g.measureText(o[1]).width; g.fillRect(o[2] - w / 2, o[3] + 1, w, 0.5); }
        }
      }
      const raw = atob(cv.toDataURL('image/jpeg', 0.88).split(',')[1]); // not toBlob: Chrome can hold that back for several seconds
      jpgs.push({ w: cv.width, h: cv.height, data: Uint8Array.from(raw, ch => ch.charCodeAt(0)) });
    }
    const enc = new TextEncoder(), parts = [], offs = []; let len = 0;
    const add = x => { const b = typeof x === 'string' ? enc.encode(x) : x; parts.push(b); len += b.length; };
    const obj = (n, ...body) => { offs[n] = len; add(`${n} 0 obj\n`); body.forEach(add); add('\nendobj\n'); };
    add('%PDF-1.4\n');
    obj(1, '<</Type/Catalog/Pages 2 0 R>>');
    obj(2, `<</Type/Pages/Count ${jpgs.length}/Kids[${jpgs.map((_, i) => `${3 + i * 3} 0 R`).join(' ')}]>>`);
    jpgs.forEach((j, i) => {
      const n = 3 + i * 3, draw = `q ${W} 0 0 ${H} 0 0 cm /I Do Q`;
      obj(n, `<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${W} ${H}]/Resources<</XObject<</I ${n + 1} 0 R>>>>/Contents ${n + 2} 0 R>>`);
      obj(n + 1, `<</Type/XObject/Subtype/Image/Width ${j.w}/Height ${j.h}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${j.data.length}>>stream\n`, j.data, '\nendstream');
      obj(n + 2, `<</Length ${draw.length}>>stream\n${draw}\nendstream`);
    });
    const start = len, count = 3 + jpgs.length * 3;
    add(`xref\n0 ${count}\n0000000000 65535 f \n` + offs.slice(1).map(o => String(o).padStart(10, '0') + ' 00000 n \n').join(''));
    add(`trailer<</Size ${count}/Root 1 0 R>>\nstartxref\n${start}\n%%EOF`);
    return new Blob(parts, { type: 'application/pdf' });
  }

  /* ---- Printing. A computer prints the page itself, on the whole Letter sheet. An iPhone cuts web pages up as it likes,
     so there the finished PDF is handed to the phone, whose menu has Print. ---- */
  const apple = !!root.document && /^Apple/.test(navigator.vendor), ios = apple && navigator.maxTouchPoints > 1;
  if (root.document) {
    document.documentElement.classList.add(ios ? 'ios' : apple ? 'mac' : 'full');
    if (!apple && !document.getElementById('paper')) document.head.insertAdjacentHTML('beforeend', '<style id="paper">@page{size:letter;margin:0}</style>');
  }

  root.Sheet = { ios, emptyNumbers, DEFAULT, LISTS, BAD, MAX_DOORS, CARRY, viewOf, rowsOf, live, merge, entries, counts, total, extras, carried, val, loadNumbers, marginNotes, stamp, layout, toSVG, toPDF, esc };
})(globalThis);
