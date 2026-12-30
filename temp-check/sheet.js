/* Temp Check: the records, the fuel estimate, and the drawing of the paper report.
   One layout() produces drawing operations; toSVG() shows/prints them and toPDF() saves/emails them. */
(function (root) {
  'use strict';

  /* Trailer types and fuel numbers as first installed. Changes made in Settings are kept in the shift's
     records (meta:setup) and the next shift takes them over. Temperatures in °F, fuel use in liters per hour. */
  // The same program runs two lists: inbound (this folder) and outbound (folder outbound, <html data-app="outbound">).
  const OUT = document.documentElement.dataset.app === 'outbound';
  const DEFAULT = {
    // Outbound types bring their set temperatures, one for each reading; null is a zone that is off. None: a dry trailer
    types: OUT ? [{ name: 'Dry Van – Dry Food', sets: [] }, { name: 'Multi – Freezer', sets: [-15] }, { name: 'Multi – Perishable', sets: [34, 34] }, { name: 'Valley', sets: [-15, null, 34] }]
      : ['Marten', 'Kroger Meat Only', 'Kroger Valley', 'Kroger Multi'],
    fuel: { tank: 190, warm: 1, cold: 2.5, low: 20 }, // tank in liters (about 50 gallons); low = percent that asks for fuel
  };
  const WARM = 34, COLD = -15; // the set temperatures the two fuel rates belong to
  const TIMES = { D: [6, 9, 12, 15], N: [18, 21, 24, 27] }; // start hour of each check, counted from the shift's date

  /* ---- Data. A shift is a flat map: key -> {t: last change, ...}. Deleted records stay with del:true,
     so two phones, or a phone that was offline, can be merged record by record. ----
     outbound: po holds the route number, and a dry trailer has no sets, reads or fuel
     tr:<id>          {type, num, zones, sets[], po, fuel:{pct, at}, gone:{at, r}}   a trailer that is followed; moves on to the next shift
     rd:<check>:<id>  {type, num, zones, sets[], po, reads[], fuel, est, at}         what one check found, as printed
     rj:<id>          {type, num, r}                                                 a rejected trailer
     by:<check> {v}   the name on a check that is not finished        dev:<device> {v, os, at}   who uses the system
     name:~ {v}   the report was deleted (what it held has gone:1)
     done:<check> {v, name}   name:<device> {v}   meta:setup {v} */
  const live = items => Object.entries(items).filter(([, r]) => !r.del).map(([key, r]) => ({ key, ...r }));
  const byAge = (a, b) => (a.c || a.t) - (b.c || b.t) || (a.key < b.key ? -1 : 1);
  const list = (items, prefix) => live(items).filter(r => r.key.startsWith(prefix)).sort(byAge);
  function merge(into, from) {
    let changed = false;
    for (const [k, r] of Object.entries(from || {}))
      if (!into[k] || r.t > into[k].t) { into[k] = r; changed = true; }
    return changed;
  }
  const val = (items, k) => items[k] && !items[k].del ? items[k].v : undefined;
  const setupOf = items => val(items, 'meta:setup') || DEFAULT;
  const active = items => list(items, 'tr:').filter(r => !r.gone);
  const usedRound = (items, r) => !!val(items, 'done:' + r) || list(items, `rd:${r}:`).length > 0;

  /* ---- Fuel: a straight line between the two known rates, and flat beyond them. The coldest zone decides. ---- */
  function burn(sets, f) {
    const on = sets.filter(v => v != null).map(Number), s = on.length ? Math.min(...on) : WARM, x = Math.min(1, Math.max(0, (WARM - s) / (WARM - COLD)));
    return f.warm + (f.cold - f.warm) * x;
  }
  function fuelNow(tr, f, now = Date.now()) { // percent, or null for a trailer without fuel
    if (!tr.fuel) return null;
    const hours = Math.max(0, now - tr.fuel.at) / 36e5;
    return Math.max(0, tr.fuel.pct - hours * burn(tr.sets, f) / f.tank * 100);
  }

  const roundAt = (id, r) => new Date(+id.slice(0, 4), +id.slice(5, 7) - 1, +id.slice(8, 10), TIMES[id.slice(-1)][r]);
  const clock = d => `${d.getHours() % 12 || 12}${d.getMinutes() ? ':' + String(d.getMinutes()).padStart(2, '0') : ''} ${d.getHours() < 12 ? 'AM' : 'PM'}`;
  const roundName = (id, r) => clock(roundAt(id, r));

  /* ---- Layout, in points on US Letter ---- */
  const W = 612, H = 792, X = 36, XR = W - 36, INK = '#0b2560', LINE = '#444', GRAY = '#dedede', FOOT = 128; // FOOT: room for the signatures
  const COLS = [['#', 22], ['Trailer type', 122], ['Trailer #', 78], [OUT ? 'Route #' : 'PO #', 96], ['Set temp', 76], ['Reading', 76], ['Fuel', 70]];
  const deg = v => v == null || v === 'OFF' ? 'OFF' : `${v}°F`;
  const same = sets => OUT && sets.length > 1 && sets.every(v => v === sets[0]); // one set temperature, read more than once
  const mark = (sets, i) => sets.length < 2 ? '' : same(sets) ? `${i + 1}` : `Z${i + 1}`;
  const TITLE = OUT ? 'Temp Check Report – Outbound' : 'Inbound Temp Check Report';
  let ctx;
  function width(s, size, bold) {
    ctx = ctx || document.createElement('canvas').getContext('2d');
    ctx.font = `${bold ? 'bold ' : ''}${size}px Arial, Helvetica, sans-serif`;
    return ctx.measureText(s).width;
  }

  function layout(report, rounds) {
    return rounds.flatMap(r => sheet(report, r));
  }
  function sheet({ id, items }, r) {
    const pages = [], when = roundAt(id, r), rows = list(items, `rd:${r}:`), rejected = list(items, 'rj:').filter(x => x.r <= r), done = items['done:' + r];
    const f = setupOf(items).fuel;
    let page, y;
    const rect = (x, yy, w, h, fill) => page.push(['rect', x, yy, w, h, fill]);
    const line = (x1, y1, x2, y2, w = 0.6) => page.push(['line', x1, y1, x2, y2, w, LINE]);
    const text = (s, x, yy, size, max, o = {}) => {
      s = String(s ?? ''); if (!s) return;
      while (max && size > 5 && width(s, size, o.b) > max) size -= 0.25;
      page.push(['text', s, x, yy, size, o]);
    };
    const field = (label, v, x, max) => { text(label, x, y, 10); const w = width(label, 10) + 5; text(v, x + w, y, 11, max - w, { b: 1, c: INK }); };
    // one name: whoever finished this check, or printed or sent it before that. Older reports have a name for each device
    const names = done && !done.del && done.name ? done.name : val(items, 'by:' + r) || (list(items, 'done:').length || list(items, 'by:').length ? '' : [...new Set(list(items, 'name:').map(n => n.v))].join(', '));
    function newPage() {
      pages.push(page = []); y = 50;
      text(pages.length > 1 ? TITLE + ' (continued)' : TITLE, W / 2, y, 18, 0, { a: 'm', b: 1 });
      y += 30; field('Employee:', names, X, 270);
      field('Date:', `${when.getMonth() + 1}/${when.getDate()}/${when.getFullYear()}`, X + 290, 130);
      field('Shift:', id.endsWith('N') ? 'Night' : 'Day', X + 430, 110);
      y += 18; field('Check time:', roundName(id, r), X, 270);
      if (done && !done.del) field('Finished:', clock(new Date(done.v)), X + 290, 130);
      field('Trailers:', rows.length, X + 430, 110);
      y += 16;
    }
    const bars = (cols, top, bottom) => { let x = X; for (const [, w] of cols) { line(x, top, x, bottom); x += w; } line(x, top, x, bottom); };
    const end = cols => X + cols.reduce((s, c) => s + c[1], 0);
    function headRow(cols) {
      const right = end(cols); let x = X;
      rect(X, y, right - X, 20, GRAY); line(X, y, right, y, 1);
      for (const [label, w] of cols) { text(label, x + w / 2, y + 14, 10, w - 4, { a: 'm', b: 1 }); x += w; }
      line(X, y + 20, right, y + 20, 1); bars(cols, y, y + 20); y += 20;
    }
    function row(cols, cells) { // a cell holds one text, or one line for each zone
      const h = Math.max(22, 6 + 15 * Math.max(...cells.map(c => Array.isArray(c) ? c.length : 1)));
      if (y + h > H - FOOT) { newPage(); headRow(cols); }
      let x = X;
      cells.forEach((c, i) => {
        const ls = [].concat(c), w = cols[i][1], top = y + h / 2 - ls.length * 7.5;
        ls.forEach((s, k) => text(s, x + w / 2, top + k * 15 + 11.5, 11, w - 6, { a: 'm', b: i > 0, c: i > 0 ? INK : undefined }));
        x += w;
      });
      bars(cols, y, y + h); y += h; line(X, y, end(cols), y);
    }
    const temps = (l, sets) => l.length ? l.map((v, i) => `${mark(sets, i) ? mark(sets, i) + ':  ' : ''}${deg(v)}`) : '–';

    newPage(); headRow(COLS);
    rows.forEach((d, i) => row(COLS, [i + 1, d.type, d.num, d.po || '–', same(d.sets) ? deg(d.sets[0]) : temps(d.sets, d.sets), temps(d.reads, d.sets), d.fuel == null ? '–' : `${d.est ? '~' : ''}${Math.round(d.fuel)}%${d.fuel < f.low ? '  LOW' : ''}`]));
    if (!rows.length) { text('No trailers', W / 2, y + 16, 11, 0, { a: 'm' }); y += 24; }
    const notes = [rows.some(d => d.est) && '~ fuel estimated from hourly use', rows.some(d => d.fuel != null && d.fuel < f.low) && 'LOW: trailer needs fuel'].filter(Boolean);
    if (notes.length) { text(notes.join('  ·  '), X, y + 13, 8.5); y += 16; }

    const RC = [COLS[0], ['Trailer type', 200], ['Trailer #', 140]];
    if (y + 26 + 42 > H - FOOT) newPage();
    y += 26; text('Rejected trailers', X, y, 13, 0, { b: 1 }); y += 8;
    if (rejected.length) { headRow(RC); rejected.forEach((d, i) => row(RC, [i + 1, d.type, d.num])); }
    else { text('None', X, y + 10, 11); y += 16; }

    const sy = H - 72;
    [['Employee signature', X], ['Kroger employee signature', W / 2 + 10]].forEach(([label, x]) => {
      line(x, sy, x + 180, sy, 1); line(x + 194, sy, x + 260, sy, 1);
      text(label, x, sy + 13, 10); text('Date', x + 194, sy + 13, 10);
    });
    if (pages.length > 1) pages.forEach((p, i) => p.push(['text', `Page ${i + 1} of ${pages.length}`, W / 2, H - 28, 9, { a: 'm' }]));
    return pages;
  }

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const r2 = n => Math.round(n * 100) / 100;
  const toSVG = (report, rounds) => svgOf(layout(report, rounds)), toPDF = (report, rounds) => pdfOf(layout(report, rounds));
  function svgOf(pages) {
    return pages.map(ops => `<svg class="sheet" viewBox="24 24 ${W - 48} ${H - 48}" direction="ltr" font-family="Arial, Helvetica, sans-serif" role="img" aria-label="${TITLE}"><rect width="${W}" height="${H}" fill="#fff"/>` + ops.map(o => {
      if (o[0] === 'rect') return `<rect x="${r2(o[1])}" y="${r2(o[2])}" width="${r2(o[3])}" height="${r2(o[4])}" fill="${o[5]}"/>`;
      if (o[0] === 'line') return `<line x1="${r2(o[1])}" y1="${r2(o[2])}" x2="${r2(o[3])}" y2="${r2(o[4])}" stroke="${o[6]}" stroke-width="${o[5]}"/>`;
      const s = o[5];
      return `<text x="${r2(o[2])}" y="${r2(o[3])}" font-size="${o[4]}" fill="${s.c || '#111'}"${s.b ? ' font-weight="700"' : ''}${s.a ? ' text-anchor="middle"' : ''}${s.u ? ' text-decoration="underline"' : ''}>${esc(o[1])}</text>`;
    }).join('') + '</svg>').join('');
  }

  // Each page is drawn on a canvas (so any language prints correctly) and wrapped in a small PDF.
  async function pdfOf(pages) {
    const K = 3.4, jpgs = [];
    for (const ops of pages) {
      const cv = document.createElement('canvas'); cv.width = Math.round(W * K); cv.height = Math.round(H * K);
      const g = cv.getContext('2d'); g.scale(K, K); g.direction = 'ltr';
      g.fillStyle = '#fff'; g.fillRect(0, 0, W, H);
      for (const o of ops) {
        if (o[0] === 'rect') { g.fillStyle = o[5]; g.fillRect(o[1], o[2], o[3], o[4]); }
        else if (o[0] === 'line') { g.strokeStyle = o[6]; g.lineWidth = o[5]; g.beginPath(); g.moveTo(o[1], o[2]); g.lineTo(o[3], o[4]); g.stroke(); }
        else if (o[0] === 'round') { g.strokeStyle = INK; g.lineWidth = 1; g.beginPath(); g.roundRect(o[1], o[2], o[3], o[4], 9); g.stroke(); } // on the yard sheet, when the monitor prints a whole day
        else {
          const s = o[5]; g.fillStyle = s.c || '#111'; g.font = `${s.b ? 'bold ' : ''}${o[4]}px Arial, Helvetica, sans-serif`; g.textAlign = s.a ? 'center' : 'left';
          g.fillText(o[1], o[2], o[3]);
          if (s.u) { const w = g.measureText(o[1]).width; g.fillRect(o[2] - w / 2, o[3] + 1, w, 0.5); }
        }
      }
      // Not toBlob: Chrome can hold that back for several seconds
      const raw = atob(cv.toDataURL('image/jpeg', 0.88).split(',')[1]);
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

  root.Sheet = { ios, OUT, DEFAULT, deg, same, mark, live, list, merge, val, setupOf, active, usedRound, burn, fuelNow, roundAt, roundName, layout, toSVG, toPDF, svgOf, pdfOf, width, esc };
})(globalThis);
