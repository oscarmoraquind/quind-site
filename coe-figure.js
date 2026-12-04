/* Dibujo isométrico de los 4 Centros de Excelencia (portado de aq/coe.js del sitio actual). */
(() => {
  const lim = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const suave = (a, b, x) => { const t = lim((x - a) / (b - a)); return t * t * (3 - 2 * t); };
  const mez = (a, b, t) => a + (b - a) * t;
  const C30 = Math.cos(Math.PI / 6), S30 = .5, R2 = Math.SQRT2, HALF = 120, TH = 12;
  let NOMBRES = ['Calidad', 'Datos e IA', 'DevOps', 'Desarrollo'];
  let cr = 1, sr = 0;
  const setRot = a => { cr = Math.cos(a); sr = Math.sin(a); };
  const P = (x, y, z) => { const xr = x * cr - z * sr, zr = x * sr + z * cr; return [(xr - zr) * C30, (xr + zr) * S30 - y]; };
  const prof = (x, z) => (x * cr - z * sr) + (x * sr + z * cr);
  const f = n => (Math.round(n * 10) / 10).toString();
  const pts = a => a.map(p => f(p[0]) + ',' + f(p[1])).join(' ');
  const L = (a, b, c = 'l') => { const p = P(...a), q = P(...b); return `<line class="${c}" pathLength="1" x1="${f(p[0])}" y1="${f(p[1])}" x2="${f(q[0])}" y2="${f(q[1])}"/>`; };
  const poly = (a, c) => `<polygon class="${c}" pathLength="1" points="${pts(a)}"/>`;
  const pline = (a, c) => `<polyline class="${c}" pathLength="1" points="${pts(a)}"/>`;
  const anillo = (r, y, c = 'h', cx = 0, cz = 0) => { const p = P(cx, y, cz); return `<ellipse class="${c}"${c === 'dash' ? '' : ' pathLength="1"'} cx="${f(p[0])}" cy="${f(p[1])}" rx="${f(r * R2 * C30)}" ry="${f(r * R2 * S30)}"/>`; };
  function caja(cx, cz, hx, hz, y0, y1, rayado = 0) {
    const c = [[cx - hx, cz - hz], [cx + hx, cz - hz], [cx + hx, cz + hz], [cx - hx, cz + hz]];
    let s = '';
    for (let i = 0; i < 4; i++) {
      const a = c[i], b = c[(i + 1) % 4], mx = (a[0] + b[0]) / 2 - cx, mz = (a[1] + b[1]) / 2 - cz;
      const nx = mx * cr - mz * sr, nz = mx * sr + mz * cr;
      if (nx + nz <= 1e-6) continue;
      s += poly([P(a[0], y0, a[1]), P(b[0], y0, b[1]), P(b[0], y1, b[1]), P(a[0], y1, a[1])], nx - nz > 0 ? 'fc' : 'fb');
      if (rayado) {
        const n = Math.floor(Math.hypot(b[0] - a[0], b[1] - a[1]) / rayado);
        for (let k = 1; k < n; k++) { const t = k / n, x = mez(a[0], b[0], t), z = mez(a[1], b[1], t); s += L([x, y0 + 1.5, z], [x, y1 - 1.5, z], 'h'); }
      }
    }
    return s + poly(c.map(p => P(p[0], y1, p[1])), 'fa');
  }
  function cilindro(cx, cz, r, y0, y1, tapa = 'fa') {
    const rx = r * R2 * C30, ry = r * R2 * S30, b = P(cx, y0, cz), t = P(cx, y1, cz);
    let d = `M${f(b[0] - rx)},${f(b[1])}`;
    for (let k = 1; k <= 18; k++) { const a = Math.PI * k / 18; d += `L${f(b[0] - rx * Math.cos(a))},${f(b[1] + ry * Math.sin(a))}`; }
    d += `L${f(t[0] + rx)},${f(t[1])}L${f(t[0] - rx)},${f(t[1])}Z`;
    return `<path class="fb" pathLength="1" d="${d}"/><ellipse class="${tapa}" pathLength="1" cx="${f(t[0])}" cy="${f(t[1])}" rx="${f(rx)}" ry="${f(ry)}"/>`;
  }
  const placa = y => caja(0, 0, HALF, HALF, y, y + TH, 7) +
    poly([[-HALF + 9, -HALF + 9], [HALF - 9, -HALF + 9], [HALF - 9, HALF - 9], [-HALF + 9, HALF - 9]].map(p => P(p[0], y + TH, p[1])), 'h');
  function desarrollo(y) {
    const H = [8, 16, 12, 20, 30, 14, 10, 18, 8], g = 58, m = 21;
    let s = '';
    for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) {
      if (i < 1) s += L([i * g + m, y, j * g], [(i + 1) * g - m, y, j * g], 'h');
      if (j < 1) s += L([i * g, y, j * g + m], [i * g, y, (j + 1) * g - m], 'h');
    }
    const mods = []; let k = 0;
    for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) mods.push({ x: i * g, z: j * g, h: H[k++] });
    mods.sort((a, b) => prof(a.x, a.z) - prof(b.x, b.z));
    for (const d of mods) {
      s += caja(d.x, d.z, m, m, y, y + d.h, 6);
      s += poly([[d.x - m + 6, d.z - m + 6], [d.x + m - 6, d.z - m + 6], [d.x + m - 6, d.z + m - 6], [d.x - m + 6, d.z + m - 6]].map(p => P(p[0], y + d.h, p[1])), 'h');
    }
    return s;
  }
  function datos(y) {
    let s = anillo(100, y, 'dash') + anillo(66, y, 'h');
    const nodos = [];
    for (let k = 0; k < 12; k++) { const a = k / 12 * 2 * Math.PI; nodos.push({ x: Math.cos(a) * 86, z: Math.sin(a) * 86, r: 5, h: 6 }); }
    for (let k = 0; k < 6; k++) { const a = (k + .5) / 6 * 2 * Math.PI; nodos.push({ x: Math.cos(a) * 46, z: Math.sin(a) * 46, r: 6.5, h: 11 }); }
    for (const n of nodos) s += L([n.x, y, n.z], [0, y, 0], 'h');
    nodos.push({ x: 0, z: 0, r: 22, h: 38, nucleo: 1 });
    nodos.sort((a, b) => prof(a.x, a.z) - prof(b.x, b.z));
    for (const n of nodos) {
      s += cilindro(n.x, n.z, n.r, y, y + n.h);
      if (n.nucleo) s += anillo(15, y + n.h, 'h') + anillo(7, y + n.h, 'h') + anillo(22, y + n.h * .55, 'h');
    }
    return s;
  }
  function calidad(y, aguja) {
    let s = anillo(98, y, 'l') + anillo(86, y, 'h') + anillo(54, y, 'h');
    for (let k = 0; k < 72; k++) { const a = k / 72 * 2 * Math.PI, r0 = k % 6 ? 89 : 78; s += L([Math.cos(a) * r0, y, Math.sin(a) * r0], [Math.cos(a) * 95, y, Math.sin(a) * 95], k % 6 ? 'h' : 'l'); }
    s += L([0, y + 4, 0], [Math.cos(aguja) * 76, y + 4, Math.sin(aguja) * 76], 'w');
    s += cilindro(0, 0, 9, y, y + 8);
    s += caja(-96, 96, 15, 15, y, y + 8, 5) + pline([[-103, y + 8, 96], [-97, y + 8, 101], [-87, y + 8, 88]].map(p => P(...p)), 'w');
    return s;
  }
  const estadio = (r, cx = 46) => {
    const p = [];
    for (let k = 0; k <= 20; k++) { const a = -Math.PI / 2 + Math.PI * k / 20; p.push([cx + r * Math.cos(a), r * Math.sin(a)]); }
    for (let k = 0; k <= 20; k++) { const a = Math.PI / 2 + Math.PI * k / 20; p.push([-cx + r * Math.cos(a), r * Math.sin(a)]); }
    return p;
  };
  function devops(y, flujo) {
    let s = poly(estadio(62).map(p => P(p[0], y, p[1])), 'l') + poly(estadio(36).map(p => P(p[0], y, p[1])), 'l') + poly(estadio(49).map(p => P(p[0], y, p[1])), 'dash');
    const c = estadio(49); c.push(c[0]);
    const lon = [0]; for (let k = 1; k < c.length; k++) lon.push(lon[k - 1] + Math.hypot(c[k][0] - c[k - 1][0], c[k][1] - c[k - 1][1]));
    const total = lon[lon.length - 1], en = d => { d = ((d % total) + total) % total; let k = 1; while (lon[k] < d) k++; const t = (d - lon[k - 1]) / (lon[k] - lon[k - 1]); return [mez(c[k - 1][0], c[k][0], t), mez(c[k - 1][1], c[k][1], t), c[k][0] - c[k - 1][0], c[k][1] - c[k - 1][1]]; };
    for (let k = 0; k < 14; k++) {
      const [x, z, tx, tz] = en((k / 14 + flujo) * total), n = Math.hypot(tx, tz) || 1, ux = tx / n, uz = tz / n;
      s += pline([[x - ux * 5 + uz * 5, y, z - uz * 5 - ux * 5], [x, y, z], [x - ux * 5 - uz * 5, y, z - uz * 5 + ux * 5]].map(p => P(...p)), 'l');
    }
    const etapas = [[0, -49], [95, 0], [0, 49], [-95, 0]].sort((a, b) => prof(a[0], a[1]) - prof(b[0], b[1]));
    s += cilindro(46, 0, 14, y, y + 7) + cilindro(-46, 0, 14, y, y + 7);
    const esc = [[-15, -20], [0, -26], [15, -20], [15, 0], [0, 22], [-15, 0]];
    s += poly(esc.map(p => P(p[0], y + .5, p[1])), 'fa') + poly(esc.map(p => P(p[0] * .7, y + .5, p[1] * .7)), 'h');
    s += pline([[-7, y + .5, -1], [-1, y + .5, 6], [9, y + .5, -9]].map(p => P(...p)), 'w');
    for (const [x, z] of etapas) s += caja(x, z, 9, 9, y, y + 14, 4);
    return s;
  }
  const DIBUJOS = { calidad: (y, e) => calidad(y, e ? e.aguja : -.6), datos, devops: (y, e) => devops(y, e ? e.flujo : 0), desarrollo };
  let DETALLE = [DIBUJOS.calidad, DIBUJOS.datos, DIBUJOS.devops, DIBUJOS.desarrollo];

  const CSS = (paper, fa = '#FFFFFF', fb = '#EEEEEC', fc = '#E1E1DE', sh = '.09') => `
.qf *{vector-effect:non-scaling-stroke}
.qf [pathLength]{vector-effect:none;stroke-dasharray:1;stroke-dashoffset:var(--d,0)}
.qf .l,.qf .h,.qf .w,.qf .fa,.qf .fb,.qf .fc{stroke:currentColor;stroke-linejoin:round;stroke-linecap:round}
.qf .l,.qf .fa,.qf .fb,.qf .fc{stroke-width:1.1}
.qf .l,.qf .h,.qf .w{fill:none}
.qf .h{stroke-width:.6;stroke-opacity:.5}
.qf .w{stroke-width:1.7}
.qf .fa{fill:${fa};fill-opacity:var(--fo,1)}
.qf .fb{fill:${fb};fill-opacity:var(--fo,1)}
.qf .fc{fill:${fc};fill-opacity:var(--fo,1)}
.qf .dash{fill:none;stroke:currentColor;stroke-width:.6;stroke-dasharray:2 4;stroke-opacity:calc(.6 * var(--fo,1))}
.qf .axis{fill:none;stroke:currentColor;stroke-width:.6;stroke-dasharray:14 4 2 4;stroke-opacity:calc(.45 * var(--fo,1))}
.qf .sombra{fill:#000;opacity:calc(${sh} * var(--fo,1))}
.qf text{fill:currentColor;font:500 10px 'Geist Mono',ui-monospace,monospace;letter-spacing:.06em;text-transform:uppercase}
.qf .cota text{font-size:9px;fill-opacity:.6}
.qf .call{transition:opacity .4s cubic-bezier(.2,.8,.2,1);opacity:.55;cursor:pointer}
.qf .call.is-hover{opacity:1}
.qf .call.is-hover circle{fill:currentColor}
.qf .call.is-hover .n{fill:${paper}}
.qf .capa{cursor:pointer}
.qf .capa.is-hover{opacity:1 !important}
.qf .call.is-on{opacity:1}
.qf .call circle{fill:${paper};stroke:currentColor;stroke-width:1}
.qf .call.is-on circle{fill:currentColor}
.qf .call.is-on .n{fill:${paper}}
.qf .capa{transition:opacity .5s cubic-bezier(.2,.8,.2,1)}`;

  function crear(host, opts = {}) {
    const paper = opts.paper || '#EFEFED';
    if (opts.names) NOMBRES = opts.names;
    if (opts.order) DETALLE = opts.order.map(k => DIBUJOS[k]);
    host.innerHTML = `<svg class="qf" viewBox="-330 -215 700 455" preserveAspectRatio="xMidYMid meet" style="display:block;width:100%;height:100%;overflow:visible"><style>${CSS(paper, ...(opts.fills || []), opts.shadow)}</style><defs><filter id="qf-sombra" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14"/></filter></defs><ellipse class="sombra" filter="url(#qf-sombra)" cx="0" cy="40" rx="190" ry="44"/><g class="anot"></g>${[0, 1, 2, 3].map(i => `<g class="capa" data-i="${i}"></g>`).join('')}${[0, 1, 2, 3].map(i => `<g class="call" data-i="${i}"></g>`).join('')}</svg>`;
    const svg = host.firstChild;
    const gCapas = [...svg.querySelectorAll('.capa')], gCalls = [...svg.querySelectorAll('.call')], gAnot = svg.querySelector('.anot'), sombra = svg.querySelector('.sombra');
    let ultimo = '';
    const hover = (i) => { gCapas.forEach((g, j) => g.classList.toggle('is-hover', j === i)); gCalls.forEach((g, j) => g.classList.toggle('is-hover', j === i)); };
    [...gCapas, ...gCalls].forEach(g => {
      const i = +g.dataset.i;
      g.addEventListener('mouseenter', () => hover(i));
      g.addEventListener('mouseleave', () => hover(-1));
      g.addEventListener('click', () => opts.onSelect && opts.onSelect(i));
    });
    function dibujar(e) {
      const clave = [e.rot, e.gap, e.pull, e.aguja, e.flujo].map(v => Array.isArray(v) ? v.map(x => x.toFixed(3)).join(',') : v.toFixed(3)).join('|');
      if (clave !== ultimo) {
        ultimo = clave;
        setRot(e.rot);
        const paso = TH + e.gap, base = -1.5 * paso - 10;
        const tira = P(-1, 0, 1), tn = Math.hypot(tira[0], tira[1]);
        for (let i = 0; i < 4; i++) {
          const y = base + i * paso;
          gCapas[i].innerHTML = placa(y) + DETALLE[i](y + TH, e);
          const d = 70 * e.pull[i];
          gCapas[i].setAttribute('transform', `translate(${f(tira[0] / tn * d)},${f(tira[1] / tn * d * .4)})`);
          const esq = [[HALF, -HALF], [HALF, HALF], [-HALF, HALF], [-HALF, -HALF]].map(c => P(c[0], y + TH * .5, c[1])).sort((a, b) => b[0] - a[0])[0];
          const ax = esq[0] + tira[0] / tn * d, ay = esq[1] + tira[1] / tn * d * .4, bx = 236, by = ay - 6;
          gCalls[i].innerHTML = `<polyline class="l" points="${f(ax + 4)},${f(ay)} ${f(ax + 22)},${f(by)} ${bx - 12},${f(by)}"/><circle cx="${f(ax + 2)}" cy="${f(ay)}" r="2.2"/><circle cx="${bx}" cy="${f(by)}" r="11"/><text class="n" x="${bx}" y="${f(by + 3.5)}" text-anchor="middle">${String(i + 1).padStart(2, '0')}</text><text x="${bx + 20}" y="${f(by + 3.5)}">${NOMBRES[i]}</text><rect x="${bx - 14}" y="${f(by - 14)}" width="140" height="28" fill="transparent"/>`;
        }
        const yb = base, yt = base + 3 * paso + TH + 46;
        const a0 = P(-HALF, yb, HALF), a1 = P(HALF, yb, HALF), off = 26;
        const ang = Math.atan2(a1[1] - a0[1], a1[0] - a0[0]) * 180 / Math.PI, nx = -(a1[1] - a0[1]), ny = a1[0] - a0[0], nl = Math.hypot(nx, ny) || 1;
        const ox = nx / nl * off * (ny < 0 ? -1 : 1), oy = ny / nl * off * (ny < 0 ? -1 : 1);
        gAnot.innerHTML = `${L([0, yb - 34, 0], [0, yt, 0], 'axis')}<g class="cota">${pline([[a0[0], a0[1]], [a0[0] + ox * 1.15, a0[1] + oy * 1.15]], 'h')}${pline([[a1[0], a1[1]], [a1[0] + ox * 1.15, a1[1] + oy * 1.15]], 'h')}<line class="h" x1="${f(a0[0] + ox)}" y1="${f(a0[1] + oy)}" x2="${f(a1[0] + ox)}" y2="${f(a1[1] + oy)}"/><text text-anchor="middle" transform="translate(${f((a0[0] + a1[0]) / 2 + ox * 1.45)},${f((a0[1] + a1[1]) / 2 + oy * 1.45)}) rotate(${f(ang)})">4 experiencias · 1 modelo</text></g>`;
      }
      gCapas.forEach((g, i) => { g.style.setProperty('--d', e.dibujo[i].toFixed(3)); g.style.setProperty('--fo', (1 - e.dibujo[i]).toFixed(3)); g.style.opacity = e.op[i].toFixed(3); });
      gAnot.style.setProperty('--fo', (1 - e.dibujo[0]).toFixed(3));
      sombra.style.setProperty('--fo', (1 - e.dibujo[0]).toFixed(3));
      gCalls.forEach((g, i) => { g.classList.toggle('is-on', e.activa === i); g.style.visibility = e.dibujo[3] < .5 ? 'visible' : 'hidden'; });
    }
    /* u: avance en pantallas desde que la escena queda fija; intro/view: duración en pantallas */
    function actualizar(u, intro, view, RM) {
      const A = lim((u - intro) / view, 0, 4);
      const c = u < intro ? 0 : Math.min(4, 1 + Math.floor((u - intro) / view));
      const enVista = c > 0;
      const pull = [0, 1, 2, 3].map(i => RM ? (c === i + 1 ? 1 : 0) : 1 - suave(.3, .62, Math.abs(A - (i + .5))));
      dibujar({
        rot: mez(-.62, -.16, suave(-.1, .7, u)) + .3 * (A / 4),
        gap: mez(4, 40, suave(-.55, .3, A + (u >= intro ? 0 : (u - intro) / view))),
        pull: pull.map(v => enVista ? v : 0),
        aguja: -2.5 + 3.2 * suave(-.2, .9, A),
        flujo: A * .35,
        dibujo: [0, 1, 2, 3].map(i => RM ? 0 : 1 - suave(-.12 + i * .07, .5 + i * .07, u)),
        op: [0, 1, 2, 3].map(i => enVista ? mez(.5, 1, pull[i]) : 1),
        activa: enVista ? c - 1 : -1
      });
    }
    return { actualizar };
  }
  window.QuindCoeFig = { crear };
})();
