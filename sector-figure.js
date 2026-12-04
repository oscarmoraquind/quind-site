/* Ilustraciones isométricas de "Sectores que entendemos" (Retail, Transporte y movilidad, Banca).
   Carga los SVG de assets/sectores/, los inserta en línea y repite su animación de trazo
   cada vez que el sector se vuelve activo (clase "on" en el contenedor). */
(() => {
  const FILES = ['assets/sectores/retail.svg', 'assets/sectores/transporte.svg', 'assets/sectores/banca.svg'];
  const VIEWS = ['78 196 444 296', '130 180 340 290', '130 180 340 290'];
  const CSS = `
@keyframes qsvDraw{0%{stroke-dashoffset:var(--len);opacity:.001}6%{opacity:1}100%{stroke-dashoffset:0;opacity:1}}
@keyframes qsvDrawFill{0%{stroke-dashoffset:var(--len);fill-opacity:0;opacity:.001}6%{opacity:1}72%{stroke-dashoffset:0;fill-opacity:0;opacity:1}100%{stroke-dashoffset:0;fill-opacity:var(--target-fill-op,1);opacity:1}}
@keyframes qsvReveal{0%{opacity:0}100%{opacity:1}}
.qsv{position:relative;width:100%;height:100%}
.qsv svg{display:block;width:100%;height:100%;overflow:visible}
.qsv [data-anim-type="draw"],.qsv [data-anim-type="draw-and-fill"]{stroke-dasharray:var(--len);stroke-dashoffset:var(--len);opacity:0}
.qsv [data-anim-type="draw-and-fill"]{fill-opacity:0}
.qsv [data-anim-type="dash-reveal"]{opacity:0}
.qsv.on [data-anim-type="draw"]{animation:qsvDraw calc(var(--dur) * .7) cubic-bezier(.22,1,.36,1) calc(var(--delay) * .5) forwards}
.qsv.on [data-anim-type="draw-and-fill"]{animation:qsvDrawFill calc(var(--dur) * .7) cubic-bezier(.22,1,.36,1) calc(var(--delay) * .5) forwards}
.qsv.on [data-anim-type="dash-reveal"]{animation:qsvReveal calc(var(--dur) * .7) ease-out calc(var(--delay) * .5) forwards}
@keyframes qsvMarch{to{stroke-dashoffset:-28}}
@keyframes qsvMarchR{to{stroke-dashoffset:28}}
@keyframes qsvFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
@keyframes qsvFloatS{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}
@keyframes qsvSlide{0%,100%{transform:translate(0,0)}50%{transform:translate(-10px,-5.8px)}}
@keyframes qsvRumble{0%,100%{transform:translate(0,0)}25%{transform:translate(.3px,-.8px)}75%{transform:translate(-.3px,.4px)}}
@keyframes qsvPulse{0%{transform:scale(.6);opacity:.9}100%{transform:scale(1.25);opacity:0}}
@keyframes qsvBar{0%,100%{transform:scaleY(1)}50%{transform:scaleY(.82)}}
.qsv g,.qsv [data-loop]{transform-box:fill-box}
@keyframes qsvConv{from{transform:translate(0,0)}to{transform:translate(36.38px,21px)}}
@keyframes qsvConv2{from{transform:translate(0,0)}to{transform:translate(41.57px,24px)}}
@keyframes qsvIn{0%{opacity:0}45%,100%{opacity:1}}
@keyframes qsvOut{0%,55%{opacity:1}100%{opacity:0}}
@keyframes qsvBlink{0%,100%{opacity:1}50%{opacity:.25}}
.qsv.loop #retail-floor-conveyor > line{opacity:1;animation:qsvMarch 1.4s linear infinite}
.qsv.loop #retail-incoming > .iso-dashed-box{animation:qsvConv 1.6s linear infinite}
.qsv.loop #retail-incoming > .iso-dashed-box:nth-child(2){animation:qsvConv 1.6s linear infinite,qsvIn 1.6s linear infinite}
.qsv.loop #retail-incoming > .iso-dashed-box:nth-child(4){animation:qsvConv 1.6s linear infinite,qsvOut 1.6s linear infinite}
.qsv.loop #retail-verified > .ret-item:nth-child(1){animation:qsvConv2 1.83s linear infinite,qsvIn 1.83s linear infinite}
.qsv.loop #retail-verified > .ret-item:nth-child(2){animation:qsvConv2 1.83s linear infinite,qsvOut 1.83s linear infinite}
.qsv.loop #retail-scanner-arch > line:first-child{stroke-dashoffset:0;animation:qsvBlink .8s ease-in-out infinite}
.qsv.loop #transport-lane [stroke-dasharray="7 7"]{opacity:1;animation:qsvMarchR .55s linear infinite}
.qsv.loop #transport-hero-vehicle{animation:qsvRumble .28s linear infinite}
.qsv.loop #transport-beacon [stroke-dasharray="4 4"]{opacity:1;animation:qsvMarch 1.2s linear infinite}
.qsv.loop #transport-containers{animation:qsvFloatS 3.4s ease-in-out infinite}
.qsv .qsv-ping{transform-box:fill-box;transform-origin:50% 50%;opacity:0}
.qsv.loop .qsv-ping{animation:qsvPulse 1.8s ease-out infinite}
.qsv.loop #banking-hero-vault [stroke-dasharray="2 3"]{opacity:1;animation:qsvMarch 1.6s linear infinite}
.qsv.loop #banking-guides [data-anim-type]{opacity:1;animation:qsvMarch 6s linear infinite}
.qsv.loop #banking-hero-chart > .iso-box{transform-origin:50% 100%;animation:qsvBar 2.4s ease-in-out infinite}
.qsv.loop #banking-hero-chart > .iso-box:nth-of-type(2){animation-delay:.3s}
.qsv.loop #banking-hero-chart > .iso-box:nth-of-type(3){animation-delay:.6s}
.qsv.loop #banking-hero-chart > .iso-box:nth-of-type(4){animation-delay:.9s}
.qsv.loop #banking-hero-card{animation:qsvFloat 3s ease-in-out infinite}
.qsv.loop #banking-hero-coins{animation:qsvFloatS 2.8s ease-in-out .5s infinite}
@media (prefers-reduced-motion: reduce){.qsv.loop *{animation:none!important}.qsv [data-anim-type]{animation:none!important;stroke-dashoffset:0!important;opacity:1!important;fill-opacity:var(--target-fill-op,1)!important}}`;
  const cache = {};
  const load = (i) => cache[i] || (cache[i] = fetch(FILES[i]).then(r => r.ok ? r.text() : ''));

  window.QuindSecFig = {
    /* Crea el contenedor de la escena i dentro de host y devuelve un objeto con set(on). */
    crear(host, i) {
      if (!document.getElementById('qsv-css')) {
        const st = document.createElement('style'); st.id = 'qsv-css'; st.textContent = CSS; document.head.appendChild(st);
      }
      const box = document.createElement('div'); box.className = 'qsv'; box.setAttribute('aria-hidden', 'true');
      host.innerHTML = ''; host.appendChild(box);
      let want = false, ready = false, tLoop = 0;
      const api = {
        set(on) {
          want = on;
          if (!ready) return;
          if (on && !box.classList.contains('on')) { void box.offsetWidth; box.classList.add('on'); clearTimeout(tLoop); tLoop = setTimeout(() => box.classList.add('loop'), 2300); }
          if (!on && box.classList.contains('on')) { clearTimeout(tLoop); box.classList.remove('on', 'loop'); }
        }
      };
      load(i).then(txt => {
        if (!txt) return;
        box.innerHTML = txt.replace(/<\?xml[^>]*>/, '').replace(/<style[\s\S]*?<\/style>/, '');
        const svg = box.querySelector('svg');
        if (!svg) return;
        svg.setAttribute('viewBox', VIEWS[i]); svg.removeAttribute('width'); svg.removeAttribute('height');
        svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');
        svg.querySelectorAll('[stroke-width]').forEach(el => { el.setAttribute('stroke-width', (parseFloat(el.getAttribute('stroke-width')) * .42).toFixed(3)); });
        const bc = svg.querySelector('#transport-beacon');
        if (bc) { const ns = 'http://www.w3.org/2000/svg', e = document.createElementNS(ns, 'ellipse'); e.setAttribute('class', 'qsv-ping'); e.setAttribute('cx', '171.83'); e.setAttribute('cy', '352.8'); e.setAttribute('rx', '30'); e.setAttribute('ry', '17.3'); e.setAttribute('fill', 'none'); e.setAttribute('stroke', '#111111'); e.setAttribute('stroke-width', '.4'); bc.insertBefore(e, bc.firstChild); }
        svg.querySelectorAll('[data-anim-type="draw"],[data-anim-type="draw-and-fill"]').forEach(el => {
          let L = 0; try { L = el.getTotalLength(); } catch (e) {}
          el.style.setProperty('--len', Math.ceil(L + 2));
        });
        ready = true; api.set(want);
      });
      return api;
    }
  };
})();
