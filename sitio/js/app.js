/* =====================================================================
   Yvan Trujillo, Abogados, S.A.C. — comportamiento del sitio
   Sin librerías. Todo el contenido sale de data/datos.js y data/sedes.js.
   Las animaciones usan solo transform y opacity (salvo el recorte de la
   imagen de entrada) para que se mantengan fluidas en equipos modestos.
   ===================================================================== */
(() => {
  'use strict';

  const D = window.DATOS || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduceMQ = matchMedia('(prefers-reduced-motion: reduce)');
  const fineMQ = matchMedia('(hover: hover) and (pointer: fine)');
  const phoneMQ = matchMedia('(max-width: 700px)');
  const bigMQ = matchMedia('(min-width: 1001px)');
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const ico = (id, cls = '') => `<svg class="ico ${cls}" aria-hidden="true"><use href="#i-${id}"/></svg>`;
  const mod = (a, n) => ((a % n) + n) % n;

  /* ---------- WhatsApp ---------- */
  const waNumber = String(D.contacto?.whatsapp || '').replace(/\D/g, '');
  const waLink = (texto) => `https://wa.me/${waNumber}?text=${encodeURIComponent(texto || D.contacto?.mensajeInicial || '')}`;
  if (!waNumber) console.warn('[sitio] Falta el número de WhatsApp en data/datos.js (contacto.whatsapp). Los botones abren WhatsApp sin destinatario.');
  function wireWhatsApp(root = document) {
    $$('[data-wa]', root).forEach((a) => { a.href = waLink(a.dataset.waText); a.target = '_blank'; a.rel = 'noopener noreferrer'; });
  }

  /* ---------- Contenido desde los datos ---------- */
  const servicios = () => D.servicios || [];

  function renderServicios() {
    const host = $('#svc-grid');
    if (!host) return;
    host.setAttribute('role', 'group');
    host.setAttribute('aria-roledescription', 'carrusel');
    host.setAttribute('aria-label', 'Servicios');
    const cards = servicios().map((s) => `
      <a class="svc-card${s.id === 'penal' ? ' is-penal' : ''}" href="#contacto" data-servicio="${esc(s.id)}">
        <img src="${esc(s.imagen)}" srcset="${esc(s.imagen.replace('.webp', '-sm.webp'))} ${s.anchoChica || 440}w, ${esc(s.imagen)} ${s.ancho || 800}w" sizes="(max-width:700px) 78vw, (max-width:1100px) 46vw, 300px" width="${s.ancho || 800}" height="${s.alto || 450}" alt="${esc(s.alt || '')}" loading="lazy" decoding="async" draggable="false" style="object-position:${esc(s.posicion || '50% 50%')}">
        <span class="svc-shade" aria-hidden="true"></span>
        <span class="svc-ico" aria-hidden="true">${ico(s.icono || 'scale')}</span>
        <span class="svc-go" aria-hidden="true">${ico('arrow')}</span>
        <span class="svc-body"><h3>${esc(s.titulo)}</h3><p>${esc(s.resumen)}</p></span>
      </a>`);
    const o = D.otroCaso;
    if (o) {
      cards.push(`
      <a class="svc-card svc-card--other" href="#contacto" data-servicio="otro">
        <span class="svc-ico" aria-hidden="true">${ico('chat')}</span>
        <span class="svc-go" aria-hidden="true">${ico('arrow')}</span>
        <span class="svc-body"><h3>${esc(o.titulo)}</h3><p>${esc(o.texto)}</p><span class="pill-link">${esc(o.boton)}${ico('arrow')}</span></span>
      </a>`);
    }
    host.innerHTML = cards.join('');
  }

  function renderMarquee() {
    const host = $('#marquee');
    if (!host) return;
    const items = servicios().map((s) => `<div class="marquee-item">${esc(s.titulo)}</div>`).join('');
    host.innerHTML = items + items + items + items;
  }

  function renderPenal() {
    const host = $('#timeline');
    if (!host || !D.penal) return;
    host.innerHTML = D.penal.etapas.map((e, i) => `
      <li class="tl-item"><span class="tl-dot" aria-hidden="true">${i + 1}</span><div><h3>${esc(e.titulo)}</h3><p>${esc(e.texto)}</p></div></li>`).join('');
  }

  function renderResenas() {
    const caja = $('#rcover'), seccion = $('#resenas');
    if (!caja || !seccion) return;
    const lista = D.resenas || [];
    if (!lista.length) {                                   // sin reseñas, la sección y sus enlaces no se muestran
      seccion.hidden = true;
      $$('a[href="#resenas"]').forEach((a) => { a.hidden = true; });
      return;
    }
    const estrella = `<svg class="star" aria-hidden="true"><use href="#i-star"/></svg>`;
    const n = lista.length;
    $('#rcover-stage').innerHTML = lista.map((r, i) => {
      const e = Math.max(1, Math.min(5, r.estrellas || 5));
      const foto = r.foto ? `<img class="rfoto" src="${esc(r.foto)}" alt="${esc(r.fotoAlt || '')}" width="360" height="480" ${i < 3 ? '' : 'loading="lazy"'} decoding="async" draggable="false">` : '';
      return `<article class="rcard" data-i="${i}" role="group" aria-roledescription="diapositiva" aria-label="${i + 1} de ${n}">
        ${r.ejemplo ? '<span class="review-tag">Reseña de ejemplo</span>' : ''}
        <div class="rhead${r.foto ? ' con-foto' : ''}">
          ${foto}
          <div class="rmeta"><div class="stars" role="img" aria-label="${e} de 5 estrellas">${estrella.repeat(e)}</div><b>${esc(r.nombre)}</b>${r.caso ? `<small>${esc(r.caso)}</small>` : ''}</div>
        </div>
        <p>“${esc(r.texto)}”</p>
      </article>`;
    }).join('');
  }

  /* Las sedes salen de data/sedes.js */
  const sedesLista = () => (Array.isArray(window.SEDES) ? window.SEDES : (D.sedes || []));
  const coordsDe = (s) => {
    const c = s && s.coordenadas, la = c && Number(c.latitud), lo = c && Number(c.longitud);
    return Number.isFinite(la) && Number.isFinite(lo) && c.latitud !== '' && c.longitud !== '' ? { la, lo } : null;
  };
  const rutaA = (c) => `https://www.google.com/maps/dir/?api=1&destination=${c.la},${c.lo}`;
  const verEnMapa = (c) => `https://www.google.com/maps/search/?api=1&query=${c.la},${c.lo}`;

  /* Tarjeta de la sede (se muestra sobre el mapa): foto, dirección, horario, teléfono y "Cómo llegar".
     Lo que esté vacío en data/sedes.js simplemente no se muestra. */
  const fichaHTML = (s) => {
    const c = coordsDe(s);
    const lugar = [s.direccion, s.distrito].filter(Boolean).join(', ');
    const datos = [];
    if (lugar) datos.push(`<li>${ico('building')}<span>${esc(lugar)}</span></li>`);
    if (s.horarios) datos.push(`<li>${ico('clock')}<span>${esc(s.horarios)}</span></li>`);
    if (s.telefono) datos.push(`<li>${ico('phone')}<a href="tel:${esc(String(s.telefono).replace(/[^\d+]/g, ''))}">${esc(s.telefono)}</a></li>`);
    const aviso = datos.length ? '' : '<p class="sede-aviso">Pronto publicaremos aquí la dirección, el horario y el teléfono.</p>';
    const boton = c
      ? `<a class="btn btn--gold btn--sm" href="${rutaA(c)}" target="_blank" rel="noopener noreferrer">Cómo llegar${ico('arrow')}</a>`
      : `<a class="btn btn--gold btn--sm" data-wa data-wa-text="Hola, quisiera saber cómo llegar al ${esc(s.nombre)}.">${ico('whatsapp', 'ico--fill')}Pedir indicaciones</a>`;
    const foto = s.imagen
      ? `<div class="ficha-foto"><img src="${esc(s.imagen)}" alt="${esc(s.imagenAlt || '')}" width="900" height="560" decoding="async" draggable="false" style="object-position:${esc(s.imagenPosicion || '50% 50%')}"></div>`
      : '';
    return `<button type="button" class="ficha-x" data-ficha-cerrar aria-label="Cerrar la tarjeta de ${esc(s.nombre)}">${ico('close')}</button>
      ${foto}<div class="ficha-cuerpo"><h3>${esc(s.nombre)}</h3>${datos.length ? `<ul class="sede-datos">${datos.join('')}</ul>` : ''}${aviso}<div class="btns">${boton}</div></div>`;
  };

  function renderSedes() {                       // lista simple de sedes (los datos se ven en la tarjeta del mapa; lo maneja initMapa)
    const host = $('#sedes-items');
    const lista = sedesLista();
    if (!host || !lista.length) return;
    host.innerHTML = lista.map((s) => {
      const lugar = [s.direccion, s.distrito].filter(Boolean).join(', ');
      const miniatura = s.imagen
        ? `<img src="${esc(s.imagen)}" alt="" width="152" height="152" loading="lazy" decoding="async" draggable="false" style="object-position:${esc(s.imagenPosicion || '50% 50%')}">`
        : ico('building');
      return `<li class="sede-item" data-id="${esc(s.id)}">
        <button type="button" class="sede-sel" aria-pressed="false" aria-controls="mapa" aria-label="${esc(s.nombreCompleto || s.nombre)}: ver datos y ubicación en el mapa">
          <span class="sede-th">${miniatura}</span>
          <span class="sede-txt"><b>${esc(s.nombre)}</b><small>${esc(lugar || 'Ver en el mapa')}</small></span>
          <span class="sede-go" aria-hidden="true">${ico('arrow')}</span>
        </button>
      </li>`;
    }).join('');
    const n = lista.length;
    $$('[data-count]').forEach((el) => { if (el.closest('.sedes-count') || el.closest('a[href="#sedes"]')) { el.dataset.count = n; el.textContent = n; } });
    const ns = servicios().length;
    const stat = $('a[href="#servicios"] [data-count]');
    if (stat) { stat.dataset.count = ns; stat.textContent = ns; }
  }

  /* ---------- Sedes: mapa con Leaflet + OpenStreetMap (gratis, sin clave de API) ----------
     Leaflet está en vendor/leaflet y se carga solo cuando la sección se acerca a la pantalla. */
  let leafletPromesa = null;
  function cargarLeaflet() {
    if (window.L) return Promise.resolve(window.L);
    if (leafletPromesa) return leafletPromesa;
    leafletPromesa = new Promise((ok, mal) => {
      const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = 'vendor/leaflet/leaflet.css'; document.head.appendChild(css);
      const js = document.createElement('script'); js.src = 'vendor/leaflet/leaflet.js';
      js.onload = () => ok(window.L); js.onerror = () => mal(new Error('No se pudo cargar Leaflet'));
      document.head.appendChild(js);
    });
    return leafletPromesa;
  }

  function initMapa() {
    const caja = $('#mapa'), items = $$('.sede-item'), lista = sedesLista(), ficha = $('#sede-ficha');
    if (!caja || !items.length || !ficha) return;
    const estado = $('#mapa-estado');
    const apilado = matchMedia('(max-width: 1100px)');   // lista arriba y mapa debajo; la tarjeta va abajo, dentro del mapa
    let mapa = null, limites = null, activo = null, pendiente = null;
    const marcadores = {};

    const mostrarFicha = (id) => {
      const s = lista.find((x) => x.id === id);
      if (!s) { ficha.hidden = true; caja.classList.remove('tiene-ficha'); return; }
      ficha.innerHTML = fichaHTML(s);
      ficha.classList.toggle('sin-foto', !s.imagen);
      wireWhatsApp(ficha);
      ficha.scrollTop = 0;
      ficha.hidden = false; caja.classList.add('tiene-ficha');
      ficha.classList.remove('is-in'); void ficha.offsetWidth; ficha.classList.add('is-in');
    };
    const marcar = (id) => {
      activo = id;
      items.forEach((li) => {
        const on = li.dataset.id === id;
        li.classList.toggle('is-active', on);
        $('.sede-sel', li).setAttribute('aria-pressed', String(on));
      });
      Object.entries(marcadores).forEach(([k, m]) => {
        const pin = m.getElement() && $('.pin', m.getElement());
        pin && pin.classList.toggle('is-active', k === id);
        m.setZIndexOffset(k === id ? 1000 : 0);
      });
      mostrarFicha(id);
    };
    const verMapaEnPantalla = () => {            // en celular la lista queda sobre el mapa: se baja hasta el mapa si no se ve
      if (!apilado.matches) return;
      const r = caja.getBoundingClientRect();
      if (r.top < navH() + 8 || r.bottom > innerHeight - 8) scrollToY(docTop(caja) - navH() - 14);
    };
    /* La tarjeta tapa una parte del mapa: la sede se centra en la parte que queda libre
       (a la derecha de la tarjeta en computador; arriba de la tarjeta en celular). */
    const desfase = () => {
      if (ficha.hidden) return [0, 0];
      const W = caja.clientWidth, H = caja.clientHeight;
      if (!apilado.matches) { const libreDesde = ficha.offsetLeft + ficha.offsetWidth + 14; return [(libreDesde + W) / 2 - W / 2, 0]; }
      const libreHasta = Math.max(150, ficha.offsetTop - 8);
      return [0, libreHasta / 2 - H / 2];
    };
    const centrar = (id) => {
      const s = lista.find((x) => x.id === id), c = coordsDe(s);
      if (!mapa || !c) return;
      const z = 17, [dx, dy] = desfase();
      const objetivo = mapa.unproject(mapa.project([c.la, c.lo], z).subtract([dx, dy]), z);
      if (reduceMQ.matches) mapa.setView(objetivo, z, { animate: false }); else mapa.flyTo(objetivo, z, { duration: 0.9 });
      verMapaEnPantalla();
    };
    const seleccionar = (id) => { marcar(id); if (mapa) centrar(id); else { pendiente = id; cargar(); } };
    const verTodas = () => {
      marcar(null);
      if (!mapa || !limites) return;
      if (reduceMQ.matches) mapa.fitBounds(limites, { padding: [80, 80], animate: false }); else mapa.flyToBounds(limites, { padding: [80, 80], duration: 0.9 });
    };
    items.forEach((li) => $('.sede-sel', li).addEventListener('click', () => seleccionar(li.dataset.id)));
    $('#sedes-todas').addEventListener('click', verTodas);
    ficha.addEventListener('click', (e) => { if (e.target.closest('[data-ficha-cerrar]')) marcar(null); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && activo && document.activeElement && document.activeElement.closest('#sedes')) marcar(null); });

    /* Mosaicos del mapa (datos de OpenStreetMap), en orden de preferencia:
       1.º tile.openstreetmap.de: gratis, sin clave y NO exige la cabecera "Referer" (funciona al abrir el archivo con doble clic,
           en Brave, en vistas previas del editor…). Llega hasta el zoom 18.
       2.º tile.openstreetmap.org: servidor oficial; rechaza los pedidos sin "Referer", por eso va de respaldo.
       Si uno no responde, o responde con la imagen "Access blocked" (idéntica para cualquier mosaico), se pasa al siguiente.
       Si fallan todos, se muestra un aviso con enlaces a Google Maps en vez de una pared de errores. */
    const PROVEEDORES = [
      'https://tile.openstreetmap.de/{z}/{x}/{y}.png',
      'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
    ];
    const ZOOM_MAX = 18;
    let capa = null, proveedor = -1;

    function sinCalles() {
      if (caja.classList.contains('mapa--sin-calles')) return;
      caja.classList.add('mapa--sin-calles');
      const botones = lista.map((s) => { const c = coordsDe(s); return c ? `<a class="btn btn--gold btn--sm" href="${rutaA(c)}" target="_blank" rel="noopener noreferrer">${esc(s.nombre)}${ico('arrow')}</a>` : ''; }).join('');
      const av = document.createElement('div');
      av.className = 'mapa-aviso'; av.setAttribute('role', 'status');
      av.innerHTML = `<b>No pudimos cargar las calles del mapa</b><p>Puede abrir la ruta directamente en Google Maps:</p><div class="btns">${botones}</div>`;
      caja.appendChild(av);
      if (window.L) { L.DomEvent.disableClickPropagation(av); L.DomEvent.disableScrollPropagation(av); }
    }

    function siguienteProveedor() {
      const L = window.L;
      if (capa) { mapa.removeLayer(capa); capa = null; }
      proveedor += 1;
      if (proveedor >= PROVEEDORES.length) { sinCalles(); return; }
      const plantilla = PROVEEDORES[proveedor];
      const mia = L.tileLayer(plantilla, {
        maxZoom: ZOOM_MAX,
        referrerPolicy: 'origin',      // solo se envía el nombre del sitio, nunca la ruta ni el nombre de usuario
        attribution: '© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a>'
      }).addTo(mapa);
      capa = mia;
      vigilar(mia, plantilla);
    }

    function vigilar(mia, plantilla) {
      const pasar = () => { if (capa === mia) siguienteProveedor(); };
      let cargados = 0, fallos = 0;
      mia.on('tileload', () => { cargados += 1; });
      mia.on('tileerror', () => { fallos += 1; if (fallos >= 3 && !cargados) pasar(); });
      const c = lista.map(coordsDe).find(Boolean);
      if (!c || !window.fetch) return;
      const url = (z) => { const n = 2 ** z, r = c.la * Math.PI / 180; return plantilla.replace('{z}', z).replace('{x}', Math.floor((c.lo + 180) / 360 * n)).replace('{y}', Math.floor((1 - Math.asinh(Math.tan(r)) / Math.PI) / 2 * n)); };
      const pedir = (z) => fetch(url(z), { referrerPolicy: 'origin' }).then((r) => r.arrayBuffer()).then((b) => new Uint8Array(b));
      Promise.all([pedir(17), pedir(15)]).then(([a, b]) => {
        if (a.length === b.length && a.length < 20000 && a.every((v, i) => v === b[i])) pasar();   // dos mosaicos distintos con los mismos bytes = imagen de bloqueo
      }).catch(() => {});
    }

    let cargando = false;
    function cargar() {
      if (mapa || cargando) return;
      cargando = true;
      cargarLeaflet().then((L) => {
        mapa = L.map(caja, { scrollWheelZoom: false, dragging: fineMQ.matches || !apilado.matches, tap: false, minZoom: 5, maxZoom: ZOOM_MAX, zoomSnap: 0.5, zoomControl: false });
        L.control.zoom({ position: apilado.matches ? 'topleft' : 'topright', zoomInTitle: 'Acercar', zoomOutTitle: 'Alejar' }).addTo(mapa);
        L.DomEvent.disableClickPropagation(ficha); L.DomEvent.disableScrollPropagation(ficha);
        mapa.attributionControl.setPrefix('<a href="https://leafletjs.com" target="_blank" rel="noopener noreferrer">Leaflet</a>');
        siguienteProveedor();
        const puntos = [];
        lista.forEach((s) => {
          const c = coordsDe(s);
          if (!c) return;
          puntos.push([c.la, c.lo]);
          const icono = L.divIcon({ className: 'pin-wrap', html: `<div class="pin"><span class="pin-dot">${ico('building')}</span><span class="pin-label">${esc(s.nombre)}</span></div>`, iconSize: [46, 46], iconAnchor: [23, 23] });
          const m = L.marker([c.la, c.lo], { icon: icono, title: s.nombre, alt: s.nombre, keyboard: true }).addTo(mapa);
          m.on('click', () => seleccionar(s.id));
          marcadores[s.id] = m;
        });
        if (!puntos.length) { estado.textContent = 'Aún no hay ubicaciones cargadas.'; return; }
        limites = L.latLngBounds(puntos);
        if (puntos.length === 1) mapa.setView(puntos[0], 16); else mapa.fitBounds(limites, { padding: [80, 80] });
        estado.hidden = true;
        // la rueda del mouse solo acerca el mapa después de hacerle clic (así no estorba al bajar por la página)
        mapa.on('click', () => mapa.scrollWheelZoom.enable());
        caja.addEventListener('mouseleave', () => mapa.scrollWheelZoom.disable());
        new ResizeObserver(() => mapa.invalidateSize()).observe(caja);
        if (pendiente) { centrar(pendiente); pendiente = null; } else if (activo) centrar(activo);
      }).catch(() => { cargando = false; estado.textContent = 'No se pudo cargar el mapa. Use «Cómo llegar» para abrir la ruta en Google Maps.'; });
    }
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { cargar(); io.disconnect(); } }), { rootMargin: '600px 0px' });
      io.observe($('#sedes-mapa'));
    } else cargar();
  }

  function renderContacto() {
    const c = D.contacto || {};
    const rows = $('#contact-rows');
    if (rows) {
      let html = `<a class="btn btn--gold btn--lg btn--block" data-wa data-wa-text="Hola, quisiera consultar sobre un caso.">${ico('whatsapp', 'ico--fill')}Escribir por WhatsApp</a>`;
      if (c.telefono) html += `<a class="contact-row" href="tel:${esc(String(c.telefono).replace(/[^\d+]/g, ''))}"><span class="ci">${ico('phone')}</span><span><b>Llamar</b><small>${esc(c.telefono)}</small></span></a>`;
      if (c.correo) html += `<a class="contact-row" href="mailto:${esc(c.correo)}"><span class="ci">${ico('mail')}</span><span><b>Correo</b><small>${esc(c.correo)}</small></span></a>`;
      if (c.horario) html += `<div class="contact-row"><span class="ci">${ico('clock')}</span><span><b>Horario de atención</b><small>${esc(c.horario)}</small></span></div>`;
      rows.innerHTML = html;
    }
    const fc = $('#footer-contact');
    if (fc) {
      let html = '<h2 class="footer-h">Contacto</h2>';
      html += `<a data-wa data-wa-text="Hola, quisiera consultar sobre un caso.">WhatsApp</a>`;
      if (c.telefono) html += `<a href="tel:${esc(String(c.telefono).replace(/[^\d+]/g, ''))}">${esc(c.telefono)}</a>`;
      if (c.correo) html += `<a href="mailto:${esc(c.correo)}">${esc(c.correo)}</a>`;
      sedesLista().forEach((s) => { html += `<p>${esc(s.nombre)}${s.distrito ? ' · ' + esc(s.distrito) : ''}</p>`; });
      fc.innerHTML = html;
    }
    const sel = $('#f-tipo');
    if (sel) {
      sel.innerHTML = `<option value="">Elija un tema (opcional)</option>` +
        servicios().map((s) => `<option value="${esc(s.id)}">${esc(s.titulo)}</option>`).join('') +
        `<option value="otro">No sé / no encuentro mi caso en la lista</option>`;
    }
    const y = $('#year'); if (y) y.textContent = D.estudio?.anio || new Date().getFullYear();
  }

  /* ---------- Título: las palabras suben una a una ---------- */
  function splitWords(el) {
    const etiqueta = el.textContent.trim().replace(/\s+/g, ' ');
    let i = 0;
    const recorrer = (nodo) => {
      Array.from(nodo.childNodes).forEach((n) => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach((tok) => {
            if (!tok) return;
            if (/^\s+$/.test(tok)) { frag.appendChild(document.createTextNode(' ')); return; }
            const w = document.createElement('span'); w.className = 'w'; w.setAttribute('aria-hidden', 'true');
            const s = document.createElement('span'); s.style.setProperty('--i', i++); s.textContent = tok;
            w.appendChild(s); frag.appendChild(w);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1) recorrer(n);
      });
    };
    recorrer(el);
    el.setAttribute('aria-label', etiqueta);
  }

  /* ---------- Desplazamiento propio: rápido, centrado y cancelable ---------- */
  let scrollAnim = 0;
  const navH = () => $('#nav').offsetHeight;
  const maxScroll = () => document.documentElement.scrollHeight - innerHeight;
  function scrollToY(y, dur) {
    cancelAnimationFrame(scrollAnim);
    const y0 = window.scrollY, d = Math.max(0, Math.min(y, maxScroll())) - y0;
    return new Promise((res) => {
      if (Math.abs(d) < 2 || reduceMQ.matches) { window.scrollTo(0, y0 + d); res(); return; }
      const t0 = performance.now();
      const total = dur ?? Math.min(820, 360 + Math.abs(d) * 0.16);
      const paso = (t) => {
        const p = Math.min(1, (t - t0) / total);
        const e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
        window.scrollTo(0, y0 + d * e);
        if (p < 1) scrollAnim = requestAnimationFrame(paso); else { scrollAnim = 0; res(); }
      };
      scrollAnim = requestAnimationFrame(paso);
    });
  }
  ['wheel', 'touchstart', 'keydown'].forEach((ev) => addEventListener(ev, () => { if (scrollAnim) { cancelAnimationFrame(scrollAnim); scrollAnim = 0; } }, { passive: true }));

  // Posición real en la página, sin contar las animaciones de entrada (que mueven los elementos unos píxeles)
  const docTop = (el) => { let y = 0; for (let n = el; n; n = n.offsetParent) y += n.offsetTop; return y; };
  // Dónde debe quedar cada sección: centrada si cabe en pantalla, o con su borde superior justo bajo la barra.
  function sectionY(el) {
    if (el.id === 'inicio') return 0;
    const nav = navH(), vh = innerHeight;
    if (el.id === 'contacto' && innerWidth <= 1000) {            // en celular, la consulta va primero y bien visible
      return docTop($('#form-caso')) - nav - 14;
    }
    const top = docTop(el), h = el.offsetHeight, libre = vh - nav;
    const y = h < libre - 24 ? top - nav - (libre - h) / 2 : top - nav - 10;
    return Math.max(0, y);
  }
  let navLock = null;
  function goTo(id, pushHash = true) {
    const el = document.getElementById(id);
    if (!el) return Promise.resolve();
    navLock = id;
    setActive(id === 'inicio' ? null : id);
    if (pushHash) { try { history.replaceState(null, '', '#' + id); } catch (_) { /* nada */ } }
    return scrollToY(sectionY(el)).then(() => { navLock = null; });
  }

  /* ---------- Barra de navegación ---------- */
  let setActive = () => {};
  function initNav() {
    const nav = $('#nav'), links = $('#nav-links'), ind = $('.nav-ind', links);
    const anchors = $$('a', links), menuLinks = $$('.mtile');
    let activo = null;

    setActive = (id) => {
      activo = id;
      anchors.concat(menuLinks).forEach((a) => {
        const on = a.getAttribute('href') === '#' + id;
        a.classList.toggle('is-active', on);
        on ? a.setAttribute('aria-current', 'location') : a.removeAttribute('aria-current');
      });
      const a = anchors.find((x) => x.getAttribute('href') === '#' + id);
      if (a) {
        ind.style.setProperty('--x', a.offsetLeft + 'px');
        ind.style.setProperty('--w', a.offsetWidth + 'px');
        links.classList.add('has-ind');
      } else links.classList.remove('has-ind');
    };

    // Todos los enlaces internos usan el desplazamiento propio
    document.addEventListener('click', (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const id = a.getAttribute('href').slice(1);
      if (!id || !document.getElementById(id)) return;
      e.preventDefault();
      if (a.closest('#menu')) fijarMenu(false);
      goTo(id);
    });

    // Sección activa: la que cruza una línea cercana al tercio superior de la pantalla
    const ids = anchors.map((a) => a.getAttribute('href').slice(1));
    const secs = ids.map((id) => document.getElementById(id)).filter(Boolean);
    let tick = false;
    const medir = () => {
      tick = false;
      const y = window.scrollY;
      nav.classList.toggle('is-scrolled', y > 8);
      if (navLock) return;                              // mientras se desplaza por un clic, no cambia la selección
      const linea = navH() + (innerHeight - navH()) * 0.38;
      let cur = null;
      secs.forEach((s) => { const r = s.getBoundingClientRect(); if (r.top <= linea && r.bottom > linea) cur = s.id; });
      if (window.innerHeight + y >= document.documentElement.scrollHeight - 3) cur = secs[secs.length - 1].id;
      if (y < 40) cur = null;
      if (cur !== activo) setActive(cur);
    };
    addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(medir); } }, { passive: true });
    addEventListener('resize', () => { setActive(activo); medir(); });
    medir();

    // menú del celular
    const toggle = $('.nav-toggle'), menu = $('#menu');
    $$('.mtile', menu).forEach((a, i) => a.style.setProperty('--i', i));
    $('.menu-scrim', menu).addEventListener('click', () => fijarMenu(false));
    window.fijarMenu = (abrir) => {
      menu.classList.toggle('is-open', abrir);
      menu.inert = !abrir;
      toggle.setAttribute('aria-expanded', String(abrir));
      toggle.setAttribute('aria-label', abrir ? 'Cerrar menú' : 'Abrir menú');
    };
    toggle.addEventListener('click', () => fijarMenu(!menu.classList.contains('is-open')));
    addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.classList.contains('is-open')) { fijarMenu(false); toggle.focus(); } });
    bigMQ.addEventListener('change', (m) => { if (m.matches) fijarMenu(false); });
  }
  const fijarMenu = (a) => window.fijarMenu && window.fijarMenu(a);

  /* ---------- Aparición al desplazarse ---------- */
  function initReveal() {
    ['svc-grid', 'timeline', 'contact-rows', 'sedes-items'].forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.classList.add('reveal', 'reveal--group');
      Array.from(el.children).forEach((c, i) => { c.classList.add('stg-i'); c.style.setProperty('--i', Math.min(i, 8)); });
    });
    const els = $$('.reveal');
    if (!('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('in')); return; }
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.1, rootMargin: '0px 0px -5% 0px' });
    els.forEach((e) => io.observe(e));
  }

  /* ---------- Cifras que suben hasta su valor ---------- */
  function initCounters() {
    const els = $$('[data-count]');
    if (!reduceMQ.matches) els.forEach((el) => { el.textContent = '0'; });   // las cifras parten de 0 y suben
    const correr = (el) => {
      const meta = +el.dataset.count || 0;
      if (reduceMQ.matches || meta <= 0) { el.textContent = meta; return; }
      const t0 = performance.now(), dur = 900 + meta * 60;
      const paso = (t) => {
        const p = Math.min(1, (t - t0) / dur);
        el.textContent = Math.round(meta * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(paso);
      };
      el.textContent = 0;
      requestAnimationFrame(paso);
    };
    const hero = els.filter((e) => e.closest('.hero'));
    const otros = els.filter((e) => !e.closest('.hero'));
    const arranque = () => setTimeout(() => hero.forEach(correr), 650);
    document.documentElement.classList.contains('is-ready') ? arranque() : new MutationObserver((_, o) => { if (document.documentElement.classList.contains('is-ready')) { o.disconnect(); arranque(); } }).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { correr(e.target); io.unobserve(e.target); } }), { threshold: 0.6 });
      otros.forEach((e) => io.observe(e));
    }
  }

  /* ---------- Paralaje suave (solo con mouse) ---------- */
  function initParallax() {
    const els = $$('[data-par]');
    if (!els.length || reduceMQ.matches || !fineMQ.matches) return;
    const visibles = new Map();
    const io = new IntersectionObserver((es) => es.forEach((e) => visibles.set(e.target, e.isIntersecting)), { rootMargin: '15% 0px' });
    els.forEach((e) => io.observe(e));
    let tick = false;
    const actualizar = () => {
      tick = false;
      const vh = window.innerHeight;
      visibles.forEach((vis, el) => {
        if (!vis) return;
        const r = el.parentElement.getBoundingClientRect();
        const p = Math.max(-1, Math.min(1, (r.top + r.height / 2 - vh / 2) / vh));
        el.style.transform = `translate3d(0,${(p * -r.height * 0.07).toFixed(1)}px,0) scale(1.14)`;
      });
    };
    addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(actualizar); } }, { passive: true });
    actualizar();
  }

  /* ---------- La cinta se detiene cuando no se ve ---------- */
  function initMarquee() {
    const franja = $('.marquee'), pista = $('#marquee');
    if (!franja || !pista || !('IntersectionObserver' in window)) return;
    new IntersectionObserver((es) => es.forEach((e) => { pista.style.animationPlayState = e.isIntersecting ? '' : 'paused'; })).observe(franja);
  }

  /* ---------- Luz que sigue al puntero en la portada ---------- */
  function initSpotlight() {
    const hero = $('.hero'), glow = $('.hero-glow');
    if (!hero || !glow || !fineMQ.matches || reduceMQ.matches) return;
    let tx = 72, ty = 30, cx = 72, cy = 30, corriendo = false;
    const paso = () => {
      cx += (tx - cx) * 0.09; cy += (ty - cy) * 0.09;
      glow.style.setProperty('--mx', cx.toFixed(2) + '%');
      glow.style.setProperty('--my', cy.toFixed(2) + '%');
      if (Math.abs(tx - cx) > 0.05 || Math.abs(ty - cy) > 0.05) requestAnimationFrame(paso); else corriendo = false;
    };
    hero.addEventListener('pointermove', (e) => {
      const r = hero.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width) * 100;
      ty = ((e.clientY - r.top) / r.height) * 100;
      if (!corriendo) { corriendo = true; requestAnimationFrame(paso); }
    }, { passive: true });
  }

  /* ---------- Botones con atracción magnética ---------- */
  function initMagnetic() {
    if (!fineMQ.matches || reduceMQ.matches) return;
    $$('.mag').forEach((m) => {
      let raf = 0;
      m.addEventListener('pointermove', (e) => {
        const r = m.getBoundingClientRect();
        const x = (e.clientX - (r.left + r.width / 2)) * 0.2, y = (e.clientY - (r.top + r.height / 2)) * 0.28;
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => { m.style.transition = 'transform .22s cubic-bezier(.23,1,.32,1)'; m.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)`; });
      });
      m.addEventListener('pointerleave', () => { cancelAnimationFrame(raf); m.style.transition = 'transform .6s cubic-bezier(.23,1,.32,1)'; m.style.transform = ''; });
    });
  }

  /* ---------- Carruseles de arrastre (servicios en celular, reseñas) ---------- */
  class Rail {
    constructor(el) {
      this.el = el; this.anim = 0; this.drag = null; this.suprimir = false;
      this.dots = el.parentElement.querySelector(':scope > [data-dots]');
      this.puntos = [0]; this.activo = 0;
      $$('img', el).forEach((i) => { i.draggable = false; });
      el.addEventListener('dragstart', (e) => e.preventDefault());
      el.addEventListener('scroll', () => this.programar(), { passive: true });
      el.addEventListener('pointerdown', (e) => this.alBajar(e));
      el.addEventListener('pointermove', (e) => this.alMover(e));
      el.addEventListener('pointerup', (e) => this.alSoltar(e));
      el.addEventListener('pointercancel', (e) => this.alSoltar(e));
      el.addEventListener('click', (e) => { if (this.suprimir) { e.preventDefault(); e.stopPropagation(); this.suprimir = false; } }, true);
      el.addEventListener('wheel', () => this.cancelar(), { passive: true });
      el.addEventListener('touchstart', () => this.cancelar(), { passive: true });
      el.addEventListener('keydown', (e) => this.alTeclado(e));
      new ResizeObserver(() => this.medir()).observe(el);
      this.medir();
    }
    get max() { return Math.max(0, this.el.scrollWidth - this.el.clientWidth); }
    medir() {
      const el = this.el, base = el.getBoundingClientRect().left;
      const pad = parseFloat(getComputedStyle(el).scrollPaddingLeft) || 0, max = this.max, pts = [];
      Array.from(el.children).forEach((c) => {
        const x = Math.min(max, Math.max(0, Math.round(c.getBoundingClientRect().left - base + el.scrollLeft - pad)));
        if (!pts.length || x - pts[pts.length - 1] > 4) pts.push(x);
      });
      this.puntos = pts.length ? pts : [0];
      if (this.dots) this.dots.innerHTML = this.puntos.length > 1 ? this.puntos.map(() => '<span></span>').join('') : '';
      this.actualizar();
    }
    programar() { if (!this._t) this._t = requestAnimationFrame(() => { this._t = 0; this.actualizar(); }); }
    cercano(x) { let m = 0, d = Infinity; this.puntos.forEach((p, i) => { const k = Math.abs(p - x); if (k < d) { d = k; m = i; } }); return m; }
    actualizar() {
      this.activo = this.cercano(this.el.scrollLeft);
      if (this.dots) Array.from(this.dots.children).forEach((d, i) => d.classList.toggle('is-active', i === this.activo));
    }
    ir(i) { this.animar(this.puntos[Math.max(0, Math.min(this.puntos.length - 1, i))], 700); }
    cancelar() { if (this.anim) { cancelAnimationFrame(this.anim); this.anim = 0; this.el.style.scrollSnapType = ''; } }
    animar(destino, dur) {
      this.cancelar();
      const el = this.el, desde = el.scrollLeft, delta = destino - desde;
      if (Math.abs(delta) < 1) return;
      if (reduceMQ.matches) { el.scrollLeft = destino; return; }
      el.style.scrollSnapType = 'none';
      const t0 = performance.now();
      const paso = (t) => {
        const p = Math.min(1, (t - t0) / dur);
        el.scrollLeft = desde + delta * (1 - Math.pow(1 - p, 4));
        if (p < 1) this.anim = requestAnimationFrame(paso); else { this.anim = 0; el.style.scrollSnapType = ''; }
      };
      this.anim = requestAnimationFrame(paso);
    }
    alBajar(e) {
      this.suprimir = false;
      if (e.pointerType !== 'mouse' || e.button !== 0 || this.max <= 1) return;
      this.cancelar();
      this.drag = { id: e.pointerId, x0: e.clientX, s0: this.el.scrollLeft, activo: false, m: [[performance.now(), e.clientX]] };
    }
    alMover(e) {
      const d = this.drag;
      if (!d || e.pointerId !== d.id) return;
      const dx = e.clientX - d.x0;
      if (!d.activo) {
        if (Math.abs(dx) < 6) return;
        d.activo = true; this.el.classList.add('is-drag');
        try { this.el.setPointerCapture(e.pointerId); } catch (_) { /* nada */ }
      }
      this.el.scrollLeft = d.s0 - dx;
      const t = performance.now(); d.m.push([t, e.clientX]);
      while (d.m.length > 2 && t - d.m[0][0] > 90) d.m.shift();
    }
    alSoltar(e) {
      const d = this.drag;
      if (!d || e.pointerId !== d.id) return;
      this.drag = null;
      if (!d.activo) return;
      this.suprimir = true; setTimeout(() => { this.suprimir = false; }, 60);
      this.el.classList.remove('is-drag');
      try { this.el.releasePointerCapture(e.pointerId); } catch (_) { /* nada */ }
      const a = d.m[0], b = d.m[d.m.length - 1];
      const v = b[0] > a[0] ? (a[1] - b[1]) / (b[0] - a[0]) : 0;
      const meta = this.puntos[this.cercano(this.el.scrollLeft + Math.max(-1400, Math.min(1400, v * 499)))];
      this.animar(meta, 520 + Math.min(420, Math.abs(meta - this.el.scrollLeft) * 0.35));
    }
    alTeclado(e) {
      if (e.target !== this.el) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); this.ir(this.activo + 1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); this.ir(this.activo - 1); }
    }
  }
  function initRails() {
    $$('[data-rail]').forEach((r) => new Rail(r));
    if (!('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      $$('img[loading="lazy"]', e.target).forEach((i) => { i.loading = 'eager'; });
      io.unobserve(e.target);
    }), { rootMargin: '600px 0px' });
    $$('[data-rail]').forEach((r) => io.observe(r));
  }

  /* ---------- Carrusel centrado e infinito (motor compartido) ----------
     La tarjeta del centro va grande y las de los costados, más pequeñas. Se arrastra 1:1 (mouse o dedo);
     al soltar sigue con la velocidad del gesto; al tocar un costado, pasa al centro. Después de la
     última vuelve la primera, y al revés. Lo usan el equipo y la portada en celular. */
  class Flow {
    constructor(stage, o) {
      this.stage = stage; this.o = o;
      this.cards = $$(o.cardSel, stage); this.n = this.cards.length;
      this.cur = 0; this.target = 0; this.anim = 0; this.drag = null; this.wheelT = 0; this.visible = true; this.hover = false; this.tocando = false;
      if (!this.n) return;
      stage.addEventListener('pointerdown', (e) => this.bajar(e));
      stage.addEventListener('pointermove', (e) => this.arrastrar(e));
      stage.addEventListener('pointerup', (e) => this.soltar(e));
      stage.addEventListener('pointercancel', (e) => this.soltar(e, true));
      stage.addEventListener('wheel', (e) => this.rueda(e), { passive: false });
      stage.addEventListener('dragstart', (e) => e.preventDefault());
      new ResizeObserver(() => this.medir()).observe(stage);
      phoneMQ.addEventListener('change', () => this.medir());
      if (o.autoplay && !reduceMQ.matches) this.iniciarAuto();
      this.medir(); this.reposar();
    }
    indice() { return mod(Math.round(this.anim ? this.target : this.cur), this.n); }
    medir() { this.cw = this.cards[0].offsetWidth || 280; this.paso = this.cw * this.o.ratio(); this.pintar(); }
    pintar() {
      const n = this.n, paso = this.paso;
      for (let i = 0; i < n; i++) {
        let p = mod(i - this.cur, n); if (p > n / 2) p -= n;
        const a = Math.abs(p);
        let x, sc, op;
        if (this.o.modo === 'slide') { x = p * paso; sc = 1; op = a <= 1.05 ? 1 : 0; }              // una imagen a la vez
        else {
          x = (a <= 1 ? a * paso : paso + (a - 1) * paso * 0.5) * Math.sign(p);
          sc = Math.max(0.5, 1 - 0.17 * a);
          op = (a <= 1 ? 1 - 0.22 * a : 0.78 - (a - 1) * 0.38) * (a <= 2 ? 1 : Math.max(0, 1 - (a - 2) / 0.8));
        }
        const c = this.cards[i];
        c.style.transform = `translate3d(${x.toFixed(1)}px,0,0) scale(${sc.toFixed(3)})`;
        c.style.opacity = Math.max(0, op).toFixed(3);
        c.style.zIndex = String(10 - Math.round(a * 3));
        c.style.pointerEvents = op > 0.08 ? 'auto' : 'none';
        c.classList.toggle('is-active', a < 0.5);
      }
    }
    cancelar() { if (this.anim) { cancelAnimationFrame(this.anim); this.anim = 0; } }
    animarA(t, dur) {
      this.cancelar();
      const desde = this.cur, d = t - desde;
      this.target = t;
      if (Math.abs(d) < 0.001) { this.reposar(); return; }
      if (reduceMQ.matches) { this.cur = t; this.pintar(); this.reposar(); return; }
      const t0 = performance.now(), total = dur ?? 480 + Math.min(360, Math.abs(d) * 110);
      const paso = (now) => {
        const k = Math.min(1, (now - t0) / total);
        this.cur = desde + d * (1 - Math.pow(1 - k, 4));
        this.pintar();
        if (k < 1) this.anim = requestAnimationFrame(paso); else { this.anim = 0; this.reposar(); }
      };
      this.anim = requestAnimationFrame(paso);
    }
    reposar() {
      this.cur = mod(this.cur, this.n); this.target = this.cur; this.pintar();
      this.o.onChange && this.o.onChange(this.indice());
      this.programarAuto();
    }
    mover(delta) { const base = this.anim ? this.target : Math.round(this.cur); this.animarA(base + delta); }
    irA(i) { let d = mod(i - Math.round(this.cur), this.n); if (d > this.n / 2) d -= this.n; this.animarA(Math.round(this.cur) + d); }
    iniciarAuto() {
      const s = this.stage;
      s.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') this.hover = true; });
      s.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') this.hover = false; });
      s.addEventListener('pointerdown', () => { this.tocando = true; });
      const fin = () => { this.tocando = false; this.programarAuto(); };
      s.addEventListener('pointerup', fin); s.addEventListener('pointercancel', fin);
      if ('IntersectionObserver' in window) new IntersectionObserver((es) => es.forEach((e) => { this.visible = e.isIntersecting; })).observe(s);
      this.programarAuto();
    }
    programarAuto() {
      if (!this.o.autoplay || reduceMQ.matches) return;
      clearTimeout(this.auto);
      this.auto = setTimeout(() => {
        if (!this.hover && !this.tocando && this.visible && !document.hidden && !this.drag && !this.anim) this.mover(1);
        else this.programarAuto();
      }, this.o.autoplay);
    }
    bajar(e) {
      if (e.button > 0) return;
      this.cancelar();
      this.drag = { id: e.pointerId, x0: e.clientX, y0: e.clientY, c0: this.cur, modo: null, m: [[performance.now(), e.clientX]], card: e.target.closest(this.o.cardSel) };
    }
    arrastrar(e) {
      const d = this.drag;
      if (!d || e.pointerId !== d.id) return;
      const dx = e.clientX - d.x0, dy = e.clientY - d.y0;
      if (!d.modo) {
        if (Math.hypot(dx, dy) < 6) return;
        if (Math.abs(dx) > Math.abs(dy)) { d.modo = 'x'; try { this.stage.setPointerCapture(e.pointerId); } catch (_) { /* nada */ } this.stage.classList.add('is-drag'); }
        else { this.drag = null; return; }
      }
      this.cur = d.c0 - dx / this.paso;
      this.pintar();
      const t = performance.now(); d.m.push([t, e.clientX]);
      while (d.m.length > 2 && t - d.m[0][0] > 90) d.m.shift();
    }
    soltar(e, cancelado) {
      const d = this.drag;
      if (!d || e.pointerId !== d.id) return;
      this.drag = null;
      this.stage.classList.remove('is-drag');
      try { this.stage.releasePointerCapture(e.pointerId); } catch (_) { /* nada */ }
      if (d.modo === 'x') {
        const a = d.m[0], b = d.m[d.m.length - 1];
        const v = b[0] > a[0] ? (b[1] - a[1]) / (b[0] - a[0]) : 0;               // px/ms del puntero
        const proy = Math.max(-2, Math.min(2, (-v * 150) / this.paso));         // proyección de velocidad (frena rápido), en tarjetas
        this.animarA(Math.round(this.cur + proy));
        return;
      }
      if (cancelado || !d.card) { this.animarA(Math.round(this.cur)); return; }
      const i = +d.card.dataset.i;                                            // toque: la del centro se abre; las de los costados pasan al centro
      let p = mod(i - this.cur, this.n); if (p > this.n / 2) p -= this.n;
      if (Math.abs(p) < 0.5) this.o.onTap && this.o.onTap(i); else this.animarA(Math.round(this.cur + p));
    }
    rueda(e) {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) * 1.2) return;
      e.preventDefault();
      this.cancelar();
      this.cur += e.deltaX / (this.paso * 1.4);
      this.pintar();
      clearTimeout(this.wheelT);
      this.wheelT = setTimeout(() => this.animarA(Math.round(this.cur)), 110);
    }
  }

  /* ---------- Equipo ---------- */
  class Cover {
    constructor(ventana) {
      this.ventana = ventana; this.box = $('#cover');
      const stage = $('#cover-stage');
      this.gente = [...(D.equipo || [])].sort((a, b) => (b.principal ? 1 : 0) - (a.principal ? 1 : 0));
      const n = this.gente.length;
      if (!n) return;
      stage.innerHTML = this.gente.map((p, i) => `
        <article class="pcard${p.principal ? ' is-main' : ''}${p.fondoClaro ? ' es-clara' : ''}" data-i="${i}" role="group" aria-roledescription="diapositiva" aria-label="${i + 1} de ${n}: ${esc(p.nombre)}">
          <div class="pc-photo"><img src="${esc(p.foto)}" alt="Retrato de ${esc(p.nombre)}, ${esc(p.cargo.toLowerCase())}" width="560" height="747" ${i < 3 ? '' : 'loading="lazy"'} decoding="async" draggable="false"><span class="pc-plus" aria-hidden="true">${ico('plus')}</span></div>
          <div class="pc-info"><span class="tag">${esc(p.cargo)}</span><h3 class="pc-name">${esc(p.nombre)}</h3></div>
        </article>`).join('');
      this.flow = new Flow(stage, {
        cardSel: '.pcard', ratio: () => (phoneMQ.matches ? 0.98 : 1.04),
        onTap: (i) => this.abrir(i),
        onChange: (i) => {
          const p = this.gente[i]; $('#cover-live').textContent = `${p.nombre}, ${p.cargo}. ${i + 1} de ${n}.`;
        }
      });
      $('[data-cover-prev]').addEventListener('click', () => this.flow.mover(-1));
      $('[data-cover-next]').addEventListener('click', () => this.flow.mover(1));
      this.box.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') { e.preventDefault(); this.flow.mover(1); }
        else if (e.key === 'ArrowLeft') { e.preventDefault(); this.flow.mover(-1); }
        else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); this.abrir(this.flow.indice()); }
      });
    }
    abrir(i) {
      const p = this.gente[i];
      this.ventana.abrir({
        foto: p.foto, alt: `Retrato de ${p.nombre}`, retrato: true, clara: !!p.fondoClaro, tag: p.rol ? `${p.cargo} · ${p.rol}` : p.cargo, principal: !!p.principal,
        titulo: p.nombre, texto: p.descripcion,
        acciones: [{ texto: 'Escribir por WhatsApp', wa: `Hola, quisiera consultar con el estudio. Vi el perfil de ${p.nombre}.` }]
      }, this.box);
    }
  }

  /* ---------- Portada: una sola imagen a la vez; se mueve con mouse o dedo y pasa sola ---------- */
  function construirPortada() {
    const raiz = $('#hcar');
    const lista = servicios().filter((s) => s.carrusel);
    if (!raiz || !lista.length) return;
    raiz.innerHTML = `<div class="hcar-stage" id="hcar-stage">` + lista.map((s, i) => `
        <figure class="hslide" data-i="${i}">
          <img src="${esc(s.carrusel)}" srcset="${esc(s.carrusel.replace('.webp', '-sm.webp'))} 560w, ${esc(s.carrusel)} 1000w" sizes="(max-width:1000px) 92vw, 540px" width="1000" height="1000" alt="${esc(s.alt || '')}" ${i ? 'loading="lazy"' : 'fetchpriority="high"'} decoding="async" draggable="false">
          <span class="hlabel">${esc(s.titulo)}</span>
        </figure>`).join('') + `</div>
        <div class="hcar-dots">${lista.map((s) => `<button type="button" aria-label="Ver ${esc(s.titulo)}"></button>`).join('')}</div>`;
    const botones = $$('.hcar-dots button', raiz);
    const flow = new Flow($('#hcar-stage'), {
      cardSel: '.hslide', modo: 'slide', ratio: () => 1.02, autoplay: 4800,
      onChange: (i) => botones.forEach((b, k) => b.classList.toggle('is-active', k === i))
    });
    botones.forEach((b, k) => b.addEventListener('click', () => flow.irA(k)));
  }

  /* ---------- Reseñas: carrusel centrado, igual que el del equipo ---------- */
  function initResenas() {
    const caja = $('#rcover');
    if (!caja || caja.closest('section').hidden || !$$('.rcard', caja).length) return;
    const flow = new Flow($('#rcover-stage'), { cardSel: '.rcard', ratio: () => (phoneMQ.matches ? 0.98 : 1.06) });
    $('[data-rcover-prev]').addEventListener('click', () => flow.mover(-1));
    $('[data-rcover-next]').addEventListener('click', () => flow.mover(1));
    caja.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); flow.mover(1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); flow.mover(-1); }
    });
  }

  /* ---------- Ventana emergente (equipo y servicios) ---------- */
  class Ventana {
    constructor() {
      this.dlg = $('#person-modal'); this.card = $('#pm-card'); this.cerrando = false; this.opener = null;
      this.dlg.addEventListener('cancel', (e) => { e.preventDefault(); this.cerrar(); });
      this.dlg.addEventListener('click', (e) => { if (e.target === this.dlg) this.cerrar(); });
      $('[data-close]', this.dlg).addEventListener('click', () => this.cerrar());
      this.iniciarHoja();
    }
    abrir(d, opener) {
      if (this.dlg.open || this.abriendo) return;
      this.abriendo = true;
      // la foto se prepara antes de mostrar la ventana, para que no aparezca de golpe (se espera 450 ms como máximo)
      if (d.foto) {
        const im = new Image(); im.src = d.foto;
        const lista = im.decode ? im.decode().catch(() => {}) : Promise.resolve();
        Promise.race([lista, new Promise((r) => setTimeout(r, 200))]).then(() => { this.abriendo = false; this.mostrar(d, opener); });
      } else { this.abriendo = false; this.mostrar(d, opener); }
    }
    mostrar(d, opener) {
      if (this.dlg.open) return;
      this.opener = opener; this.alCerrar = d.alCerrar || null;
      const img = $('#pm-img'), conFoto = !!d.foto;
      this.card.classList.toggle('sin-foto', !conFoto);
      this.card.classList.toggle('retrato', !!d.retrato);
      this.card.classList.toggle('foto-clara', !!d.clara);
      if (conFoto) { img.src = d.foto; img.alt = d.alt || ''; img.style.objectPosition = d.posicion || ''; }
      const tag = $('#pm-tag'); tag.textContent = d.tag || ''; tag.classList.toggle('tag--main', !!d.principal);
      $('#pm-name').textContent = d.titulo; $('#pm-desc').textContent = d.texto;
      const ac = $('#pm-actions');
      ac.innerHTML = (d.acciones || []).map((a, k) => a.wa
        ? `<a class="btn btn--gold" data-wa data-wa-text="${esc(a.wa)}">${ico('whatsapp', 'ico--fill')}${esc(a.texto)}</a>`
        : `<button class="btn btn--ghost" type="button" data-accion="${k}">${esc(a.texto)}${ico('arrow')}</button>`).join('');
      wireWhatsApp(ac);
      $$('[data-accion]', ac).forEach((b) => b.addEventListener('click', () => { const fn = d.acciones[+b.dataset.accion].fn; this.cerrar(); setTimeout(fn, phoneMQ.matches ? 320 : 210); }));
      this.card.style.transform = ''; this.card.style.transition = ''; this.dlg.style.removeProperty('--dim'); this.card.scrollTop = 0;
      this.dlg.showModal();
      document.documentElement.classList.add('modal-open');
      requestAnimationFrame(() => requestAnimationFrame(() => this.dlg.classList.add('is-open')));
    }
    cerrar() {
      if (!this.dlg.open || this.cerrando) return;
      this.cerrando = true;
      this.card.style.transition = ''; this.card.style.transform = '';
      this.dlg.classList.remove('is-open'); this.dlg.classList.add('is-closing');
      setTimeout(() => {
        this.dlg.close(); this.dlg.classList.remove('is-closing');
        document.documentElement.classList.remove('modal-open');
        this.cerrando = false;
        this.opener && this.opener.focus && this.opener.focus({ preventScroll: true });
        this.alCerrar && this.alCerrar(); this.alCerrar = null;
      }, phoneMQ.matches ? 300 : 190);
    }
    // En celular: se arrastra hacia abajo para cerrar (sigue al dedo y se cierra con velocidad o distancia)
    iniciarHoja() {
      const zona = [$('.modal-grab', this.dlg), $('.modal-photo', this.dlg)];
      let d = null;
      zona.forEach((z) => {
        z.addEventListener('pointerdown', (e) => {
          if (!phoneMQ.matches || e.pointerType === 'mouse') return;
          d = { id: e.pointerId, y0: e.clientY, dy: 0, m: [[performance.now(), e.clientY]] };
          z.setPointerCapture(e.pointerId); this.card.style.transition = 'none';
        });
        z.addEventListener('pointermove', (e) => {
          if (!d || e.pointerId !== d.id) return;
          d.dy = Math.max(0, e.clientY - d.y0);
          this.card.style.transform = `translate3d(0,${d.dy}px,0)`;
          this.dlg.style.setProperty('--dim', String(Math.max(0, 1 - d.dy / this.card.offsetHeight)));
          const t = performance.now(); d.m.push([t, e.clientY]);
          while (d.m.length > 2 && t - d.m[0][0] > 90) d.m.shift();
        });
        const fin = (e) => {
          if (!d || e.pointerId !== d.id) return;
          const a = d.m[0], b = d.m[d.m.length - 1];
          const v = b[0] > a[0] ? (b[1] - a[1]) / (b[0] - a[0]) : 0;
          const cerrar = d.dy > 110 || v > 0.5;
          d = null;
          if (cerrar) this.cerrar();
          else { this.card.style.transition = 'transform .35s cubic-bezier(.23,1,.32,1)'; this.card.style.transform = ''; this.dlg.style.removeProperty('--dim'); }
        };
        z.addEventListener('pointerup', fin); z.addEventListener('pointercancel', fin);
      });
    }
  }

  /* ---------- Servicios: al tocar una tarjeta se abre su ventana con botón de WhatsApp ---------- */
  function initServicios(ventana) {
    const grid = $('#svc-grid');
    if (!grid) return;
    // las fotos de las ventanas se descargan en un rato libre, para que abran al instante
    const precargar = () => servicios().forEach((s) => { const i = new Image(); i.src = s.imagen; });
    ('requestIdleCallback' in window) ? requestIdleCallback(precargar, { timeout: 4000 }) : setTimeout(precargar, 2500);
    // tocar una tarjeta no debe darle el foco: en el celular el navegador movía el carrusel para mostrarla entera
    grid.addEventListener('mousedown', (e) => { if (e.target.closest('[data-servicio]')) e.preventDefault(); });
    grid.addEventListener('click', (e) => {
      const a = e.target.closest('[data-servicio]');
      if (!a) return;
      e.preventDefault();
      const x = grid.scrollLeft, y = window.scrollY;
      const alCerrar = () => { grid.scrollLeft = x; if (Math.abs(window.scrollY - y) > 1) window.scrollTo(0, y); };
      const id = a.dataset.servicio, sel = $('#f-tipo');
      const ir = (valor) => () => { sel.value = valor; goTo('contacto'); };
      if (id === 'otro' && D.otroCaso) {
        ventana.abrir({
          foto: null, tag: '', titulo: D.otroCaso.titulo, texto: D.otroCaso.detalle || D.otroCaso.texto, alCerrar,
          acciones: [{ texto: 'Escribir por WhatsApp', wa: 'Hola, no encuentro mi caso en la lista y quisiera contarles mi situación.' }, { texto: D.otroCaso.boton || 'Contar mi caso', fn: ir('otro') }]
        }, a);
        return;
      }
      const s = servicios().find((x) => x.id === id);
      if (!s) return;
      ventana.abrir({
        foto: s.imagen, alt: s.alt, posicion: s.posicion, tag: 'Servicio', titulo: s.titulo, texto: s.detalle || s.resumen, alCerrar,
        acciones: [{ texto: 'Consultar por WhatsApp', wa: `Hola, quisiera consultar sobre ${s.titulo}.` }, { texto: 'Contar mi caso', fn: ir(s.id) }]
      }, a);
    });
  }

  /* ---------- Formulario → WhatsApp ---------- */
  function initForm() {
    const form = $('#form-caso');
    if (!form) return;
    const campos = { nombre: $('#f-nombre'), tel: $('#f-tel'), mail: $('#f-mail'), msg: $('#f-msg'), ok: $('#f-ok') };
    const reglas = {
      nombre: (v) => (v.trim().length >= 2 ? '' : 'Escriba su nombre y apellido.'),
      tel: (v) => (v.replace(/\D/g, '').length >= 7 ? '' : 'Escriba un número de celular válido para que podamos comunicarnos con usted.'),
      mail: (v) => (!v.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Revise el correo: debe verse así, nombre@ejemplo.com'),
      msg: (v) => (v.trim().length >= 10 ? '' : 'Cuéntenos en pocas palabras qué ocurrió (mínimo 10 caracteres).'),
      ok: () => (campos.ok.checked ? '' : 'Marque la casilla para que podamos comunicarnos con usted.')
    };
    const poner = (k, texto) => {
      const el = campos[k], err = $('#e-' + k), caja = el.closest('.field');
      err.textContent = texto;
      caja && caja.classList.toggle('has-err', !!texto);
      el.setAttribute('aria-invalid', texto ? 'true' : 'false');
    };
    Object.keys(campos).forEach((k) => {
      const ev = k === 'ok' ? 'change' : 'input';
      campos[k].addEventListener(ev, () => { if ($('#e-' + k).textContent) poner(k, reglas[k](k === 'ok' ? '' : campos[k].value)); });
      campos[k].addEventListener('blur', () => { if (k !== 'ok' && campos[k].value) poner(k, reglas[k](campos[k].value)); });
    });
    const cnt = $('#c-msg');
    campos.msg.addEventListener('input', () => { cnt.textContent = `${campos.msg.value.length}/700`; });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let primero = null;
      Object.keys(campos).forEach((k) => {
        const texto = reglas[k](k === 'ok' ? '' : campos[k].value);
        poner(k, texto);
        if (texto && !primero) primero = campos[k];
      });
      const estado = $('#form-status');
      if (primero) { primero.focus(); estado.className = 'form-status'; estado.textContent = ''; return; }
      const tipoSel = $('#f-tipo');
      const tipo = tipoSel.value ? tipoSel.options[tipoSel.selectedIndex].text : '';
      const correo = campos.mail.value.trim();
      const lineas = [
        `Hola, soy ${campos.nombre.value.trim()}.`,
        tipo ? `Quisiera consultar sobre: ${tipo}.` : 'Quisiera consultar sobre un caso.',
        `Mi celular: ${campos.tel.value.trim()}.`,
        ...(correo ? [`Mi correo: ${correo}.`] : []),
        '',
        `Mi caso: ${campos.msg.value.trim()}`
      ];
      const url = waLink(lineas.join('\n'));
      const ventana = window.open(url, '_blank', 'noopener');
      estado.className = 'form-status is-ok';
      estado.innerHTML = ventana
        ? 'Se abrió WhatsApp con su mensaje. Solo falta pulsar <b>Enviar</b> para que nos llegue.'
        : `Su navegador bloqueó la ventana. <a href="${esc(url)}" target="_blank" rel="noopener noreferrer">Toque aquí para abrir WhatsApp</a> con su mensaje.`;
    });
  }

  /* ---------- Arranque ---------- */
  function iniciar() {
    renderServicios(); renderMarquee(); renderPenal(); renderResenas(); renderSedes(); renderContacto();
    wireWhatsApp();
    $$('[data-split]').forEach(splitWords);
    construirPortada();
    initNav(); initReveal(); initCounters(); initParallax(); initMarquee(); initSpotlight(); initMagnetic(); initRails(); initForm(); initMapa();
    const ventana = new Ventana(); new Cover(ventana); initServicios(ventana); initResenas();
    const hash = location.hash.slice(1);

    const fuentes = document.fonts && document.fonts.ready
      ? Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 700))])
      : Promise.resolve();
    fuentes.then(() => requestAnimationFrame(() => {
      document.documentElement.classList.add('is-ready');
      if (hash && document.getElementById(hash)) setTimeout(() => goTo(hash, false), 80);
    }));
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
