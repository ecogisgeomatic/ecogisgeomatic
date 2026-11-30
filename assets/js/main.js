/* ECOGIS GEOMATIC S.A.S. — comportamiento del sitio (sin dependencias) */
(function () {
  'use strict';
  var SERVICIOS = {
 "adquisicion": {
  "img": "adquisicion",
  "label": "01 · Adquisición y georreferenciación",
  "title": "Adquisición de Datos Geoespaciales y Georreferenciación de Alta Precisión",
  "desc": "Captura de la realidad física del territorio mediante tecnologías de vanguardia y control geodésico riguroso.",
  "select": "Adquisición de datos geoespaciales",
  "del": "Ortofotos georreferenciadas, nubes de puntos clasificadas (LAS/LAZ), modelos 3D, planos topográficos CAD/GIS y reportes de precisión geodésica.",
  "feats": [
   {
    "t": "Topografía convencional y geodesia",
    "d": "Levantamientos planimétricos y altimétricos de precisión, replanteos de obra, amarre a redes geodésicas nacionales (MAGNA-SIRGAS) y posicionamiento GNSS (RTK / post-proceso).",
    "i": "topo"
   },
   {
    "t": "Fotogrametría aérea (RPAS / drones)",
    "d": "Generación de ortomosaicos de ultra alta resolución, Modelos Digitales de Elevación (MDE), Modelos Digitales de Superficie (MDS) y curvas de nivel.",
    "i": "drone"
   },
   {
    "t": "Tecnología LiDAR",
    "d": "Escaneo láser aéreo y terrestre para modelado 3D detallado, penetración de cobertura vegetal (obtención de terreno desnudo) y cálculos volumétricos exactos.",
    "i": "scan"
   },
   {
    "t": "Teledetección y procesamiento satelital",
    "d": "Análisis multiespectral e hiperespectral, monitoreo de coberturas de la tierra, índices de vegetación (NDVI) y detección de cambios multitemporales.",
    "i": "radar"
   }
  ]
 },
 "bases": {
  "img": "bases",
  "label": "02 · Bases de datos y gobernanza",
  "title": "Arquitectura, Estructuración y Gobernanza de Bases de Datos Geoespaciales",
  "desc": "Organización, estandarización y saneamiento de activos de información geográfica para garantizar su integridad y escalabilidad.",
  "select": "Bases de datos geoespaciales",
  "del": "Bases de datos espaciales en producción, diccionarios de datos, diagramas entidad-relación, scripts de validación topológica y manuales de gobernanza.",
  "feats": [
   {
    "t": "Diseño y modelamiento",
    "d": "Creación de modelos conceptuales, lógicos y físicos adaptados a la necesidad del cliente (incluyendo adopción de estándares nacionales como LADM-COL para catastro multipropósito).",
    "i": "layers"
   },
   {
    "t": "Implementación de motores espaciales",
    "d": "Despliegue y administración de geodatabases corporativas (File/Enterprise GDB) y motores relacionales espaciales (PostgreSQL/PostGIS, SQL Server Spatial, MySQL).",
    "i": "db"
   },
   {
    "t": "Depuración y control de calidad (QA/QC)",
    "d": "Auditoría topológica, validación de geometrías, normalización de sistemas de referencia espacial y migración segura entre formatos.",
    "i": "shield"
   },
   {
    "t": "Automatización de flujos ETL",
    "d": "Procesos automatizados de extracción, transformación y carga de datos geográficos masivos.",
    "i": "flow"
   }
  ]
 },
 "ide": {
  "img": "ide",
  "label": "03 · IDE y geoservicios",
  "title": "Infraestructura de Datos Espaciales (IDE) y Publicación de Geoservicios",
  "desc": "Democratización y acceso seguro a la información geográfica a través de plataformas web bajo estándares internacionales.",
  "select": "IDE y geoservicios",
  "del": "Geoportales corporativos operativos, servicios web documentados, catálogos de metadatos bajo normas ISO 19115/19139 y capacitación a administradores.",
  "feats": [
   {
    "t": "Publicación de geoservicios interoperables",
    "d": "Despliegue de servicios web bajo estándares OGC (WMS, WFS, WCS, WMTS, WPS) y servicios REST.",
    "i": "globe"
   },
   {
    "t": "Implementación de servidores GIS",
    "d": "Configuración, optimización y seguridad tanto en entornos Open Source (GeoServer, MapServer, GeoNetwork) como en software licenciado (ArcGIS Enterprise / ArcGIS Online).",
    "i": "server"
   },
   {
    "t": "Desarrollo de geovisores y geoportales",
    "d": "Diseño de aplicaciones web mapping a medida, tableros de control geográficos (dashboards) y catálogos de metadatos.",
    "i": "dashboard"
   },
   {
    "t": "Integración empresarial",
    "d": "Conexión de servicios cartográficos con sistemas ERP, CRM o plataformas de inteligencia de negocios (Power BI, Tableau).",
    "i": "plug"
   }
  ]
 },
 "consultoria": {
  "img": "consultoria",
  "label": "04 · Consultoría y soporte",
  "title": "Consultoría y Soporte Especializado en Proyectos Territoriales",
  "desc": "Acompañamiento técnico transversal y gerencia de componentes geográficos en proyectos multidisciplinarios.",
  "select": "Consultoría y soporte territorial",
  "del": "",
  "feats": [
   {
    "t": "Análisis espacial avanzado",
    "d": "Modelamiento de riesgos, estudios de aptitud territorial, análisis de redes, geomarketing y evaluación de impacto ambiental (EIA).",
    "i": "chart"
   },
   {
    "t": "Gestión catastral y ordenamiento territorial",
    "d": "Apoyo técnico en actualización catastral, formulación de POT/PBOT/EOT y saneamiento predial.",
    "i": "map"
   },
   {
    "t": "Cartografía temática de alto nivel",
    "d": "Producción de atlas, mapas ejecutivos y salidas gráficas para informes técnicos, licitaciones y publicaciones oficiales.",
    "i": "file"
   },
   {
    "t": "Outstaffing y capacitación",
    "d": "Provisión de especialistas GIS in-house o remotos y entrenamiento técnico personalizado para equipos internos del cliente.",
    "i": "users"
   }
  ]
 }
};
  var WA = '573123257225', MAIL = 'ecogisgeomatic@gmail.com';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Año del pie */
  var y = $('#year'); if (y) y.textContent = new Date().getFullYear();

  /* Enlaces al portal (se configuran en assets/js/config.js) */
  var portal = (window.ECOGIS && ECOGIS.portalUrl) || 'https://ecogisgeomaticdocumental.vercel.app/';
  $$('[data-portal]').forEach(function (a) { a.href = portal + (a.getAttribute('data-q') || ''); });

  /* Encabezado: sombra al desplazar */
  var header = $('.site-header');
  var bar = $('#progress');
  var onScroll = function () {
    header.classList.toggle('scrolled', window.scrollY > 8);
    if (bar) { var h = document.documentElement.scrollHeight - window.innerHeight; bar.style.transform = 'scaleX(' + (h > 0 ? Math.min(1, window.scrollY / h) : 0) + ')'; }
  };
  onScroll(); window.addEventListener('scroll', onScroll, { passive: true });

  /* Menú móvil */
  var toggle = $('.nav-toggle');
  function setMenu(open) {
    header.classList.toggle('nav-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  }
  toggle.addEventListener('click', function () { setMenu(!header.classList.contains('nav-open')); });
  $$('#mobilePanel a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  window.addEventListener('resize', function () { if (window.innerWidth > 980) setMenu(false); });

  /* Sección activa en el menú */
  var links = {};
  $$('[data-spy]').forEach(function (a) { links[a.getAttribute('data-spy')] = a; });
  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        Object.keys(links).forEach(function (k) { links[k].classList.toggle('active', k === e.target.id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(links).forEach(function (id) { var s = document.getElementById(id); if (s) spy.observe(s); });

    /* Aparición suave */
    var rv = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('visible'); rv.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    $$('.reveal').forEach(function (el) { rv.observe(el); });
  } else { $$('.reveal').forEach(function (el) { el.classList.add('visible'); }); }

  /* Ventana de servicio */
  var dlg = $('#svcDialog');
  function abrirServicio(key) {
    var s = SERVICIOS[key]; if (!s || !dlg.showModal) return;
    var im = $('#svcImg');
    im.src = 'images/servicios/' + s.img + '-900.webp'; im.srcset = 'images/servicios/' + s.img + '-900.webp 900w, images/servicios/' + s.img + '-1200.webp 1200w'; im.sizes = '(max-width: 900px) 92vw, 900px'; im.alt = s.title;
    $('#svcLabel').textContent = s.label; $('#svcTitle').textContent = s.title; $('#svcDesc').textContent = s.desc;
    var box = $('#svcFeats'); box.textContent = '';
    s.feats.forEach(function (f) {
      var d = document.createElement('div'); d.className = 'feat';
      d.innerHTML = '<span class="chip-ic"><svg class="ic" aria-hidden="true"><use href="#i-' + f.i + '"/></svg></span><h4></h4><p></p>';
      d.querySelector('h4').textContent = f.t; d.querySelector('p').textContent = f.d; box.appendChild(d);
    });
    var dl = $('#svcDel'); if (s.del) { dl.hidden = false; $('p', dl).textContent = s.del; } else { dl.hidden = true; }
    $('#svcCta').setAttribute('data-service', s.select);
    document.body.classList.add('lock'); dlg.showModal(); dlg.scrollTop = 0; var b = $('.svc-box', dlg); if (b) b.scrollTop = 0;
  }
  $$('[data-svc]').forEach(function (c) { c.addEventListener('click', function (e) { e.preventDefault(); abrirServicio(c.getAttribute('data-svc')); }); });
  if (dlg) {
    $$('[data-close]', dlg).forEach(function (b) { b.addEventListener('click', function () { dlg.close(); }); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener('close', function () { document.body.classList.remove('lock'); });
  }


  /* Menú desplegable de servicios */
  function cerrarDD() { $$('.dd').forEach(function (d) { d.classList.remove('open'); $('.dd-btn', d).setAttribute('aria-expanded', 'false'); }); }
  $$('.dd').forEach(function (dd) {
    var b = $('.dd-btn', dd);
    b.addEventListener('click', function (e) {
      e.stopPropagation(); var abrir = !dd.classList.contains('open'); cerrarDD();
      if (abrir) { dd.classList.add('open'); b.setAttribute('aria-expanded', 'true'); }
    });
  });
  document.addEventListener('click', cerrarDD);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') cerrarDD(); });

  /* Carrusel principal */
  var hero = $('#inicio');
  if (hero) {
    var slides = $$('.slide', hero), segs = $$('.seg', hero), cur = 0, userPause = false;
    var pad = function (n) { return (n < 10 ? '0' : '') + n; };
    function go(n) {
      n = (n + slides.length) % slides.length;
      slides.forEach(function (s, i) {
        var on = i === n; s.classList.toggle('is-active', on); s.setAttribute('aria-hidden', String(!on));
        if (on) s.removeAttribute('inert'); else s.setAttribute('inert', '');
      });
      segs.forEach(function (g, i) {
        g.classList.remove('active'); g.classList.toggle('done', i < n);
        if (i === n) { void g.offsetWidth; g.classList.add('active'); }
      });
      cur = n; var c = $('#hCur'); if (c) c.textContent = pad(n + 1);
    }
    if (!reduce) segs.forEach(function (g) { $('i', g).addEventListener('animationend', function () { go(cur + 1); }); });
    segs.forEach(function (g, i) { g.addEventListener('click', function () { go(i); }); });
    $('#hPrev').addEventListener('click', function () { go(cur - 1); });
    $('#hNext').addEventListener('click', function () { go(cur + 1); });
    var pb = $('#hPause');
    pb.addEventListener('click', function () {
      userPause = !userPause; hero.classList.toggle('is-paused', userPause);
      pb.setAttribute('aria-pressed', String(userPause)); pb.setAttribute('aria-label', userPause ? 'Reanudar rotación' : 'Pausar rotación');
    });
    var pausar = function (v) { hero.classList.toggle('is-paused', v || userPause); };
    hero.addEventListener('mouseenter', function () { pausar(true); }); hero.addEventListener('mouseleave', function () { pausar(false); });
    hero.addEventListener('focusin', function () { pausar(true); }); hero.addEventListener('focusout', function () { pausar(false); });
    hero.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') go(cur - 1); if (e.key === 'ArrowRight') go(cur + 1); });
    var x0 = null;
    hero.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    hero.addEventListener('touchend', function (e) { if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) go(cur + (dx < 0 ? 1 : -1)); x0 = null; }, { passive: true });
    segs[0].classList.add('active');
  }

  /* Contadores animados */
  var nums = $$('.num');
  function contar(el) {
    var to = +el.getAttribute('data-to'), t0 = performance.now(), d = 1400;
    (function f(t) { var p = Math.min(1, (t - t0) / d), e = 1 - Math.pow(1 - p, 3); el.textContent = Math.round(to * e); if (p < 1) requestAnimationFrame(f); })(t0);
  }
  if (!reduce && 'IntersectionObserver' in window) {
    var co = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { contar(e.target); co.unobserve(e.target); } }); }, { threshold: 0.6 });
    nums.forEach(function (n) { n.setAttribute('data-to', n.textContent); n.textContent = '0'; co.observe(n); });
  }

  /* Preseleccionar servicio al pedir cotización */
  $$('[data-service]').forEach(function (a) {
    a.addEventListener('click', function () {
      var sel = $('#f-servicio'), v = a.getAttribute('data-service');
      if (sel && v) sel.value = v;
      if (dlg && dlg.open) dlg.close();
    });
  });

  /* Formulario: arma el mensaje y lo envía por WhatsApp o correo */
  var form = $('#quoteForm'), msgEl = $('#formMsg');
  function datos() {
    var g = function (id) { return ($('#' + id).value || '').trim(); };
    return { nombre: g('f-nombre'), empresa: g('f-empresa'), correo: g('f-correo'), tel: g('f-tel'), servicio: g('f-servicio'), msg: g('f-msg') };
  }
  function texto(d) {
    var t = 'Hola ECOGIS GEOMATIC S.A.S., soy ' + d.nombre + (d.empresa ? ' de ' + d.empresa : '') + '.\n';
    if (d.servicio) t += 'Servicio de interés: ' + d.servicio + '\n';
    t += '\n' + d.msg + '\n';
    var c = [d.tel && ('Tel: ' + d.tel), d.correo && ('Correo: ' + d.correo)].filter(Boolean).join(' · ');
    return c ? t + '\n' + c : t;
  }
  function validar(d) {
    if (!d.nombre) { msgEl.textContent = 'Escribe tu nombre.'; $('#f-nombre').focus(); return false; }
    if (!d.msg) { msgEl.textContent = 'Cuéntanos brevemente sobre tu proyecto.'; $('#f-msg').focus(); return false; }
    if (d.correo && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.correo)) { msgEl.textContent = 'Revisa el correo electrónico.'; $('#f-correo').focus(); return false; }
    msgEl.textContent = ''; return true;
  }
  if (form) {
    form.addEventListener('submit', function (e) { e.preventDefault(); });
    $$('[data-send]', form).forEach(function (b) {
      b.addEventListener('click', function () {
        var d = datos(); if (!validar(d)) return;
        if (b.getAttribute('data-send') === 'wa') {
          window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(texto(d)), '_blank', 'noopener');
        } else {
          var asunto = 'Solicitud de cotización' + (d.servicio ? ' — ' + d.servicio : '') + ' — ' + d.nombre;
          window.location.href = 'mailto:' + MAIL + '?subject=' + encodeURIComponent(asunto) + '&body=' + encodeURIComponent(texto(d));
        }
      });
    });
    form.addEventListener('input', function () { if (msgEl.textContent) msgEl.textContent = ''; });
  }
})();
