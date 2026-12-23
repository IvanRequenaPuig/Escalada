const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], U = 'https://media.kolpusites.com/scree/', src = n => U + n + '.webp';
const G = !!(window.gsap && window.ScrollTrigger), RM = matchMedia('(prefers-reduced-motion:reduce)').matches, A = G && !RM, clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), fmt = n => n.toLocaleString('es-ES');
if (G) gsap.registerPlugin(ScrollTrigger);
$$('[data-a]').forEach(i => i.src = src(i.dataset.a));
const KIT = { merino: src('layer-merino-base-flatlay'), fleece: src('layer-white-fleece-flatlay'), shell: src('layer-orange-hardshell-flatlay'), down: src('layer-black-down-jacket-flatlay') };
/* layers */
[['merino', 'Merino Arista 180', 'Peso/189 g/Fibra/Merino 18,5 micras/Empieza en/El aparcamiento/Olor tras una semana/Apenas', 1180, 'Media cremallera y costuras planas, para que nada roce bajo la mochila.', 95, '#1F3D30', 'Merino Arista 180 sobre papel verde', 'Primera capa Merino Arista 180 vista desde arriba'],
['fleece', 'Forro Polar Circo', 'Peso/312 g/Tejido/Polar reciclado en rejilla/Entra a/Unos 2200 m/Plegado/Como una botella de litro', 2200, 'Pasadedos y dos bolsillos en el pecho que abren con el arnés puesto.', 149, '#1C382B', 'Forro Polar Circo sobre papel verde', 'Forro Polar Circo visto desde arriba'],
['shell', 'Escalada Shell 3L', 'Peso/412 g/Impermeable/28 000 mm/Entra a/Unos 3100 m/Capucha/Cabe sobre el casco', 3100, 'Costuras selladas, ventilación en axilas y bolsillos por encima del arnés.', 389, '#1B3428', 'Escalada Shell 3L naranja sobre papel verde', 'Escalada Shell 3L naranja vista desde arriba'],
['down', 'Plumífero Reunión', 'Peso/498 g/Relleno/Plumón de oca 800 cuin/Entra a/Unos 4000 m/Se pone/Encima de todo', 4000, 'Cremallera de doble sentido, y se guarda en su bolsillo cuando vuelve el sol.', 329, '#17291F', 'Plumífero Reunión sobre papel verde', 'Plumífero Reunión visto desde arriba']].forEach(([k, n, s, alt, line, pr, bg, a1, a2], i) => {
    $('#route').insertAdjacentHTML('beforebegin', `<article class="panel poster${i % 2 ? ' flip' : ''}" aria-labelledby="l${i + 1}" style="--bg:${bg}"><img class="ph-img" src="${KIT[k]}" alt="${a1}" loading="lazy"><dl class="spec">${s.split('/').map((v, j) => j % 2 ? `<dd>${v}</dd>` : `<dt>${v}</dt>`).join('')}</dl><div class="side"><h3 class="big" id="l${i + 1}">${n}</h3><p class="palt" aria-label="Desde ${fmt(alt)} metros"><span data-to="${alt}">${alt}</span><small>m</small></p><div class="buy"><p>${line}</p><div><strong>€${pr}</strong><button type="button" class="btn ghost" data-add="${k}">Añadir a la bolsa</button></div></div></div></article>`);
    $('#pile').insertAdjacentHTML('beforeend', `<figure class="card" style="z-index:${i}"><img src="${KIT[k]}" alt="${a2}"><figcaption><span>${n}</span><b>€${pr}</b></figcaption></figure>`)
});
/* register */
$('#lineup').innerHTML = [['walking-pack', .66, .487, 'shell fleece', '3540', 'Hanna Berg, Aiguille du Tour, <time datetime="2026-07-19">19 de julio</time>. La primera cumbre de mi vida. La chaqueta naranja sale en todas las fotos.', 'Chaqueta sobre el forro', 'Hanna camina con la cuerda al hombro y la chaqueta naranja abierta sobre el forro blanco'],
['down-jacket-helmet', .96, .377, 'down shell', '3842', 'Tom Weber, Arête des Cosmiques, <time datetime="2026-08-14">14 de agosto</time>. Viento brutal en el último largo. Con el plumífero y sonriendo.', 'Plumífero sobre la chaqueta', 'Tom mira la arista, casco y piolet en mano, con el plumífero negro sobre la chaqueta'],
['lacing-boots', .46, .597, 'merino shell', '4248', 'Sofia Ferri, Mont Blanc du Tacul, <time datetime="2026-06-27">27 de junio</time>. Ventisca del collado a la cima y seca por dentro.', 'Merino y chaqueta', 'Sofia sentada en su mochila roja atándose una bota, con la chaqueta a la cintura'],
['thermos', .74, .374, 'merino fleece shell down', '4061', 'Mateo Ruiz, Gran Paradiso, <time datetime="2026-09-02">2 de septiembre</time>. Salí del refugio a las tres y acabé con todo puesto.', 'Las cuatro capas', 'Mateo con termo y arnés, con la capucha del plumífero puesta'],
['trekking-poles', .58, .479, 'shell', '4015', "Daniel Okafor, Dôme des Écrins, <time datetime=\"2026-08-08\">8 de agosto</time>. La capucha cabe sobre el casco. Enorme a quince bajo cero.", 'Chaqueta con capucha', 'Daniel avanza con bastones, con la capucha naranja sobre un casco blanco'],
['coiling-rope', .38, .623, 'fleece merino', '3512', 'Inès Laurent, Petite Aiguille Verte, <time datetime="2026-07-30">30 de julio</time>. Recogí la cuerda sola por primera vez.', 'Forro sobre el merino', 'Inès agachada recogiendo cuerda, con el forro blanco sobre el merino']].map(([f, h, ar, kit, alt, line, w, a]) => `<figure class="climb" style="--h:${h};--ar:${ar}"><div class="fig"><img src="${src('summit-log-climber-' + f)}" alt="${a}" loading="lazy"><span class="kit">${kit.split(' ').map(k => `<img src="${KIT[k]}" alt="" loading="lazy">`).join('')}</span></div><figcaption><p class="big">${alt} m</p><p class="hand">${line}</p><p class="wore">${w}</p></figcaption></figure>`).join('');
const climbs = $$('.climb'), pickC = c => { climbs.forEach(x => x.classList.toggle('is-on', x === c)); $('#lineup').classList.toggle('has-on', !!c) };
climbs.forEach(c => { c.onclick = () => pickC(c); c.onpointerenter = e => e.pointerType === 'mouse' && pickC(c) }); $('#lineup').onpointerleave = e => e.pointerType === 'mouse' && pickC();
/* trips */
$('#range').innerHTML = [[46, 40.8, 'glacier-rope-team', 'Cordada cruzando un glaciar con grietas', '3323', 'Escuela de glaciar', '12 a 14 de junio', '3 días', 'Cuenca de Argentière, para principiantes', 520, 6], [54, 30.4, 'granite-aiguille', 'Aguja de granito al amanecer sobre las nubes', '3540', 'Aiguille du Tour', '3 y 4 de julio', '2 días', 'Vía normal desde la meseta de Trient', 640, 4], [48, 24.5, 'snow-couloir', 'Corredor de nieve empinado entre paredes oscuras', '3710', 'Couloir Chéré', '18 de julio', '1 día', 'Cara norte del Mont Blanc du Tacul', 390, 2], [55, 20, 'snow-ridge-traverse', 'Escalador de naranja en una arista afilada', '3842', 'Arête des Cosmiques', '7 de agosto', '1 día', 'Desde el teleférico de la Aiguille du Midi', 340, 5], [50, 12.4, 'summit-cross-sea-of-clouds', 'Cruz de cumbre sobre un mar de nubes', '4061', 'Gran Paradiso', '21 y 22 de agosto', '2 días', 'Valsavarenche, tu primer cuatromil', 590, 8]].map(([px, t, f, a, alt, n, d, len, w, p, l]) => `<li class="peak" data-top="${t}" style="--px:${px}%;--t:${t}%"><div class="pstage"><div class="shape"><img src="${src('route-' + f)}" alt="${a}" loading="lazy"></div><button type="button" class="hit" aria-pressed="false"><span class="big">${alt} m</span>${n}</button></div><div class="info"><p><strong>${d}</strong>, ${len}</p><p>${w}</p><p class="big">€${p}</p><small>${l} plazas libres</small><button type="button" class="btn" data-add="trip">Reservar plaza</button></div></li>`).join('');
const peaks = $$('.peak'); let up = !A;
const pickP = c => { peaks.forEach(p => { p.classList.toggle('is-on', p === c); p.querySelector('.hit').setAttribute('aria-pressed', p === c); if (up) { const v = { '--t': p.dataset.top - (p === c ? 5 : 0) + '%' }; A ? gsap.to(p, { ...v, duration: .7, overwrite: 'auto' }) : p.style.setProperty('--t', v['--t']) } }); $('#range').classList.toggle('has-on', !!c) };
peaks.forEach(p => { p.querySelector('.hit').onclick = () => pickP(p); p.onpointerenter = e => e.pointerType === 'mouse' && pickP(p) }); $('#range').onpointerleave = () => pickP();
/* bag, form */
let bag = 0, layersOn = 0;
$$('[data-add]').forEach(b => { const t = b.textContent; b.onclick = () => { bag += b.dataset.add === 'stack' ? layersOn : 1; $('#count').textContent = bag; $('#bag').animate([{}, { transform: 'scale(1.12)' }, {}], 450); b.textContent = 'Añadido'; clearTimeout(b.t); b.t = setTimeout(() => b.textContent = t, 1400) } });
$('#news').onsubmit = e => { e.preventDefault(); $('#done').textContent = `Ya estás en la lista. Tu primer parte de ${$('#massif').value} llega el viernes a las siete.`; e.target.reset() };
/* hero */
const P = '180 1040 204 1042 228 1046 252 1043 276 1024 300 1012 324 1004 348 1002 372 1001 396 996 420 978 444 957 468 944 492 935 516 927 540 933 564 933 588 924 612 915 636 910 660 916 684 903 708 895 732 888 756 872 780 865 804 857 828 864 852 871 876 864 900 857 924 850 948 841 972 825 996 802 1020 790 1044 785 1068 796 1092 801 1116 803 1140 793 1164 786 1188 786 1212 777 1236 765 1260 763 1284 760 1308 749 1332 748 1356 747 1380 744 1404 740 1428 735 1452 723 1476 709 1500 696 1524 679 1548 661 1572 664 1596 662 1620 661 1644 654 1668 651 1692 651 1716 633 1740 625 1764 625 1788 633 1812 638 1836 627 1860 624 1884 592 1908 580 1932 554 1956 521 1980 507 2004 486'.split(' ').map(Number), PATH = [];
for (let i = 0; i < P.length; i += 2)PATH.push([P[i], P[i + 1]]);
const stage = $('#stage'), C = $('#climber'), D = a => 'M' + a.map(p => p.join(' ')).join(' L'); $('#trail').setAttribute('d', D(PATH));
let q = 0, s = 1, ox = 0, oy = 0, w = 0, h = 0, level = 0, intro;
function render() {
    const x = 180 + 1824 * q; let i = Math.max(1, PATH.findIndex(p => p[0] >= x)); const [a, b] = [PATH[i - 1], PATH[i]], y = a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]), k = level = clamp((1040 - y) / 554), alt = Math.round(1180 + 3298 * k), t = Math.round(9 - 30 * k), wd = Math.round(8 + 66 * k ** 1.4);
    C.style.left = ox + x * s + 'px'; C.style.top = oy + (y + 4) * s + 'px'; $('#alt').textContent = alt; C.setAttribute('aria-valuenow', alt); C.setAttribute('aria-valuetext', `${fmt(alt)} metros, ${String(t).replace('-', '−')} grados, viento ${wd} kilómetros por hora`);
    $('#air').textContent = (t > 0 ? '+' : t < 0 ? '−' : '') + Math.abs(t) + ' °C'; $('#wnow').textContent = wd + ' km/h'; $('#walked').setAttribute('d', D([...PATH.slice(0, i), [x, y]]));
    $('#cold').style.opacity = k * .26; $('#deep').style.opacity = Math.min(1, k ** .8 * 1.04); $('#mount').style.filter = `saturate(${.74 - .3 * k}) brightness(${.94 - .2 * k}) contrast(1.04)`; $('#salt').textContent = fmt(alt) + ' m';
    const n = [0, 2200, 3100, 4000].filter(v => alt >= v).length; if (n !== layersOn) { layersOn = n; $('#on').textContent = n; $('#total').textContent = '€' + [95, 244, 633, 962][n - 1]; $$('.card').forEach((c, i) => { const on = i < n, o = n - 1 - i, v = on ? { opacity: 1, y: -o * 40, x: [-6, 8, -4, 6][i] * o, rotation: [-3, 2.2, -1.6, 2.8][i], scale: 1 - o * .05 } : { opacity: 0, y: -90, x: 0, rotation: 6, scale: 1 }; if (A) gsap.to(c, { ...v, duration: on ? .55 : .3, ease: on ? 'back.out(1.6)' : 'power2.in', overwrite: true }); else { c.style.opacity = v.opacity; c.style.transform = `translate(${v.x}px,${v.y}px) rotate(${v.rotation}deg) scale(${v.scale})` } }) }
}
const cv = [$('#sky'), $('#snow')], cx = cv.map(c => c.getContext('2d')), R = Math.random;
const stars = Array.from({ length: 680 }, (_, i) => { const t = R(); return { x: i < 260 ? .08 + .9 * t + (R() - .5) * .09 : R(), y: i < 260 ? .04 + .42 * t + (R() - .5) * .1 : R() ** 1.35 * .82, r: R() < .07 ? 1.4 + R() * .9 : .7 + R() * .85, p: R() * 7 } }), flakes = Array.from({ length: 320 }, () => ({ x: R(), y: R(), z: .3 + R() * .7 }));
function draw(T) { const [a, b] = cx; a.clearRect(0, 0, w, h); b.clearRect(0, 0, w, h); stars.forEach((t, i) => { if (i % 3 === 0 && level < .3) return; a.globalAlpha = (.42 + .58 * level) * (RM ? 1 : .72 + .28 * Math.sin(T / 600 + t.p)); a.fillStyle = i % 8 ? '#F7F7F5' : '#FBE6C8'; a.beginPath(); a.arc(t.x * w, t.y * h, t.r, 0, 7); a.fill() }); if (RM) return; const sp = 1.2 + level * 11; b.strokeStyle = '#F7F7F5'; b.lineCap = 'round'; flakes.slice(0, 30 + level * 290 | 0).forEach(f => { f.x = (f.x - sp * f.z / w * 1.6 + 1) % 1; f.y = (f.y + (.6 + level * 2.2) * f.z / h * 1.6) % 1; const l = 1 + sp * f.z * 1.4, x = f.x * w, y = f.y * h; b.globalAlpha = .25 + .6 * f.z; b.lineWidth = 1 + 1.6 * f.z; b.beginPath(); b.moveTo(x, y); b.lineTo(x + l, y - l * .35); b.stroke() }) }
function layout() { w = stage.clientWidth; h = stage.clientHeight; s = Math.max(w / 2560, h / 1440); ox = (w - 2560 * s) * parseFloat(getComputedStyle(stage).getPropertyValue('--px')) / 100; oy = (h - 1440 * s) / 2; Object.assign($('#line').style, { width: 2560 * s + 'px', height: 1440 * s + 'px', transform: `translate(${ox}px,${oy}px)` }); C.style.setProperty('--cw', Math.round(102 * s) + 'px'); Object.assign($('#altNum').style, { fontSize: 600 * s + 'px', left: ox + 1000 * s + 'px', bottom: h - (oy + 795 * s) + 'px', margin: 0 }); const d = Math.min(devicePixelRatio, 2); cv.forEach((c, i) => { c.width = w * d; c.height = h * d; cx[i].setTransform(d, 0, 0, d, 0, 0) }); render(); draw(0) }
const touch = () => { $('#hero').classList.add('touched'); intro && intro.kill() }, set = v => { q = clamp(v); render() }, fromX = e => clamp(((e.clientX - stage.getBoundingClientRect().left - ox) / s - 180) / 1824);
function walk(to, d, delay = 0) { if (!A) { set(to); return } const o = { v: q }; return intro = gsap.to(o, { v: to, duration: d, delay, ease: 'power2.inOut', onUpdate: () => set(o.v), onComplete: () => document.documentElement.dataset.intro = 'done' }) }
let drag = false; C.onpointerdown = e => { drag = true; touch(); C.setPointerCapture(e.pointerId); set(fromX(e)) }; C.onpointermove = e => drag && set(fromX(e)); C.onpointerup = C.onpointercancel = () => drag = false;
stage.onclick = e => { if (!C.contains(e.target)) { touch(); walk(fromX(e), .9) } };
C.onkeydown = e => { const v = { ArrowRight: q + .02, ArrowUp: q + .02, ArrowLeft: q - .02, ArrowDown: q - .02, PageUp: q + .1, PageDown: q - .1, Home: 0, End: 1 }[e.key]; if (v !== undefined) { e.preventDefault(); touch(); set(v) } };
let raf; const loop = t => { draw(t); raf = requestAnimationFrame(loop) };
new IntersectionObserver(([e]) => { cancelAnimationFrame(raf); if (e.isIntersecting && !RM) raf = requestAnimationFrame(loop) }).observe($('#hero'));
addEventListener('resize', layout);
Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 1500))]).then(() => { layout(); if (A) { gsap.from('.copy>*,.read>div,.stack,#altNum', { y: 30, opacity: 0, stagger: .09, duration: 1 }); walk(.36, 2.6, .9) } else document.documentElement.dataset.intro = 'done' });
/* video */
const vid = $('#video'); new IntersectionObserver(([e]) => { if (e.isIntersecting) { vid.preload = 'auto'; vid.play().catch(() => { }) } else vid.pause() }, { rootMargin: '25% 0px' }).observe($('#field-test'));
if (G) {
    ScrollTrigger.create({ trigger: '#hero', start: 'bottom 60px', onEnter: () => $('#nav').classList.add('is-dark'), onLeaveBack: () => $('#nav').classList.remove('is-dark') });
    const mm = gsap.matchMedia();
    mm.add('(min-width:901px) and (prefers-reduced-motion:no-preference)', () => {
        const L = $('#layers'), tr = $('#track'), dist = () => tr.scrollWidth - innerWidth; L.classList.add('is-h');
        const route = () => { const W = tr.scrollWidth, H = innerHeight * .3, S = $('#route'); let d = ''; for (let x = 0; x <= W + 27; x += 28) { const y = H * (.94 - .72 * Math.min(1, x / W) ** 1.15) + H * (Math.sin(.011 * x) * .07 + Math.sin(.037 * x + 1.3) * .035 + Math.sin(.09 * x) * .012); d += (x ? 'L' : 'M') + x + ' ' + clamp(y, 4, H) } S.setAttribute('width', W); S.setAttribute('height', H); $('#rt').setAttribute('d', d); $('#rd').setAttribute('d', d); $('#ground').setAttribute('d', d + `L${W} ${H + 2}L0 ${H + 2}Z`) };
        const move = gsap.to(tr, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: L, pin: true, scrub: .6, end: () => '+=' + dist(), invalidateOnRefresh: true, onRefresh: route, refreshPriority: 3 } });
        gsap.fromTo('#rd', { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: L, start: 'top top', end: () => '+=' + dist(), scrub: .6, refreshPriority: 3 } });
        $$('.poster').forEach(p => {
            const n = p.querySelector('[data-to]'), to = +n.dataset.to, o = { v: to - 900 }, T = (start, end) => ({ trigger: p, containerAnimation: move, start, end, scrub: true });
            gsap.to(o, { v: to, ease: 'none', scrollTrigger: T('left 90%', 'left 20%'), onUpdate: () => n.textContent = Math.round(o.v / 10) * 10 });
            gsap.fromTo(p.querySelector('.ph-img'), { scale: 1.14, rotation: p.matches('.flip') ? 3 : -3 }, { scale: 1, rotation: 0, ease: 'none', scrollTrigger: T('left right', 'left left') });
            gsap.from(p.querySelectorAll('.side>*,.spec'), { y: 40, opacity: 0, stagger: .08, scrollTrigger: { trigger: p, containerAnimation: move, start: 'left 55%', once: true } })
        });
        const B = $('#basecamp'), cl = $('#closed'), DOOR = '1220 22 1400 100 1580 220 1720 380 1820 560 1880 740 1900 900 1890 1040 1870 1150 1840 1182 600 1172 592 1000 600 800 640 640 720 480 840 320 1000 160 1120 70'.split(' ').map(Number);
        const zip = p => {
            const W = B.clientWidth, H = B.clientHeight, k = Math.max(W / 2400, H / 1350), X = x => (W - 2400 * k) / 2 + x * k, Y = y => (H - 1350 * k) / 2 + y * k, t1 = Math.min(1, p / .38), top = 1176 - 1080 * t1, t2 = clamp((p - .38) / .42), e = t2 * t2 * (3 - 2 * t2); let hole = '';
            if (t2 > 0) { for (let i = 0; i < DOOR.length; i += 2)hole += (i ? 'L' : 'M') + X(1220 + (DOOR[i] - 1220) * Math.max(e, .012)) + ' ' + Y(DOOR[i + 1]); hole += 'Z' } else if (t1 > .01) hole = `M${X(1214)} ${Y(1176)}L${X(1218)} ${Y(top)}L${X(1222)} ${Y(top)}L${X(1226)} ${Y(1176)}Z`;
            cl.style.clipPath = hole ? `path(evenodd,"M0 0H${W}V${H}H0Z${hole}")` : ''; cl.style.opacity = p > .8 ? Math.max(0, 1 - (p - .8) / .08) : 1; $('#pull').style.transform = `translate(${X(1220)}px,${Y(t2 > 0 ? 96 : top)}px) translate(-50%,-14%)`; $('#pull').style.opacity = t2 > .2 ? 0 : 1; $('#note').style.opacity = p > .86 ? 1 : 0
        };
        B.classList.add('zip'); ScrollTrigger.create({ trigger: B, start: 'top top', end: '+=140%', pin: true, scrub: .4, refreshPriority: 1, onUpdate: t => zip(t.progress), onRefresh: t => zip(t.progress) }); zip(0);
        return () => { L.classList.remove('is-h'); B.classList.remove('zip'); cl.style.clipPath = ''; $('#note').style.opacity = '' }
    });
    /* storm */
    const ph = $$('.phr'), tw = ph.map(() => []); let cur = 0;
    ph.forEach(p => { const t = p.textContent; p.innerHTML = `<span style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">${t}</span><span aria-hidden="true">${t.split(' ').map(x => `<span class="wd">${[...x].map(c => `<span class="ch">${c}</span>`).join('')}</span>`).join(' ')}</span>` });
    const chars = i => ph[i].querySelectorAll('.ch'); ph.forEach((_, i) => i && gsap.set(chars(i), { opacity: 0 }));
    const show = i => {
        if (i === cur) return; const prev = cur, d = i < prev ? -1 : 1; cur = i; $('#time').textContent = ph[i].dataset.time; tw.forEach(a => { a.forEach(t => t.kill()); a.length = 0 }); ph.forEach((_, j) => j !== i && j !== prev && gsap.set(chars(j), { opacity: 0 }));
        if (RM) { gsap.set(chars(prev), { opacity: 0 }); gsap.set(chars(i), { opacity: 1 }); return }
        const r = gsap.utils.random; tw[prev].push(gsap.to(chars(prev), { x: () => -d * r(160, 460), y: () => r(-70, 40), rotation: () => r(-45, 45), opacity: 0, filter: 'blur(6px)', duration: .7, ease: 'power2.in', stagger: { each: .012, from: d < 0 ? 'end' : 'start' } }));
        tw[i].push(gsap.fromTo(chars(i), { x: d * 80, y: 0, rotation: 0, opacity: 0, scale: 1.3, filter: 'blur(12px)' }, { x: 0, opacity: 1, scale: 1, filter: 'blur(0px)', duration: .9, ease: 'power3.out', delay: .18, stagger: { each: .03, from: 'random' } }))
    };
    const storm = t => { const p = t.progress; $('#wind').textContent = Math.round(74 * p); show(Math.min(4, p * 5 | 0)); const v = String(Math.round((2 + 5 * p) * 2) / 2); $('#edge').getAttribute('scale') !== v && $('#edge').setAttribute('scale', v) };
    mm.add('(min-width:901px)', () => { ScrollTrigger.create({ trigger: '#field-test', start: 'top top', end: '+=240%', pin: true, scrub: true, refreshPriority: 2, onUpdate: storm }) });
    mm.add('(max-width:900px)', () => { ScrollTrigger.create({ trigger: '#field-test', start: 'top 70%', end: 'bottom 30%', onUpdate: storm }) });
    if (A) {
        $$('.fig').forEach((f, i) => gsap.fromTo(f, { x: 50 + i * 22 }, { x: 0, ease: 'none', scrollTrigger: { trigger: '#lineup', start: 'top bottom', end: 'top 25%', scrub: true } }));
        gsap.from('.climb .hand,.wore', { clipPath: 'inset(0 100% 0 0)', duration: .9, stagger: .12, scrollTrigger: { trigger: '#lineup', start: 'top 85%', once: true } });
        peaks.forEach(p => p.style.setProperty('--t', '70%')); gsap.to(peaks, { '--t': (i, p) => p.dataset.top + '%', duration: 1.2, ease: 'power3.out', stagger: .12, onComplete: () => up = true, scrollTrigger: { trigger: '#range', start: 'top 80%', once: true } });
        $$('.intro>*,.head>*,.camp h2,.label').forEach(e => gsap.from(e, { opacity: 0, y: 26, duration: .9, scrollTrigger: { trigger: e, start: 'top 88%', once: true } }))
    }
    ScrollTrigger.sort(); addEventListener('load', () => ScrollTrigger.refresh())
}
if (A && window.Lenis) { const l = new Lenis({ lerp: .11 }); l.on('scroll', ScrollTrigger.update); gsap.ticker.add(t => l.raf(t * 1000)); gsap.ticker.lagSmoothing(0); $$('a[href^="#"]').forEach(a => a.onclick = e => { e.preventDefault(); l.scrollTo(a.getAttribute('href'), { offset: 0 }) }) }

