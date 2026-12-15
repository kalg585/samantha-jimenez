(() => {
  const WA = '573042480314';
  const SECC = {
    // Kenny 14/12: «El blindaje ya esta incluido en todos los de novia, igual que en las quinceaneras»
    novias: { nombre: 'Novias', sub: 'Matrimonios', c: '#ECE4D6', tinta: '#1A1214', evento: 'mi matrimonio', blindajeIncluido: 'Todos los paquetes de novia incluyen el <b>blindaje</b>, para que tu maquillaje dure mucho más tiempo.' },
    quince: { nombre: 'Quinceañeros', c: '#A8C6E6', tinta: '#1A1214', evento: 'unos quince años', blindajeIncluido: 'El maquillaje de quinceañera ya incluye el <b>blindaje</b>, para que dure mucho más tiempo.' },
    sociales: { nombre: 'Sociales', c: '#D9B77A', tinta: '#1A1214', evento: 'un evento social' },
    glam: { nombre: 'Social Glam', c: '#D29C9C', tinta: '#1A1214', evento: 'un evento social con mucho glam' },
    cursos: { nombre: 'Cursos', sub: 'Automaquillaje personalizado', c: '#C7B4D8', tinta: '#1A1214', curso: true },
  };
  // Precios (Kenny 14/12). «Soft» no tiene seccion propia: va en Sociales, junto al social.
  const PRECIOS = {
    sociales: [['Maquillaje social', '$130.000'], ['Maquillaje soft', '$140.000']],
    glam: [['Maquillaje Social Glam', '$160.000']],
    quince: [['Maquillaje de quinceañera', '$200.000']],
    // Kenny 14/12: «curso a domicilio esta bien. En el estudio 230»
    cursos: [['Curso a domicilio', '$280.000', 'por persona'], ['Curso en el estudio', '$230.000', 'por persona']],
  };
  // Curso de automaquillaje (texto de Samantha, 14/12). Sin emojis, como el resto del portafolio.
  const CURSO = {
    frase: '¡Aprender a maquillarte nunca había sido tan especial! En Samantha Jiménez Makeup Studio hemos diseñado una experiencia personalizada, sola o con una amiga, donde aprenderás paso a paso a realizar tu propio maquillaje, descubriendo técnicas y secretos para resaltar tu belleza.',
    aprenden: ['Preparación correcta de la piel', 'Aplicación y elección de la base ideal', 'Correcciones e iluminación del rostro',
      'Diseño y definición de cejas', 'Técnicas de sombras y difuminado', 'Delineado y aplicación de pestañas',
      'Aplicación de rubor, contorno e iluminador', 'Labios y sellado del maquillaje'],
    incluye: ['Clase práctica y personalizada', 'Asesoría durante todo el proceso', 'Uso de mis productos profesionales',
      'Técnicas adaptadas a cada rostro', 'Experiencia exclusiva en mi estudio o en la comodidad de tu hogar', 'Obsequio', 'Certificado'],
    // Kenny 14/12: «si se puede sola», domicilio «sujeto a la ubicacion».
    datos: [['Duración', '3 a 4 horas aproximadamente.'], ['Personas', 'Sola o con una amiga.'], ['Domicilio', 'Sujeto a tu ubicación.']],
  };
  const htmlCurso = () => `
        <div class="curso">
          <p class="curso-frase">${CURSO.frase}</p>
          <h2>¿Qué aprenderás?</h2><ul>${CURSO.aprenden.map((x) => `<li>${x}</li>`).join('')}</ul>
          <h2>¿Qué incluye?</h2><ul>${CURSO.incluye.map((x) => `<li>${x}</li>`).join('')}</ul>
          <div class="curso-datos">${CURSO.datos.map(([t, x]) => `<p><b>${t}:</b> ${x}</p>`).join('')}</div>
        </div>`;
  const LOOKS = window.LOOKS || {};
  const DUR = 5000;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const EASE = 'cubic-bezier(.16, 1, .3, 1)';
  const $ = (s, r = document) => r.querySelector(s);
  const ICON = {
    wa: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.47-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35m-5.42 7.4h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89a11.82 11.82 0 0 0-3.48-8.41z"/></svg>',
    atras: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12"/></svg>',
  };
  let blindado = false;
  const waLink = (t) => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
  const conBlindaje = (k) => (blindado && !SECC[k].blindajeIncluido ? ', blindado' : '');
  const msgCurso = 'Hola Samantha, vi tu portafolio (Cursos). Quiero información del curso de automaquillaje personalizado. ¿Qué fechas tienes disponibles?';
  const msgSeccion = (k) => SECC[k].curso ? msgCurso : `Hola Samantha, vi tu portafolio (${nombreLargo(k)}). Quiero cotizar un maquillaje para ${SECC[k].evento}${conBlindaje(k)}. ¿Qué fechas tienes disponibles?`;
  const msgLook = (k, n) => SECC[k].curso ? msgCurso : `Hola Samantha, vi tu portafolio y me gustó el look ${n} de ${nombreLargo(k)}. Quiero cotizarlo para ${SECC[k].evento}${conBlindaje(k)}. ¿Qué fechas tienes disponibles?`;
  const nombreLargo = (k) => SECC[k].nombre + (SECC[k].sub ? ' - ' + SECC[k].sub : '');

  // ---------- paquetes de novia (texto de Samantha, 14/12; Kenny escogio la forma "invitacion de boda") ----------
  const PAQ = [
    { nombre: 'Bridal', valor: '$780.000', tono: 'marfil',
      frase: 'Una experiencia de belleza diseñada para acompañarte en uno de los días más especiales de tu vida.',
      grupos: [{ t: '', items: ['Maquillaje profesional de novia', 'Asesoramiento personalizado para elegir el look perfecto',
        'Prueba de novia y peinado', 'Bata Bride', 'Copa personalizada', 'Champaña', 'Productos de alta calidad y larga duración', 'Blindaje'] }],
      nota: 'Servicio exclusivo en mi estudio.', importante: true },
    { nombre: 'Bridal Experience', valor: '$1.950.000', tono: 'champana',
      frase: 'La novia, su mamá y dos acompañantes, listas juntas en la habitación del hotel.',
      grupos: [{ t: '', items: ['Prueba de maquillaje y peinado de la novia (en mi estudio)', 'Maquillaje profesional para la novia',
        'Peinado profesional para la novia', 'Blindaje del maquillaje de la novia', 'Maquillaje y peinado para la mamá', 'Maquillaje y peinado para dos acompañantes',
        'Bata color champaña para la novia', 'Copa para brindar durante su preparación', 'Habitación de hotel para realizar los servicios',
        'Atención personalizada y acompañamiento durante el proceso de preparación'] }], importante: true },
    { nombre: 'Bridal Luxury Experience', valor: '$3.500.000', tono: 'noche',
      frase: 'Una experiencia exclusiva para una mañana inolvidable.',
      grupos: [
        { t: 'Para la novia', items: ['Maquillaje profesional de larga duración', 'Blindaje', 'Peinado de novia personalizado',
          'Prueba previa de maquillaje y peinado (en mi estudio)', 'Preparación especial de la piel antes del maquillaje',
          'Productos profesionales de alta gama', 'Pestañas postizas', 'Kit de retoque personal para la novia', 'Bata satinada color champaña',
          'Copas para brindar durante su preparación', 'Acompañamiento personalizado durante su arreglo', 'Cámara profesional para fotos y videos del proceso'] },
        { t: 'Para la mamá y las dos acompañantes', items: ['Maquillaje profesional para cada una', 'Peinado profesional para cada una', 'Pestañas postizas'] },
        { t: 'Experiencia Luxury en hotel', items: ['Habitación de hotel para la preparación de la novia, la mamá y las acompañantes',
          'Espacio especial para fotografías durante la preparación', 'Atención de un equipo profesional de maquillaje y peinado',
          'Organización y coordinación de los tiempos de preparación'] }],
      cierre: 'Más que un servicio de belleza, una experiencia diseñada para que la novia disfrute cada instante antes de decir: ¡Sí, acepto!',
      diferencia: 'La diferencia está en los detalles: la experiencia VIP, el kit de retoque, la presentación de la habitación y la atención más personalizada para la novia.', importante: true }];
  const IMPORTANTE = 'Para reservar la fecha se requiere un anticipo del 50%. Una vez hecha la reserva no hay reembolso ni devolución del dinero, aunque se presente algún inconveniente o no puedas realizarte el servicio.';
  const msgPaquete = (p) => `Hola Samantha, vi tu portafolio. Me interesa el paquete de novia ${p.nombre} (${p.valor}). ¿Tienes disponible mi fecha?`;
  const htmlPaquetes = () => `
      <section class="paq" aria-labelledby="paq-titulo">
        <h2 class="paq-titulo" id="paq-titulo">Paquetes de novia</h2>
        ${PAQ.map((p, i) => `
        <article class="invita t-${p.tono}">
          <div class="marco">
            <p class="sobre">Paquete ${['uno', 'dos', 'tres'][i]}</p>
            <h3>${p.nombre}</h3>
            <p class="frase">${p.frase}</p>
            <p class="valor">${p.valor}</p>
            <details><summary><span class="abrir">Abrir invitación</span><span class="cerrar">Cerrar invitación</span></summary>
              ${p.grupos.map((g) => `${g.t ? `<h4>${g.t}</h4>` : ''}<ul class="inc">${g.items.map((x) => `<li>${x}</li>`).join('')}</ul>`).join('')}
              ${p.nota ? `<p class="nota">${p.nota}</p>` : ''}${p.cierre ? `<p class="cierre">${p.cierre}</p>` : ''}
              ${p.diferencia ? `<p class="dif"><b>¿Qué lo hace diferente?</b> ${p.diferencia}</p>` : ''}
              ${p.importante ? `<p class="imp"><b>Importante</b> ${IMPORTANTE}</p>` : ''}
              <a class="reservar" href="${waLink(msgPaquete(p))}" target="_blank" rel="noopener">${ICON.wa}Reservar ${p.nombre}</a>
            </details>
          </div>
        </article>`).join('')}
        <p class="despedida">Será un placer acompañarte y hacerte sentir espectacular en tu gran día.</p>
      </section>`;

  // ---------- vistas ----------
  const VID = window.VIDEOS || {};
  const vistas = { portada: $('#vista-portada'), seccion: $('#vista-seccion'), quiz: $('#vista-quiz'), info: $('#vista-info') };
  let vistaActual = 'portada', secActual = null;
  function mostrar(v) {
    if (v === vistaActual) return;
    for (const k in vistas) if (vistas[k]) vistas[k].hidden = k !== v;
    if (v !== 'seccion' && vistas.seccion) vistas.seccion.querySelectorAll('video').forEach((x) => x.pause());
    vistaActual = v;
    window.scrollTo(0, 0);
  }

  function verSeccion(k) {
    if (secActual === k && vistaActual === 'seccion') return;
    secActual = k;
    const S = SECC[k], L = LOOKS[k] || [];
    const v = vistas.seccion;
    v.className = 'seccion';
    v.style.setProperty('--c', S.c); v.style.setProperty('--tinta', S.tinta);
    v.innerHTML = `
      <header class="cabeza">
        <a class="volver" href="#">${ICON.atras}Inicio</a>
        <h1>${S.nombre}${S.sub ? `<small>${S.sub}</small>` : ''}</h1>
        ${VID[k] ? `<figure class="video-sec"><video src="${VID[k].src}" poster="${VID[k].poster}" muted playsinline loop preload="auto"
          aria-label="${VID[k].alt || 'Video de Samantha Jiménez'}"></video><button class="sonido" type="button" aria-pressed="false">Activar sonido</button></figure>` : ''}
        ${PRECIOS[k] ? `<ul class="precios" aria-label="Precios">${PRECIOS[k].map(([n, p, x]) => `<li><span>${n}</span><b>${p}${x ? `<small>${x}</small>` : ''}</b></li>`).join('')}</ul>` : ''}
        ${S.curso ? htmlCurso() : ''}
        ${L.length > 1 ? `<p>${L.length} looks. Toca una foto para verla completa.</p>` : ''}
        ${S.curso ? '' : `${S.blindajeIncluido ? `<p class="blindaje incluido">${S.blindajeIncluido}</p>` : `<label class="blindaje"><input type="checkbox" ${blindado ? 'checked' : ''}><span>Lo quiero <b>blindado</b>: +$50.000, dura mucho más tiempo</span></label>`}
        <a class="que-es" href="#/blindado">¿Qué es el maquillaje blindado?</a>
`}
        <a class="que-es cita-link" href="#/cita">Antes de tu cita: recomendaciones</a>
      </header>
      ${k === 'novias' ? htmlPaquetes() : ''}
      ${L.length ? `<div class="rejilla">${L.map((x, i) => `<button data-look="${i + 1}" aria-label="Ver ${S.curso ? 'foto' : 'look'} ${i + 1}"${i === L.length - 1 && i > 0 && (L.length - 1) % 2 === 1 ? ' class="ancha"' : ''}><img src="${L.length === 1 ? x.img : x.mini}" alt="${S.curso ? 'Alumna del curso de automaquillaje con su certificado' : `Look ${i + 1} de ${S.nombre}`}" ${i > 3 ? 'loading="lazy"' : ''}></button>`).join('')}</div>`
        : S.curso || VID[k] ? '' : `<p class="vacio">Las fotos de esta sección están en camino.</p>`}
      <a class="barra-wa" target="_blank" rel="noopener">${ICON.wa}${S.curso ? 'Pide información por WhatsApp' : 'Cotiza tu maquillaje por WhatsApp'}</a>`;
    actualizarWa();
    iniciarVideo(v);
  }
  // Kenny 14/12: el video de Novias (y el de Cursos) es lo primero que se reproduce al abrir la seccion. Se intenta con sonido (la
  // persona acaba de tocar la tarjeta y casi todos los navegadores lo permiten); si el navegador no deja, arranca
  // sin sonido y el boton lo activa.
  function iniciarVideo(cont) {
    const vid = $('.video-sec video', cont); if (!vid) return;
    const btn = $('.video-sec .sonido', cont);
    const pintar = () => {
      btn.textContent = vid.paused ? 'Ver el video' : vid.muted ? 'Activar sonido' : 'Silenciar';
      btn.setAttribute('aria-pressed', String(!vid.paused && !vid.muted));
    };
    ['play', 'pause', 'volumechange'].forEach((ev) => vid.addEventListener(ev, pintar));
    const tocar = () => {
      if (vid.paused) { vid.muted = false; vid.play().catch(() => { vid.muted = true; vid.play().catch(() => {}); }); }
      else vid.muted = !vid.muted;
    };
    btn.addEventListener('click', tocar);
    vid.addEventListener('click', tocar);
    vid.muted = false;
    vid.play().catch(() => { vid.muted = true; return vid.play(); }).catch(() => {}).finally(pintar);
  }
  function actualizarWa() {
    if (secActual) { const a = $('.seccion > .barra-wa'); if (a) a.href = waLink(msgSeccion(secActual)); }
    if (vis) vis.wa.href = waLink(msgLook(vis.k, vis.i + 1));
  }
  document.addEventListener('change', (e) => {
    if (e.target.closest('.blindaje')) { blindado = e.target.checked; actualizarWa(); }
  });

  // ---------- entrada a una seccion (el momento animado) ----------
  function entrar(k, el) {
    const ir = () => { location.hash = '#/s/' + k; };
    if (reduce) return ir();
    const S = SECC[k];
    if (document.body.dataset.entrada === 'trazo') {
      const m = el.querySelector('.mancha').getBoundingClientRect();
      const t = document.createElement('div');
      t.className = 'velo-trazo';
      Object.assign(t.style, { left: m.left + 'px', top: m.top + 'px', width: m.width + 'px', height: m.height + 'px', '--c': S.c });
      t.style.setProperty('--c', S.c);
      const flip = el.matches(':nth-child(even)') ? ' scaleX(-1)' : '';
      const v = document.createElement('div'); v.className = 'velo'; v.style.setProperty('--c', S.c); v.style.opacity = 0;
      document.body.append(t, v);
      t.animate([{ transform: 'scale(1)' + flip }, { transform: 'scale(28)' + flip }], { duration: 780, easing: 'cubic-bezier(.7,0,.25,1)', fill: 'forwards' });
      v.animate([{ opacity: 0 }, { opacity: 0, offset: .45 }, { opacity: 1 }], { duration: 780, easing: 'ease-in', fill: 'forwards' })
        .finished.then(() => { t.remove(); ir(); salir(v); });
    } else {
      const p = (el.querySelector('.polvo') || el).getBoundingClientRect();
      const cx = p.left + p.width / 2, cy = p.top + p.height / 2;
      const R = Math.hypot(Math.max(cx, innerWidth - cx), Math.max(cy, innerHeight - cy));
      const v = document.createElement('div'); v.className = 'velo'; v.style.setProperty('--c', S.c);
      document.body.append(v);
      v.animate([{ clipPath: `circle(${Math.min(p.width, p.height) / 2}px at ${cx}px ${cy}px)` }, { clipPath: `circle(${R}px at ${cx}px ${cy}px)` }],
        { duration: 700, easing: 'cubic-bezier(.65,0,.2,1)', fill: 'forwards' })
        .finished.then(() => { ir(); salir(v); });
    }
  }
  function salir(v) {
    requestAnimationFrame(() => v.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 420, easing: EASE, fill: 'forwards' }).finished.then(() => v.remove()));
  }

  // ---------- visor tipo historia ----------
  let vis = null;
  function abrirVisor(k, n) {
    const L = LOOKS[k] || [];
    if (!L.length) return;
    vistas.seccion && vistas.seccion.querySelectorAll('video').forEach((x) => x.pause());
    if (!vis) {
      const el = document.createElement('div');
      el.className = 'visor'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', (SECC[k].curso ? 'Fotos de ' : 'Looks de ') + SECC[k].nombre);
      el.innerHTML = `<div class="fondo-foto"></div><div class="marco"><img alt=""></div>
        <div class="arriba"><div class="barras">${L.map(() => '<i><b></b></i>').join('')}</div>
          <div class="fila"><span></span><button class="cerrar" aria-label="Cerrar">${ICON.x}</button></div></div>
        <p class="pista">Toca dos veces para ver de cerca</p>
        <a class="barra-wa" target="_blank" rel="noopener">${ICON.wa}${SECC[k].curso ? 'Quiero información del curso' : 'Quiero este look'}</a>`;
      el.style.setProperty('--c', SECC[k].c); el.style.setProperty('--tinta', SECC[k].tinta);
      document.body.append(el);
      document.body.style.overflow = 'hidden';
      vis = { el, k, L, i: 0, t0: 0, pausa: false, zoom: false, img: $('.marco img', el), wa: $('.barra-wa', el), raf: 0 };
      gestos(vis);
      $('.cerrar', el).addEventListener('click', cerrarDesdeVisor);
      if (!sessionStorage.getItem('pista')) {
        sessionStorage.setItem('pista', 1);
        const p = $('.pista', el); setTimeout(() => p.classList.add('ver'), 500); setTimeout(() => p.classList.remove('ver'), 3200);
      }
      vis.raf = requestAnimationFrame(tick);
    }
    irA(Math.min(Math.max(n - 1, 0), L.length - 1));
  }
  function irA(i) {
    const V = vis, x = V.L[i];
    V.i = i; V.t0 = performance.now(); V.trans = 0; zoom(false);
    V.img.src = x.img; V.img.alt = SECC[V.k].curso ? 'Alumna del curso de automaquillaje con su certificado' : `Look ${i + 1} de ${SECC[V.k].nombre}`;
    const alta = x.h / x.w >= 1.55;
    V.el.style.setProperty('--ajuste', alta ? 'cover' : 'contain'); V.el.style.setProperty('--pos', alta ? '50% 30%' : '50% 50%');
    $('.fondo-foto', V.el).style.backgroundImage = `url('${x.mini}')`;
    $('.fila span', V.el).textContent = `${SECC[V.k].nombre} · ${i + 1} de ${V.L.length}`;
    V.el.querySelectorAll('.barras b').forEach((b, j) => { b.style.width = j < i ? '100%' : '0'; });
    history.replaceState(null, '', `#/s/${V.k}/${i + 1}`);
    actualizarWa();
    const sig = V.L[i + 1]; if (sig) { const pre = new Image(); pre.src = sig.img; }
  }
  function tick(now) {
    const V = vis; if (!V) return;
    if (V.pausa || V.zoom) V.t0 += now - (V.ult || now);
    V.ult = now;
    const f = Math.min((now - V.t0) / DUR, 1);
    const b = V.el.querySelectorAll('.barras b')[V.i]; if (b) b.style.width = f * 100 + '%';
    if (f >= 1) { if (V.i < V.L.length - 1) irA(V.i + 1); else { cerrarDesdeVisor(); return; } }
    V.raf = requestAnimationFrame(tick);
  }
  function zoom(on, x, y) {
    const V = vis; V.zoom = on; V.el.classList.toggle('zoom', on);
    if (on && x != null) { V.el.style.setProperty('--ox', x + 'px'); V.el.style.setProperty('--oy', y + 'px'); }
  }
  function gestos(V) {
    const m = $('.marco', V.el);
    let d = null, ultimoToque = 0, tSimple = 0;
    m.addEventListener('pointerdown', (e) => {
      d = { x: e.clientX, y: e.clientY, t: performance.now(), ox: parseFloat(V.el.style.getPropertyValue('--ox')) || innerWidth / 2, oy: parseFloat(V.el.style.getPropertyValue('--oy')) || innerHeight / 2, largo: false };
      d.timer = setTimeout(() => { if (d) { d.largo = true; V.pausa = true; } }, 220);
      m.setPointerCapture(e.pointerId);
    });
    m.addEventListener('pointermove', (e) => {
      if (!d) return;
      const dx = e.clientX - d.x, dy = e.clientY - d.y;
      if (Math.hypot(dx, dy) > 10) clearTimeout(d.timer);
      if (V.zoom) { // arrastrar mueve el punto de acercamiento al contrario del dedo
        V.el.style.setProperty('--ox', Math.min(Math.max(d.ox - dx / 1.4, 0), innerWidth) + 'px');
        V.el.style.setProperty('--oy', Math.min(Math.max(d.oy - dy / 1.4, 0), innerHeight) + 'px');
        V.img.style.transition = 'none';
      }
    });
    const fin = (e) => {
      if (!d) return;
      clearTimeout(d.timer); V.img.style.transition = '';
      const dx = e.clientX - d.x, dy = e.clientY - d.y, dt = performance.now() - d.t, largo = d.largo;
      d = null; V.pausa = false;
      if (largo) return;
      if (!V.zoom && dy > 90 && Math.abs(dx) < 80) return cerrarDesdeVisor();
      if (!V.zoom && Math.abs(dx) > 60 && Math.abs(dy) < 60) return dx < 0 ? siguiente() : anterior();
      if (Math.hypot(dx, dy) > 12 || dt > 400) return;
      const now = performance.now();
      if (now - ultimoToque < 300) { clearTimeout(tSimple); ultimoToque = 0; return zoom(!V.zoom, e.clientX, e.clientY); }
      ultimoToque = now;
      const x = e.clientX;
      tSimple = setTimeout(() => { if (V.zoom) return; x < innerWidth / 3 ? anterior() : siguiente(); }, 300);
    };
    m.addEventListener('pointerup', fin);
    m.addEventListener('pointercancel', () => { d = null; V.pausa = false; });
  }
  const siguiente = () => { if (!vis) return; vis.i < vis.L.length - 1 ? irA(vis.i + 1) : cerrarDesdeVisor(); };
  const anterior = () => { if (!vis) return; irA(Math.max(vis.i - 1, 0)); };
  function cerrarVisor() {
    if (!vis) return;
    cancelAnimationFrame(vis.raf); vis.el.remove(); vis = null; document.body.style.overflow = '';
  }
  function cerrarDesdeVisor() {
    const k = vis && vis.k; cerrarVisor();
    if (abiertoAqui) { abiertoAqui = false; history.back(); } else location.replace('#/s/' + k);
  }
  let abiertoAqui = false;
  document.addEventListener('keydown', (e) => {
    if (!vis) return;
    if (e.key === 'ArrowRight') siguiente(); else if (e.key === 'ArrowLeft') anterior(); else if (e.key === 'Escape') cerrarDesdeVisor();
  });

  // ---------- preguntas ----------
  const PREG_TODAS = [
    { q: '¿Para qué es el maquillaje?', o: [['matrimonio', 'Mi matrimonio'], ['quince', 'Unos quince años'], ['otro', 'Un grado, cumpleaños u otro evento']] },
    { q: '¿El evento es de día o de noche?', o: [['dia', 'De día'], ['noche', 'De noche']] },
    { q: '¿Cómo lo quieres?', o: [['natural', 'Natural, que se vea como yo'], ['glam', 'Con más glam']] },
    { q: '¿Lo quieres blindado?', nota: 'Tu maquillaje dura mucho más tiempo, resiste el sudor y la humedad y se transfiere menos. Cuesta $50.000 adicionales.', o: [['si', 'Sí, blindado (+$50.000)'], ['no', 'No, así está bien']] },
  ];
  let resp = [];
  function quiz(paso) {
    const v = vistas.quiz;
    v.className = 'quiz';
    // novias y quinceaneras ya traen el blindaje: la pregunta 4 solo para «otro evento» (Kenny 14/12)
    const PREG = resp[0] && resp[0] !== 'otro' ? PREG_TODAS.slice(0, 3) : PREG_TODAS;
    if (paso < PREG.length) {
      const P = PREG[paso];
      v.innerHTML = `<a class="volver" href="#">${ICON.atras}Inicio</a>
        <div class="progreso" aria-hidden="true">${PREG.map((_, j) => `<i class="${j <= paso ? 'si' : ''}"></i>`).join('')}</div>
        <h2>${P.q}</h2>${P.nota ? `<p class="nota-preg">${P.nota}</p>` : ''}
        <div class="opciones">${P.o.map(([k, t]) => `<button data-r="${k}">${t}</button>`).join('')}</div>
        <p class="paso">Pregunta ${paso + 1}${paso ? ` de ${PREG.length}` : ''}</p>`;  // el total depende de la 1a respuesta
      v.querySelectorAll('[data-r]').forEach((b) => b.addEventListener('click', () => { resp[paso] = b.dataset.r; quiz(paso + 1); }));
      return;
    }
    const [ev, hora, estilo, bl] = resp;
    blindado = bl === 'si';
    const k = ev === 'matrimonio' ? 'novias' : ev === 'quince' ? 'quince' : estilo === 'glam' ? 'glam' : 'sociales';
    const S = SECC[k], L = (LOOKS[k] || []).slice(0, 3);
    const evento = ev === 'matrimonio' ? 'mi matrimonio' : ev === 'quince' ? 'unos quince años' : 'un grado, cumpleaños u otro evento';
    const msg = `Hola Samantha, vi tu portafolio. Busco maquillaje para ${evento}, de ${hora === 'dia' ? 'día' : 'noche'}, ${estilo === 'glam' ? 'con más glam' : 'natural'}${blindado ? ' y blindado' : ''}. ¿Qué fechas tienes disponibles?`;
    v.style.setProperty('--c', S.c); v.style.setProperty('--tinta', S.tinta);
    v.innerHTML = `<a class="volver" href="#">${ICON.atras}Inicio</a>
      <h2 class="res-titulo">Tu sección es ${S.nombre}${S.sub ? ' - ' + S.sub : ''}</h2>
      <div class="resultado">
        ${L.length ? `<div class="mini">${L.map((x, i) => `<a href="#/s/${k}/${i + 1}"><img src="${x.mini}" alt="Look ${i + 1} de ${S.nombre}"></a>`).join('')}</div>` : ''}
        ${PRECIOS[k] ? `<ul class="precios-res">${PRECIOS[k].map(([n, p]) => `<li><span>${n}</span><b>${p}</b></li>`).join('')}</ul>` : ''}
        ${k === 'novias' ? '<p class="nota-res">Mira los tres paquetes de novia con su precio. Todos incluyen el blindaje.</p>' : ''}
        ${k === 'quince' ? '<p class="nota-res">El blindaje ya va incluido.</p>' : ''}
        <a class="ver-looks" href="#/s/${k}">${k === 'novias' ? 'Ver paquetes y video de Novias' : `Ver todos los looks de ${S.nombre}`}</a>
        <p class="mensaje">Este es el mensaje que le llega a Samantha:<br><span>«${msg}»</span></p>
        <a class="barra-wa" href="${waLink(msg)}" target="_blank" rel="noopener">${ICON.wa}Enviar por WhatsApp</a>
      </div>`;
  }

  // ---------- maquillaje blindado (texto de Samantha, 14/12) ----------
  const BENEF = [
    ['Mayor duración', 'Ayuda a conservar el maquillaje durante largas jornadas.'],
    ['Resistencia al sudor y la humedad', 'Ideal para climas cálidos y eventos al aire libre.'],
    ['Mayor fijación', 'Permite que los productos se adhieran mejor a la piel.'],
    ['Menor transferencia', 'Ayuda a reducir las manchas al tocar o rozar el rostro.'],
    ['Acabado más duradero', 'Conserva la apariencia del maquillaje por más tiempo.'],
    ['Mayor seguridad', 'Es una excelente alternativa para novias, quinceañeras, invitadas y mujeres que desean lucir impecables durante todo su evento.'],
  ];
  const OCAS = ['Maquillajes de novia', 'Eventos de larga duración', 'Sesiones fotográficas', 'Graduaciones y quinceañeros', 'Eventos en lugares de clima cálido y húmedo'];
  function verBlindado() {
    const v = vistas.info; if (!v) return;
    v.className = 'info';
    const msg = 'Hola Samantha, vi tu portafolio. Quiero cotizar un maquillaje blindado. ¿Qué fechas tienes disponibles?';
    v.innerHTML = `<a class="volver" href="#" data-atras>${ICON.atras}Volver</a>
      <h1>Maquillaje blindado</h1>
      <p class="bajada">Se puede hacer en cualquier look por $50.000 adicionales, para que tu maquillaje dure mucho más tiempo. En novias y quinceañeras ya va incluido.</p>
      <h2>¿Qué beneficios tiene?</h2>
      <dl class="beneficios">${BENEF.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl>
      <h2>¿En qué ocasiones se recomienda?</h2>
      <ul class="ocasiones">${OCAS.map((o) => `<li>${o}</li>`).join('')}</ul>
      <p class="detalle"><b>Un detalle importante como maquilladora:</b> el maquillaje blindado no significa que el rostro quede completamente impermeable o que nunca necesite retoques. Su resultado depende de la preparación de la piel, los productos utilizados, la técnica de aplicación y el tipo de piel.</p>
      <a class="barra-wa" href="${waLink(msg)}" target="_blank" rel="noopener">${ICON.wa}Cotiza tu maquillaje blindado</a>`;
  }

  // ---------- antes de tu cita (texto de Samantha, 14/12; solo se corrigieron ortografia y puntuacion) ----------
  // Kenny 14/12: «esas recomendaciones son en general» -> enlace en todas las secciones (Cursos incluido) y en la portada.
  const CITA_LISTA = [
    ['Rostro limpio', 'Llega a la cita con tu rostro limpio, sin maquillaje.'],
    ['Cejas y bozo', 'Es importante llegar con las cejas y el bozo depilados. Si no te depilas, ¡está bien! Puedes asistir así, no hay problema alguno. Pero si ya lo empezaste a hacer, es mejor que lo hagas un día antes de la cita y no el mismo día, porque la piel de esas zonas estará sensible y la aplicación de productos puede irritarla.'],
    ['Sin acompañantes', 'Es importante no traer acompañantes.'],
  ];
  const CITA_REGLAS = [
    ['Llega 5 o 10 minutos antes', 'Si te retrasas 5 minutos de tu hora pactada, tu cita se cancela inmediatamente.'],
    ['Anticipo del 50%', 'Para apartar tu cupo se abona el 50% por transferencia. Si ocurre una situación que te impida llegar a la cita, o si la pierdes por llegar tarde, el valor abonado no se reembolsa. Esta es nuestra política.'],
  ];
  // Kenny 14/12: «Los domicilios solo se hacen por 3 personas minimo» «a excepcion de los curso»
  const CITA_DOMICILIO = [
    ['Mínimo 3 personas', 'El maquillaje a domicilio se hace para grupos de 3 personas o más. Los cursos son la excepción: el curso a domicilio lo puedes tomar sola o con una amiga.'],
  ];
  function verCita() {
    const v = vistas.info; if (!v) return;
    v.className = 'info';
    const msg = 'Hola Samantha, vi tu portafolio y leí las recomendaciones. Quiero reservar una cita. ¿Qué fechas tienes disponibles?';
    v.innerHTML = `<a class="volver" href="#" data-atras>${ICON.atras}Volver</a>
      <h1>Antes de tu cita</h1>
      <p class="bajada">Recomendaciones y políticas para todos los servicios.</p>
      <h2>Para llegar lista</h2>
      <dl class="beneficios">${CITA_LISTA.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl>
      <h2>Puntualidad y reserva</h2>
      <dl class="beneficios">${CITA_REGLAS.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl>
      <h2>Servicio a domicilio</h2>
      <dl class="beneficios">${CITA_DOMICILIO.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl>
      <a class="barra-wa" href="${waLink(msg)}" target="_blank" rel="noopener">${ICON.wa}Reserva tu cita por WhatsApp</a>`;
  }

  // ---------- contador de visitas (Kenny 15/12: «dale hagamoslo») ----------
  // abacus.jasoncameron.dev: contador gratis sin cuenta, sin cookies ni datos de la persona; solo suma 1.
  // Cuenta: visitas (1 por sesion), cada seccion abierta (1 por sesion) y cada toque en un boton de WhatsApp.
  // Solo en la pagina publicada (no en las pruebas locales). Leerlo: tools/visitas.py
  const CONTAR = /github\.io$/.test(location.hostname);
  const contar = (clave, unaVez) => {
    if (!CONTAR) return;
    try { if (unaVez) { if (sessionStorage.getItem('c_' + clave)) return; sessionStorage.setItem('c_' + clave, '1'); } } catch (_) {}
    fetch('https://abacus.jasoncameron.dev/hit/sjmakeup-portafolio/' + clave, { mode: 'cors', keepalive: true }).catch(() => {});
  };
  contar('visitas', true);
  document.addEventListener('click', (e) => { const a = e.target.closest('a[href*="wa.me"]'); if (a) contar('whatsapp'); }, true);
  window.addEventListener('hashchange', () => { const m = location.hash.match(/^#\/s\/(\w+)/); if (m) contar('seccion-' + m[1], true); });
  { const m = location.hash.match(/^#\/s\/(\w+)/); if (m) contar('seccion-' + m[1], true); }

  // ---------- opiniones: carrusel que rueda solo y se puede deslizar (Kenny 14/12) ----------
  (function carruselOpiniones() {
    const fila = document.querySelector('.op-fila'); if (!fila) return;
    const slides = [...fila.children], puntos = document.querySelector('.op-puntos');
    if (puntos) puntos.innerHTML = slides.map((_, i) => `<button type="button" aria-label="Ver opinión ${i + 1} de ${slides.length}"></button>`).join('');
    const bots = puntos ? [...puntos.children] : [];
    const pos = (i) => slides[i].offsetLeft - slides[0].offsetLeft;
    let actual = 0, pausa = 0, visible = false;
    const ir = (i) => { actual = (i + slides.length) % slides.length; fila.scrollTo({ left: pos(actual), behavior: 'smooth' }); };
    const marcar = () => {
      let mejor = 0;
      slides.forEach((_, i) => { if (Math.abs(pos(i) - fila.scrollLeft) < Math.abs(pos(mejor) - fila.scrollLeft)) mejor = i; });
      actual = mejor; bots.forEach((b, i) => b.classList.toggle('si', i === mejor));
    };
    fila.addEventListener('scroll', () => requestAnimationFrame(marcar), { passive: true });
    const esperar = () => { pausa = Date.now() + 9000; };
    ['pointerdown', 'touchstart', 'wheel', 'focusin'].forEach((ev) => fila.addEventListener(ev, esperar, { passive: true }));
    bots.forEach((b, i) => b.addEventListener('click', () => { esperar(); ir(i); }));
    marcar();
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    new IntersectionObserver((es) => { visible = es[0].isIntersecting; }, { threshold: 0.5 }).observe(fila);
    setInterval(() => { if (visible && !document.hidden && Date.now() > pausa) ir(actual + 1); }, 4000);
  })();

  // ---------- rutas ----------
  let rutaActual = null, rutaPrevia = null;
  function ruta() {
    const p = location.hash.replace(/^#\/?/, '').split('/');
    rutaPrevia = rutaActual; rutaActual = location.hash;
    if (p[0] === 'blindado') { cerrarVisor(); secActual = null; mostrar('info'); verBlindado(); return; }
    if (p[0] === 'cita') { cerrarVisor(); secActual = null; mostrar('info'); verCita(); return; }
    if (p[0] === 's' && SECC[p[1]]) {
      verSeccion(p[1]); mostrar('seccion');
      if (p[2]) abrirVisor(p[1], +p[2]); else cerrarVisor();
    } else if (p[0] === 'preguntas') {
      cerrarVisor(); secActual = null; resp = []; mostrar('quiz'); quiz(0);
    } else { cerrarVisor(); secActual = null; mostrar('portada'); }
  }
  addEventListener('hashchange', ruta);
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-atras]') && rutaPrevia !== null) { e.preventDefault(); history.back(); return; }
    const s = e.target.closest('[data-sec]');
    if (s) { e.preventDefault(); entrar(s.dataset.sec, s); return; }
    const l = e.target.closest('[data-look]');
    if (l && secActual) { abiertoAqui = true; location.hash = `#/s/${secActual}/${l.dataset.look}`; }
  });
  ruta();
  window.__portafolio = { abrirVisor, irA: (i) => irA(i), zoom: (on, x, y) => zoom(on, x, y), entrar, quiz, resp: (r) => { resp = r; } };
})();
