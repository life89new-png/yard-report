/* Definition of the paper "Kroger GLRDC Yard Report", and its drawing.
   One layout() produces drawing operations; toSVG() shows/prints them and toPDF()
   saves/emails them, so every output is the same sheet.
   Labels keep the spelling of the paper form on purpose. */
(function (root) {
  'use strict';

  // Companies, in sheet order. cats = the kinds of load that have a row on the sheet.
  const COMPANIES = [
    { id: 'city', name: 'City Dash', cats: ['Meat Try'] },
    { id: 'rti', name: 'RTI', cats: ['Milk Cartes'] },
    { id: 'steppy', name: 'Steppy', cats: ['IGPS'] },
    { id: 'jb', name: 'JB Hunt', cats: ['Chep Pallets'] },
    { id: 'rcs', name: 'RCS', cats: ['White Pallet'] },
    { id: 'ven', name: 'Venture / Tran', cats: ['Peco Pallet'] },
    { id: 'glm', name: 'GLM / TMX / Greif', cats: ['RPC'] },
    { id: 'ff', name: 'First Fleet', cats: ['Pyton Totes', 'Chep Pallets'] },
    { id: 'step', name: 'Stepanov', cats: ['Baled Pallet'] },
    { id: 'grief', name: 'Grief', cats: ['Cardboard'] },
    { id: 'kroger', name: 'Kroger Trailers', noEmpty: true, cats: ['Meat Trays', 'RPC', 'Tamarac Milk', 'Milk Carts', 'BREAD Trys',
      'Plastic Pallet', 'Stackers Pallet', 'Chep Pallets', 'Mix Pallet', 'Peco Pallet', 'IGPS Pallet', 'Cardboard',
      'Faciltey Trailer', 'Reclamation', 'Peyton totes'] },
    { id: 'divert', name: 'Divert', cats: ['Clean pins', 'Salvage Loaded'] },
  ];
  const YARD = { id: 'yard', name: 'Yard Trailer', cats: ['Plastic Pallet', 'Bad Plastic pallets', 'Stackers Pallet'] };
  const RESERVE = { id: 'reserve', name: 'Reserve Trailer', cats: [''] };
  const RECV = { id: 'recv', name: 'RTI – Receiving Door', cats: [''] }; // doors 401 to 409; the door itself is not recorded
  // The bad plastic pallet trailers that stay in the yard: always offered, whatever the last shift recorded.
  const BAD_TRAILERS = ['305026', '305027', '301145', '301131', '305022', '303587', '305021', '301133'];
  const company = id => id === 'yard' ? YARD : id === 'reserve' ? RESERVE : id === 'recv' ? RECV : COMPANIES.find(c => c.id === id);

  // Doors and who they belong to.
  const DOORS = {
    31: 'grief', 32: 'step', 33: 'salvage33', 34: 'city', 35: 'bread', 36: 'rcs', 37: 'jb', 38: 'grief', 39: 'divert',
    40: 'ff', 41: 'glm', 42: 'ven', 45: 'steppy',
    328: 'city', 329: 'jb', 330: 'ven', 331: 'rcs', 170: 'rcs', 168: 'jb', 101: 'grief',
    240: 'divert', 431: 'steppy', 432: 'jb', 433: 'rcs', 434: 'ven', 435: 'step', 436: 'grief',
  };
  const doorOwner = d => DOORS[d] === 'salvage33' ? 'Salvage' : DOORS[d] === 'bread' ? 'Kroger – BREAD Trys' : company(DOORS[d]).name;

  // Steps that take a list of trailers instead of one door.
  const LISTS = ['yard', 'recv'];

  // The walk through each area. Areas with steps go in this order; the others show the company list.
  const SITES = [
    { id: 'salvage', name: 'Salvage', steps: [31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 45] },
    { id: 'buckeye', name: 'Buckeye' },
    { id: '300', name: '300 Site', steps: [328, 329, 330, 331, 170, 168, 101] },
    { id: '400', name: '400 Site', steps: [240, 'yard', 'recv', 431, 432, 433, 434, 435, 436] },
    { id: '700', name: '700 Site' },
  ];
  // Trailers recorded here are offered again to the next shift.
  const CARRY = ['buckeye', '700', 'yard', 'reserve'];

  // Sheet rows: [label, kind, argument, options]
  const doors = (label, list) => [[label, 'doors', list], ['Trailer Number', 'nums', list]];
  const SHEET = [
    { co: 'city', head: 'City Dash/Empty', rows: [...doors('In Door', [34, 328]), ['Meat Try', 'load']] },
    { co: 'rti', head: 'RTI/Empty', rows: [['In Reciving Door', 'load', 'recv'], ['Salvage (33)', 'door', 33, { gray: 1 }], ['Milk Cartes', 'load']] },
    { co: 'steppy', head: 'Steppy/Empty', rows: [...doors('In doors', [45, 431]), ['IGPS', 'load']] },
    { co: 'jb', head: 'JB Hunt/Empty', rows: [...doors('In Door', [37, 168, 329, 432]), ['Chep Pallets', 'load', 0, { gray: 1, shade: 1 }], ['', 'blank', 0, { shade: 1 }]] },
    { co: 'rcs', head: 'RCS/Empty', rows: [...doors('In Door', [36, 170, 331, 433]), ['White Pallet', 'load']] },
    { co: 'ven', head: 'Ven/Tran/Empty', shade: 1, rows: [...doors('IN Door', [42, 434, 330]), ['Peco Pallet', 'load']] },
    { co: 'glm', head: 'GLM/TMX/Greif/Empty', shade: 1, rows: [...doors('In Door', [41]), ['RPC', 'load']] },
    { co: 'ff', head: 'First Fleet/Empty', shade: 1, rows: [['IN Door(40)', 'door', 40], ['Pyton Totes', 'load'], ['Chep Pallets', 'load']] },
    { co: 'step', head: 'Stepanov/Empty', shade: 1, rows: [...doors('In Door', [32, 435]), ['Baled Pallet', 'load']] },
    { co: 'grief', head: 'Grief/Empty', rows: [...doors('In Door', [31, 38, 101, 436]), ['Cardboard', 'load', 0, { lines: 2 }]] },
    { co: 'kroger', head: 'Kroger Trailers', noCount: 1, rows: company('kroger').cats.map(c => [c, 'load']) },
    { co: 'divert', head: 'Divert/Empty', shade: 1, rows: [...doors('In Door', [39, 240]), ['Clean pins', 'load'], ['Salvage Loaded', 'load', 0, { shade: 1 }]] },
  ];

  /* ---- Data. A report is a flat map: key -> {t: last change, ...}. Deleted records stay with del:true,
     so two phones, or a phone that was offline, can be merged record by record. ----
     door:<d>  {n, empty, type}              e:<id>  {co, cat, n, site, txt}   loaded trailer
     c:<id>    {k, q, site}   a count        x:<id>  {title, n, txt}           note / other
     done:<area> {v}   name:<device> {v}   meta:start {v}   meta:power {v}   meta:finished {v} */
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
  const extras = items => live(items).filter(r => r.key.startsWith('x:')).sort(byAge);
  const carried = items => entries(items).filter(r => CARRY.includes(r.site));
  const val = (items, k) => items[k] && !items[k].del ? items[k].v : undefined;

  function loadNumbers(items, co, cat) {
    const out = entries(items).filter(r => r.cat === cat && (r.co === co || (co === 'kroger' && r.co === 'yard'))).map(r => r.n);
    const bread = items['door:35'];
    if (co === 'kroger' && cat === 'BREAD Trys' && bread && !bread.del && !bread.empty) out.unshift(bread.n);
    return out;
  }
  // What was handwritten in the margin of the paper.
  function marginNotes(items) {
    return [
      ...entries(items).filter(r => r.cat === 'Other').map(r => [company(r.co).name, r.n, 'Loaded ' + r.txt]),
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
    const items = report.items, page = [], over = []; // over = [heading, text] that did not fit on the sheet
    const totalRows = 2 + SHEET.reduce((s, x) => s + 1 + x.rows.reduce((a, r) => a + ((r[3] || {}).lines || 1), 0), 0) + 1;
    const R = (H - 2 * Y0) / totalRows;
    const rect = (x, y, w, h, fill, stroke) => page.push(['rect', x, y, w, h, fill, stroke]);
    const line = (x1, y1, x2, y2, w = 0.5, c = LINE) => page.push(['line', x1, y1, x2, y2, w, c]);
    const text = (s, x, y, size, max, o = {}) => {
      s = String(s);
      if (!s) return;
      while (max && size > 4 && width(s, size, o.b) > max) size -= 0.25;
      page.push(['text', s, x, y + R / 2 + size * 0.36, size, o]);
    };
    const ink = (s, x, y, max, size = 9.5) => text(s, x + max / 2, y, size, max - 3, { b: 1, c: INK, a: 'm' });
    const numbers = (list, y, lines, name) => {
      const cells = N * lines, per = list.length <= cells ? 1 : 2;
      let shown = list;
      if (list.length > cells * 2) {
        shown = list.slice(0, cells * 2 - 1).concat('+' + (list.length - cells * 2 + 1) + ' p.2');
        over.push([name, list.join('   ')]);
      }
      shown.forEach((n, i) => {
        const w = COL / per, col = i % (N * per), row = Math.floor(i / (N * per));
        ink(n, X2 + col * w, y + row * R, w, per === 1 ? 9.5 : 7);
      });
    };
    const doorText = d => { const r = items['door:' + d]; return r && !r.del ? (r.empty ? 'Ø' : r.n) : ''; };

    // Heading
    let y = Y0;
    const names = live(items).filter(r => r.key.startsWith('name:') && r.v).sort(byAge).map(r => r.v);
    text('Kroger GLRDC Yard Report', X0 + (XR - X0) * 0.56, y, 9, 0, { a: 'm' });
    text('Name', X0 + 3, y, 8);
    text([...new Set(names)].join(', '), X0 + 50, y, 10, 170, { b: 1, c: INK });
    y += R;
    text('Date/Time', X0 + 3, y, 8);
    text(stamp(val(items, 'meta:start') || 0) + '  ' + (report.id.endsWith('N') ? 'Night' : 'Day'), X0 + 50, y, 9, 170, { b: 1, c: INK });
    line(X0, y, XR, y); 
    y += R;
    const top = y, rowY = {};

    // Right side: the company table
    for (const sec of SHEET) {
      rowY[sec.co] = y;
      if (sec.shade) rect(X2, y, COL * N, R, SHADE);
      rect(X1, y, LABEL, R, GRAY);
      text(sec.head, X1 + LABEL / 2, y, 8, LABEL - 4, { a: 'm', b: 1, u: 1 });
      if (!sec.noCount) {
        const q = total(items, sec.co);
        if (q) ink(q, X2, y, COL, 10.5);
      }
      line(X1, y, XR, y, 1);
      y += R;
      for (const [label, kind, arg, o = {}] of sec.rows) {
        const lines = o.lines || 1;
        if (o.shade) rect(X2, y, COL * N, R, SHADE);
        if (o.gray) rect(X1, y, LABEL, R, GRAY);
        text(label, X1 + LABEL / 2, y, 8, LABEL - 4, { a: 'm', b: 1, u: o.gray });
        if (kind === 'doors') arg.forEach((d, i) => text(`Door(${d})`, X2 + COL * (i + 0.5), y, 7.5, COL - 3, { a: 'm', b: 1 }));
        if (kind === 'nums') arg.forEach((d, i) => ink(doorText(d), X2 + COL * i, y, COL));
        if (kind === 'door') { ink(doorText(arg), X2, y, COL); if (doorText(arg) && items['door:' + arg].type) ink(items['door:' + arg].type, X2 + COL, y, COL, 8); }
        if (kind === 'load') numbers(arg ? loadNumbers(items, arg, '') : loadNumbers(items, sec.co, label), y, lines, sec.head.replace('/Empty', '') + ' – ' + label);
        for (let i = 0; i < lines; i++, y += R) line(X1, y, XR, y);
      }
    }
    const bottom = y;
    line(X1, bottom, XR, bottom, 1);
    for (let i = 0; i <= N; i++) line(X2 + COL * i, top, X2 + COL * i, bottom);
    line(X1, top, X1, bottom, 1);
    line(XR, Y0, XR, bottom); line(X0, Y0, XR, Y0);
    const bad = loadNumbers(items, 'yard', 'Bad Plastic pallets');
    if (bad.length) { // written below the table on the paper, not a printed row
      text('Bad Plastic pallets', X1 + LABEL / 2, bottom, 9, LABEL - 4, { a: 'm', b: 1, c: INK });
      numbers(bad, bottom, 1, 'Bad Plastic pallets');
    }

    // Left side: totals, power outage, reserve
    const L = X0 + 3, put = (label, v, yy) => { text(label, L, yy, 8, 40, { b: 1 }); if (v !== '') text(v, X0 + 48, yy, 10.5, 34, { b: 1, c: INK }); line(X0, yy + R, X1, yy + R); };
    const bar = (label, yy) => { rect(X0, yy, LEFT, R, GRAY); text(label, L, yy, 8, LEFT - 6, { b: 1, c: '#fff' }); };
    const group = (title, k, yy) => {
      const m = total(items, k + '.multi'), d = total(items, k + '.dry'), any = counts(items, k + '.multi').length + counts(items, k + '.dry').length;
      bar(title, yy); put('Multi:', any ? m : '', yy + R); put('Dry:', any ? d : '', yy + 2 * R); put('Totlal:', any ? m + d : '', yy + 3 * R);
    };
    group('Salvage Full', 'kfull', rowY.city);
    group('Empty/Clean', 'kempty', rowY.rti);
    bar('Out Career', rowY.steppy);
    put('Empty:', counts(items, 'out').length ? total(items, 'out') : '', rowY.steppy + R);
    line(X0, rowY.steppy + 3 * R, X1, rowY.steppy + 3 * R);
    bar('**Power Outage', rowY.jb);
    const fill = (lines, yy, rows, name, all) => {
      for (let i = 1; i <= rows; i++) line(X0, yy + i * R, X1, yy + i * R);
      const cut = lines.length > rows;
      lines.slice(0, cut ? rows - 1 : rows).forEach((s, i) => text(s, L, yy + i * R, 8.5, LEFT - 6, { b: 1, c: INK }));
      if (cut) { text('… p.2', L, yy + (rows - 1) * R, 8, 0, { b: 1, c: INK }); over.push([name, all]); }
    };
    const power = val(items, 'meta:power') || '';
    fill(power ? wrap(power, 8.5, LEFT - 6) : [], rowY.jb + R, 4, 'Power Outage', power);
    const reserve = loadNumbers(items, 'reserve', '');
    text('reserve trailer count', L, rowY.rcs, 7.5, 64, { b: 1 });
    if (reserve.length) text(reserve.length, X1 - 10, rowY.rcs, 9.5, 14, { b: 1, c: INK, a: 'm' });
    line(X0, rowY.rcs, X1, rowY.rcs, 1); line(X0, rowY.rcs + R, X1, rowY.rcs + R);
    const pairs = [];
    for (let i = 0; i < reserve.length; i += reserve.length > 7 ? 2 : 1) pairs.push(reserve.slice(i, i + (reserve.length > 7 ? 2 : 1)).join('  '));
    fill(pairs, rowY.rcs + R, 7, 'Reserve trailers', reserve.join('   '));
    line(X0, Y0, X0, rowY.glm);

    // Margin notes, each circled as on the paper
    let ny = rowY.glm + 5, spill = false;
    for (const note of marginNotes(items)) {
      const ls = note.flatMap(s => wrap(s, 8, LEFT - 12)), h = ls.length * 9.5 + 6;
      if (spill || ny + h > H - Y0) { spill = true; over.push([note[0], note.slice(1).join(' – ') || note[0]]); continue; }
      page.push(['round', X0, ny, LEFT - 5, h]);
      ls.forEach((s, i) => page.push(['text', s, X0 + (LEFT - 5) / 2, ny + 10.5 + i * 9.5, 8, { b: 1, c: INK, a: 'm' }]));
      ny += h + 5;
    }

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
    return layout(report).map(ops => `<svg class="sheet" viewBox="0 0 ${W} ${H}" direction="ltr" font-family="Arial, Helvetica, sans-serif" role="img" aria-label="Kroger GLRDC Yard Report"><rect width="${W}" height="${H}" fill="#fff"/>` + ops.map(o => {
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
      const blob = await new Promise(ok => cv.toBlob(ok, 'image/jpeg', 0.88));
      jpgs.push({ w: cv.width, h: cv.height, data: new Uint8Array(await blob.arrayBuffer()) });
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

  root.Sheet = { COMPANIES, SITES, LISTS, BAD_TRAILERS, SHEET, DOORS, CARRY, company, doorOwner, live, merge, entries, counts, total, extras, carried, val, loadNumbers, marginNotes, stamp, layout, toSVG, toPDF, esc };
})(globalThis);