/* nieve que se posa en el boletín */
(() => {
    const F = $('#forecast'), c = $('#drift'), g = c.getContext('2d'); let W, H, top = [], pile = [], fl = [], id, seen = false, ready = false, m = null, T;
    const same = (a, b) => top[a] < H && top[b] < H && Math.abs(top[a] - top[b]) < 5;
    const relax = (a, b) => { for (let n = 0; n < 2; n++)for (let i = Math.max(0, a); i <= Math.min(top.length - 1, b); i++) { if (same(i, i + 1)) { const d = (top[i] - pile[i]) - (top[i + 1] - pile[i + 1]); if (Math.abs(d) > 1.6) { const v = (Math.abs(d) - 1.6) / 2 * Math.sign(d); pile[i] += v; pile[i + 1] -= v } } pile[i] = clamp(pile[i], 0, same(i, i - 1) && same(i, i + 1) ? 15 : 6) } };
    const flake = y => ({ x: R() * W, y, r: .9 + R() * 1.9, vx: 0, vy: .5, ph: R() * 7 });
    function build() {
        W = F.clientWidth; H = F.clientHeight; const d = Math.min(devicePixelRatio, 2), o = F.getBoundingClientRect(); c.width = W * d; c.height = H * d; c.style.width = W + 'px'; c.style.height = H + 'px'; g.setTransform(d, 0, 0, d, 0, 0);
        const k = document.createElement('canvas'); k.width = W; k.height = H; const x = k.getContext('2d', { willReadFrequently: true });
        F.querySelectorAll('h2 span').forEach(l => { const cs = getComputedStyle(l), t = l.firstChild, base = l.querySelector('i').getBoundingClientRect().top - o.top, rg = document.createRange(); x.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;[...t.data].forEach((ch, i) => { if (ch === ' ') return; rg.setStart(t, i); rg.setEnd(t, i + 1); x.fillText(ch, rg.getBoundingClientRect().left - o.left, base) }) });
        F.querySelectorAll('input,select').forEach(e => { const b = e.getBoundingClientRect(); x.fillRect(b.left - o.left, b.bottom - o.top - 1, b.width, 2) });
        const px = x.getImageData(0, 0, W, H).data; top = []; pile = []; for (let i = 0; i * 2 + 1 < W; i++) { let y = 0; while (y < H && px[(y * W + i * 2 + 1) * 4 + 3] <= 110) y++; top[i] = y < H ? y : H + 50; pile[i] = y < H ? (RM ? 7 : 3.5 + R() * 1.8) : 0 }
        relax(0, top.length); relax(0, top.length); fl = RM ? [] : Array.from({ length: Math.round(W / 6) }, () => flake(R() * H)); ready = true; paint()
    }
    function paint() {
        g.clearRect(0, 0, W, H); for (let i = 0; i < top.length; i++) {
            if (!(pile[i] >= .3 && top[i] < H)) continue; let j = i; while (pile[j + 1] >= .3 && same(j, j + 1)) j++;
            [[1.5, 'rgba(23,41,31,.45)'], [0, '#F7F7F5']].forEach(([off, col]) => { g.beginPath(); for (let k = i; k <= j; k++)g.lineTo(k * 2 + 1, top[k] - pile[k] + off); for (let k = j; k >= i; k--)g.lineTo(k * 2 + 1, top[k] + 1.5 + off); g.closePath(); g.fillStyle = col; g.fill() }); i = j
        }
        g.fillStyle = 'rgba(255,255,255,.9)'; fl.forEach(f => { g.beginPath(); g.arc(f.x, f.y, f.r, 0, 7); g.fill() })
    }
    function step(t) {
        const gust = Math.sin(t * .00035) * .35 + Math.sin(t * .0011) * .15;
        fl = fl.filter(f => {
            f.ph += .03; if (m) { const dx = f.x - m.x, dy = f.y - m.y, q = dx * dx + dy * dy; if (q < 16000) { const k = 1 - q / 16000, l = Math.sqrt(q) || 1; f.vx += (m.vx * .06 + dx / l * .9) * k; f.vy += (m.vy * .04 + dy / l * .5) * k } }
            f.vx += (gust + Math.sin(f.ph) * .25 - f.vx) * .04; f.vy += (.38 + f.r * .24 - f.vy) * .03; f.x += f.vx; f.y += f.vy; const i = f.x / 2 | 0;
            if (f.vy > 0 && top[i] < H && f.y >= top[i] - pile[i] && f.y <= top[i] + 3) { pile[i] += f.r * .6; relax(i - 8, i + 8); if (f.puff) return false; Object.assign(f, flake(-5)) }
            if (f.y > H + 5 || f.x < -5 || f.x > W + 5) { if (f.puff) return false; Object.assign(f, flake(-5)) } return true
        });
        if (m) { const v = Math.hypot(m.vx, m.vy); if (v >= 3) for (let i = Math.max(0, (m.x - 46) / 2 | 0); i < Math.min(top.length, (m.x + 46) / 2); i++) { if (Math.abs(top[i] - pile[i] - m.y) > 60) continue; const a = Math.min(pile[i], .18 * v * (1 - Math.abs(i * 2 - m.x) / 46)); if (a > 0) { pile[i] -= a; if (R() < a && fl.length < 900) fl.push({ ...flake(top[i] - pile[i] - 2), x: i * 2, vx: m.vx * .35 + R() - .5, vy: -1.2 - R() * 2, puff: 1 }) } } m.vx *= .88; m.vy *= .88 }
        paint(); id = requestAnimationFrame(step)
    }
    const run = () => { cancelAnimationFrame(id); if (seen && ready && !RM) id = requestAnimationFrame(step) };
    F.onpointermove = e => { const o = F.getBoundingClientRect(), x = e.clientX - o.left, y = e.clientY - o.top; m = { x, y, vx: m ? clamp(x - m.x, -30, 30) : 0, vy: m ? clamp(y - m.y, -30, 30) : 0 } }; F.onpointerleave = F.onpointercancel = () => m = null;
    document.fonts.ready.then(() => { new ResizeObserver(() => { clearTimeout(T); T = setTimeout(() => { build(); run() }, 250) }).observe(F); new IntersectionObserver(([e]) => { seen = e.isIntersecting; run() }, { rootMargin: '120px' }).observe(F) })
})();
