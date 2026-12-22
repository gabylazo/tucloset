/* TuCloset · diseño A «Atelier» (Dirección, 30/10/2026). Gabriela eligió la A («la a») entre las dos direcciones hechas con el método del manual de
   Estudio (equipo/producto/diseno/territorios/: brief, «lo que NO queremos», crítica independiente y lista de calidad). Centrado y quieto: el look de
   arriba abajo, a escala real y con las fotos de catálogo; el clóset en rejilla de 3 sobre baldosas; Bellefair en los nombres y Jost en la letra
   pequeña; un solo botón relleno por pantalla y lo demás en enlace; lo elegido, con el botón de dos agujeros. Gabriela, al verla: «el cuadrado donde
   está el conjunto completo… queda muy ajustado, tiene que quedar más holgado»: todo look en baldosa lleva 24 px de aire arriba y abajo.
   Solo actúa con ?propuesta=atelier (o ?ver=atelier una vez): sin ella, la app no cambia. */
if (AT) (() => {
  const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'at.css?v=0.391'; document.head.append(l);
  document.documentElement.classList.add('at');
  // 20/11 (Gabriela, panel: «sigue saliendo el cuadro que encierra el botón del avatar»): en el iPhone, tocar un botón no lo enfoca y, cuando la pantalla se vuelve a
  // pintar y la app le devuelve el foco (En pareja, E.parFoco), Safari le pone el marco del teclado. Con el dedo o el ratón, sin marco (at.css); con el teclado, vuelve
  addEventListener('pointerdown', () => document.documentElement.classList.add('at-toque'), { capture: true, passive: true });
  addEventListener('keydown', e => { if (e.key === 'Tab' || !e.target?.closest?.('input, textarea, select, [contenteditable]')) document.documentElement.classList.remove('at-toque'); }, { capture: true });
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const en = () => idioma() === 'en', loc = () => en() ? 'en-GB' : 'es-ES';
  // Sheila, 01/11 (m. 1647): una blusa de manga larga no es un top; 03/11 (m. 1696): unas chaquetas y un chaleco de pelo tampoco, «estudia en Zara, Lefties, H&M, Pull and Bear
  // las clasificaciones». Las cuatro separan siempre la ropa de abrigo de los tops (Zara: abrigos, cazadoras, blazers; H&M: chaquetas y abrigos; Pull&Bear: cazadoras y chaquetas;
  // Lefties: cazadoras | abrigos), las camisetas de los tops y bodies (Zara), el punto y las sudaderas, y los vaqueros de los pantalones (Zara: jeans; H&M: vaqueros; Lefties: denim).
  // Menú de Zara leído el 03/11; de las otras, los nombres de sus secciones. La categoría sale de lo que el motor entiende del nombre (y de la foto), sea cual sea el tipo elegido.
  const CAT_SUB = { camiseta: 'Camisetas', camiseta_tirantes: 'Camisetas', henley: 'Camisetas', polo: 'Camisetas', camiseta_tecnica: 'Camisetas',
    top: 'Tops', top_corto: 'Tops', body: 'Tops', top_deportivo: 'Tops', blusa: 'Camisas y blusas', camisa: 'Camisas y blusas', sobrecamisa: 'Camisas y blusas',
    jersey: 'Punto', jersey_cuello_alto: 'Punto', cardigan: 'Punto', chaleco_punto: 'Punto', sudadera: 'Sudaderas', forro_polar: 'Sudaderas',
    chaleco_traje: 'Abrigos', chaleco_acolchado: 'Abrigos', americana: 'Abrigos', chaqueta_vaquera: 'Abrigos', cazadora_cuero: 'Abrigos', bomber: 'Abrigos', chaqueta_tecnica: 'Abrigos', chaqueta_deportiva: 'Abrigos',
    chubasquero: 'Abrigos', parka: 'Abrigos', plumifero: 'Abrigos', gabardina: 'Abrigos', abrigo_lana: 'Abrigos', abrigo_generico: 'Abrigos', kimono: 'Abrigos', chaqueta: 'Abrigos',
    vaquero: 'Vaqueros', shorts: 'Shorts', bermudas: 'Shorts', mono: 'Vestidos', bikini: 'Baño', banador: 'Baño' /* 14/11 (Sheila, 2240): ropa de baño */ };
  const ARRIBA = ['Camisetas', 'Tops', 'Camisas y blusas', 'Punto', 'Sudaderas'];
  // 06/11 (Gabriela: «califica mal y no me deja corregir»): la categoría elegida a mano (catM, al subir o en Editar) manda sobre lo que se deduce del nombre
  // 20/11 (Gabriela, panel: «en los hombres… te sale tops… las camisetas típicas de tirantes anchos… no puede ser estándar para los dos»): con ropa de hombre no hay
  // «Tops», como en Zara Hombre: lo de tirantes o sin mangas (también el de deporte) va a Camisetas, en «Sin mangas»
  const sinTops = c => E.perfil?.ropa === 'hombre' && c === 'Tops' ? 'Camisetas' : c;
  catPor = p => { if (!['Arriba', 'Abrigo', 'Abajo', 'Vestidos'].includes(p.tipo)) return null; if (p.catM && TIPO_DE_CAT[p.catM] === p.tipo) return sinTops(p.catM); const c = CAT_SUB[Motor.ficha(p).subtipo]; return sinTops(c || (p.tipo === 'Arriba' ? 'Tops' : null)); };
  catArriba = p => catPor(p) || sinTops('Tops');
  CATS_ORDEN.splice(0, CATS_ORDEN.length, ...ARRIBA, 'Abrigos', 'Pantalones', 'Vaqueros', 'Faldas', 'Shorts', 'Vestidos', 'Baño', 'Zapatos', 'Bolsos', 'Accesorios');
  Object.assign(CAT_ES, { Tops: 'Tops y bodies', Abrigos: 'Chaquetas y abrigos' });
  Object.assign(TIPO_DE_CAT, { Camisetas: 'Arriba', 'Camisas y blusas': 'Arriba', Punto: 'Arriba', Sudaderas: 'Arriba', Vaqueros: 'Abajo', Shorts: 'Abajo' });
  Object.assign(SUBCATS, { Tops: ['a crop top', 'a sleeveless top', 'a halter bodysuit', 'a peplum top'], Camisetas: ['a t-shirt', 'a polo shirt', 'a tank top'], 'Camisas y blusas': ['a blouse', 'a shirt'], Punto: ['a sweater', 'a cardigan', 'a knitted vest'], Sudaderas: ['a hoodie'],
    Pantalones: ['trousers', 'wide leg pants', 'leggings'], Vaqueros: ['jeans'], Shorts: ['shorts'] });
  for (const k in COMPLEMENTA) { const i = COMPLEMENTA[k].indexOf('Tops'); if (i >= 0) COMPLEMENTA[k].splice(i, 1, ...ARRIBA); const j = COMPLEMENTA[k].indexOf('Pantalones'); if (j >= 0) COMPLEMENTA[k].splice(j + 1, 0, 'Vaqueros'); }
  // Sheila, 01/11 (m. 1649): con el filtro Evento no salía ningún pantalón. La ocasión de una prenda también sale de las fórmulas del motor
  const ocasionesViejas = ocasionesPrenda;
  ocasionesPrenda = p => [...new Set([...ocasionesViejas(p), ...Motor.ocasionesDe(p)])].filter(o => Motor.usoVale(p, o)); // 23/11: «La uso para»
  const caja = () => { const a = $('app'); return [Math.min(a.clientWidth || innerWidth, 430), a.clientHeight || innerHeight]; };
  const DOS = '<span class="at-dos" aria-hidden="true"></span>';
  // 15/12 (Gabriela, panel: «lo de las festividades y cosas así solo en el calendario, quita lo de Nochebuena en ocasión»): las fechas señaladas (F_<id>) y la fiesta de
  // Nochevieja (E7) ya no salen en las filas de planes de Hoy, Ideas, «Con una prenda» ni En pareja; quedan en el calendario (punto, «Añadir» y su plan, con su
  // formulario) y en «Tu viaje», que no usan estas filas. En Hoy, si el plan de hoy ya es una fiesta (apuntada en el calendario), sigue marcado en su fila
  const esFiesta = id => /^F_/.test(id) || id === 'E7', subsFila = (o, ya) => Motor.subocasiones(o).filter(x => !esFiesta(x.id) || x.id === ya);
  // los botones (Gabriela, 03/11: «son muy grandes… generan ruido visual, prueba dorados u otra forma, proponme varias opciones»): ?boton=1…4 elige uno en este navegador
  // (1 contorno nogal fino, 2 contorno dorado, 3 dorado lleno, 4 solo letra con raya dorada); sin elegir, el 1. Decide ella
  // 06/11 (Gabriela: «queda horrible ese borde cuadrado y dentro el icono…»; eligió la opción 1 de cuatro: «la opción 1»): iconos solos en nogal, sin recuadro;
  // lo elegido, con raya dorada bajo la palabra; los botones de elegir al subir, rellenos en nogal
  document.documentElement.dataset.iconos = '1'; try { localStorage.removeItem('tc_iconos'); } catch (e) { }
  { const q = new URLSearchParams(location.search).get('boton'); let b = null; try { if (/^[1-4]$/.test(q || '')) localStorage.setItem('tc_boton', q); b = localStorage.getItem('tc_boton'); } catch (e) {} document.documentElement.dataset.boton = /^[1-4]$/.test(q || '') ? q : b || '1'; }
  const svg = d => `<svg class="at-ic" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
  const I = {
    sol: svg('<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/>'),
    // 10/11 (Sheila): en la barra, al entrar en el Clóset las puertas se abren y se ve la barra con una percha (at.css, .at-puerta)
    armario: svg('<path d="M8 6.5a4 4 0 0 1 8 0M5.5 6.5h13M6.5 6.5v14h11v-14M7 20.5v1.5M17 20.5v1.5"/><path class="at-dentro" d="M8.4 9.6h7.2M12 9.6v.8M12 10.4l2.6 2.8H9.4z"/><g class="at-puerta at-pi"><path d="M6.5 6.5H12v14H6.5z"/><circle cx="11" cy="13.5" r=".5"/></g><g class="at-puerta at-pd"><path d="M12 6.5h5.5v14H12z"/><circle cx="13" cy="13.5" r=".5"/></g>'),
    mas: svg('<path d="M12 5v14M5 12h14"/>'),
    estado: svg('<path d="M3.8 12.4 11.6 4.6h7.8v7.8l-7.8 7.8z"/><circle cx="15.4" cy="8.6" r="1.3"/>'), // 15/12 (cambio 9): la etiqueta de «Estado» de la ficha
    menos: svg('<path d="M5 12h14"/>'),
    percha: svg('<path d="M12 7.5a2 2 0 1 1 2-2c0 1-2 1.3-2 2.6V9M12 9l8.5 6.5c.6.5.3 1.5-.5 1.5H4c-.8 0-1.1-1-.5-1.5Z"/>'),
    yo: svg('<circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20.5c1.2-3.6 4-5.3 7.5-5.3s6.3 1.7 7.5 5.3"/>'),
    iz: svg('<path d="m14.5 5-7 7 7 7"/>'), de: svg('<path d="m9.5 5 7 7-7 7"/>'), abajo: svg('<path d="m6 9.5 6 6 6-6"/>'),
    corazon: svg('<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>'),
    // 06/11: los de la ficha de prenda
    lapiz: svg('<path d="M4.5 19.5l1-4.5L15.8 4.7a1.8 1.8 0 0 1 2.5 0l1 1a1.8 1.8 0 0 1 0 2.5L9 18.5z"/><path d="M13.8 6.7l3.5 3.5"/>'),
    papelera: svg('<path d="M5 7h14M10 7V5h4v2M7 7l1 12.5h8L17 7M10.5 10.5v6M13.5 10.5v6"/>'), // 18/11 (Sheila, 2830): también para descartar un look o una idea (la ✕ parecía «cerrar»)
    cesto: svg('<path d="M4 9.5h16l-1.6 10H5.6z"/><path d="M8 9.5l2.5-5M16 9.5l-2.5-5M9.5 13v3.5M14.5 13v3.5"/>'),
    caja: svg('<path d="M3.5 7.5h17v3h-17zM5 10.5v9h14v-9M10 14h4"/>'),
    bolsa: svg('<path d="M5.5 8h13l-1 12h-11z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/><path d="M12 17.4s-2.6-1.6-2.6-3.4a1.4 1.4 0 0 1 2.6-.8 1.4 1.4 0 0 1 2.6.8c0 1.8-2.6 3.4-2.6 3.4z"/>'),
    pin: svg('<path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>'),
    pareja: svg('<circle cx="8.8" cy="8.5" r="2.9"/><circle cx="15.8" cy="9.3" r="2.4"/><path d="M3.5 19.5c.8-3.2 2.8-5 5.3-5s4.5 1.8 5.3 5M13.6 15c.7-.5 1.4-.7 2.2-.7 2 0 3.5 1.5 4.2 4.2"/>'),
    chispa: svg('<path d="M12 3.5l1.8 5.2 5.2 1.8-5.2 1.8L12 17.5l-1.8-5.2L5 10.5l5.2-1.8z"/><path d="M18.5 16v4M16.5 18h4"/>'),
    recrear: svg('<path d="M3.5 5.5h10v13h-10z"/><path d="M6 16l2.6-3.2 2 2.1 1-1.1 1.9 2.2"/><path d="M18 4l.9 2.6 2.6.9-2.6.9L18 11l-.9-2.6-2.6-.9 2.6-.9z"/>'), // 13/11: una foto y una chispa (Recrear un look)
    tina: svg('<path d="M3.5 8.5l2 10h13l2-10"/><path d="M3.5 8.5c1.5 1.3 2.9 1.3 4.3 0s2.9-1.3 4.2 0 2.9 1.3 4.2 0 2.9-1.3 4.3 0"/>'),
    girar: svg('<path d="M19 12a7 7 0 1 1-2.1-5"/><path d="M17.5 3.5v4h-4"/>'),
    cal: svg('<rect x="4" y="5.5" width="16" height="14" rx="1"/><path d="M4 9.5h16M8.5 3.5v4M15.5 3.5v4"/>'),
    recorte: svg('<path d="M7 3.5V17h13.5"/><path d="M3.5 7H17v13.5"/>'),
    deshacer: svg('<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>'),
    cerrar: svg('<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>'),
    info: svg('<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.5M12 7.8v.2"/>'), // 19/11: «Ver su ficha»
    // 21/11 (Gabriela, panel: «en vez de las letras… las letras quedan un poco poco profesional… y así con todo»): las opciones, con icono. La palabra va en
    // aria-label y title. Cómo llevar la de arriba: la prenda de arriba y el pantalón, con el bajo por fuera, a medias o por dentro de la cinturilla
    // (21/11, 14:2x, al verlo en pantalla: con la cinturilla solo en línea no se distinguían) la cinturilla va rellena: entera por dentro, media a medias, ninguna por fuera
    cfuera: svg('<path d="M9 2.5 12 3.8l3-1.3 3.5 2-1.3 3-1.6-.7v8.2H8.4V6.8l-1.6.7-1.3-3z"/><path d="M8.6 15.5 8 21.5h3l1-4 1 4h3l-.6-6"/>'),
    cmedia: svg('<path d="M9 2.5 12 3.8l3-1.3 3.5 2-1.3 3-1.6-.7v8.7L12 12.6V11H8.4V6.8l-1.6.7-1.3-3z"/><path d="M8.4 11H12v2H8.4z" fill="currentColor"/><path d="M8.4 13 7.8 21.5H11l1-5 1 5h3.2l-.5-6"/>'),
    cdentro: svg('<path d="M9 2.5 12 3.8l3-1.3 3.5 2-1.3 3-1.6-.7V11H8.4V6.8l-1.6.7-1.3-3z"/><path d="M8.4 11h7.2v2H8.4z" fill="currentColor"/><path d="M8.4 13 7.8 21.5H11l1-5 1 5h3.2l-.6-8.5"/>'),
    // Cómo la llevas (ficha): cerrada o abierta, oversize y si transparenta
    cerrada: svg('<path d="M8.5 3.5 5 5.5V20.5h14V5.5l-3.5-2"/><path d="M8.5 3.5 12 10l3.5-6.5M12 10v10.5"/><circle cx="12" cy="13.3" r=".6"/><circle cx="12" cy="16.8" r=".6"/>'),
    abierta: svg('<path d="M8.5 3.5 5 5.5V20.5h4.6V10.2zM15.5 3.5 19 5.5V20.5h-4.6V10.2z"/><path d="M11.4 8.5v12M12.6 8.5v12" stroke-dasharray="1 1.6"/>'),
    oversize: svg('<path d="M9.5 4h5l4.5 2.6-1.6 3.4-2-.9V20h-6.8V9.1l-2 .9L5 6.6z"/><path d="M2.5 12.5h2.2M3.4 11.3 2.3 12.5l1.1 1.2M21.5 12.5h-2.2M20.6 11.3l1.1 1.2-1.1 1.2"/>'),
    transp: svg('<path d="M9.5 4h5l4.5 2.6-1.6 3.4-2-.9V20h-6.8V9.1l-2 .9L5 6.6z" stroke-dasharray="1.4 1.5"/><path d="M10.6 11.5c.6 2.6 2.2 2.6 2.8 0M12 15.5v3"/>'),
    // Tus planes del viaje: día a día o pegar el itinerario
    diaadia: svg('<path d="M4.5 6h15v14h-15zM4.5 10h15M8.5 4v3.5M15.5 4v3.5"/><path d="M7.5 13h2.5M7.5 16.5h2.5M14 13h2.5M14 16.5h2.5"/>'),
    pegar: svg('<path d="M8.5 5H6v15.5h12V5h-2.5"/><path d="M9 3.5h6v3H9zM9 10.5h6M9 13.5h6M9 16.5h4"/>'),
  };

  /* ---------- barra de abajo: cinco secciones, en mayúsculas pequeñas; la activa, en nogal y con los dos agujeros ---------- */
  const tb = $('tabs');
  if (tb) {
    const N = { hoy: [I.sol, 'Hoy', 'Today'], closet: [I.armario, 'Clóset', 'Closet'], subir: [I.mas, 'Subir', 'Add'], looks: [I.percha, 'Looks', 'Looks'], yo: [I.yo, 'Yo', 'Me'] };
    tb.querySelectorAll('button').forEach(b => { const x = N[b.dataset.ir]; if (!x) return; b.innerHTML = `${x[0]}<span class="at-lbl">${en() ? x[2] : x[1]}</span>${DOS}`; });
  }

  /* ---------- el look: a escala real (Eje, cerrado el 20/10), con la foto de catálogo de cada prenda ----------
     La de arriba pisa un 7 % la de abajo; si hay capas, cada prenda entera, en fila y sin taparse (Sheila, 01/11: una foto encima de otra no se entiende); el calzado, al pie con 3 cm de aire y 26 cm de ancho; el bolso a la derecha a la
     altura de la cadera y los accesorios a la izquierda, a la de los hombros. El marco es simétrico respecto al eje: el look queda siempre en el centro. */
  const AR = new Map(), midiendo = new Set();
  const medir = src => { if (!src || midiendo.has(src)) return; midiendo.add(src); const im = new Image(); im.onload = () => { if (im.naturalHeight) { AR.set(src, im.naturalWidth / im.naturalHeight); window.stRepintar?.(); } }; im.src = src; };
  const conCat = p => !!p.cat;
  function razon(p) { // alto / ancho de la prenda en su foto
    if (conCat(p)) { if (p.catAR) return 1 / p.catAR; const s = urlCat(p), a = AR.get(s); if (a) return 1 / a; medir(s); return 1.2; }
    return p.caja?.[4] || 1.2;
  }
  const ANCHO = { Arriba: [34, 70], Abrigo: [46, 80], Abajo: [36, 66], Vestidos: [34, 72] }; // cm, la prenda puesta y vista de frente
  const LARGO_EST = { crop: 42, cintura: 54, cadera: 64, largo: 74 }, SIN_HOMBROS = /palabra de honor|bandeau|strapless|sin tirantes/, HOMBRO_CAIDO = /hombros? al aire|bardot|off.?shoulder|hombro ca[ií]do/;
  function medidas(p) {
    const r = razon(p);
    if (p.tipo === 'Calzado') return [26, 26 * r];
    if (p.tipo === 'Bolsos') { const L = 30; return r >= 1 ? [L / r, L] : [L, L * r]; }
    if (p.tipo === 'Accesorios') { const L = 20; return r >= 1 ? [L / r, L] : [L, L * r]; }
    // con manga larga la foto llega hasta el puño: casi 60 cm aunque el cuerpo sea corto (03/11: un top corto de manga larga salía diminuto junto al pantalón)
    let L = largoDe(p);
    // 12/11 (Sheila, mensaje 2069: «sigue quedando desproporcionado, el top», un top palabra de honor que salía con el largo de una camiseta, 62 cm): en lo de arriba manda
    // hasta dónde llega (est.largo, de la IA o de Editar) salvo que el nombre diga algo concreto, y los que empiezan en el pecho (palabra de honor, bandeau) miden 16 cm menos;
    // los de hombros al aire, 8
    if (p.tipo === 'Arriba') { const n = (p.nombre || '').toLowerCase();
      if (LARGO_EST[p.est?.largo] && !LARGO_NOMBRE.some(([r]) => r.test(n))) L = LARGO_EST[p.est.largo];
      if (SIN_HOMBROS.test(n)) L = Math.max(26, L - 16); else if (HOMBRO_CAIDO.test(n) || (p.detalles || []).includes('Hombros al aire')) L = Math.max(30, L - 8); }
    if (['Arriba', 'Abrigo'].includes(p.tipo) && typeof Motor !== 'undefined' && Motor.ficha(p).manga === 'larga') L = Math.max(L, 58);
    // 10/11 (Sheila: «imagina el cuerpo de la usuaria y haz distribuciones visualmente proporcionales»): en las fotos sobre la cama las mangas abiertas o una falda doblada
    // dan anchos que nada tienen que ver con un cuerpo (una minifalda de 28 cm junto a una cazadora de 113). El ancho se lleva a lo que mide esa prenda puesta y, para no
    // deformar la foto, cambia el largo, como mucho un 25 %. Las fotos de catálogo casi nunca se salen del margen.
    const [a0, a1] = ANCHO[p.tipo] || [0, 1e4], w = L / r, wo = Math.min(a1, Math.max(a0, w));
    // lo de arriba nunca es más estrecho que un cuerpo: ahí manda el ancho, sin tope (un top palabra de honor de 26 cm de largo sería de 20 de ancho)
    if (p.tipo === 'Arriba' && w < a0) L = a0 * r;
    else if (wo !== w) L = Math.min(L * 1.25, Math.max(L * .75, wo * r));
    return [L / r, L];
  }
  const eje = p => conCat(p) || p.muestra ? .5 : (p.caja?.[5] ?? .5);
  function lookAt(ps) {
    const rol = r => ps.filter(p => r.includes(p.tipo)), abrigo = rol(['Abrigo'])[0], tops = rol(['Arriba']), sup = abrigo ? [abrigo, ...tops] : tops; // las de arriba, de fuera hacia dentro
    const grande = rol(['Abajo', 'Vestidos'])[0], zap = rol(['Calzado'])[0], bolso = rol(['Bolsos'])[0], acc = rol(['Accesorios']).slice(0, 2);
    const dentro = ps.como === 'por dentro', out = [], AIRE = 3;
    const pon = (p, x, y, z) => { const [w, h] = medidas(p), o = [p, x == null ? -w * eje(p) : x, y, w, h, z]; out.push(o); return o; };
    const alto = p => medidas(p)[1], anchoFila = l => l.reduce((s, p) => s + medidas(p)[0], 0) + AIRE * Math.max(0, l.length - 1);
    // a un lado, de arriba abajo: la capa junto a un vestido o el abrigo mucho más largo que lo de debajo
    const vestido = grande?.tipo === 'Vestidos', vaAlLado = sup.length && (vestido || (grande && sup.length > 1 && alto(sup[0]) > 1.35 * Math.max(...sup.slice(1).map(alto))));
    const resto = vaAlLado ? sup.slice(1) : sup;
    let ejeX = 0, oL = null;
    if (vaAlLado) { const col = Math.max(anchoFila(resto), grande ? medidas(grande)[0] : 0, zap ? 26 : 0), total = medidas(sup[0])[0] + 4 + col; oL = pon(sup[0], -total / 2, 0, 1); ejeX = total / 2 - col / 2; }
    let x = ejeX - anchoFila(resto) / 2;
    const fila = resto.map(p => { const o = pon(p, resto.length === 1 && !ejeX ? null : x, 0, dentro ? 1 : 2); x += o[3] + AIRE; return o; }), oT = fila[0] || null;
    // con manga larga el puño baja más que el bajo de la prenda: se solapa un poco más para que no quede un hueco en la cintura; varias en fila, casi sin pisar
    let oG = null;
    if (grande) { const larga = fila.length === 1 && typeof Motor !== 'undefined' && Motor.ficha(resto[0]).manga === 'larga', finFila = fila.length ? Math.max(...fila.map(o => o[4])) : 0, wG = medidas(grande)[0]; oG = pon(grande, ejeX ? ejeX - wG / 2 : null, finFila * (fila.length > 1 ? .98 : larga ? .87 : .93), dentro ? 2 : 1); }
    const columna = [...fila, oG].filter(Boolean), cuerpo = [oL, ...columna].filter(Boolean);
    let fin = columna.length ? Math.max(...columna.map(o => o[2] + o[4])) : oL ? oL[4] : 0;
    if (zap) { const [w, h] = medidas(zap); pon(zap, ejeX - w / 2, fin + (cuerpo.length ? 3 : 0), 3); fin += h + 3; }
    if (!out.length) return null;
    const der = Math.max(0, ...cuerpo.map(o => o[1] + o[3])), izq = Math.min(0, ...cuerpo.map(o => o[1]));
    if (bolso) { const [, h] = medidas(bolso), ref = oG || oT; pon(bolso, der + 3, ref ? ref[2] + ref[4] * (ref === oG ? .1 : .55) : 0, 3); }
    let ya = oT ? oT[2] + 2 : 0; acc.forEach(p => { const [w, h] = medidas(p); pon(p, izq - w - 3, ya, 3); ya += h + 3; });
    const x0 = Math.min(...out.map(o => o[1])), x1 = Math.max(...out.map(o => o[1] + o[3])), R = Math.max(-x0, x1);
    const y0 = Math.min(...out.map(o => o[2])), y1 = Math.max(...out.map(o => o[2] + o[4]));
    return { out: out.sort((a, b) => a[5] - b[5]).map(([p, x, yy, w, h]) => [p, x + R, yy - y0, w, h]), W: 2 * R, H: y1 - y0 };
  }
  function piezas(c, fichas) {
    return c.out.map(([p, x, y, w, h]) => {
      const attr = fichas && !p.muestra ? ` data-ficha="${esc(p.id)}" role="button" tabindex="0" aria-label="${esc(p.nombre || '')}"` : '';
      if (conCat(p) || p.muestra) return `<img class="at-p" src="${conCat(p) ? urlCat(p) : p.src}" alt="${esc(p.nombre || '')}" style="left:${x / c.W * 100}%;top:${y / c.H * 100}%;width:${w / c.W * 100}%;height:${h / c.H * 100}%"${attr}>`;
      const html = pieza(p, x, y, w, h, c.W, c.H); // sin foto de catálogo todavía: el recorte de siempre
      return attr ? html.replace(/^<(img|i) /, `<$1${attr} `).replace(' alt=""', '') : html; // con su nombre en aria-label (alt vacío + botón chocaban, axe)
    }).join('');
  }
  /* ---------- el look: la distribución que mejor llena su recuadro (Gabriela, 06/11 noche: «buscar distribuciones óptimas en función del número de piezas y no tener
     espacios vacíos»; antes, 06/11: «hay tanto espacio entre uno y otro, otras superpuestas, otras no, está todo descoordinado»; referencias de Sheila del 03/11: las
     prendas ocupan casi todo el recuadro). Para cada look se prueban todos los repartos de sus piezas en una, dos o tres columnas y se elige el que deja menos blanco
     dentro del recuadro donde se va a ver (Hoy, alto; las baldosas, casi cuadradas):
     - siempre la misma separación (3 cm entre piezas y 4 entre columnas) y nada encima de nada;
     - lo de arriba, justo encima de lo de abajo en la misma columna, o en diagonal (arriba a la izquierda y abajo a la derecha, tocándose en altura, como en las
       referencias de Pinterest; una capa encima de lo de abajo parecería la parte de arriba); el calzado, al pie; las capas, arriba y fuera de la columna del
       cuerpo (sobre un vestido, sí); los accesorios, arriba; el bolso, en medio;
     - cuenta el blanco que queda y, sobre todo, el hueco más grande: mejor poco blanco repartido que un bloque vacío;
     - la ropa, casi a escala real (±12 %); la capa, hasta un 30 % más, y el calzado, el bolso y los accesorios hasta 2, 2,2 y 3 veces, si con eso tapan un hueco;
     - una columna sin nada abajo (sin zapatos) va centrada en altura;
     - a igualdad, gana el reparto con las piezas más cerca de su tamaño y el cuerpo entero en una columna. Medidas en cm; figura() las lleva a la caja. ---------- */
  const COL_G = 3, COL_GC = 4, COL_CACHE = new Map();
  const RANGO = { A: [1.5, 3.2, 1.9], C: [.9, 1.42, 1.05], T: [.88, 1.12, 1], B: [.88, 1.12, 1], V: [.88, 1.12, 1], G: [1.2, 2.6, 1.5], Z: [1.1, 2.4, 1.35] }; // 07/11 (Gabriela: «todavía siguen habiendo espacios vacíos»): la capa, el calzado y el bolso pueden crecer más para tapar el hueco de su columna
  const ORDEN = { A: 0, C: 1, T: 2, G: 3, B: 4, V: 4, Z: 5 }, ROPA = new Set(['C', 'T', 'B', 'V']);
  function collage(ps, asp = .8) {
    // 16/11 (looks de playa de «Tu viaje»): el bañador o el bikini se guarda como Vestidos, pero no es el vestido del look: va al lado, con las capas, o arriba si
    // no hay nada más arriba ni vestido (bikini y short)
    const banoP = ps.filter(p => p.tipo === 'Vestidos' && esBano(p)), rol = r => ps.filter(p => r.includes(p.tipo) && !banoP.includes(p)), arriba = rol(['Arriba']), grande = rol(['Abajo', 'Vestidos'])[0];
    const banoTop = !arriba.length && grande?.tipo !== 'Vestidos' ? banoP[0] : null, top = arriba[arriba.length - 1] || banoTop || null;
    if (!top && !grande) return null;
    const L = [], add = (p, r) => { const [w, h] = medidas(p), [lo, hi, pref] = RANGO[r]; L.push({ p, r, w, h, lo, hi, pref, k: ORDEN[r] }); };
    rol(['Accesorios']).slice(0, 2).forEach(p => add(p, 'A'));
    [...rol(['Abrigo']), ...arriba.slice(0, -1), ...banoP.filter(p => p !== banoTop)].forEach(p => add(p, 'C'));
    if (top) add(top, 'T');
    const bolso = rol(['Bolsos'])[0]; if (bolso) add(bolso, 'G');
    if (grande) add(grande, grande.tipo === 'Vestidos' ? 'V' : 'B');
    const zap = rol(['Calzado'])[0]; if (zap) add(zap, 'Z');
    const clave = L.map(x => `${x.p.id}:${x.w.toFixed(1)}x${x.h.toFixed(1)}`).join('|') + '@' + asp.toFixed(2);
    if (COL_CACHE.has(clave)) return COL_CACHE.get(clave);
    const n = L.length, M = Math.min(3, n), T = L.find(x => x.r === 'T'), B = L.find(x => x.r === 'B' || x.r === 'V'), base = B || T;
    // una columna a la altura H: todas sus piezas crecen o encogen a la vez (cada una dentro de su margen) hasta medir H, si pueden
    const escalar = (col, H) => {
      const gaps = COL_G * (col.length - 1), alto = t => col.reduce((s, x) => s + x.h * Math.min(x.hi, Math.max(x.lo, x.pref * t)), 0) + gaps;
      let lo = .2, hi = 4, t;
      if (alto(hi) <= H) t = hi; else if (alto(lo) >= H) t = lo; else { for (let i = 0; i < 24; i++) { const m = (lo + hi) / 2; if (alto(m) < H) lo = m; else hi = m; } t = (lo + hi) / 2; }
      return col.map(x => Math.min(x.hi, Math.max(x.lo, x.pref * t)));
    };
    // dentro de su columna: los accesorios, las capas y lo de arriba suelto, desde arriba; el calzado y lo de abajo (con lo de arriba si va encima), desde abajo; el bolso, en medio
    const colocarCol = (col, s, H) => {
      const conB = col.some(x => x.r === 'B' || x.r === 'V'), grupo = x => x.r === 'A' || x.r === 'C' || (x.r === 'T' && !conB) ? 0 : x.r === 'G' ? 1 : 2;
      const pos = new Array(col.length); let y = 0;
      col.forEach((x, i) => { if (grupo(x) === 0) { pos[i] = y; y += x.h * s[i] + COL_G; } });
      let yb = H; for (let i = col.length - 1; i >= 0; i--) if (grupo(col[i]) === 2) { yb -= col[i].h * s[i]; pos[i] = yb; yb -= COL_G; }
      const med = col.map((x, i) => i).filter(i => grupo(col[i]) === 1), hm = med.reduce((t, i) => t + col[i].h * s[i], 0) + COL_G * Math.max(0, med.length - 1);
      let ym = y + Math.max(0, (yb + COL_G - y - hm) / 2); for (const i of med) { pos[i] = ym; ym += col[i].h * s[i] + COL_G; }
      // sin nada abajo (calzado o lo de abajo), la columna entera va centrada en altura: la capa queda a la altura de la cintura, con poco aire arriba y abajo
      if (!col.some((x, i) => grupo(x) === 2)) { const fin = Math.max(...col.map((x, i) => pos[i] + x.h * s[i])), d = (H - fin) / 2; if (d > 0) for (let i = 0; i < pos.length; i++) pos[i] += d; }
      return pos;
    };
    let mejor = null; const a = new Array(n).fill(0);
    for (let code = 0; code < M ** n; code++) {
      let c = code; for (let i = 0; i < n; i++) { a[i] = c % M; c = Math.floor(c / M); }
      const m = Math.max(...a) + 1; if (new Set(a).size !== m) continue; // columnas seguidas desde la primera
      const cols = Array.from({ length: m }, () => []); a.forEach((j, i) => cols[j].push(i)); cols.forEach(col => col.sort((i, j) => L[i].k - L[j].k));
      const colDe = x => a[L.indexOf(x)];
      if (T && B) { const cT = colDe(T), cB = colDe(B); if (cT === cB) { const col = cols[cT]; if (col[col.indexOf(L.indexOf(T)) + 1] !== L.indexOf(B)) continue; } else if (cB - cT !== 1) continue; }
      if (cols.some(col => col.some(i => L[i].r === 'C') && col.some(i => L[i].r === 'T' || L[i].r === 'B'))) continue; // sobre un vestido sí: ya tiene su parte de arriba y no se confunde
      const cb = colDe(base), Hn = cols[cb].reduce((t, i) => t + L[i].h * L[i].pref, 0) + COL_G * (cols[cb].length - 1);
      for (const f of [.92, 1, 1.08, 1.16, 1.25, 1.35, 1.45, 1.6]) {
        const H0 = Hn * f, esc = cols.map(col => escalar(col.map(i => L[i]), H0));
        const Hs = cols.map((col, j) => col.reduce((t, i, q) => t + L[i].h * esc[j][q], 0) + COL_G * (col.length - 1)), H = Math.max(H0, ...Hs);
        const anchos = cols.map((col, j) => Math.max(...col.map((i, q) => L[i].w * esc[j][q]))), W = anchos.reduce((t, w) => t + w, 0) + COL_GC * (m - 1);
        const out = [], sc = new Map(); let x0 = 0;
        cols.forEach((col, j) => { const pos = colocarCol(col.map(i => L[i]), esc[j], H); col.forEach((i, q) => { const x = L[i], s = esc[j][q], w = x.w * s, h = x.h * s; sc.set(x, s); out.push([x.p, x0 + anchos[j] / 2 - w * eje(x.p), pos[q], w, h, x]); }); x0 += anchos[j] + COL_GC; });
        if (T && B && colDe(T) !== colDe(B)) { // en diagonal: lo de arriba empieza más arriba y se toca en altura con lo de abajo
          const oT = out.find(o => o[5] === T), oB = out.find(o => o[5] === B);
          if (!(oT[2] < oB[2] - 1 && oT[2] + oT[4] >= oB[2] - COL_G - .5 && oT[2] + oT[4] <= oB[2] + .6 * oB[4])) continue;
        }
        const Wb = Math.max(W, H * asp), Hb = Wb / asp;
        // el hueco más grande dentro de una columna (arriba, entre dos piezas o abajo), en proporción al recuadro
        let hueco = 0, xc = 0;
        cols.forEach((col, j) => { const os = out.filter(o => col.includes(L.indexOf(o[5]))).sort((u, v) => u[2] - v[2]); let y = 0;
          for (const o of os) { hueco = Math.max(hueco, (o[2] - y - (y ? COL_G : 0)) * anchos[j]); y = o[2] + o[4]; } hueco = Math.max(hueco, (H - y) * anchos[j]); xc += anchos[j] + COL_GC; });
        let p = out.reduce((t, o) => t + o[3] * o[4], 0) / (Wb * Hb) - 1.6 * hueco / (Wb * Hb);
        for (const [x, s] of sc) p -= (ROPA.has(x.r) ? .25 : .06) * Math.abs(Math.log(s / x.pref));
        if (T && B && colDe(T) !== colDe(B)) p -= .015;
        p -= .002 * cb + .001 * f;
        if (!mejor || p > mejor.p) mejor = { p, out, W, H };
      }
    }
    if (!mejor) return null;
    const xm = Math.min(...mejor.out.map(o => o[1])), xM = Math.max(...mejor.out.map(o => o[1] + o[3]));
    const r = { out: mejor.out.map(([p, x, y, w, h]) => [p, x - xm, y, w, h]), W: xM - xm, H: mejor.H };
    if (COL_CACHE.size > 400) COL_CACHE.clear(); COL_CACHE.set(clave, r);
    return r;
  }
  window.atPrueba = { collage, figura: (...a) => figura(...a), elevar: (...a) => elevar(...a) }; // para las pruebas de herramientas/pruebas/collages.mjs y probar-panuelo-pelo.mjs
  // el look dentro de una caja de W × H px, a la mayor escala que quepa y centrado
  function figura(ps, W, H, fichas) {
    const c = collage(ps, W / H) || lookAt(ps); if (!c) return `<div class="at-look" style="width:${W}px;height:${H}px"></div>`;
    const s = Math.min(W / c.W, H / c.H);
    return `<div class="at-look" style="width:${W}px;height:${H}px"><div class="at-lz" style="width:${(c.W * s).toFixed(1)}px;height:${(c.H * s).toFixed(1)}px">${piezas(c, fichas)}</div></div>`;
  }
  // un look en su baldosa, con aire: un 12 % arriba y abajo y un 17 % a cada lado (24 px y 27 px en la de la ficha; Gabriela: «tiene que quedar más holgado»)
  // 10/11: el look que ya te has probado con el avatar lleva la figura rellena en la esquina (y lo dice a quien no ve la pantalla)
  const baldosa = (ps, W, H, attr = '') => { const pr = yaProbado(ps); if (pr) attr = attr.replace(/aria-label="([^"]*)"/, (m, a) => `aria-label="${a}, ${t('ya te lo has probado', 'already tried on')}"`);
    return `<button class="at-bal" style="width:${W}px;height:${H}px"${attr}>${figura(ps, W - 2 * Math.round(W * .17), H - 2 * Math.round(H * .12))}${pr ? `<span class="at-probado" aria-hidden="true">${IC_PUESTO}</span>` : ''}</button>`; };
  const specDe = specLook;
  const psDe = x => conZapato(x.ids.map(P).filter(Boolean), specDe(x), x.como);
  // los demás sitios que pintan looks (calendario, «Sácale partido»…) usan la misma composición
  const maniquiViejo = maniqui;
  maniqui = function (ps, mini, modo) {
    const c = collage(ps) || lookAt(ps); if (!c) return maniquiViejo(ps, mini, modo);
    return `<div class="lienzo${mini ? ' mini' : ''} at-lienzo" style="aspect-ratio:${c.W.toFixed(1)}/${c.H.toFixed(1)}">${piezas(c)}</div>`;
  };
  const nomLook = c => c?.nombre && !/^(hoy|today|favorito|favourite)\b|\d+$/i.test(c.nombre.trim()) ? c.nombre : '';

  /* ---------- 07/11, «Puesto en mí» (Pro, con avatar; Gabriela: «subiendo dos fotos te hagan todo el análisis y el avatar»): el look se ve puesto en tu avatar
     en lugar del collage; otra vez el mismo botón, vuelve el collage. Lo ya hecho sale del móvil al momento; lo nuevo tarda unos 20 segundos ---------- */
  // 18/11 (Gabriela, panel: «en todas las opciones que salen, borrar, al calendario, eleva tu look, verlo puesto, sustitúyelo por iconos; no podemos tratar ese tipo de
  // botones de dos formas dentro de la app»): las opciones de un look, en una fila de iconos (los mismos de Hoy), cada uno con su nombre para el lector de pantalla
  // y al pasar el ratón; borrar sigue pidiendo confirmación
  const IC_CAL = svg('<rect x="4" y="5.5" width="16" height="14.5" rx="1.5"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/>'), IC_INFO = svg('<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.5M12 7.8v.2"/>');
  const icoAcc = (attr, ic, nombre, cls = '') => `<button class="at-ic-acc${cls}" ${attr} aria-label="${nombre}" title="${nombre}">${ic}</button>`;
  const icoPuesto = ps => { const pr = yaProbado(ps); return icoAcc('data-atl="puesto" data-puesto aria-pressed="false"', IC_PUESTO, pr ? t('Verlo puesto: ya te lo has probado', 'See it on me: already tried on') : t('Verlo puesto', 'See it on me'), ' at-puestob' + (pr ? ' probado' : '')); };
  // 15/12 (cambio 8, B5 de depurar; sí de Gabriela): en un look, cada icono lleva su palabra debajo, como en la ficha (.at-ib); el nombre entero, para el lector de
  // pantalla, contiene la palabra que se ve. Cinco a la vista como mucho y «Borrar» aparte, al final (.at-acc-borrar)
  const icoPal = (attr, ic, w, nombre, cls = '') => `<button class="at-ib${cls}" ${attr} aria-label="${nombre}"><span class="at-ib-c">${ic}</span><span class="at-ib-t" aria-hidden="true">${w}</span></button>`;
  const icoPuestoPal = ps => { const pr = yaProbado(ps); return icoPal('data-atl="puesto" data-puesto aria-pressed="false"', IC_PUESTO, t('Puesto', 'On me'), pr ? t('Verlo puesto: ya te lo has probado', 'See it on me: already tried on') : t('Verlo puesto', 'See it on me'), ' at-ib-puesto' + (pr ? ' probado' : '')); };
  const IC_SWAP = svg('<path d="M8 20V4L5 7M8 4l3 3M16 4v16l-3-3M16 20l3-3"/>'), IC_OTRA = svg('<path d="M20 12a8 8 0 1 1-2.3-5.6M20 4v4h-4"/>');
  // 19/11 (Sheila, 2983): para el «Verlo puesto» del look de un plan del calendario (app.js, panelEvento); la imagen sale en el sitio del look
  // (el look del calendario es un lienzo de app.js: se envuelve en .at-look, que es lo que verPuesto esconde y sustituye)
  window.atPuesto = { probado: ids => yaProbado(ids.map(P).filter(Boolean)), ver: (b, ids) => { const z = b.closest('.ag-panel')?.querySelector('.lk-fig'); if (!z) return;
    if (!z.querySelector('.at-look')) { const w = document.createElement('div'); w.className = 'at-look'; w.append(...z.childNodes); z.append(w); }
    return verPuesto(b, z, ids.map(P).filter(Boolean)); } };
  const botonPuesto = ps => planDemo() === 'pro' && tieneAvatar() ? `<button class="at-puestob${ps && yaProbado(ps) ? ' probado' : ''}" data-puesto aria-pressed="false" aria-label="${ps && yaProbado(ps) ? t('Verlo puesto en mí: ya te lo has probado', 'See it on me: already tried on') : t('Verlo puesto en mí', 'See it on me')}">${IC_PUESTO}</button>` : '';
  // 07/11 (Gabriela: «quiero que el avatar, cuando se pruebe una ropa, se quede ahí fijo»): si lo dejas puesto, al pasar de look sigue puesto; lo ya probado sale del
  // móvil al momento y lo que no te has probado se queda en collage hasta que toques la figura (no se pide solo, para no gastar). Lo último probado se queda en Yo → Tu avatar
  // 12/11 (Sheila: «me gustaría poder [ver] cómo me queda por dentro o semi dentro, como muchas veces se usa»): debajo del look puesto, cómo llevar la de arriba.
  // Sale lo que dice el look; otra manera es otra prueba (≈ 0,03 $), que se guarda aparte. Lo elegido se recuerda para ese look mientras la app está abierta
  const COMO_ELEGIDO = new Map(), idsDe = ps => ps.map(p => p.id).sort().join('+');
  // 12/11 (Gabriela: «mucho texto… muy mal hechos, sin alineación»): palabras cortas en una fila
  // 18/11 (Sheila, 2836): con ropa de hombre, sin «A medias» (por dentro o por fuera, lo clásico; el motor tampoco se la propone)
  // 20/11 (Gabriela, panel: «que dé la opción, cuando tienes una camisa por debajo de un jersey, de ponerla por dentro»): con camisa y jersey, la elección es la de la camisa
  // (el servidor dice cuál va debajo y si asoma por abajo o va metida, puestoBajo)
  const camisaBajo = ps => { const ar = (ps || []).filter(p => p.tipo === 'Arriba').map(p => sinTilde(p.nombre));
    return ar.some(n => /camisa|blusa|\bpolo\b/.test(n) && !/sobrecamisa|camiseta/.test(n)) && ar.some(n => /jersey|sudadera|chaleco de punto|sueter/.test(n)); };
  const COMOS = ps => camisaBajo(ps) ? [['suelta', t('Camisa por fuera', 'Shirt untucked')], ['por dentro', t('Camisa por dentro', 'Shirt tucked in')]]
    : [['suelta', t('Por fuera', 'Untucked')], ...(E.perfil?.ropa === 'hombre' ? [] : [['media', t('A medias', 'Half tucked')]]), ['por dentro', t('Por dentro', 'Tucked in')]];
  // 21/11 con icono; 22/11 (Gabriela, panel: «no me gustan los iconos de por dentro, fuera o medio, vuélvelo a las palabras»): otra vez con palabras
  const comoBt = (v, l, extra) => `<button type="button" data-como="${v}"${extra}>${l}</button>`;
  const comoAplica = ps => { const top = ps.filter(p => p.tipo === 'Arriba').pop(); if (!top || !ps.some(p => p.tipo === 'Abajo')) return false;
    const f = Motor.ficha(top); return !['body', 'top_corto', 'top_deportivo'].includes(f.subtipo) && top.est?.largo !== 'crop' && !/crop|\bcorto\b|body/i.test(top.nombre || ''); };
  // 18/11 (Sheila, 2906: «el avatar sigue saliendo pequeño»): la foto de la IA trae blanco alrededor de la persona; se recorta, con un poco de aire, para que la persona
  // llene el hueco (se busca lo que no es blanco en una copia de 240 px de alto). Si algo falla, la foto tal cual
  const RECORTES = new WeakMap();
  const sinBlanco = bl => { if (RECORTES.has(bl)) return RECORTES.get(bl); const pr = (async () => { try {
    const bm = await createImageBitmap(bl), W = bm.width, H = bm.height, k = Math.min(1, 240 / H), w = Math.max(1, Math.round(W * k)), h = Math.max(1, Math.round(H * k));
    const c = document.createElement('canvas'); c.width = w; c.height = h; const cx = c.getContext('2d', { willReadFrequently: true }); cx.drawImage(bm, 0, 0, w, h);
    const d = cx.getImageData(0, 0, w, h).data; let x0 = w, y0 = h, x1 = -1, y1 = -1, alfa = false;
    for (let y = 0; y < h; y++) for (let i = 0; i < w; i++) { const o = (y * w + i) * 4; if (d[o + 3] < 250) alfa = true; if (d[o + 3] > 16 && Math.min(d[o], d[o + 1], d[o + 2]) < 236) { if (i < x0) x0 = i; if (i > x1) x1 = i; if (y < y0) y0 = y; if (y > y1) y1 = y; } }
    const recorta = !(x1 < 0 || (y1 - y0 + 1) / h > .97); if (!recorta && alfa) return bl;
    const m = .03 * H, X0 = recorta ? Math.max(0, x0 / k - m) : 0, Y0 = recorta ? Math.max(0, y0 / k - m) : 0, X1 = recorta ? Math.min(W, (x1 + 1) / k + m) : W, Y1 = recorta ? Math.min(H, (y1 + 1) / k + m) : H;
    // 21/11, 12:0x (Gabriela, panel: «que sea transparente… que no se vea nada atrás… que siempre esté a favor del modo de la app, como siempre ha estado»): sin fondo,
    // nunca blanco (en modo oscuro salía un cuadro blanco), ni negro (el JPEG pintaba de negro lo transparente). Se guarda con transparencia (WebP; Safari da PNG) y,
    // si la foto llega con fondo blanco (de antes, o si el servidor no pudo quitarlo), lo blanco que toca el borde se vuelve transparente, con el borde suave
    const cc = document.createElement('canvas'), cw = cc.width = Math.round(X1 - X0), ch = cc.height = Math.round(Y1 - Y0), c2 = cc.getContext('2d', { willReadFrequently: !alfa });
    c2.drawImage(bm, X0, Y0, X1 - X0, Y1 - Y0, 0, 0, cw, ch);
    if (!alfa) {
      const id = c2.getImageData(0, 0, cw, ch), q = id.data, n = cw * ch, vis = new Uint8Array(n), pila = [], claro = i => Math.min(q[i * 4], q[i * 4 + 1], q[i * 4 + 2]);
      const ir = i => { if (!vis[i] && claro(i) >= 240) { vis[i] = 1; pila.push(i); } };
      for (let x = 0; x < cw; x++) { ir(x); ir(n - cw + x); } for (let y = 0; y < ch; y++) { ir(y * cw); ir(y * cw + cw - 1); }
      while (pila.length) { const i = pila.pop(), x = i % cw; q[i * 4 + 3] = 0; if (x > 0) ir(i - 1); if (x < cw - 1) ir(i + 1); if (i >= cw) ir(i - cw); if (i < n - cw) ir(i + cw); }
      for (let i = 0; i < n; i++) if (!vis[i]) { const x = i % cw; if ((x > 0 && vis[i - 1]) || (x < cw - 1 && vis[i + 1]) || (i >= cw && vis[i - cw]) || (i < n - cw && vis[i + cw])) { const v = claro(i); if (v > 200) q[i * 4 + 3] = Math.round(255 * (255 - v) / 55); } }
      c2.putImageData(id, 0, 0);
    }
    return await new Promise(r => cc.toBlob(z => r(z || bl), 'image/webp', .92));
  } catch (e) { return bl; } })(); RECORTES.set(bl, pr); return pr; };
  window.atPrueba && (window.atPrueba.sinBlanco = sinBlanco); // herramientas/pruebas/probar-pareja-elige.mjs
  // 18/11 (Sheila, 2906; capturas del vídeo del avatar): la capa medía lo mismo que el look de ropa, que en Hoy se queda bajo por el ancho, y debajo quedaba hueco.
  // Ahora ocupa todo el alto libre de la zona (como `ajustar()` de Hoy); donde la zona no tiene alto fijo, el del look
  const altoCapa = (zona, fig) => { const f = fig.offsetHeight || 0, z = zona.clientHeight; if (!z) return f || 320;
    const resto = [...zona.children].filter(x => x !== fig && !x.classList.contains('at-puesto') && !x.classList.contains('at-flecha') && getComputedStyle(x).position !== 'absolute').reduce((s, x) => s + x.offsetHeight + 6, 0);
    return Math.max(f, Math.floor(z - resto - 12)) || 320; };
  async function verPuesto(b, zona, ps, como, otra, auto, cambio) {
    let fig = zona?.querySelector('.at-look'); if (!fig) return;
    let capa = zona.querySelector('.at-puesto');
    if (b.getAttribute('aria-pressed') === 'true' && !otra && !auto && !cambio) { capa?.remove(); fig.style.display = ''; b.setAttribute('aria-pressed', 'false'); LS.set('tc_ver_avatar', null); return; }
    let el = comoAplica(ps) ? COMO_ELEGIDO.get(idsDe(ps)) || '' : '';
    // 12/11 (Sheila, 2067): la primera vez que se viste ese look, primero se elige cómo llevar la de arriba y se genera una sola imagen ya así.
    // Si ya hay una prueba guardada (la del look o otra manera), sale esa sin preguntar
    if (comoAplica(ps) && !el && clavePuesto(ps)) { // 12/11: también al abrir solo (auto), para encontrar la prueba hecha con otra manera de llevar la de arriba
      const base = clavePuesto(ps), pre = base.split('|')[0] + '~', av = '|' + (E.perfil?.avatarF || ''), P0 = E.puestos || {};
      const hecha = P0[base] instanceof Blob ? '' : COMOS(ps).map(([v]) => v).find(v => P0[pre + v + av] instanceof Blob);
      if (hecha) { el = hecha; COMO_ELEGIDO.set(idsDe(ps), hecha); }
      else if (!auto && !(P0[base] instanceof Blob)) {
        const sug = como || 'suelta', alto0 = altoCapa(zona, fig);
        if (!capa) { capa = document.createElement('div'); capa.className = 'at-puesto'; fig.after(capa); }
        capa.style.height = alto0 + 'px'; fig.style.display = 'none'; b.setAttribute('aria-pressed', 'true'); LS.set('tc_ver_avatar', '1');
        capa.innerHTML = `<p class="at-como-tit" id="at-como-t">${t('¿Cómo llevas la de arriba?', 'How do you wear the top?')}</p>
          <div class="at-como at-como-elegir" role="group" aria-labelledby="at-como-t">${COMOS(ps).map(([v, l]) => comoBt(v, l, v === sug ? ' class="sug"' : '')).join('')}</div>
`;
        capa.querySelectorAll('[data-como]').forEach(x => { x.onclick = e => { e.stopPropagation(); COMO_ELEGIDO.set(idsDe(ps), x.dataset.como); verPuesto(b, zona, ps, como, false, false, true); }; });
        if (b.matches(':focus-visible')) capa.querySelector('[data-como]')?.focus({ preventScroll: true }); // con teclado, el foco pasa a la elección
        return;
      }
    }
    if (b.classList.contains('cargando')) return;
    let r = null;
    if (auto) { r = await puestoEnMi(ps, como, false, true, el); fig = zona.querySelector('.at-look'); if (!r.blob || !fig || !zona.isConnected || b.getAttribute('aria-pressed') === 'true') return; capa = zona.querySelector('.at-puesto'); }
    else LS.set('tc_ver_avatar', '1');
    // 19/11 (Sheila, 3084): si esa manera ya está probada, sale al momento, sin «Vistiéndote…» (parecía que volvía a vestir y a gastar)
    if (!r && !otra) { const g = puestoGuardado(ps, como, el); if (g) { r = g; if (E.puestos?.[g.k] instanceof Blob) fijarPuesto(g.k); } }
    const alto = fig.style.display === 'none' && capa ? capa.offsetHeight : altoCapa(zona, fig);
    if (!capa) { capa = document.createElement('div'); capa.className = 'at-puesto'; fig.after(capa); }
    capa.style.height = alto + 'px'; if (!r) capa.innerHTML = `<p class="at-puesto-esp" role="status">${cargaIco('tc-carga-g')}${t('Vistiéndote…', 'Dressing you…')}</p>`; fig.style.display = 'none';
    b.setAttribute('aria-pressed', 'true');
    if (!r) { b.classList.add('cargando'); r = await puestoEnMi(ps, como, otra, false, el); b.classList.remove('cargando'); }
    if (!capa.isConnected) return;
    if (r.error) { capa.remove(); fig.style.display = ''; b.setAttribute('aria-pressed', 'false'); LS.set('tc_ver_avatar', null); return toast(r.error); }
    if (b.classList.contains('at-puestob') && !b.classList.contains('probado')) { b.classList.add('probado'); b.setAttribute('aria-label', t('Verlo puesto en mí: ya te lo has probado', 'See it on me: already tried on')); }
    const ahora = el || como || 'suelta', opc = comoAplica(ps) ? `<div class="at-como" role="group" aria-label="${t('Cómo llevar la de arriba', 'How to wear the top')}">${COMOS(ps).map(([v, l]) => comoBt(v, l, ` aria-pressed="${v === ahora}"`)).join('')}</div>` : '';
    const vis = await sinBlanco(r.blob); if (!capa.isConnected) return;
    capa.innerHTML = `<img src="${URL.createObjectURL(vis)}" alt="${t('Tú con este look', 'You wearing this look')}"><div class="at-puesto-pie">${opc}<button class="at-puesto-otra av-ico" aria-label="${t('No se parece: otra vez', 'Not right: try again')}" title="${t('Otra vez', 'Try again')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12a7 7 0 1 1-2.1-5"/><path d="M17.5 3.5v4h-4"/></svg></button></div>`;
    capa.querySelector('.at-puesto-otra').onclick = e => { e.stopPropagation(); verPuesto(b, zona, ps, como, true); };
    capa.querySelectorAll('[data-como]').forEach(x => { x.onclick = e => { e.stopPropagation(); if (x.dataset.como === ahora || b.classList.contains('cargando')) return;
      COMO_ELEGIDO.set(idsDe(ps), x.dataset.como); verPuesto(b, zona, ps, como, false, false, true); }; });
  }

  /* ---------- 07/11 (Gabriela: «una opción de elegir una prenda que quieras ponerte sí o sí, y que la app te cree un outfit con esa pieza, o te proponga varios»): en Hoy,
     «Con una prenda»: la eliges y los looks salen todos con ella; primero hasta 3 para la ocasión de hoy y luego para las demás en que encaja, hasta 6. Con el tiempo de
     hoy; si así no sale (un top de verano en noviembre), con el de su estación, y se dice ---------- */
  // 08/11 (Gabriela: «que selecciones una pieza que sí o sí quieras usar, por ejemplo un jean, y que la app te proponga outfits en función del estilo que quieres»):
  // con estilo, el motor busca como si ese fuera tu estilo (solo para esta búsqueda, como en «Inspírate en…») y gana el look que más se le parece
  const FSM = () => Array.isArray(Motor.F) ? Motor.F : Motor.F?.formulas || Object.values(Motor.F || {});
  // 11/12 (Gabriela, panel: «cuando eliges… crear outfit y tú eliges la prenda… te lo hace con los estilos y debería hacer con las ocasiones»): con soloOc, solo esa
  // ocasión y sus planes uno a uno (2 looks por plan, 6 como mucho), para que la lista no sean seis variaciones del mismo plan
  const looksConPrenda = (p, oc0, estilo, soloOc) => {
    const f = Motor.ficha(p), min = Motor.R.puntos.umbrales.pasable, w = E.tiempo?.t != null ? E.tiempo : { t: 18, max: 21, min: 12 }, g = E.perfil?.gustos;
    const ocs = soloOc ? [oc0] : [...new Set([oc0, ...Motor.ocasionesDe(p)].filter(o => o && o !== 'Todos'))];
    const pasos = soloOc ? [null, ...subsFila(oc0).map(x => x.id)].map(sub => ({ plan: oc0, sub })) : ocs.map(plan => ({ plan, sub: null })), porPaso = soloOc ? 2 : 3;
    const m = Math.round((Math.max(f.tmin ?? 5, 5) + Math.min(f.tmax ?? 28, 28)) / 2), tiempos = [w, ...(Math.abs(m - w.t) >= 4 ? [{ t: m, max: m + 3, min: m - 6 }] : [])];
    const a = estilo ? [estilo, '', '', '', [estilo]] : null, FS = a ? FSM() : null, perfil = a ? { ...(E.perfil || {}), estilos: [estilo] } : E.perfil, tope = a ? 99 : 6;
    // de su misma categoría solo entra ella (si no, el motor prueba antes otras parejas y la elegida casi no llega)
    const pool = activas().filter(x => x.id === p.id || (x.estado !== 'lavar' && Motor.ficha(x).cat !== f.cat)), vistos = new Set(), out = []; // 20/12: sin la ropa sucia
    // 08/11: si con su ropa solo salen looks a los que les falta una capa (la camiseta blanca del clóset de ejemplo: «Con tu ropa aún no sale un look» mientras Hoy
    // la enseñaba con su nota), se enseñan esos, como en Hoy, con la nota de la capa que falta
    // 21/12 (Moda, C1): lo ya enseñado en otro plan cuesta un poco; como mucho una americana o un abrigo de paño de protagonista. Con estilo pedido, no castiga
    const gast = { capa: new Map(), arriba: new Map(), calzado: new Map(), bolso: new Map(), prota: 0 }, PEN = { capa: .10, arriba: .10, calzado: .05, bolso: .03 }, PROTA = ['americana', 'abrigo_lana'];
    const coste = l => a ? 0 : Object.keys(PEN).reduce((s, k) => s + (l[k] ? PEN[k] * (gast[k].get(l[k].id) || 0) : 0), 0) + (PROTA.includes(l.capa?._f?.subtipo) ? .15 * gast.prota : 0);
    const gastar = l => { for (const k of Object.keys(PEN)) if (l[k]) gast[k].set(l[k].id, (gast[k].get(l[k].id) || 0) + 1); if (PROTA.includes(l.capa?._f?.subtipo)) gast.prota++; };
    const buscar = casiVale => { for (const tiempo of tiempos) { if (out.length >= 2) break;
      for (const { plan, sub } of pasos) { if (out.length >= tope) break;
        const r = Motor.looks({ prendas: pool, tiempo, plan, ...(sub ? { sub } : {}), perfil, n: 8, hoy: hoyISO(), ...(plan === 'Noche' ? { hora: 20 } : {}), excluir: g?.fuera || [], pro: planDemo() === 'pro', colorEstacion: EST_COLOR[E.perfil?.colores?.est], depurar: true, complementos: ['bolso', 'accesorio'].includes(f.cat), ...(a ? { afin: [estilo] } : {}) });
        const ls = (r.todos || []).filter(l => (casiVale ? l.casi : !l.veto.duros.length && !l.casi) && l.nota >= min && Motor.claveLook(l).split(',').includes(p.id) && !vistos.has(Motor.claveLook(l)))
          .map(l => ({ l, s: a ? notaArq(a, l, FS).n : l.nota })).sort((x, y) => y.s - x.s);
        // 21/12 (Moda, C1; Gabriela: «que los looks sean más variados… más distintivo»): dentro de la banda de calidad se reparte entre planes la capa, la de arriba, el zapato y el bolso
        const mejor = ls[0]?.s ?? 0, enBanda = ls.filter(x => x.s >= mejor - .18), pos = enBanda.length >= porPaso ? enBanda : ls;
        let n = 0; while (n < porPaso && out.length < tope) {
          const sig = pos.filter(x => !x.hecho).sort((x, y) => (y.s - coste(y.l)) - (x.s - coste(x.l)))[0]; if (!sig) break; sig.hecho = true;
          const { l, s } = sig, x = Motor.aPropuesta(casiVale ? { ...l, faltaCapa: true } : l), kx = [...x.ids].sort().join(); // con los «casi», como hace el motor en Hoy
          if (vistos.has(kx) || !deVerdad(plan, [x]).length) continue; // las mismas prendas, una vez (los «casi» repetían el look con otra capa que falta)
          vistos.add(Motor.claveLook(l)); vistos.add(kx); out.push({ ...x, tipo: 'con', ocasion: plan, ...(sub ? { sub } : {}), conT: tiempo === w ? null : tiempo.t, _s: s }); gastar(l); n++; }
      } } };
    buscar(false); if (!out.length) buscar(true);
    return a ? out.sort((x, y) => y._s - x._s).slice(0, 6) : out;
  };
  window.atPrueba.looksConPrenda = looksConPrenda;
  Object.assign(window.atPrueba, { abrirConPrenda: () => abrirConPrenda(), abrirCompra: () => abrirCompra(),
    compraLista: it => { E.compra = { fase: 'listo', it }; calcularCompra(E.compra); abrirCompra(); return E.compra; } }); // compraLista: herramientas/pruebas/probar-sheila-1612.mjs (sin foto ni reconocedor)

  /* ---------- 12/11 (Sheila, mensaje 2084: «tocar una prenda e intercambiarla por una del mismo grupo… me voy a poner esto de noche y me gusta pero usaría tacones,
     entonces toco en los zapatos y los intercambio por tacones… así como interactivo»): al tocar una prenda del look de Hoy salen las de su mismo tipo, primero las que
     mejor van con el resto del look (el juez del motor, con la ocasión y el tiempo de hoy) y al final las que pegan menos; elegir una cambia el look al momento.
     Su ficha sigue a un toque, arriba del panel ---------- */
  const K_JUEZ = { Abajo: 'abajo', Vestidos: 'vestido', Abrigo: 'capa', Calzado: 'calzado', Bolsos: 'bolso' };
  const juezDe = (ps, plan) => {
    const o = { tiempo: E.tiempo?.t != null ? E.tiempo : { t: 18, max: 21, min: 12 }, plan: plan || 'Diario', perfil: E.perfil, hoy: hoyISO(), hora: new Date().getHours(), prendas: limpias() }; // 10/12: con su clóset, el juez cuenta lo aprendido de ella (motor.js, juzgar)
    for (const p of ps) { if (p.muestra) continue;
      if (p.tipo === 'Arriba') { if (esCapa(p) && !o.capa) o.capa = p; else if (!o.arriba) o.arriba = p; else if (!o.base_interior) o.base_interior = p; }
      else if (p.tipo === 'Accesorios') { if (!o.accesorio) o.accesorio = p; }
      else if (K_JUEZ[p.tipo] && !o[K_JUEZ[p.tipo]]) o[K_JUEZ[p.tipo]] = p; }
    if (o.capa && !o.arriba) { o.arriba = o.capa; delete o.capa; }
    try { const j = Motor.juzgar(o); return { nota: j.nota, duros: j.veto.duros }; } catch (e) { return { nota: -9, duros: [] }; }
  };
  // 05/12 (Gabriela, panel: «cuando en Hoy me sale lo que me toca ponerme y edito piezas, esa edición no me sale en los outfits del viaje»): lo que se cambia en Hoy en un
  // look apuntado (del calendario o del viaje) se guarda en ese plan y, si es del viaje, en el viaje (antes solo cambiaba lo que se veía en Hoy)
  // 06/12 (Gabriela, panel: «que se pueda revertir en cualquier [momento] la acción a la anterior»): antes de cada cambio en un viaje se guarda cómo estaba
  // (looks y maleta), hasta 15 pasos, dentro del propio viaje; «Deshacer» vuelve al paso anterior, una y otra vez
  const fotoViaje = v => ({ t: Date.now(), plan: v.plan.map(d => ({ ids: d.ids.slice(), zspec: d.zspec ?? null, como: d.como ?? null, otros: d.otros ? d.otros.slice() : null })), listo: (v.listo || []).slice() });
  const apuntarViaje = v => { v.hist = [...(v.hist || []), fotoViaje(v)].slice(-15); };
  const deshacerViaje = async v => { const h = (v.hist || []).pop(); if (!h) return toast(t('No hay nada que deshacer', 'Nothing to undo'));
    h.plan.forEach((x, k) => { const d = v.plan[k]; if (!d) return; d.ids = x.ids; d.zspec = x.zspec; d.como = x.como; if (x.otros) d.otros = x.otros; else delete d.otros; });
    v.listo = h.listo; v.editado = 1; viajeFueraDelCalendario(v); viajeAlCalendario(v); E.propuestas = []; await guardar();
    if (document.getElementById('at-viaje')) abrirViaje(v.id); else if (E.pantalla === 'hoy') pintarHoy(); toast(t('Deshecho: el viaje vuelve a como estaba', 'Undone: the trip is back as it was')); };
  const alPlanDeHoy = (pr, ids) => { const ev = pr?.tipo === 'agenda' ? pr.ev : null; if (!ev?.id || !ids?.length) return; const a = E.agenda[diaISO(new Date())]; if (a) a.looks = { ...(a.looks || {}), [ev.id]: [...ids] };
    const m = /^vj(.+)-(\d+)$/.exec(ev.id), v = m && viajes().find(x => x.id === m[1]), d = v?.plan?.[+m[2]]; if (d) { apuntarViaje(v); d.ids = [...ids]; v.editado = 1; } guardar(); };
  function cambiarPieza(pr, ps, id, oc, alHecho, extra) { // 19/11: con alHecho(ids), en una idea o un look guardado (Sheila, 2632); sin él, en Hoy. 20/11: extra(prendas) da el
    // motivo por el que además combina menos (en En pareja, que ya no va con el look de tu pareja) o ''
    const p = ps.find(x => x.id === id) || P(id); if (!p || !pr) return;
    const prA = !alHecho && pr.tipo === 'propuesta' && E.plan && E.plan !== 'Todos' && !pr.sub ? { ...pr, sub: subHoy(E.plan) || undefined } : pr; // 10/12 (A1): el plan de Hoy, para apuntarlo con el cambio
    const resto = ps.filter(x => x.id !== id && !x.muestra);
    // solo cuentan los vetos que trae la prenda nueva: los que ya tenía el look (p. ej. «falta una capa») no son culpa suya
    const ya = new Set(juezDe(ps, oc).duros.map(v => v.id));
    const cands = limpias().filter(q => q.tipo === p.tipo && q.id !== id && !ps.some(x => x.id === q.id) && urlCat(q) && !sinFoto(q) && (esBano(q) === esBano(p)))
      .map(q => { const j = juezDe([...resto, q], oc), nuevos = j.duros.filter(v => !ya.has(v.id)), ex = extra ? extra([...resto, q]) : ''; return { q, nota: j.nota, duro: nuevos.length > 0 || !!ex, por: nuevos[0]?.mensaje || ex }; })
      .sort((a, b) => (a.duro - b.duro) || (b.nota - a.nota));
    const celda = x => `<button class="at-cel${conCat(x.q) ? '' : ' sin-cat'}${x.duro ? ' no' : ''}" data-otrapz="${esc(x.q.id)}" aria-label="${esc(x.q.nombre)}${x.duro ? ', ' + (idioma() === 'en' || !x.por ? t('combina menos con este look', 'goes less well with this look') : esc(x.por.replace(/\.$/, '').toLowerCase())) : ''}"><img src="${urlCat(x.q)}" alt=""></button>`;
    const bien = cands.filter(x => !x.duro), menos = cands.filter(x => x.duro);
    // 18/11 (Sheila, 2842): un complemento (cinturón, bolso, gafas…) se puede quitar del look; 19/11 (Sheila, 3061: «la opción sin prenda… para eliminar una prenda de capa»):
    // también un abrigo o una chaqueta, y una prenda de arriba si queda otra (o un vestido): nunca el calzado ni la única de arriba o de abajo
    const queda = k => resto.some(x => k.includes(x.tipo));
    const compl = pr.ids.includes(id) && (['Accesorios', 'Bolsos', 'Abrigo'].includes(p.tipo) || (p.tipo === 'Arriba' && queda(['Arriba', 'Vestidos'])));
    const html = `<div class="at-cam-actual"><img src="${urlCat(p)}" alt=""><div><p>${esc(p.nombre)}</p><span class="at-cam-acc">${icoAcc('data-camficha', I.info, t('Ver su ficha', 'See its details'))}${compl ? icoAcc('data-quitapz', I.cerrar, t('Quitar del look', 'Remove from the look')) : ''}</span></div></div>`
      + (cands.length ? `<p class="at-con-txt">${t('Elige otra: primero las que mejor van con el resto del look.', 'Pick another: the ones that go best with the rest of the look come first.')}</p>`
        + (bien.length ? `<div class="at-con-rej">${bien.map(celda).join('')}</div>` : '')
        + (menos.length ? `<h2 class="at-cam-sub">${t('Combinan menos con este look', 'Go less well with this look')}</h2><div class="at-con-rej">${menos.map(celda).join('')}</div>` : '')
        : `<p class="at-con-txt">${t('No tienes otra prenda de este tipo en tu clóset.', 'You have no other garment of this kind in your closet.')}</p>`);
    abrirPanel(t('Cambiar esta prenda', 'Swap this garment'), html, cap => {
      cap.querySelector('[data-camficha]').onclick = () => { cap.remove(); abrirFicha(id); };
      const qz = cap.querySelector('[data-quitapz]'); if (qz) qz.onclick = async () => { if (!await confirmar(t(`¿Quitar ${p.nombre.toLowerCase()} del look?`, `Remove ${p.nombre.toLowerCase()} from the look?`), t('Se quita solo de este look.', 'It leaves this look only.'), t('Quitar', 'Remove'))) return; cap.remove(); const ent = anotarCambio(id, null, pr.ids, pr.ocasion, prA); guardar(); /* 10/12 (A2): como el «−» */ if (alHecho) { const antes = pr.ids.slice(); alHecho(pr.ids.filter(x => x !== id)); return toast(t(`Sin ${p.nombre.toLowerCase()}`, `Without ${p.nombre.toLowerCase()}`), [t('Deshacer', 'Undo'), () => { quitarCambio(ent); alHecho(antes); guardar(); }]); } const nuevo = { ...pr, ids: pr.ids.filter(x => x !== id), cambiada: 1, orig: pr.orig || pr }; if (nuevo.tipo === 'conjunto') { delete nuevo.tipo; delete nuevo.c; } alPlanDeHoy(pr, nuevo.ids);
        const i = E.propuestas.indexOf(pr); if (i >= 0) E.propuestas[i] = nuevo; else { E.propuestas.unshift(nuevo); E.hoyIdx = 0; } pintarHoy(); toast(t(`Sin ${p.nombre.toLowerCase()}`, `Without ${p.nombre.toLowerCase()}`), [t('Deshacer', 'Undo'), () => { quitarCambio(ent); guardar(); const j = E.propuestas.indexOf(nuevo); if (j >= 0) E.propuestas[j] = pr; alPlanDeHoy(pr, pr.ids); pintarHoy(); }]); };
      cap.addEventListener('click', e => { const b = e.target.closest('[data-otrapz]'); if (!b) return; cap.remove();
        const q = P(b.dataset.otrapz), ids = pr.ids.includes(id) ? pr.ids.map(x => x === id ? q.id : x) : [...pr.ids, q.id];
        anotarCambio(pr.ids.includes(id) ? id : null, q.id, pr.ids, pr.ocasion, prA); guardar();
        if (alHecho) { const x = cands.find(c => c.q.id === q.id); alHecho(ids); return toast(avisoCon(q, x)); }
        const nuevo = { ...pr, ids, cambiada: 1, orig: pr.orig || pr }; if (nuevo.tipo === 'conjunto') { delete nuevo.tipo; delete nuevo.c; } alPlanDeHoy(pr, ids);
        const i = E.propuestas.indexOf(pr); if (i >= 0) E.propuestas[i] = nuevo; else { E.propuestas.unshift(nuevo); E.hoyIdx = 0; }
        const x = cands.find(c => c.q.id === q.id); // si pega menos, se cambia igual y se dice por qué (el mensaje del veto del motor)
        pintarHoy(); toast(x?.duro && x.por && idioma() !== 'en' ? `Con ${q.nombre.toLowerCase()}. Ojo: ${x.por.charAt(0).toLowerCase() + x.por.slice(1)}` : t(`Con ${q.nombre.toLowerCase()}`, `With ${q.nombre.toLowerCase()}`)); });
    });
  }

  const avisoCon = (q, x) => x?.duro && x.por && idioma() !== 'en' ? `Con ${q.nombre.toLowerCase()}. Ojo: ${x.por.charAt(0).toLowerCase() + x.por.slice(1)}` : t(`Con ${q.nombre.toLowerCase()}`, `With ${q.nombre.toLowerCase()}`);
  // 19/11 (Sheila, 2632, 2647, 2649 y 3060: «en esta pantalla vamos a dar una opción de agregar prenda… de forma independiente por el usuario», p. ej. una gabardina):
  // en una idea o en un look guardado, el «+» añade una prenda de su clóset, por categorías (primero abrigos) y dentro de cada una primero las que mejor van con el resto;
  // las que el motor ve peor van al final de su categoría, más claras, y si la elige se dice por qué. Sin segundo calzado, bolso ni parte de abajo
  function anadirPrenda(pr, ps, oc, alHecho) {
    const base = ps.filter(x => !x.muestra), tiene = k => base.some(p => p.tipo === k), abajo = tiene('Abajo') || tiene('Vestidos');
    const fuera = { Calzado: tiene('Calzado'), Abajo: abajo, Vestidos: abajo, Bolsos: tiene('Bolsos') }, ya = new Set(juezDe(base, oc).duros.map(v => v.id));
    const cands = limpias().filter(q => !pr.ids.includes(q.id) && !fuera[q.tipo] && urlCat(q) && !sinFoto(q) && !esBano(q))
      .map(q => { const j = juezDe([...base, q], oc), nuevos = j.duros.filter(v => !ya.has(v.id)); return { q, nota: j.nota, duro: nuevos.length > 0, por: nuevos[0]?.mensaje || '' }; });
    const celda = x => `<button class="at-cel${conCat(x.q) ? '' : ' sin-cat'}${x.duro ? ' no' : ''}" data-anpz="${esc(x.q.id)}" aria-label="${esc(x.q.nombre)}${x.duro ? ', ' + (idioma() === 'en' || !x.por ? t('combina menos con este look', 'goes less well with this look') : esc(x.por.replace(/\.$/, '').toLowerCase())) : ''}"><img src="${urlCat(x.q)}" alt=""></button>`;
    const orden = ['Abrigos', ...CATS_ORDEN.filter(c => c !== 'Abrigos')], grupos = orden.map(c => [c, cands.filter(x => catDe(x.q) === c).sort((a, b) => (a.duro - b.duro) || (b.nota - a.nota))]).filter(([, l]) => l.length);
    const html = cands.length ? `<p class="at-con-txt">${t('Primero las que mejor van con el resto del look.', 'The ones that go best with the rest of the look come first.')}</p>`
      + grupos.map(([c, l]) => `<h2 class="at-cam-sub">${esc(catTxt(c))}</h2><div class="at-con-rej">${l.map(celda).join('')}</div>`).join('')
      : `<p class="at-con-txt">${t('No te quedan prendas que añadir a este look.', 'You have no garments left to add to this look.')}</p>`;
    abrirPanel(t('Añadir una prenda', 'Add a garment'), html, cap => cap.addEventListener('click', e => { const b = e.target.closest('[data-anpz]'); if (!b) return; cap.remove();
      const q = P(b.dataset.anpz), x = cands.find(c => c.q.id === q.id); anotarCambio(null, q.id, pr.ids, pr.ocasion, pr); guardar(); alHecho([...pr.ids, q.id]); toast(avisoCon(q, x)); }));
  }
  // 26/11 (Gabriela, panel: «como mismo puedes añadir una prenda deberías también poder quitarla»): junto al «+», el «−» abre las prendas que se pueden quitar del look.
  // Las mismas que «Quitar del look» de cada prenda (19/11, Sheila, 2842 y 3061): complementos, bolso, abrigo o chaqueta y una de arriba si queda otra o un vestido;
  // nunca el calzado ni la única de arriba o de abajo. El botón solo sale si hay alguna
  const quitables = (pr, ps) => ps.filter(p => !p.muestra && pr.ids.includes(p.id) && (['Accesorios', 'Bolsos', 'Abrigo'].includes(p.tipo) || (p.tipo === 'Arriba' && ps.some(x => x.id !== p.id && !x.muestra && ['Arriba', 'Vestidos'].includes(x.tipo)))));
  const icoQuitar = (pr, ps) => quitables(pr, ps).length ? icoAcc('data-atl="quitar"', I.menos, t('Quitar una prenda', 'Remove a garment')) : '';
  function quitarPrenda(pr, ps, alHecho) {
    const qs = quitables(pr, ps); if (!qs.length) return;
    const celda = q => `<button class="at-cel${conCat(q) ? '' : ' sin-cat'}" data-qtpz="${esc(q.id)}" aria-label="${t('Quitar', 'Remove')} ${esc(q.nombre.toLowerCase())}"><img src="${urlCat(q) || ''}" alt=""></button>`;
    const html = `<p class="at-con-txt">${t('Toca la que quieres quitar.', 'Tap the one you want to remove.')}</p><div class="at-con-rej">${qs.map(celda).join('')}</div>`;
    abrirPanel(t('Quitar una prenda', 'Remove a garment'), html, cap => cap.addEventListener('click', async e => { const b = e.target.closest('[data-qtpz]'); if (!b) return; const q = P(b.dataset.qtpz);
      if (!await confirmar(t(`¿Quitar ${q.nombre.toLowerCase()} del look?`, `Remove ${q.nombre.toLowerCase()} from the look?`), t('Se quita solo de este look.', 'It leaves this look only.'), t('Quitar', 'Remove'))) return; cap.remove();
      const antes = pr.ids.slice(), ent = anotarCambio(q.id, null, pr.ids, pr.ocasion, pr); guardar(); alHecho(pr.ids.filter(x => x !== q.id)); toast(t(`Sin ${q.nombre.toLowerCase()}`, `Without ${q.nombre.toLowerCase()}`), [t('Deshacer', 'Undo'), () => { quitarCambio(ent); alHecho(antes); guardar(); }]); })); // 10/12 (A3): «Deshacer» saca la quita apuntada // 04/12: lo quitado con «−», apuntado (Moda C1)
  }
  window.atPrueba && (window.atPrueba.quitarPrenda = (pr, ps, alHecho) => quitarPrenda(pr, ps, alHecho)); // herramientas/pruebas/probar-confirmar.mjs
  // 15/12 (cambio 7, B4 de depurar; sí de Gabriela, con la maqueta equipo/producto/cambio7-prendas/antes-despues.jpg): un solo botón «Prendas», con la percha, en lugar
  // del «+» y el «−» de noviembre (Sheila, 19/11; Gabriela, 26/11), que ahora ella aprueba cambiar. Abre un panel con «Quitar» (las mismas que el «−», con su
  // confirmación y «Deshacer») y «Añadir» (las mismas que el «+», por categorías y primero las que mejor van). Si el look ya no es el original, arriba
  // «Volver al look original» (antes, otro icono en la fila). Al tocar una prenda del look sigue saliendo «Cambiar esta prenda»
  function abrirPrendas(pr, ps, oc, alHecho, alOriginal) {
    const qs = quitables(pr, ps), base = ps.filter(x => !x.muestra), tiene = k => base.some(p => p.tipo === k), abajo = tiene('Abajo') || tiene('Vestidos');
    const fuera = { Calzado: tiene('Calzado'), Abajo: abajo, Vestidos: abajo, Bolsos: tiene('Bolsos') }, ya = new Set(juezDe(base, oc).duros.map(v => v.id));
    const cands = limpias().filter(q => !pr.ids.includes(q.id) && !fuera[q.tipo] && urlCat(q) && !sinFoto(q) && !esBano(q))
      .map(q => { const j = juezDe([...base, q], oc), nuevos = j.duros.filter(v => !ya.has(v.id)); return { q, nota: j.nota, duro: nuevos.length > 0, por: nuevos[0]?.mensaje || '' }; });
    const celdaQ = q => `<button class="at-cel at-pr-q${conCat(q) ? '' : ' sin-cat'}" data-qtpz="${esc(q.id)}" aria-label="${t('Quitar', 'Remove')} ${esc(q.nombre.toLowerCase())}"><img src="${urlCat(q) || ''}" alt=""><span class="at-pr-menos" aria-hidden="true">${I.menos}</span></button>`;
    const celdaA = x => `<button class="at-cel${conCat(x.q) ? '' : ' sin-cat'}${x.duro ? ' no' : ''}" data-anpz="${esc(x.q.id)}" aria-label="${t('Añadir', 'Add')} ${esc(x.q.nombre.toLowerCase())}${x.duro ? ', ' + (idioma() === 'en' || !x.por ? t('combina menos con este look', 'goes less well with this look') : esc(x.por.replace(/\.$/, '').toLowerCase())) : ''}"><img src="${urlCat(x.q)}" alt=""></button>`;
    const orden = ['Abrigos', ...CATS_ORDEN.filter(c => c !== 'Abrigos')], grupos = orden.map(c => [c, cands.filter(x => catDe(x.q) === c).sort((a, b) => (a.duro - b.duro) || (b.nota - a.nota))]).filter(([, l]) => l.length);
    const html = (alOriginal ? `<p class="at-pr-orig"><button class="at-enlace" data-prorig>${I.deshacer}<span>${t('Volver al look original', 'Back to the original look')}</span></button></p>` : '')
      + (qs.length ? `<h2 class="at-pr-h">${t('Quitar', 'Remove')}</h2><p class="at-con-txt">${t('Toca la que quieres quitar.', 'Tap the one you want to remove.')}</p><div class="at-con-rej">${qs.map(celdaQ).join('')}</div>` : '')
      + `<h2 class="at-pr-h">${t('Añadir', 'Add')}</h2>` + (cands.length ? `<p class="at-con-txt">${t('Primero las que mejor van con el resto del look.', 'The ones that go best with the rest of the look come first.')}</p>`
        + grupos.map(([c, l]) => `<h3 class="at-cam-sub">${esc(catTxt(c))}</h3><div class="at-con-rej">${l.map(celdaA).join('')}</div>`).join('')
        : `<p class="at-con-txt">${t('No te quedan prendas que añadir a este look.', 'You have no garments left to add to this look.')}</p>`);
    abrirPanel(t('Prendas', 'Garments'), html, cap => { cap.classList.add('at-pr-capa'); cap.addEventListener('click', async e => {
      if (e.target.closest('[data-prorig]')) { cap.remove(); return alOriginal(); }
      const bq = e.target.closest('[data-qtpz]');
      if (bq) { const q = P(bq.dataset.qtpz); if (!await confirmar(t(`¿Quitar ${q.nombre.toLowerCase()} del look?`, `Remove ${q.nombre.toLowerCase()} from the look?`), t('Se quita solo de este look.', 'It leaves this look only.'), t('Quitar', 'Remove'))) return; cap.remove();
        const antes = pr.ids.slice(), ent = anotarCambio(q.id, null, pr.ids, pr.ocasion, pr); guardar(); alHecho(pr.ids.filter(x => x !== q.id));
        return toast(t(`Sin ${q.nombre.toLowerCase()}`, `Without ${q.nombre.toLowerCase()}`), [t('Deshacer', 'Undo'), () => { quitarCambio(ent); alHecho(antes); guardar(); }]); }
      const ba = e.target.closest('[data-anpz]'); if (!ba) return; cap.remove();
      const q = P(ba.dataset.anpz), x = cands.find(c => c.q.id === q.id); anotarCambio(null, q.id, pr.ids, pr.ocasion, pr); guardar(); alHecho([...pr.ids, q.id]); toast(avisoCon(q, x)); }); });
  }
  window.atPrueba && (window.atPrueba.abrirPrendas = (pr, ps, oc, alHecho, alOriginal) => abrirPrendas(pr, ps, oc, alHecho, alOriginal));

  // 16/12 (Gabriela: «si en invierno propone vestidos, que recomiende térmicas»): con vestido o falda y frío, una línea debajo del look en Hoy y en las ideas
  // (Motor.medias: térmicas por debajo de 11 °C, tupidas por debajo de 14 °C; ni con ropa de hombre, ni en la playa, ni bajo techo). En un plan del calendario
  // ya lo dice notaFrio de app.js
  const NOCHE_SUB = ['N1', 'N2', 'N3', 'N4', 'N5', 'E3', 'E4', 'D2', 'E7'];
  const mediasNota = (ps, oc, sub, w, hora) => { if (typeof Motor === 'undefined' || !Motor.medias || !w) return '';
    const h = hora != null ? hora : oc === 'Noche' || NOCHE_SUB.includes(sub) ? 21 : new Date().getHours(); let m = null;
    try { m = Motor.medias({ prendas: ps.filter(p => p && !p.muestra), plan: oc, sub: sub || undefined, tiempo: w, hora: h, perfil: E.perfil }); } catch (e) { m = null; }
    return m ? `<p class="at-nota at-medias">${m === 'termicas' ? t('Con medias térmicas', 'With thermal tights') : t('Con medias tupidas', 'With opaque tights')}</p>` : ''; };

  /* ---------- HOY: el nombre, la fecha con el tiempo, el look grande y quieto; debajo, la ocasión y «Me lo pongo» ---------- */
  pintarHoy = function () {
    if (E.perfil?.alta) setTimeout(preguntarPrimerDia, 400); // 15/12 (cambio 12): las preguntas del primer día, en una sola ventana; «Afina tus looks», solo en Yo › Mi estilo
    const pant = $('p-hoy'), w = E.tiempo, planHoy = eventoAhora()?.oc;
    // 15/12, noche (entrada nueva, EV2): sin plan de hoy, Hoy empieza por la primera ocasión que eligió en «¿Para qué te vistes más?» (la primera que su ropa permite)
    const ocFav = EV2 && !planHoy && !E.propuestas.length ? (E.perfil?.ocasionesFav || []).find(o => OCASIONES.includes(o) && hayOcasion(o)) : null;
    if (!E.propuestas.length) { E.hoyFalta = null; E.plan = planHoy && hayOcasion(planHoy) ? planHoy : E.hoyDiario && hayOcasion('Diario') ? 'Diario' : ocFav || 'Todos'; proponer(); if (!E.propuestas.length && E.plan !== 'Todos') { E.hoyFalta = E.plan; E.plan = 'Todos'; proponer(); E.propuestas = masCercanos(E.hoyFalta, E.propuestas); } }
    // 17/11 (Sheila, 2584: al cambiar de ocasión «no le genera look»): el look que te has puesto hoy sale el primero al abrir, pero si eliges otra ocasión o un plan
    // concreto, Hoy salta al primer look de lo elegido (el puesto sigue con la flecha). Antes salía otra vez «Lo llevas hoy» y parecía que no cambiaba nada
    // 20/11 (Gabriela, panel: «que salga en Hoy directamente cuando yo dé en Noche»): con la ocasión, primero el look apuntado para un plan de hoy de esa ocasión (el de pareja o del calendario)
    if (E.hoySalto) { const sub = E.hoySalto === 'sub'; E.hoySalto = null; const hd = diaISO(new Date());
      const pl = sub ? new Set() : new Set(eventosDe(hd).filter(e => e.oc === E.plan).map(e => lookDe(hd, e)).filter(Boolean).map(claveLook)), jp = pl.size ? E.propuestas.findIndex(x => x.tipo === 'agenda' && pl.has(claveLook(x.ids))) : -1;
      const j = jp >= 0 ? jp : E.propuestas.findIndex(x => !x.puesto && (sub ? x.tipo === 'propuesta' : x.tipo !== 'agenda' || x.ocasion === E.plan)); if (j > 0) E.hoyIdx = j; }
    const lista = E.propuestas; if ((E.hoyIdx || 0) >= lista.length) E.hoyIdx = 0; const pr = lista[E.hoyIdx || 0];
    const dia = new Date().toLocaleDateString(loc(), { weekday: 'long', day: 'numeric' }).replace(',', '');
    const cielo = w ? (w.clave === 'solnube' ? 'sol' : ['lluvia', 'tormenta'].includes(w.clave) ? 'nube' : w.clave) : null;
    const lluvia = !w ? '' : ['lluvia', 'tormenta'].includes(w.clave) ? `<span>${ICO_T.lluvia}${t('lloviendo', 'raining')}</span>` : horaLluvia(w) != null ? `<span>${ICO_T.lluvia}${lluviaA(horaLluvia(w))}</span>` : '';
    // 18/11 (Sheila, 2744 y 2770: «la hora sale mal» en la pantalla principal): junto a la fecha solo salía la gota y «15:00», y se leía como la hora de ahora
    const cab = `<header class="at-cab"><span class="at-marca"><svg viewBox="0 0 100 100" aria-hidden="true"><use href="#i129"/></svg>Tu<span>Closet</span></span>
      <p class="at-fecha"><span>${dia}</span>${w ? `<span>${ICO_T[cielo] || ICO_T.nube}${w.t}°</span>${lluvia}` : ''}</p></header>`; // 18/11: cada parte sin partirse; si no cabe, la lluvia baja entera a otra línea
    // la ocasión, arriba bajo la fecha; al tocarla, todas para elegir
    // 15/11 (Sheila, 2135): con la fila abierta, debajo de las ocasiones, los planes concretos de la elegida (opcional); el elegido sale junto a la ocasión
    const subO = o => subHoy(o), ocTxt = o => ocNombre(o) + (subO(o) ? ' · ' + subNom(subO(o)) : '');
    const ocBoton = o => `<button class="at-oc" data-hzpreg aria-expanded="${!!E.hzPreg}" aria-label="${ocTxt(o)}: ${t('cambiar la ocasión', 'change the occasion')}">${ocTxt(o)}${I.abajo}</button>`;
    const subsDe = o => { const s0 = subO(o), ss = subsFila(o, s0); return ss.length ? `<div class="at-fila at-subs" role="group" aria-label="${t('Qué plan es', 'What kind of plan')} (${t('opcional', 'optional')})">${ss.map(x => `<button class="${x.id === s0 ? 'on' : ''}" data-hzsub="${esc(x.id)}" aria-pressed="${x.id === s0}">${t(x.nombre, x.en)}</button>`).join('')}</div>` : ''; };
    const ocsDe = o => E.hzPreg ? `<div class="at-fila at-ocs">${OCASIONES.map(x => `<button class="${x === o ? 'on' : ''}" data-hzoc="${x}">${ocNombre(x)}${DOS}</button>`).join('')}</div>${OCASIONES.includes(o) ? subsDe(o) : ''}` : '';
    // Gabriela, 03/11: «este texto debe aparecer en la pestaña donde no haya ropa para esa ocasión, por ejemplo de deporte, no en diario»: si la ocasión de hoy no tiene
    // ropa, se dice ahí, sin inventar un look, y se ofrece uno de diario (que ya no lleva el aviso)
    if (E.hoyDiarioDe !== planHoy) E.hoyDiario = false;
    if (planHoy && !hayOcasion(planHoy) && !E.hoyDiario) {
      const f = faltaPara(planHoy), o = ocNombre(planHoy).toLowerCase(), y = f.length < 2 ? f.join('') : f.slice(0, -1).join(', ') + t(' y ', ' and ') + f[f.length - 1];
      pant.innerHTML = `<div class="at-pant">${cab.replace('</header>', `<div class="at-cab-fila">${ocBoton(planHoy)}</div></header>`)}${ocsDe(planHoy)}<div class="at-vacio at-sinropa"><p>${planHoy === 'Deporte' ? (activas().some(esDeporte) ? t('Con tu ropa de deporte y el tiempo de hoy aún no sale un look completo.', 'Your sportswear doesn’t make a complete look for today’s weather yet.') : t('Aún no tienes ropa de deporte.', 'No sportswear yet.')) : t(`Con tu ropa aún no sale un look para ${o}.`, `Your clothes don’t make a look for ${o} yet.`)} ${t('Cuando la subas, tu look saldrá aquí.', 'Once you add it, your look will appear here.')}</p>${y ? `<p class="at-falta-que">${t('Te vendría bien', 'What would help')}: ${esc(y.charAt(0).toLowerCase() + y.slice(1))}.</p>` : ''}<button class="at-enlace" id="at-diario">${t('Ver un look de diario', 'See an everyday look')}</button></div></div>`;
      $('at-diario').onclick = () => { E.hoyDiario = true; E.hoyDiarioDe = planHoy; E.propuestas = []; pintarHoy(); };
      return;
    }
    if (!pr) {
      const hay = activas().length, rech = E.perfil?.gustos?.fuera?.length || (E.perfil?.gustos?.hoy?.d === hoyISO() && E.perfil.gustos.hoy.k.length);
      pant.innerHTML = `<div class="at-pant">${cab}<div class="at-vacio"><p>${hay && rech ? t('Hoy no quedan combinaciones nuevas con tu ropa. Sube más prendas para ver otras.', 'No new combinations left for today. Upload more garments and I’ll suggest others.') : hay ? (E.perfil?.ropa === 'hombre' ? t('Para este tiempo falta una prenda de arriba y una de abajo.', 'For this weather I need a top and a bottom.') : t('Para este tiempo falta una prenda de arriba y una de abajo, o un vestido.', 'For this weather I need a top and a bottom, or a dress.')) : t('Tu look de hoy aparecerá aquí cuando tengas una prenda de arriba, una de abajo y unos zapatos.', 'Your look of the day will appear here once you have a top, a bottom and shoes.')}</p><button class="at-btn" data-ir="subir">${EV2 && !hay ? t('Sube tu primera prenda', 'Add your first garment') : t('Subir prendas', 'Add garments')}</button>${hay || PUBLICA ? '' : `<button class="at-enlace" id="at-ejemplo">${t('Ver un ejemplo', 'See an example')}</button>`}</div></div>`;
      const ej = $('at-ejemplo'); if (ej) ej.onclick = cargarEjemplo;
      return;
    }
    const ps = psDe(pr), oc = pr.tipo === 'con' ? pr.ocasion : planHoy && E.plan === planHoy && !E.hoyFalta && pr.tipo !== 'conjunto' && pr.tipo !== 'agenda' ? planHoy : (pr.c && pr.c.ocasion) || pr.ocasion || ocasionDe(ps);
    const uno = E.perfil?.hoyUno === true, varios = lista.length > 1 && !uno; // 19/11 (Sheila, 2914 y 3065: fatiga de decisión): con «Un solo look», sin flechas ni deslizar
    const [ancho, alto] = caja(), W = Math.min(440, ancho - (varios ? 104 : 72)), H = Math.max(240, alto - 300); // 18/11 (Sheila, 2846): con flechas, el look deja sitio a cada lado para que no caigan encima de la ropa
    const muestra = ps.some(p => p.muestra);
    const flechas = varios ? `<button class="at-flecha iz" data-atmov="-1" aria-label="${t('Look anterior', 'Previous look')}">${I.iz}</button><button class="at-flecha de" data-atmov="1" aria-label="${t('Look siguiente', 'Next look')}">${I.de}</button>` : '';
    const ocs = ocsDe(oc);
    const fav = esFav(pr.ids), puesto = pr.ids.length > 0 && pr.ids.every(id => (P(id)?.usos || []).includes(hoyISO()));
    // 03/11, tarde (Gabriela: «la página de inicio me da la sensación de apretado… y desorden»; «no me gusta eso de no me gusta»): la ocasión pasa a la cabecera, bajo la
    // fecha; debajo del look, si hace falta, la nota; y abajo, juntos y centrados, el corazón y «Me lo pongo»
    const nota = pr.tipo === 'con' && pr.conT != null ? `<p class="at-nota">${t(`Para un día de unos ${pr.conT}° (hoy no le va)`, `For a day of about ${pr.conT}° (not today’s weather)`)}</p>` : pr.tipo === 'agenda' && pr.ev ? `<p class="at-nota at-nota-plan">${esc(pr.ev.nombre || ocNombre(pr.ev.oc))}${pr.ev.hora ? ' · ' + pr.ev.hora : ''}</p>` : pr.puesto ? `<p class="at-nota at-nota-plan">${t('Lo llevas hoy', 'You’re wearing it today')}</p>` : pr.tipo === 'propuesta' && E.subCorto ? `<p class="at-nota">${t(`Para ${E.subCorto.nombre.toLowerCase()}, lo más arreglado de tu clóset`, `For ${E.subCorto.en.toLowerCase()}, the dressiest you have`)}</p>` : E.hoyFalta ? avisoFalta(E.hoyFalta, false) : pr.faltaCapa ? `<button class="at-nota" data-ir="subir">${(idioma() === 'en' ? 'Goes with a coat on top: add yours and it will show in the look' : `Va con ${pr.capaFalta || 'abrigo'} encima: si ${/a$/.test(pr.capaFalta || '') ? 'la' : 'lo'} subes, sale en el look`)}</button>` : muestra ? `<button class="at-nota" data-ir="subir">${t('Zapatos de muestra: sube los tuyos', 'Sample shoes: add yours')}</button>` : pr.zspec?.sub && ZAP_MUESTRA[pr.zspec.muestra] ? `<p class="at-nota">${t(`Lo ideal para este plan: ${ZAP_MUESTRA[pr.zspec.muestra][0].toLowerCase()}`, `Ideal for this plan: ${({ 'tacones-negros': 'black heels', 'zapato-cordones-negro': 'black lace-ups' })[pr.zspec.muestra] || 'dressier shoes'}`)}</p>` : ''; // 15/11: con un plan con matiz que ningún zapato suyo cumple, va el suyo más arreglado y aquí el ideal
    // 13/11 (Gabriela: «el look con una prenda, esa función, debería estar en Looks → Ideas por lógica»): en Hoy queda solo la ocasión
    const ocB = `<div class="at-cab-fila">${ocBoton(oc)}</div>`;
    const av = avisoNueva(), avH = !av ? '' : `<div class="at-nueva" role="group" aria-label="${av.viaje ? esc(av.viaje.destino) : esc(av.ev.nombre || ocNombre(av.ev.oc))}"><button class="at-nueva-t" data-nuevaver>${av.viaje ? t('Ropa nueva: ¿rehago la maleta?', 'New clothes: repack?') : av.d === hoyISO() ? t('Ropa nueva: ¿cambias el look de hoy?', 'New clothes: change today’s look?') : t('Ropa nueva: ¿cambias el look de mañana?', 'New clothes: change tomorrow’s look?')}</button><button class="at-nueva-x" data-nuevano aria-label="${t('No, gracias', 'No, thanks')}" title="${t('No, gracias', 'No, thanks')}">${I.cerrar}</button></div>`;
    // 15/12, noche (entrada nueva, EV2; «B sí a lo de las fotos»: el alta ya no las pide): con 10 prendas, sin fotos ni avatar, un aviso de una vez (solo ese día;
    // «Subir mis fotos» abre Tus medidas y tus fotos y «Ahora no» no vuelve). perfil.avisoFotos: el día en que salió, o 'no' cuando ya se contestó
    const pfF = E.perfil || {}, avF = EV2 && pfF.alta && E.prendas.length >= 10 && planDemo() === 'pro' && !(pfF.avatar instanceof Blob) && !(pfF.selfie instanceof Blob && pfF.cuerpo instanceof Blob) && (!pfF.avisoFotos || pfF.avisoFotos === hoyISO());
    if (avF && !pfF.avisoFotos) { pfF.avisoFotos = hoyISO(); guardar(); }
    // 20/12 (Sheila, 4559 y 4564: «se le puede olvidar… mandarle un recordatorio, quizás semanal, de actualizar tu ropa sucia»; «una vez a la semana, cada vez que pasa
    // una semana de una prenda que hayas marcado como sucia»): a los 7 días de marcarla, una línea en Hoy con «Ya está limpia» (vuelve a los looks) y «Sigue sucia»
    // (pregunta otra vez a los 7 días). p.suciaD: el día en que se marcó o se volvió a preguntar; a la que estaba sucia de antes se le pone hoy
    const hoyS = hoyISO(), dS = d => Math.round((new Date(hoyS + 'T12:00') - new Date(d + 'T12:00')) / 864e5); let nuevoS = false;
    const sucias = avF ? [] : activas().filter(p => { if (p.estado !== 'lavar') return false; if (!p.suciaD) { p.suciaD = hoyS; nuevoS = true; return false; } return dS(p.suciaD) >= 7; });
    if (nuevoS) guardar();
    const unaS = sucias.length === 1, avSH = sucias.length ? `<div class="ev2-avf at-sucia" role="group" aria-label="${t('Ropa sucia', 'Laundry')}"><p>${unaS ? t(`«${esc(sucias[0].nombre)}» lleva una semana marcada como sucia.`, `“${esc(sucias[0].nombre)}” has been in the wash for a week.`) : t(`${sucias.length} prendas llevan una semana marcadas como sucias.`, `${sucias.length} garments have been in the wash for a week.`)}</p><button class="at-nueva-t" data-suciaok>${unaS ? t('Ya está limpia', 'It’s clean') : t('Ya están limpias', 'They’re clean')}</button><button class="at-nueva-t ev2-avf-no" data-suciano>${unaS ? t('Sigue sucia', 'Still in the wash') : t('Siguen sucias', 'Still in the wash')}</button></div>` : '';
    const avFH = avF ? `<div class="ev2-avf" role="group" aria-label="${t('Tu avatar', 'Your avatar')}"><p>${t('Ya tienes 10 prendas. Sube tus fotos y verás los looks puestos en tu avatar.', 'You have 10 garments. Add your photos to see your looks on your avatar.')}</p><button class="at-nueva-t" data-avfotos>${t('Subir mis fotos', 'Add my photos')}</button><button class="at-nueva-t ev2-avf-no" data-avfotosno>${t('Ahora no', 'Not now')}</button></div>` : '';
    pant.innerHTML = `<div class="at-pant">${cab.replace('</header>', ocB + '</header>')}${ocs}${avH}${avFH}${avSH}<div class="at-hoy" id="at-hoy">${flechas}${figura(ps, W, H, true)}${nota}${mediasNota(ps, oc, pr.ev?.sub || subHoy(oc), w, pr.ev?.hora ? parseInt(pr.ev.hora) : null)}<button class="at-desc" id="at-desc" aria-label="${t('Descartar este look: no volverá a salir', 'Discard this look: it won’t come back')}">${I.cerrar}</button>${conElevar(pr.ids, oc) ? `<button class="at-elevab" id="at-elevab" aria-label="${t('Eleva tu look', 'Elevate your look')}">${IC_ELEVAR}</button>` : ''}</div>
      <div class="at-pie"><button class="at-fav${fav ? ' on' : ''}" id="at-fav" aria-pressed="${fav}" aria-label="${t('Favorito', 'Favourite')}">${I.corazon}</button><button class="at-btn${puesto ? ' hecho' : ''}" id="at-pongo" aria-pressed="${puesto}">${puesto ? t('Puesto hoy', 'Worn today') : t('Me lo pongo', 'I’ll wear it')}</button>${botonPuesto(ps)}${pr.orig ? `<button class="at-volver" id="at-orig" aria-label="${t('Volver al look que te propuse', 'Back to the suggested look')}" title="${t('Volver al look original', 'Back to the original look')}">${I.deshacer}</button>` : ''}</div></div>`;
    // el look ocupa el hueco que de verdad queda entre la cabecera y el botón (en cada móvil es distinto)
    const z = $('at-hoy'), ajustar = () => { const fig = z.querySelector('.at-look'); if (!fig || !z.clientHeight) return;
      const resto = [...z.children].filter(x => x !== fig && !x.classList.contains('at-flecha')).reduce((s, x) => s + x.offsetHeight + 6, 0), libre = Math.floor(z.clientHeight - resto - 12);
      if (libre > 120 && Math.abs(libre - fig.offsetHeight) > 4) fig.outerHTML = figura(ps, W, libre, true); };
    ajustar(); requestAnimationFrame(ajustar); // la primera vez la pantalla aún no se ve: se mide en el siguiente fotograma
    const mover = d => { E.hoyIdx = ((E.hoyIdx || 0) + d + lista.length) % lista.length; E.hzPreg = false; pintarHoy(); };
    pant.querySelectorAll('[data-atmov]').forEach(b => b.onclick = () => mover(+b.dataset.atmov));
    if (av) { pant.querySelector('[data-nuevano]').onclick = async () => { if (av.viaje) av.viaje.nuevaNo = 1; else { const a = E.agenda[av.d]; a.nuevaNo = { ...(a.nuevaNo || {}), [av.ev.id]: 1 }; } await guardar(); programarNube(); pintarHoy(); };
      pant.querySelector('[data-nuevaver]').onclick = async e => { if (!av.viaje) { Object.assign(E.cal, { dia: av.d, ev: av.ev.id, cambia: true, idea: av.idea, mios: false, form: null }); E.lkTab = 'cal'; E.lkTocado = true; return ir('looks'); }
        const b = e.currentTarget; b.disabled = true; b.textContent = t('Rehaciendo la maleta…', 'Repacking…'); const cambia = await rehacerUno(av.viaje); toast(cambia ? t('Maleta rehecha con tu ropa nueva', 'Suitcase repacked with your new clothes') : t('Tu maleta sigue igual: la ropa nueva no la mejora', 'Your suitcase stays the same')); pintarHoy(); }; }
    if (sucias.length) { const ids = sucias.map(p => p.id), antes = sucias.map(p => [p, p.estado, p.suciaD]);
      pant.querySelector('[data-suciaok]').onclick = async () => { sucias.forEach(p => { p.estado = ''; delete p.suciaD; }); E.propuestas = []; await guardar(); programarNube(); pintarHoy();
        toast(unaS ? t('De vuelta a tus looks', 'Back in your looks') : t(`${ids.length} prendas de vuelta a tus looks`, `${ids.length} garments back in your looks`), [t('Deshacer', 'Undo'), async () => { antes.forEach(([p, e, d]) => { p.estado = e; p.suciaD = d; }); E.propuestas = []; await guardar(); programarNube(); pintarHoy(); }]); };
      pant.querySelector('[data-suciano]').onclick = async () => { sucias.forEach(p => { p.suciaD = hoyS; }); await guardar(); programarNube(); pintarHoy(); }; }
    if (avF) { const fin = async () => { E.perfil.avisoFotos = 'no'; await guardar(); programarNube(); pintarHoy(); };
      pant.querySelector('[data-avfotosno]').onclick = fin; pant.querySelector('[data-avfotos]').onclick = async () => { await fin(); panelDiagFotos(); }; }
    const be = $('at-elevab'); if (be) be.onclick = () => abrirElevar(pr.ids, oc, nuevos => { const antes = [...pr.ids]; pr.ids = [...pr.ids, ...nuevos]; alPlanDeHoy(pr, pr.ids); trasElevar(antes, pr.ids, oc); pintarHoy(); $('at-elevab')?.focus({ preventScroll: true }); }); // 16/11, «Eleva tu look»: lo que añade se queda en el look de hoy
    const bp = pant.querySelector('[data-puesto]'); if (bp) { bp.onclick = () => verPuesto(bp, z, ps, pr.como); if (LS.get('tc_ver_avatar')) requestAnimationFrame(() => requestAnimationFrame(() => verPuesto(bp, z, ps, pr.como, false, true))); }
    // 12/11 (Sheila, mensajes 2072, 2111 y 2119: «dónde está la opción para rechazar look»): una ✕ en la esquina del look, sin el texto «No me gusta»
    // que Gabriela quitó el 03/11. Una propuesta descartada no vuelve; un look guardado o del calendario solo se aparta por hoy. Con «Deshacer».
    $('at-desc').onclick = async () => {
      if (!await confirmar(t('¿Descartar este look?', 'Discard this look?'), pr.tipo === 'propuesta' ? t('No volverá a salir.', 'It won’t come back.') : t('Se aparta solo por hoy.', 'It’s set aside for today only.'), t('Descartar', 'Discard'))) return;
      const k = claveLook(pr.ids), i = E.hoyIdx || 0; anotarGusto(pr.ids, 'no'); const g = E.perfil.gustos;
      if (pr.tipo === 'propuesta') g.fuera = [...(g.fuera || []), k].slice(-300); else { if (g.hoy?.d !== hoyISO()) g.hoy = { d: hoyISO(), k: [] }; g.hoy.k.push(k); }
      lista.splice(i, 1); if (E.hoyIdx >= lista.length) E.hoyIdx = 0; if (!lista.length) { E.propuestas = []; E.hoyIdx = 0; }
      await guardar(); programarNube(); pintarHoy();
      toast(t('Descartado. No volverá a salir', 'Discarded. It won’t come back'), [t('Deshacer', 'Undo'), async () => {
        if (g.fuera) g.fuera = g.fuera.filter(x => x !== k); if (g.hoy?.k) g.hoy.k = g.hoy.k.filter(x => x !== k);
        parejas(pr.ids.map(P).filter(Boolean)).forEach(q => { if (g.no?.[q] > 1) g.no[q]--; else if (g.no) delete g.no[q]; });
        if (E.propuestas.length) { E.propuestas.splice(i, 0, pr); E.hoyIdx = i; } else E.propuestas = [];
        await guardar(); programarNube(); pintarHoy(); }]);
    };
    // 19/11 (Sheila, 3082: «si tú editas mucho los outfits… tiene que haber un botón de volver a la recomendación original»): en Hoy, en las ideas y en tus looks
    if ($('at-orig')) $('at-orig').onclick = () => { cambiosAlOriginal(pr.orig?.ids); guardar(); /* 10/12 (A4) */ const i = E.propuestas.indexOf(pr); if (i >= 0) E.propuestas[i] = pr.orig; pintarHoy(); toast(t('El look original', 'The original look')); };
    $('at-pongo').onclick = async e => { const b = e.currentTarget; await ponerse(pr.ids, pr.c, (['propuesta', 'con'].includes(pr.tipo) && E.plan !== 'Todos' ? E.plan : null) || pr.ocasion || pr.c?.ocasion, !!pr.cambiada); /* 18/11: uno por ocasión y día */ await datosLook(pr); b.classList.add('hecho'); b.setAttribute('aria-pressed', 'true'); b.textContent = t('Puesto hoy', 'Worn today'); };
    // el corazón, y el doble toque sobre el look como en Instagram (un toque sobre una prenda abre su ficha, un instante después para distinguirlos)
    const fv = $('at-fav'), alternar = async quiero => { if (quiero != null && esFav(pr.ids) === quiero) { fv.classList.remove('late'); void fv.offsetWidth; fv.classList.add('late'); return; }
      await alternarFav(pr.ids, oc); await datosLook(pr); const on = esFav(pr.ids); fv.classList.toggle('on', on); fv.setAttribute('aria-pressed', on); fv.classList.remove('late'); void fv.offsetWidth; if (on) fv.classList.add('late'); };
    fv.onclick = () => alternar();
    let toque = 0, espera = null;
    z.addEventListener('click', e => {
      const ahora = Date.now(), f = e.target.closest('[data-ficha]'), enLook = e.target.closest('.at-look'); if (!enLook) return;
      e.stopPropagation(); clearTimeout(espera);
      if (ahora - toque < 280) { toque = 0; return alternar(true); }
      toque = ahora; if (f) espera = setTimeout(() => cambiarPieza(pr, ps, f.dataset.ficha, oc), 280); // 12/11: tocarla deja cambiarla (su ficha, arriba en el panel)
    }, true);
    // deslizar el look también cambia de look
    let x0 = null;
    z.ontouchstart = e => { x0 = e.touches[0].clientX; };
    z.ontouchend = e => { if (x0 == null || !varios) return; const dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 50) mover(dx < 0 ? 1 : -1); };
    setTimeout(() => precalcularHoy()); // 18/11: después de que at.js termine de cargar
  };

  /* ---------- Estilos (Sheila, 03/11, m. 1702: «más visuales, para que las personas se identifiquen con outfits que les gustan»): cada estilo con un look en foto, hecho
     con Gemini (de nadie, sin marcas); la paleta del 22/10 (Gabriela: «me gusta con las paletas de colores») se queda debajo, en una tira. Decide Gabriela ---------- */
  // 17/11 (Sheila, 2742: un hombre que elige estilo solo veía looks de mujer): con ropa de hombre, las muestras de `estilos-h/` (13 looks de hombre del Gemini de Gabriela, sin personas, marca de IA en el XMP)
  const FOTO_ESTILO = new Set(['oldmoney', 'clasico', 'minimalista', 'frances', 'casual', 'deportivo', 'urbano', 'rock', 'glam', 'retro', 'eclectico', 'romantico', 'boho']);
  const pintarEstiloViejo = pintarEstilo;
  pintarEstilo = function () {
    pintarEstiloViejo();
    $('at-ropa-sel')?.remove(); const ro = E.perfil?.ropa;
    $('es-sub').insertAdjacentHTML('beforebegin', `<div id="at-ropa-sel"><h2 class="es-tit">${t('Ropa que llevas', 'What you wear')}</h2><div class="at-fila at-vj-ops at-insp-g">${ROPAS.map(([v, n]) => `<button class="${ro === v ? 'on' : ''}" data-ropasel="${v}" aria-pressed="${ro === v}">${n[en() ? 1 : 0].replace(/^Ropa de /, '').replace(/^\w/, c => c.toUpperCase())}${DOS}</button>`).join('')}</div></div>`);
    $('at-ropa-sel').onclick = async e => { const b = e.target.closest('[data-ropasel]'); if (!b) return; await ponerRopa(b.dataset.ropasel); pintarEstilo(); };
    document.querySelectorAll('#es-lista [data-estilo]').forEach(b => { if (!FOTO_ESTILO.has(b.dataset.estilo)) return; const tela = b.querySelector('.es-tela'); tela.insertAdjacentHTML('beforebegin', `<img class="es-foto" src="${ro === 'hombre' ? 'estilos-h' : 'estilos'}/${b.dataset.estilo}.webp?v=${ro === 'hombre' ? 2 : 1}" alt="">`); tela.classList.add('es-mini'); });
  };

  /* ---------- al volver de una prenda o de un look, el clóset y Looks siguen donde estaban (la queja repetida de las apps de armario) ---------- */
  // 11/12 (depurar, A1 de Producto; Sheila, reunión del 9/12: «nos vemos perdidas… y tenemos que ir para atrás»): la flecha de una ficha o de un look vuelve a
  // donde estabas: Hoy, el Clóset, Looks, Yo, o la ficha o el look de antes; y si venías de una capa (Mi cápsula, Con una prenda, Inspírate, Otra estación), la
  // capa vuelve a salir tal cual, con lo que habías elegido. Antes la ficha volvía siempre al Clóset, el look a Looks, y las capas se cerraban al abrir un look.
  // E.vistaAct sabe reabrir la ficha o el look que se ve; la barra de abajo o cualquier otro camino olvidan la vuelta y cierran la capa escondida
  // (desde un formulario, como Editar la prenda o Crear un look, la flecha sigue como antes: no se vuelve al formulario)
  const irViejo = ir, sitio = {}, DETALLE = ['ficha', 'look'], BASE = ['hoy', 'closet', 'looks', 'yo'];
  let vuelta = [], yendoAtras = false;
  const soltarCapas = () => vuelta.forEach(v => { const c = v.capa && $(v.capa); if (c && c.style.display === 'none') c.remove(); });
  ir = function (n, d) {
    const de = E.pantalla;
    if ((de === 'closet' || de === 'looks') && (n === 'ficha' || n === 'look')) sitio[de] = $('p-' + de).scrollTop;
    if (!yendoAtras) {
      if (DETALLE.includes(n) && !DETALLE.includes(de)) { soltarCapas(); vuelta = BASE.includes(de) ? [{ p: de, capa: E.capaVolver || null }] : []; }
      else if (DETALLE.includes(n) && DETALLE.includes(de) && n !== de && E.vistaAct) vuelta.push({ reabrir: E.vistaAct });
      else if (!DETALLE.includes(n)) { soltarCapas(); vuelta = []; }
    }
    E.capaVolver = null;
    irViejo(n, d);
    if ((n === 'closet' || n === 'looks') && (de === 'ficha' || de === 'look') && sitio[n]) $('p-' + n).scrollTop = sitio[n];
  };
  // al abrir una ficha o un look desde una capa, la capa no se cierra: se esconde hasta volver
  window.atDejarCapa = cap => { cap.style.display = 'none'; E.capaVolver = cap.id; };
  document.addEventListener('click', e => {
    const b = e.target.closest('#p-ficha .at-barra-sup > .at-volver, #p-look .at-barra-sup > .at-volver'); if (!b || !vuelta.length) return;
    e.preventDefault(); e.stopImmediatePropagation();
    const v = vuelta.pop(); yendoAtras = true;
    try { if (v.reabrir) v.reabrir(); else { ir(v.p); vuelta = []; const c = v.capa && $(v.capa); if (c) { c.style.display = ''; c.querySelector('.x')?.focus({ preventScroll: true }); } } }
    finally { yendoAtras = false; }
  }, true);

  /* ---------- CLÓSET: MiCloset, el buscador a todo el ancho con el filtro dentro, las categorías en letras y la rejilla de 3 en baldosas ---------- */
  const rejCats = () => $('cats');
  // 18/11 (Sheila, 2817 y 2862, sobre un probador): dentro de Camisetas, por manga; dentro de Accesorios, por tipo. Solo lo que tenga y si hay más de un tipo
  const SUB_ACC = [[/reloj|watch/i, 'relojes', ['Relojes', 'Watches']], [/pulsera|bracelet/i, 'pulseras', ['Pulseras', 'Bracelets']], [/collar|cadena|colgante|necklace/i, 'collares', ['Collares', 'Necklaces']], [/pendiente|aretes|earring/i, 'pendientes', ['Pendientes', 'Earrings']], [/anillo/i, 'anillos', ['Anillos', 'Rings']]];
  const SUB_ACC_T = { cinturon: ['Cinturones', 'Belts'], bufanda: ['Bufandas', 'Scarves'], panuelo: ['Pañuelos', 'Neckerchiefs'], panuelo_pelo: ['Pañuelos de pelo', 'Hair scarves'], gorro: ['Gorros', 'Beanies'], guantes: ['Guantes', 'Gloves'], gorra: ['Gorras', 'Caps'], sombrero: ['Sombreros', 'Hats'], gafas: ['Gafas', 'Glasses'], gafas_vista: ['Gafas de ver', 'Eyeglasses'], paraguas: ['Paraguas', 'Umbrellas'], corbata: ['Corbatas', 'Ties'], tirantes: ['Tirantes', 'Braces'], joyas: ['Joyas', 'Jewellery'] };
  const subCloset = p => { const c = catVer(p), f = Motor.ficha(p);
    if (c === 'Deporte') return subDeporte(p, f);
    if (c === 'Camisetas') return f.manga === 'corta' ? ['1corta', t('Manga corta', 'Short sleeve')] : f.manga === 'larga' ? ['2larga', t('Manga larga', 'Long sleeve')] : ['3sin', t('Sin mangas', 'Sleeveless')];
    if (c === 'Accesorios') { for (const [re, k, w] of SUB_ACC) if (re.test(p.nombre || '')) return [k, t(...w)]; const w = SUB_ACC_T[f.subtipo]; return w ? [f.subtipo, t(...w)] : ['~otros', t('Otros', 'Other')]; }
    return null; };
  // 25/11 (Sheila, 3295: «con su categoría para top, leggin corto, leggin largo, camiseta con manga»): los tipos dentro de «Ropa deportiva»
  const subDeporte = (p, f) => { const n = (p.nombre || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''), s = f.subtipo || '';
    if (f.cat === 'abajo') {
      if (/ciclist|biker/.test(n) || ((s === 'malla' || /malla|legging/.test(n)) && /\bcort[oa]s?\b/.test(n))) return ['3legc', t('Leggings cortos', 'Short leggings')];
      if (s === 'malla' || /malla|legging/.test(n)) return ['4legl', t('Leggings largos', 'Leggings')];
      if (s === 'shorts' || /short/.test(n)) return ['5sho', t('Shorts', 'Shorts')];
      if (s === 'falda_deportiva' || /falda/.test(n)) return ['6fal', t('Faldas', 'Skirts')];
      return ['7pan', t('Pantalones', 'Trousers')]; }
    if (f.cat === 'vestido') return ['9ves', t('Vestidos y monos', 'Dresses & jumpsuits')];
    if (f.cat === 'capa' || /sudadera|forro_polar/.test(s)) return ['8sud', t('Sudaderas y chaquetas', 'Sweatshirts & jackets')];
    if ((s === 'top_deportivo' || /\btop\b|sujetador/.test(n)) && E.perfil?.ropa !== 'hombre') return ['1top', t('Tops', 'Tops')];
    return f.manga === 'larga' ? ['2caml', t('Camisetas de manga larga', 'Long-sleeve tops')] : f.manga === 'corta' ? ['2camc', t('Camisetas de manga corta', 'Short-sleeve tops')] : ['2cams', t('Camisetas sin mangas', 'Sleeveless tops')]; };
  pintarCloset = function () {
    if (E.perfil?.alta) setTimeout(preguntarPrimerDia, 400); // 04/11: se entra por el clóset
    const todas = verPrendas(), cats = catsVer(todas);
    if (!cats.includes(E.filtro)) E.filtro = 'Todo';
    // 20/12 (Sheila, 4561: «cuando entres a cada sección tengas la cantidad de prendas que tienes de cada tipo… si veo el número de las que ya tengo, puedo tener más claro lo que quiero»)
    const nPorCat = c => c === 'Todo' ? todas.length : todas.filter(p => catVer(p) === c).length;
    rejCats().innerHTML = cats.map(c => `<button class="${c === E.filtro ? 'activo' : ''}" data-filtro="${c}"${c === E.filtro ? ' aria-current="true"' : ''}>${catTxt(c)}<span class="at-n">${nPorCat(c)}</span>${DOS}</button>`).join('');
    deslizable(rejCats());
    const subs = E.filtro === 'Todo' ? [] : [...new Map(todas.filter(p => catVer(p) === E.filtro).map(subCloset).filter(Boolean)).entries()].sort((x, y) => x[0].localeCompare(y[0]));
    if (E.subF && E.subF.c !== E.filtro) E.subF = null; // al cambiar de categoría, el tipo se quita
    const sf = subs.length > 1 && E.subF?.c === E.filtro && subs.some(([k]) => k === E.subF.k) ? E.subF.k : null;
    let fs = $('at-subcats'); if (!fs) { fs = document.createElement('div'); fs.id = 'at-subcats'; fs.className = 'at-fila at-subs at-subs-closet'; fs.setAttribute('role', 'group'); (rejCats().closest('.at-desl') || rejCats()).after(fs);
      fs.onclick = e => { const b = e.target.closest('[data-subf]'); if (!b) return; E.subF = E.subF?.c === E.filtro && E.subF.k === b.dataset.subf ? null : { c: E.filtro, k: b.dataset.subf }; pintarCloset(); $('at-subcats').querySelector(`[data-subf="${b.dataset.subf}"]`)?.focus({ preventScroll: true }); }; }
    fs.hidden = subs.length < 2; fs.setAttribute('aria-label', `${catTxt(E.filtro)}: ${t('tipo', 'type')} (${t('opcional', 'optional')})`);
    fs.innerHTML = subs.length < 2 ? '' : subs.map(([k, w]) => `<button class="${k === sf ? 'on' : ''}" data-subf="${k}" aria-pressed="${k === sf}">${w}<span class="at-n">${todas.filter(p => catVer(p) === E.filtro && subCloset(p)?.[0] === k).length}</span></button>`).join(''); // 20/12: con su número
    const q = E.busca.trim().toLowerCase();
    const lista = todas.filter(p => (E.filtro === 'Todo' || catVer(p) === E.filtro) && (!sf || subCloset(p)?.[0] === sf) && pasaFiltros(p) && (!q || [p.nombre, p.color, catDe(p), p.notas].join(' ').toLowerCase().includes(q)));
    const nf = Object.values(E.f).reduce((s, v) => s + v.length, 0); $('mc-nf').textContent = nf || '';
    $('pared').innerHTML = lista.map(p => `<button class="at-cel${conCat(p) ? '' : ' sin-cat'}${estPend(p) ? ' est-pend' : ''}" data-ficha="${esc(p.id)}" aria-label="${esc(p.nombre)}"><img src="${urlCat(p)}" alt="" loading="lazy">${sinFoto(p) ? `<i>${t('Sin foto', 'No photo')}</i>` : estPend(p) ? `${cargaIco('tc-carga-c')}<i>${t('Estilizando…', 'Styling…')}</i>` : p.estado ? `<i>${estadoTxt(p.estado)}</i>` : ''}</button>`).join('');
    $('closet-vacio').innerHTML = todas.length ? (lista.length ? '' : `<div class="at-vacio"><p>${t('Nada con ese filtro.', 'Nothing matches.')}</p></div>`)
      : `<div class="at-vacio"><p>${t('Haz una foto a cada prenda sobre un fondo liso. Con tres ya hay look de hoy.', 'Photograph each garment on a plain background. With three there is already a look for today.')}</p><button class="at-btn" data-ir="subir">${t('Subir prendas', 'Add garments')}</button>${PUBLICA ? '' : `<button class="at-enlace" id="at-cl-ejemplo">${t('Cargar un clóset de ejemplo', 'Load a sample closet')}</button>`}</div>`;
    if (enGratis() && E.prendas.length > TOPE_GRATIS) $('closet-vacio').insertAdjacentHTML('beforeend', `<p class="at-gratis">${t(`En la versión gratis se ven ${TOPE_GRATIS} prendas. Las otras ${E.prendas.length - TOPE_GRATIS} siguen guardadas en tu cuenta.`, `The free version shows ${TOPE_GRATIS} garments. The other ${E.prendas.length - TOPE_GRATIS} stay saved in your account.`)}</p>`);
    const nRep = dudasRepetidas().length; let av = $('at-rep-av'); // 05/11: prendas que pueden estar repetidas
    if (nRep && !av) { av = document.createElement('button'); av.id = 'at-rep-av'; av.className = 'at-rep-av'; av.onclick = abrirRepetidas; $('pared').before(av); }
    if (av) { av.hidden = !nRep; av.textContent = nRep === 1 ? t('1 prenda puede estar repetida · Revisar', '1 garment may be a duplicate · Review') : t(`${nRep} prendas pueden estar repetidas · Revisar`, `${nRep} garments may be duplicates · Review`); }
    const nCat = catPend().length; let ac = $('at-cat-av'); // 06/11: fotos de catálogo hechas solas al subir, por elegir
    if (nCat && !ac) { ac = document.createElement('button'); ac.id = 'at-cat-av'; ac.className = 'at-rep-av'; ac.onclick = () => abrirCatalogo(); $('pared').before(ac); }
    if (ac) { ac.hidden = !nCat; ac.textContent = nCat === 1 ? t('1 foto de catálogo lista · Ver', '1 catalogue photo ready · View') : t(`${nCat} fotos de catálogo listas · Ver`, `${nCat} catalogue photos ready · View`); }
    const ej = $('at-cl-ejemplo'); if (ej) ej.onclick = cargarEjemplo;
    if (!$('mc-hoja').hidden) pintarFiltros();
  };

  /* una fila en horizontal con una flecha a cada lado si hay más de lo que cabe (Gabriela, 03/11: «solo buscar una solución para seguir desplazando hacia la derecha y ver el
     resto»): la elegida queda a la vista; las flechas aparecen y desaparecen según se pueda seguir */
  function deslizable(fila) {
    if (!fila) return; let caja = fila.parentElement;
    if (!caja.classList.contains('at-desl')) { caja = document.createElement('div'); caja.className = 'at-desl'; fila.before(caja); caja.append(fila); }
    if (!caja.querySelector('.at-mas')) caja.insertAdjacentHTML('beforeend', `<button class="at-mas iz" aria-label="${t('Ver las anteriores', 'Show previous')}" tabindex="-1">${I.iz}</button><button class="at-mas de" aria-label="${t('Ver más', 'Show more')}" tabindex="-1">${I.de}</button>`);
    const iz = caja.querySelector('.at-mas.iz'), de = caja.querySelector('.at-mas.de');
    const ver = () => { const sobra = fila.scrollWidth - fila.clientWidth; iz.classList.toggle('ver', sobra > 4 && fila.scrollLeft > 4); de.classList.toggle('ver', sobra > 4 && fila.scrollLeft < sobra - 4); };
    iz.onclick = () => fila.scrollBy({ left: -fila.clientWidth * .7 }); de.onclick = () => fila.scrollBy({ left: fila.clientWidth * .7 });
    fila.onscroll = ver;
    const act = fila.querySelector('.activo, .on'); if (act && act.offsetLeft + act.offsetWidth > fila.clientWidth) fila.scrollLeft = act.offsetLeft - (fila.clientWidth - act.offsetWidth) / 2;
    ver(); requestAnimationFrame(ver);
  }

  /* ---------- cómo cuidar cada prenda (Gabriela, 03/11: «esa opción era para dar instrucciones de lavado de cada prenda, cómo tienes que lavarla para cuidarla»).
     Pautas generales por tejido y tipo, sacadas del nombre; la etiqueta manda ---------- */
  function cuidados(p) {
    const n = ((p.nombre || '') + ' ' + (p.notas || '') + ' ' + (p.detalles || []).join(' ')).toLowerCase(), f = typeof Motor !== 'undefined' ? Motor.ficha(p) : {}, st = f.subtipo || '', out = [];
    const T = (es, en_) => out.push(t(es, en_));
    if (p.tipo === 'Calzado') { /piel|cuero|ante\b|antelina/.test(n) || !/lona|tela|deportiv|zapatilla/.test(n) ? T('Cepíllalos y dales crema de su color; si se mojan, sécalos con papel dentro y lejos del radiador.', 'Brush them and use matching cream; if they get wet, stuff with paper and dry away from heat.') : T('A mano, con agua tibia y jabón neutro; sécalas al aire, nunca en la secadora.', 'By hand with lukewarm water and mild soap; air-dry, never tumble-dry.'); }
    else if (p.tipo === 'Bolsos') T('Límpialo con un paño seco y guárdalo relleno de papel, para que no pierda la forma.', 'Wipe with a dry cloth and store it stuffed with paper so it keeps its shape.');
    else if (p.tipo === 'Accesorios') T('Guárdalo aparte y lejos del perfume y la humedad.', 'Store it separately, away from perfume and damp.');
    else if (/piel|cuero|polipiel|antelina|\bante\b/.test(n) || ['cazadora_cuero'].includes(st)) T('No va a la lavadora: límpiala con un paño húmedo y, si se mancha, a la tintorería.', 'No washing machine: wipe with a damp cloth; take stains to a dry cleaner.');
    else if (/pluma|plumífero|plumifero|acolchad/.test(n) || ['plumifero', 'chaleco_acolchado'].includes(st)) T('Programa delicado en frío y sin suavizante; sécalo a baja temperatura con dos pelotas de tenis para que no se apelmace.', 'Gentle cold cycle, no softener; tumble-dry low with two tennis balls so it doesn’t clump.');
    else if (['abrigo_lana', 'gabardina', 'americana', 'chaleco_traje', 'abrigo_generico'].includes(st)) T('Mejor a la tintorería; entre usos, cepíllalo y déjalo airear en una percha ancha.', 'Best dry-cleaned; between wears, brush it and air it on a wide hanger.');
    else if (/encaje|transparen|\btul\b|gasa|lentejuela|terciopelo/.test(n)) T('A mano en agua fría o del revés en una bolsa de red, con programa delicado; sin secadora y tendida en plano.', 'Hand-wash cold or inside out in a mesh bag on a delicate cycle; no dryer, dry flat.'); // 06/11: detalles al subir
    else if (/seda|sat[eé]n/.test(n)) T('A mano en agua fría con jabón neutro, sin retorcer; plánchala del revés y a baja temperatura.', 'Hand-wash cold with mild soap, don’t wring; iron inside out on low.');
    else if (/lana|cachemir|cashmere|merino|alpaca|mohair/.test(n)) T('A mano o con el programa de lana, en frío; sécalo en plano sobre una toalla y guárdalo doblado: en percha se deforma.', 'Hand-wash or wool cycle, cold; dry flat on a towel and store folded: hangers stretch it.');
    else if (p.tipo === 'Abajo' && (st === 'vaquero' || /vaquer|jean|denim/.test(n))) T('Del revés, en frío (30 °C) y solo cuando haga falta; tendido, sin secadora: así no destiñe ni encoge.', 'Inside out, cold (30 °C) and only when needed; line-dry, no dryer, so it won’t fade or shrink.');
    else if (/lino/.test(n)) T('A 30–40 °C con programa suave; plánchalo aún húmedo.', 'Gentle wash at 30–40 °C; iron while still damp.');
    else if (['jersey', 'jersey_cuello_alto', 'cardigan', 'chaleco_punto'].includes(st) || /punto|canal/.test(n)) T('Del revés, programa delicado a 30 °C; sécalo en plano y guárdalo doblado.', 'Inside out, delicate cycle at 30 °C; dry flat and store folded.');
    else if (['camisa', 'blusa', 'sobrecamisa'].includes(st)) T('A 30 °C con programa de camisas; cuélgala en percha nada más sacarla y casi no hará falta plancharla.', 'Shirt cycle at 30 °C; hang it straight away and it will barely need ironing.');
    else if (p.tipo === 'Abajo' && /pinzas|vestir|traje|raya/.test(n)) T('Programa delicado a 30 °C o tintorería; cuélgalo por el bajo para que no se marque la raya.', 'Delicate cycle at 30 °C or dry-clean; hang it by the hem so the crease stays.');
    else T('A 30 °C, del revés si tiene estampado; tiéndela a la sombra para que no pierda el color.', 'At 30 °C, inside out if printed; dry in the shade so it keeps its colour.');
    if (!['Calzado', 'Bolsos', 'Accesorios'].includes(p.tipo)) { if (/negr|marino|oscur/.test(n) || ['Negro', 'Azul marino'].includes(p.color)) T('Con la ropa oscura y del revés, para que no se apague el negro.', 'With darks and inside out, so the black stays deep.'); else if (/blanc/.test(n) || p.color === 'Blanco') T('Aparte de los colores, con la ropa blanca.', 'Separately from colours, with whites.'); }
    // 16/12 (Sheila, 4377 y 16:35): «Si la etiqueta dice otra cosa, manda la etiqueta» se leía como «envía la etiqueta»; ahora va arriba, como aviso: «Consejos orientativos…»
    return out;
  }

  /* ---------- PRENDA: la foto, el nombre, una línea de datos y sus looks; «Crear un look»; el resto, en enlaces debajo ---------- */
  const abrirFichaViejo = abrirFicha;
  const sinFoto = p => !p.ejemplo && !conCat(p) && (p.fotoRota || (!p.foto && !p.src)); // 04/11: foto perdida en el móvil y sin copia en la nube
  let cuidarAbierta = null; // id de la prenda con los cuidados abiertos
  let estadoAbierta = null; // 15/12 (cambio 9): id de la prenda con «Estado» abierto
  // 18/11 (Sheila, 2908: «editar el número de veces que te has puesto una prenda por si lo has hecho por error»): al tocar «N veces» salen los días, cada uno con «Quitar»
  let usosAbierta = null;
  const diaUso = d => new Date(d + 'T12:00:00Z').toLocaleDateString(loc(), { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' }); // los usos van por día UTC
  abrirFicha = function (id) {
    // al marcarla (sucia, guardada…) se vuelve a pintar la misma ficha: se queda donde estaba, sin saltar arriba
    const pf = $('p-ficha'), y = E.pantalla === 'ficha' && $('at-ficha')?.dataset.id === id ? pf.scrollTop : 0;
    abrirFichaViejo(id); const p = P(id); if (!p) return; // deja hechos los datos, las acciones de siempre y la pantalla
    E.vistaAct = () => abrirFicha(id); // 11/12 (A1): para volver a esta ficha desde un look que se abra desde aquí
    let r = $('at-ficha'); if (!r) { r = document.createElement('div'); r.id = 'at-ficha'; r.className = 'at-ficha'; $('p-ficha').append(r); }
    r.dataset.id = id; if (cuidarAbierta !== id) cuidarAbierta = null; if (usosAbierta !== id) usosAbierta = null; if (estadoAbierta !== id) estadoAbierta = null;
    const usos = p.usos || [], conj = E.conjuntos.filter(c => c.ids.includes(id));
    const sub = (NOM_X[p.x] || [])[en() ? 1 : 0] || catTxt(catDe(p));
    const fz = Motor.ficha(p), TIRO = { alto: t('Tiro alto', 'High rise'), medio: t('Tiro medio', 'Mid rise'), bajo: t('Tiro bajo', 'Low rise') }, LARGO = { crop: t('Corto, sobre el ombligo', 'Cropped, above the navel'), cintura: t('A la cintura', 'Waist length'), cadera: t('A la cadera', 'Hip length'), largo: t('Largo', 'Long') };
    const forma = p.tipo === 'Abajo' ? TIRO[fz.tiro] : p.tipo === 'Arriba' ? LARGO[fz.largo] : '';
    // 06/11 (Gabriela: «con iconos, no tantas letras»): debajo del nombre, solo qué es; color, estación y puestas, cada uno con su icono
    // 18/11 (Sheila, 2755, 2757 y 2759): debajo, una línea para decir cómo la llevas: cerrada o abierta (lo que se abrocha entero por delante), oversize y si
    // transparenta (a un hombre, la americana y la chaqueta van siempre abiertas: sin el «Cerrada / Abierta»; Moda, C6). El motor lo lee (Motor.ficha: f.cierre, y «Oversize» y «Transparente» de los detalles). Lo que va en esa línea no se repite en los datos
    const lleva = ['Arriba', 'Abrigo', 'Vestidos'].includes(p.tipo) && !p.ejemplo, LLEVA_DET = lleva ? ['Oversize', 'Transparente'] : [];
    const datos = [sub, forma, (p.detalles || []).filter(d => !LLEVA_DET.includes(d)).join(', ').toLowerCase()].filter(Boolean).map(esc).join(' · ');
    const tieneD = d => (p.detalles || []).includes(d), bt = (acc, v, txt, on) => `<button type="button" class="at-op" data-atfacc="${acc}" data-v="${v}" aria-pressed="${on}" aria-label="${txt}" title="${txt}">${I[{ cerrada: 'cerrada', abierta: 'abierta', Oversize: 'oversize', Transparente: 'transp' }[v]]}</button>`;
    const llevaH = lleva ? `<div class="at-lleva" role="group" aria-label="${t('Cómo la llevas', 'How you wear it')}">${fz.abrochable && !(E.perfil?.ropa === 'hombre' && ['americana', 'chaqueta'].includes(fz.subtipo_real || fz.subtipo)) ? `<span class="at-lleva-seg">${bt('cierre', 'cerrada', t('Cerrada', 'Closed'), fz.cierre === 'cerrada')}${bt('cierre', 'abierta', t('Abierta', 'Open'), fz.cierre === 'abierta')}</span>` : ''}${bt('ldeta', 'Oversize', 'Oversize', tieneD('Oversize'))}${p.tipo !== 'Abrigo' ? bt('ldeta', 'Transparente', t('Transparenta', 'Sheer'), tieneD('Transparente')) : ''}</div>` : '';
    // 23/11 (Sheila, 3136, y una probadora: «dividir su ropa en diaria y en salidas»; sí de las dos): «La uso para: Todo · Diario · Trabajo · Salir». Todo = sin marcar
    // (como hasta ahora); se puede marcar más de una. El motor la saca solo en los looks de lo marcado (Motor.usoVale)
    const usoP = Array.isArray(p.uso) ? p.uso : [], USOS = [['todo', t('Todo', 'All')], ['diario', t('Diario', 'Everyday')], ['trabajo', t('Trabajo', 'Work')], ['salir', t('Salir', 'Going out')]];
    // 09/12 (Gabriela, nota de voz 3897: sus pañuelos de crochet son del pelo y el avatar se los ponía al cuello): en un pañuelo, dónde lo lleva. Lo marcado manda
    // sobre lo que dice el nombre (Motor.ficha: est.sub) y llega a «Verlo puesto» y a «Eleva tu look»
    const panH = p.ejemplo || p.tipo !== 'Accesorios' || !['panuelo', 'panuelo_pelo'].includes(fz.subtipo) ? '' : `<div class="at-uso at-pan" role="group" aria-label="${t('Cómo lo llevas', 'How you wear it')}"><span class="at-uso-t" aria-hidden="true">${t('Lo llevas', 'You wear it')}</span>${[['cuello', t('Al cuello', 'Round the neck'), 'panuelo'], ['pelo', t('En el pelo', 'In the hair'), 'panuelo_pelo']].map(([v, txt, sb]) => `<button type="button" class="at-uso-b" data-atfacc="panlleva" data-v="${v}" aria-pressed="${fz.subtipo === sb}">${txt}</button>`).join('')}</div>`;
    const usoH = p.ejemplo ? '' : `<div class="at-uso" role="group" aria-labelledby="at-uso-t"><span class="at-uso-t" id="at-uso-t">${t('La uso para', 'I wear it for')}</span>${USOS.map(([v, txt]) => `<button type="button" class="at-uso-b" data-atfacc="uso" data-v="${v}" aria-pressed="${v === 'todo' ? !usoP.length : usoP.includes(v)}">${txt}</button>`).join('')}</div>`;
    const precio = p.precio ? `${dinero(p.precio)}${/^\d{4}-\d{2}$/.test(p.compra || '') ? ` · ${t('comprada en', 'bought in')} ${nomMes(p.compra)}` : ''}${usos.length ? ` · ${dinero(p.precio / usos.length)}/${t('puesta', 'wear')}` : ''}` : '';
    const hex = (COLORES.find(([c]) => c === p.color) || [])[1];
    const chips = [p.color && `<li><i class="at-mancha"${hex ? ` style="background:${hex}"` : ''}></i>${esc(nomColor(p.color))}</li>`, `<li>${I.cal}${esc(estNombre(p.estacion))}</li>`,
      usos.length ? `<li><button class="at-usos-b" data-atfacc="usos" aria-expanded="${usosAbierta === id}" aria-controls="at-usos-l">${I.percha}${veces(usos.length)}</button></li>` : `<li>${I.percha}${t('Sin estrenar', 'Not worn yet')}</li>`, precio && `<li>${esc(precio)}</li>`].filter(Boolean).join('');
    // sus looks; si aún no tiene, los dos que mejor le van con tu ropa (al tocarlos, se crean)
    let looks = conj.slice(0, 8).map(c => ({ ps: psDe(c), attr: ` data-look="${esc(c.id)}" aria-label="${esc(nomLook(c) || ocNombre(c.ocasion || 'Diario'))}"` }));
    if (!looks.length && p.tipo !== 'Accesorios') {
      try { const pool = limpias().filter(x => x.id !== id); const vistos = new Set();
        // 06/11 (Gabriela: «en las de deporte se combinan con todo menos entre sí… con sandalias, con blusas de verano»): estas dos ideas salían del generador viejo
        // (combosCon), que no conoce la ropa de deporte; ahora del motor, como «Ideas» (looksMotorCon de app.js)
        looks = (typeof Motor !== 'undefined' ? looksMotorCon(p).slice(0, 2) : combosCon([p], pool).sort((a, b) => b.pts - a.pts).filter(x => !vistos.has(x.base) && vistos.add(x.base)).slice(0, 2))
          .map(x => ({ ps: conZapato(x.ps), attr: ` data-atcrear="${esc(x.ps.map(y => y.id).join(','))}" aria-label="${t('Ver este look', 'See this look')}"` }));
      } catch (e) { looks = []; }
    }
    const [ancho] = caja(), MW = Math.min(160, Math.floor((ancho - 56) / 2)), MH = Math.round(MW * 1.25);
    // 06/11 (Gabriela: «la posibilidad visible de eliminar cualquier prenda»; «la ficha un poco más interactiva… con iconos»; «que no haya tantas letras»):
    // arriba, lápiz y papelera; las acciones, en iconos con una palabra debajo (la frase entera, para el lector de pantalla). Lo marcado se ve con el icono relleno.
    const hay = new Set([...$('f-acciones').querySelectorAll('[data-accion]')].map(b => b.dataset.accion)), largo = k => $('f-acciones').querySelector(`[data-accion="${k}"]`)?.textContent.trim() || '';
    const ACC = [['hoy', I.percha, t('Hoy', 'Today'), t('Me la pongo hoy', 'Wearing it today')], ['conjunto', I.mas, 'Look', t('Crear un look', 'Create a look')], ['partido', I.chispa, t('Ideas', 'Ideas'), t('Looks con esta prenda', 'Looks with this garment')],
      ['cuidar', I.tina, t('Cuidar', 'Care'), t('Cómo cuidarla', 'How to care for it')], ['estado', I.estado, t('Estado', 'Status'), t('Limpia, sucia, guardada o para donar', 'Clean, in the wash, stored or to donate')]]
      // 15/12 (cambio 9, B6 de depurar; sí de Gabriela): de 10 iconos a 5. Sucia, Guardar, Donar y Cerca van dentro de «Estado» (Limpia · Sucia · Guardada · Para donar
      // y «Dónde donar cerca»); «Arreglar foto» y «Estilizar de nuevo», dentro del lápiz (Editar, pintarHerr de app.js), con Recortar, Enderezar y Quitar el fondo
      .filter(([k]) => ['hoy', 'cuidar', 'estado'].includes(k) || (hay.has(k) && k !== 'girar'));
    const on = k => (k === 'cuidar' && cuidarAbierta === id) || (k === 'estado' && estadoAbierta === id), MARCA = ['cuidar'];
    const EST = [['', t('Limpia', 'Clean')], ['lavar', t('Sucia', 'In the wash')], ['guardada', t('Guardada', 'Stored')], ['donar', t('Para donar', 'To donate')]];
    const estadoH = `<div class="at-estado-l" id="at-estado-l"${estadoAbierta === id ? '' : ' hidden'}><div class="at-uso" role="group" aria-label="${t('Estado de la prenda', 'Garment status')}">${EST.map(([v, n]) => `<button type="button" class="at-uso-b" data-atfacc="est" data-v="${v}" aria-pressed="${(p.estado || '') === v}">${n}</button>`).join('')}</div>${hay.has('donde') && p.estado === 'donar' ? `<button class="at-enlace" data-atfacc="donde">${t('Dónde donarla cerca', 'Where to donate it nearby')}</button>` : ''}</div>`; // 16/12 (Sheila, notas de voz de las 16:41: «Cerca» dentro de «Donar»): solo con «Para donar» marcado, justo debajo
    const nombre = (w, l) => l.toLowerCase().includes(w.toLowerCase()) ? l : `${w}. ${l}`; // el nombre que se lee contiene la palabra que se ve
    r.innerHTML = `<div class="at-barra-sup"><button class="at-volver" data-ir="closet" aria-label="${t('Volver', 'Back')}">${I.iz}</button><span class="at-der2"><button class="at-ico" data-atfacc="editar" aria-label="${t('Editar', 'Edit')}">${I.lapiz}</button><button class="at-ico" data-atfacc="borrar" aria-label="${t('Borrar la prenda', 'Delete the garment')}">${I.papelera}</button></span></div>
      <div class="at-foto${conCat(p) ? '' : ' sin-cat'}"><img src="${urlCat(p)}" alt="${esc(p.nombre)}">${cargaIco('tc-carga-c')}<button type="button" class="at-ampliar" data-ampliar="${esc(p.id)}" aria-label="${t('Ampliar la foto', 'Enlarge the photo')}"></button></div><p class="est-av est-ficha" id="est-ficha" role="status"${E.estil?.id === p.id ? '' : ' hidden'}><span>${t('Estilizando esta foto: unos 15 segundos', 'Styling this photo: about 15 seconds')}</span></p>${p.catProp && !p.cat ? `<button class="at-rep-av" data-catver>${t('Foto de catálogo lista · Ver', 'Catalogue photo ready · View')}</button>` : ''}${sinFoto(p) ? `<p class="at-sin-foto">${t('La foto de esta prenda se ha perdido en este móvil. Toca el lápiz y vuelve a hacerla.', 'This garment’s photo was lost on this phone. Tap the pencil and take it again.')}</p>` : ''}
      ${p.estado ? `<p class="at-estado">${estadoTxt(p.estado)}</p>` : ''}<h1 class="at-h1">${esc(p.nombre)}</h1>${datos ? `<p class="at-datos">${datos}</p>` : ''}<ul class="at-chips">${chips}</ul>${llevaH}${panH}${usoH}
      ${usos.length ? `<ul class="at-usos-l" id="at-usos-l"${usosAbierta === id ? '' : ' hidden'}>${[...usos].sort().reverse().map(d => `<li><span>${esc(diaUso(d))}</span><button class="at-ic-acc" data-atfacc="quitauso" data-d="${esc(d)}" aria-label="${t('Quitar la puesta del', 'Remove the wear on')} ${esc(diaUso(d))}" title="${t('Quitar', 'Remove')}">${I.cerrar}</button></li>`).join('')}</ul>` : ''}
      ${looks.length ? `<div class="at-minis${looks.length > 2 ? ' muchos' : ''}">${looks.map(x => baldosa(x.ps, MW, MH, x.attr)).join('')}</div>` : ''}
      <div class="at-iconos" role="group" aria-label="${t('Acciones de la prenda', 'Garment actions')}">${ACC.map(([k, ic, w, l]) => `<button class="at-ib${on(k) ? ' on' : ''}" data-atfacc="${k}" aria-label="${esc(nombre(w, l || largo(k)))}"${MARCA.includes(k) ? ` aria-pressed="${on(k)}"` : k === 'estado' ? ` aria-expanded="${on(k)}" aria-controls="at-estado-l"` : ''}><span class="at-ib-c">${ic}</span><span class="at-ib-t" aria-hidden="true">${esc(w)}</span></button>`).join('')}</div>
      ${estadoH}<ul class="at-cuidar-l"${cuidarAbierta === id ? '' : ' hidden'}><li class="at-cuidar-aviso">${t('Consejos orientativos: sigue siempre la etiqueta de tu prenda.', 'General tips: always follow your garment’s care label.')}</li>${cuidados(p).map(x => `<li>${esc(x)}</li>`).join('')}</ul>
      <p class="at-nota-fin">${esc($('f-nota').textContent)}</p>`;
    if (y) pf.scrollTop = y;
    r.onclick = e => {
      if (e.target.closest('[data-catver]')) return abrirCatalogo(id);
      const b = e.target.closest('[data-atfacc],[data-atcrear]'); if (!b) return;
      // 11/12 (depurar, A8): un look sugerido se abre como una idea (con el corazón y «Me lo pongo»), como en Ideas; antes abría el formulario de «Crear un look»
      if (b.dataset.atcrear) { e.stopPropagation(); const ids = b.dataset.atcrear.split(',').filter(P); return ids.length ? abrirIdea({ ids, ocasion: 'Diario' }) : null; }
      const k = b.dataset.atfacc;
      if (k === 'editar') $('f-editar').click(); else if (k === 'hoy') $('f-hoy').click(); else if (k === 'borrar') borrarPrenda(p);
      // 06/11 (Gabriela: «la opción de poder recortar la foto una vez subida si no nos quedamos satisfechos con la eliminación del fondo»): el marco a mano de Editar,
      // a un toque desde la ficha; se guarda al aceptar y la foto sin tocar queda como original
      // 06/11 (Gabriela: «el botón girar y recortar… no lo entiendo, funciona mal»): un solo botón con lógica: se marca la prenda en la foto original y se le quita el fondo otra vez
      else if (k === 'arreglar') arreglarFoto(p.originalRota ? null : p.original, p.foto).then(async q => { if (!q) return;
        if ((q.cv || 1) < 5 && (p.cv || 1) >= 5) return toast(t('Para quitar el fondo hace falta conexión y tu cuenta. Inténtalo de nuevo', 'Removing the background well needs a connection and your account. Try again in a moment'));
        p.foto = q.blob; p.cv = q.cv; p.recMano = 1; delete p.caja; if (q.dudoso) p.dudoso = 1; else delete p.dudoso; urls.delete(p.id); alfa.delete(p.id); E.propuestas = []; E.generados = [];
        await guardar(); programarNube(); medirTodas(); abrirFicha(id); toast(t('Foto arreglada', 'Photo fixed')); }).catch(() => toast(t('No se ha podido arreglar. Inténtalo de nuevo', 'Could not fix it. Try again')));
      else if (k === 'parecido') noSeParece(p);
      else if (k === 'cierre') { const v = b.dataset.v; if (Motor.ficha(p).cierre === v) return; p.est = { ...(p.est || {}), cierre: v }; E.propuestas = []; E.generados = [];
        guardar().then(() => { programarNube(); abrirFicha(id); toast(v === 'cerrada' ? t('Cerrada: en los looks irá como prenda principal', 'Closed: looks will use it as the main top') : t('Abierta: en los looks irá encima de otra prenda', 'Open: looks will layer it over another top')); $('at-ficha')?.querySelector(`[data-atfacc="cierre"][data-v="${v}"]`)?.focus({ preventScroll: true }); }); }
      else if (k === 'ldeta') { const v = b.dataset.v, l = new Set(p.detalles || []), on = !l.has(v); on ? l.add(v) : l.delete(v); p.detalles = [...l]; if (!p.detalles.length) delete p.detalles; p.detaMano = 1;
        if (v === 'Deporte' && p.tipo === 'Calzado') { p.zapDep = on; p.zapV = 1; } // 12/12: lo que ella marque en el calzado manda sobre la revisión de la IA (zapatillasViejas de app.js) E.propuestas = []; E.generados = [];
        const TX = { Oversize: [t('Oversize: los looks la combinan como tal', 'Oversized: looks will style it that way'), t('Ya no está marcada como oversize', 'No longer marked as oversized')], Transparente: [t('Transparenta: irá con algo debajo si hace falta', 'Sheer: looks will add a layer underneath if needed'), t('Ya no está marcada como transparente', 'No longer marked as sheer')] };
        guardar().then(() => { programarNube(); abrirFicha(id); toast(TX[v][on ? 0 : 1]); $('at-ficha')?.querySelector(`[data-atfacc="ldeta"][data-v="${v}"]`)?.focus({ preventScroll: true }); }); }
      else if (k === 'panlleva') { const v = b.dataset.v, sb = v === 'pelo' ? 'panuelo_pelo' : 'panuelo'; if (Motor.ficha(p).subtipo === sb) return; p.est = { ...(p.est || {}), sub: sb }; E.propuestas = []; E.generados = [];
        guardar().then(() => { programarNube(); abrirFicha(id); toast(v === 'pelo' ? t('En el pelo: el avatar lo llevará en la cabeza', 'In the hair: the avatar will wear it on the head') : t('Al cuello: el avatar lo llevará al cuello', 'Round the neck: the avatar will wear it round the neck')); $('at-ficha')?.querySelector(`[data-atfacc="panlleva"][data-v="${v}"]`)?.focus({ preventScroll: true }); }); }
      else if (k === 'uso') { const v = b.dataset.v, l = new Set(Array.isArray(p.uso) ? p.uso : []);
        if (v === 'todo') l.clear(); else l.has(v) ? l.delete(v) : l.add(v);
        if (l.size >= 3) l.clear(); const nuevo = ['diario', 'trabajo', 'salir'].filter(x => l.has(x)); if ((p.uso || []).join() === nuevo.join()) return;
        if (nuevo.length) p.uso = nuevo; else delete p.uso; E.propuestas = []; E.generados = [];
        const NOM = { diario: t('diario', 'everyday'), trabajo: t('trabajo', 'work'), salir: t('salir', 'going out') }, lista = nuevo.map(x => NOM[x]).join(t(' y ', ' and '));
        guardar().then(() => { programarNube(); abrirFicha(id); toast(nuevo.length ? t(`Solo saldrá en looks de ${lista}`, `It will only appear in ${lista} looks`) : t('Saldrá en looks de todo tipo', 'It will appear in all kinds of looks')); $('at-ficha')?.querySelector(`[data-atfacc="uso"][data-v="${v}"]`)?.focus({ preventScroll: true }); }); }
      else if (k === 'usos') { usosAbierta = usosAbierta === id ? null : id; const l = r.querySelector('.at-usos-l'), a = usosAbierta === id; l.hidden = !a; b.setAttribute('aria-expanded', a); }
      else if (k === 'quitauso') { const d = b.dataset.d; confirmar(t(`¿Quitar la puesta del ${diaUso(d)}?`, `Remove the wear on ${diaUso(d)}?`), t('Deja de contar ese día.', 'That day no longer counts.'), t('Quitar', 'Remove')).then(ok => { if (!ok) return; const antes = (p.usos || []).slice(); p.usos = antes.filter(u => u !== d); E.propuestas = []; usosAbierta = p.usos.length ? id : null;
        guardar().then(() => { abrirFicha(id); toast(t(`Quitada la puesta del ${diaUso(d)}`, `Removed the wear on ${diaUso(d)}`), [t('Deshacer', 'Undo'), () => { p.usos = antes; E.propuestas = []; usosAbierta = id; guardar().then(() => abrirFicha(id)); }]); r.querySelector(p.usos.length ? '.at-usos-b' : '.at-chips')?.focus?.({ preventScroll: true }); }); }); }
      // 15/12 (cambio 6, B3 de depurar; sí de Gabriela): «Ideas» abre «Con una prenda» con esta prenda ya elegida (antes, «Sácale partido»); al cerrarla se vuelve a la ficha
      else if (k === 'partido') { E.conP = { id: p.id, oc: '' }; abrirConPrenda(); $('at-conprenda')?.querySelector('.x')?.focus({ preventScroll: true }); }
      else if (k === 'estado') { estadoAbierta = estadoAbierta === id ? null : id; const l = $('at-estado-l'), a = estadoAbierta === id; l.hidden = !a; b.classList.toggle('on', a); b.setAttribute('aria-expanded', a); if (a) l.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
      else if (k === 'est') { const v = b.dataset.v; if ((p.estado || '') === v) return; p.estado = v; if (v === 'lavar') p.suciaD = hoyISO(); else delete p.suciaD; E.propuestas = []; estadoAbierta = id; // 20/12: suciaD, para el recordatorio semanal
        guardar().then(() => { programarNube(); abrirFicha(id); toast(v ? estadoTxt(v) : t('De vuelta al clóset', 'Back in the closet')); $('at-ficha')?.querySelector(`[data-atfacc="est"][data-v="${v}"]`)?.focus({ preventScroll: true }); }); }
      else if (k === 'cuidar') { cuidarAbierta = cuidarAbierta === id ? null : id; const l = r.querySelector('.at-cuidar-l'), a = cuidarAbierta === id; l.hidden = !a; b.classList.toggle('on', a); b.setAttribute('aria-pressed', a); if (a) l.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
      else $('f-acciones').querySelector(`[data-accion="${k}"]`)?.click();
    };
  };

  /* ---------- «ELEVA TU LOOK» (Sheila, 11/11, 2045: «a veces hay looks muy planos»; solo en el Pro: Sheila, 2105 y 2117; Gabriela, 16/11: «6 sí, también veremos
     más adelante si definimos planes»). Estudio de Moda del 12/11 (equipo/moda/estudio/elevar-look.md y .json): como mucho 3 accesorios contando los que el look ya
     lleva; con un look plano (3 de 7 señales), hasta 3, empezando por un punto de luz junto a la cara; si no es plano, 2; con una prenda protagonista o estampada,
     uno y discreto, sin collar ni pañuelo; nada en Deporte ni en la playa. Primero lo que ella tiene (R1); si no lo tiene, el nombre de lo que le iría bien, con su
     metal (el de su estación; con subtono neutro, el que ya lleve el look). No toca el motor ni el look hasta que ella dice «Añadir al look» ---------- */
  const sinTilde = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const ACC_NOM = [['pendientes', /pendiente|arete|\baros?\b|zarcillo|earring/], ['collar', /collar|cadena|gargantilla|colgante|choker|necklace/], ['pulsera', /pulsera|brazalete|bracelet/], ['anillo', /anillo|\bsello\b|\bring\b/], ['reloj', /reloj|watch/]];
  const tipoAcc = p => { if (p.tipo === 'Bolsos') return 'bolso'; if (p.tipo !== 'Accesorios') return null; if (/reloj|watch/.test(sinTilde(p.nombre))) return 'reloj'; const f = Motor.ficha(p); if (['cinturon', 'panuelo', 'panuelo_pelo', 'gafas', 'gafas_vista', 'gorro', 'gorra', 'sombrero', 'bufanda', 'guantes', 'paraguas', 'corbata', 'tirantes'].includes(f.subtipo)) return f.subtipo; return ACC_NOM.find(([, r]) => r.test(sinTilde(p.nombre)))?.[0] || 'otro'; }; // 18/11: gorra, sombrero y gafas de ver (Moda, A3 y A5)
  const ELEVA_OC = { Diario: ['pendientes', 'cinturon', 'bolso', 'gafas', 'panuelo', 'panuelo_pelo', 'pulsera'], Oficina: ['reloj', 'pendientes', 'cinturon', 'bolso'], Noche: ['pendientes', 'cinturon', 'bolso', 'anillo'], Evento: ['pendientes', 'cinturon', 'bolso', 'pulsera'], Viaje: ['bolso', 'cinturon', 'gafas', 'panuelo', 'panuelo_pelo', 'reloj'] };
  // 18/11 (Sheila, 2854: «siempre le propone exactamente el mismo accesorio… que proponga más variedad: pulsera, gorra, collar»): con ropa de hombre también pulsera, gorra y
  // collar, en el orden de los pesos de Moda por ocasión (equipo/moda/pareja-1811); lo enseñado los días anteriores descansa (descansoEl) y así rotan
  const ELEVA_OC_H = { Diario: ['cinturon', 'reloj', 'pulsera', 'gorra', 'gafas', 'collar'], Oficina: ['reloj', 'corbata', 'cinturon', 'pulsera'], Noche: ['reloj', 'cinturon', 'pulsera', 'collar'], Evento: ['corbata', 'reloj', 'cinturon'], Viaje: ['gafas', 'cinturon', 'gorra', 'reloj', 'pulsera'] }; // con ropa de hombre, sin bolso; 18/11 (Moda, auditoría de hombre): el cinturón también de noche y en eventos, del color del zapato
  const NEUTROS_EL = ['negro', 'blanco', 'gris', 'beige', 'crema', 'camel', 'marron', 'azul marino', 'dorado', 'plateado'];
  function metalDe(ps) {
    const dc = E.perfil?.diag?.color, m = sinTilde(dc?.metal), tt = dc?.ejes?.t, est = E.perfil?.colores?.est;
    const delLook = () => { const c = ps.map(p => sinTilde(p.color)).find(c => /dorad|platead/.test(c)); return c ? (c.startsWith('dorad') ? 'oro' : 'plata') : ''; };
    if (tt != null && Math.abs(tt) <= .2) return delLook();
    if (/plata/.test(m) !== /oro/.test(m)) return /oro/.test(m) ? 'oro' : 'plata';
    return ['verano', 'invierno'].includes(est) ? 'plata' : ['primavera', 'otono'].includes(est) ? 'oro' : delLook();
  }
  function nombreFalta(k, oc, ps, m) {
    const H = E.perfil?.ropa === 'hombre', calor = (E.tiempo?.t ?? 15) >= 20; // 18/11 (Sheila, 2854; Moda, A6): el reloj ya no es siempre el mismo
    const z = ps.find(p => p.tipo === 'Calzado'), cz = z?.color && !/dorad|platead/.test(sinTilde(z.color)) ? z.color.toLowerCase() : '', ma = g => m ? (m === 'oro' ? ' dorad' : ' platead') + g : '';
    const pal = (E.perfil?.diag?.color?.si || EST_COLOR[E.perfil?.colores?.est]?.si || []).map(x => typeof x === 'string' ? x : x?.n || x?.nombre || '').find(x => x && !NEUTROS_EL.includes(sinTilde(x)) && !ps.some(p => sinTilde(p.color) === sinTilde(x)));
    if (en()) { const g = m ? (m === 'oro' ? 'gold ' : 'silver ') : '';
      return { pendientes: `thin ${g}hoop earrings`, collar: H ? `fine ${g}chain` : `fine ${g}chain with a small pendant`, pulsera: H ? (oc === 'Noche' ? `thin ${g}bracelet` : 'thin leather or bead bracelet') : `fine ${g}bracelet`, anillo: `thin ${g}ring`, gorra: 'plain cotton cap in navy, grey or beige',
        reloj: oc === 'Noche' ? 'dark-dial watch with a leather or mesh strap' : oc === 'Diario' && calor ? 'watch with a NATO or metal strap' : oc === 'Diario' ? 'watch with a leather strap' : 'small-face watch with a leather strap', cinturon: E.perfil?.ropa === 'hombre' ? 'leather belt' : 'thin leather belt', bolso: ['Noche', 'Evento'].includes(oc) ? 'small clutch' : oc === 'Oficina' ? 'structured leather bag' : 'small leather crossbody bag', gafas: 'tortoiseshell sunglasses', panuelo: 'plain silk scarf' }[k]; }
    return { pendientes: `pendientes de aro${ma('os')} finos`, collar: H ? `cadena${ma('a')} fina` : `cadena${ma('a')} fina con colgante pequeño`, anillo: `anillo fino${ma('o')}`,
      pulsera: H && oc !== 'Noche' ? 'pulsera fina de cuero o de cuentas' : `pulsera fina${ma('a')}`, gorra: 'gorra lisa de algodón en azul marino, gris o beige',
      reloj: oc === 'Noche' ? 'reloj de esfera oscura con correa de piel o malla metálica' : oc === 'Diario' && calor ? 'reloj con correa NATO o metálica' : `reloj ${oc === 'Diario' ? '' : 'de esfera pequeña '}con correa de piel${cz ? ' en ' + cz : ''}`, cinturon: `cinturón ${E.perfil?.ropa === 'hombre' ? '' : 'fino '}de piel${cz ? ' en ' + cz : ''}`,
      bolso: ['Noche', 'Evento'].includes(oc) ? 'bolso de mano pequeño' : oc === 'Oficina' ? `bolso estructurado de piel${cz ? ' en ' + cz : ''}` : `bandolera pequeña de piel${cz ? ' en ' + cz : ''}`,
      gafas: 'gafas de sol de carey', panuelo: `pañuelo de seda${pal ? ' en ' + pal.toLowerCase() : ' liso'}` }[k];
  }
  // 19/11 (Sheila, 3051: «Te iría bien» solo daba el nombre): foto de producto de lo que falta, de un catálogo propio (Gemini de Gabriela, sin marcas ni
  // tiendas; complementos/<clave>.webp, con la marca de IA en el XMP). Solo si la foto dice lo mismo que el nombre (metal, color, tipo); si no, el nombre solo
  const COMPL = new Set(['pendientes-oro', 'pendientes-plata', 'collar-oro', 'collar-plata', 'cadena-oro', 'cadena-plata', 'anillo-oro', 'anillo-plata', 'pulsera-oro', 'pulsera-plata', 'pulsera-cuero',
    'gorra', 'cinturon-marron', 'cinturon-h-negro', 'reloj-noche', 'reloj-nato', 'reloj-piel', 'reloj-pequeno', 'cinturon', 'cinturon-h', 'bolso-mano-negro', 'bolso-mano-marron', 'bolso-estructurado-negro', 'bolso-estructurado-marron',
    'bandolera-negro', 'bandolera-marron', 'gafas', 'panuelo']);
  function imgFalta(k, oc, ps, m) {
    const H = E.perfil?.ropa === 'hombre', calor = (E.tiempo?.t ?? 15) >= 20, mt = m || 'oro', z = ps.find(p => p.tipo === 'Calzado');
    const cz = z?.color && !/dorad|platead/.test(sinTilde(z.color)) ? sinTilde(z.color.toLowerCase()) : '', negro = !cz || /negr/.test(cz), oscuro = negro || /gris|azul|marino|antrac|grafit|burdeo|granat|verde|morad/.test(cz);
    const c = { pendientes: 'pendientes-' + mt, collar: (H ? 'cadena-' : 'collar-') + mt, anillo: 'anillo-' + mt, pulsera: H && oc !== 'Noche' ? 'pulsera-cuero' : 'pulsera-' + mt, gorra: 'gorra',
      reloj: oc === 'Noche' ? 'reloj-noche' : oc === 'Diario' && calor ? 'reloj-nato' : oc === 'Diario' ? 'reloj-piel' : 'reloj-pequeno',
      // 19/11 (Gabriela: «si no los tienes, una foto orientativa a nivel de propuesta»): todo lo que propone lleva foto; con un color que no está en el catálogo,
      // la del tono más cercano (oscuros con la negra, claros y cálidos con la marrón) y el pañuelo liso para cualquier color
      cinturon: H ? (oscuro ? 'cinturon-h-negro' : 'cinturon-h') : (oscuro ? 'cinturon' : 'cinturon-marron'),
      bolso: ['Noche', 'Evento'].includes(oc) ? 'bolso-mano-negro' : (oc === 'Oficina' ? 'bolso-estructurado-' : 'bandolera-') + (oscuro ? 'negro' : 'marron'),
      gafas: 'gafas', panuelo: 'panuelo' }[k];
    return c && COMPL.has(c) ? 'complementos/' + c + '.webp' : '';
  }
  function descansoEl() {
    const hoy = hoyISO(), m = new Map(), dias = d => Math.round((new Date(hoy) - new Date(d)) / 864e5), peso = { 1: .6, 2: .4, 3: .2 };
    for (const x of E.perfil?.vistos || []) { const w = peso[dias(x.d)]; if (w) for (const id of x.c || []) m.set(id, Math.max(m.get(id) || 0, w)); }
    return m;
  }
  // lo que enseña Eleva queda apuntado en vistos (lo suyo por su id; lo que le falta, «el:<tipo>») para que mañana descanse
  function apuntarEleva(out) {
    const pf = E.perfil, hoy = hoyISO(); if (!pf || !out?.length) return;
    const v = Motor.recortarVistos ? Motor.recortarVistos(pf.vistos, hoy) : (pf.vistos || []).filter(x => x.d <= hoy).slice(-4); let h = v.find(x => x.d === hoy); if (!h) { h = { d: hoy, k: [], c: [] }; v.push(h); } // 02/12: los 14 días del motor
    let nuevo = false; for (const x of out) { const id = x.p ? x.p.id : 'el:' + x.k; if (!h.c.includes(id)) { h.c.push(id); nuevo = true; } }
    if (!nuevo) return; h.c = h.c.slice(-60); pf.vistos = Motor.recortarVistos ? Motor.recortarVistos(v, hoy) : v.slice(-4); BD.set('perfil', pf).catch(() => { });
  }
  function elevar(ids, oc) {
    oc = oc || 'Diario'; const ps = ids.map(P).filter(Boolean), lista = (E.perfil?.ropa === 'hombre' ? ELEVA_OC_H : ELEVA_OC)[oc];
    const ropa = ps.filter(p => ['Arriba', 'Abajo', 'Vestidos', 'Abrigo'].includes(p.tipo) && !esBano(p)), F = ropa.map(p => Motor.ficha(p));
    if (!lista || !ropa.length || ps.some(esBano) || F.some(f => f.uso === 'deporte')) return null;
    const lleva = ps.map(tipoAcc).filter(Boolean), libres = 3 - lleva.length;
    if (libres <= 0) return { completo: 1, out: [] };
    const liso = f => !f.estampado || f.estampado === 'liso', foco = F.some(f => f.foco || !liso(f)), neutro = f => String(f.color_clase).startsWith('neutro');
    const senales = [F.every(neutro), F.every(liso), !F.some(f => f.foco), new Set(ropa.map(p => sinTilde(p.color))).size <= 2, !lleva.length, new Set(F.map(f => f.tejido).filter(Boolean)).size <= 1 && !ps.some(p => p.tipo === 'Abrigo'), !ps.some(p => tipoAcc(p) === 'cinturon')].filter(Boolean).length;
    const plano = senales >= 3, n = Math.min(libres, foco ? 1 : plano ? 3 : 2);
    const V = F.find(f => f.cat === 'vestido'), A = F.find(f => f.cat === 'arriba'), B = F.find(f => f.cat === 'abajo'), C = F.find(f => f.cat === 'capa');
    const nomV = sinTilde(ropa.find(p => p.tipo === 'Vestidos')?.nombre), arriba = ropa.find(p => p.tipo === 'Arriba' && Motor.ficha(p).cat === 'arriba');
    const silueta = E.perfil?.tipoCuerpo || E.perfil?.diag?.cuerpo?.k;
    // 18/11 (auditoría de hombre): a un hombre el cinturón no le marca la cintura: va con el pantalón (que no sea de deporte), lleve lo que lleve arriba
    // 19/11 (Gabriela, panel: «un cinturón siempre viene bien, arréglalo»): el cinturón vale con cualquier pantalón, falda o vestido que no sea de deporte
    // y que no lo lleve ya (antes, solo si se veía la cintura: blusa o camisa por dentro, sin jersey y sin abrigo largo)
    // (se mantiene la silueta óvalo: ahí el cinturón marca lo más ancho; regla de Moda)
    const cintura = () => silueta !== 'ovalo' && (V ? !/fajin|cintur/.test(nomV) : !!B && B.uso !== 'deporte');
    const cuelloAlto = /cuello alto|cisne|halter|volante|lazo|barco/.test(sinTilde(arriba?.nombre || nomV));
    const sol = ['sol', 'solnube'].includes(E.tiempo?.clave);
    const americana = F.some(f => ['americana', 'blazer', 'traje'].includes(f.subtipo) || /americana|blazer/.test(sinTilde(ps.find(p => Motor.ficha(p) === f)?.nombre)));
    // 19/11 (Gabriela: «añade solo las corbatas cuando sea el look, no con un jersey»; «a los looks diarios no se anda con corbata»): la corbata, solo la suya, en un evento o en la
    // oficina, con camisa y americana y sin jersey, polo ni camiseta (la misma regla que el motor, VC01)
    const corbata = () => americana && F.some(f => f.subtipo === 'camisa') && !F.some(f => /jersey|cardigan|chaleco_punto|polo|camiseta|sudadera/.test(f.subtipo || '')) && deTipo('corbata').length > 0;
    // 09/12 (Gabriela, 3897): el pañuelo de pelo es un accesorio de la cabeza: vale con collar o pañuelo al cuello, solo si tiene alguno y nunca con gorro, gorra o sombrero
    const vale = k => !lleva.includes(k) && (k !== 'corbata' || corbata()) && (k !== 'gafas' || sol) && (k !== 'gorra' || !americana) && (k !== 'pulsera' || !lleva.includes('pulsera')) && (k !== 'panuelo' || !foco) && (k !== 'panuelo_pelo' || (deTipo(k).length > 0 && !lleva.some(x => ['gorro', 'gorra', 'sombrero'].includes(x)))) && (!['gorro', 'gorra', 'sombrero'].includes(k) || !lleva.includes('panuelo_pelo')) && (k !== 'cinturon' || cintura()) && (k !== 'collar' || (!foco && !cuelloAlto && !lleva.includes('pendientes'))) && (k !== 'pendientes' || !lleva.includes('collar'));
    const bolsoVale = p => { const s = Motor.ficha(p).subtipo; return ['Noche', 'Evento'].includes(oc) ? ['clutch', 'bolso_mano'].includes(s) : oc === 'Oficina' ? !['mochila', 'rinonera', 'clutch'].includes(s) : s !== 'clutch'; };
    const mios = limpias().filter(p => !ids.includes(p.id) && Motor.usoVale(p, oc)), m = metalDe(ps); // 23/11: «La uso para»
    const deTipo = k => mios.filter(p => tipoAcc(p) === k && (k !== 'bolso' || bolsoVale(p)));
    const nota = p => { const c = sinTilde(p.color), metal = /dorad/.test(c) ? 'oro' : /platead/.test(c) ? 'plata' : ''; return (metal && metal === m ? 1 : metal ? -1 : 0) + (NEUTROS_EL.includes(c) ? .3 : 0) - Math.min(.5, (p.usos || []).length * .02); };
    // 18/11: lo que enseñó Eleva o salió en un look los 3 días anteriores descansa (ayer −0,6, hace 2 días −0,4, hace 3 −0,2; Moda, pareja-1811), y así no sale cada día lo mismo
    const desc = descansoEl(), cands = lista.filter(vale).map((k, i) => { let k2 = k, cs = deTipo(k); if (k === 'pendientes' && !cs.length && vale('collar') && deTipo('collar').length) { k2 = 'collar'; cs = deTipo('collar'); }
      const p = cs.sort((a, b) => nota(b) - (desc.get(b.id) || 0) - nota(a) + (desc.get(a.id) || 0))[0], o = -i * .15; return p ? { k: k2, p, o: o - (desc.get(p.id) || 0) } : { k: k2, nombre: nombreFalta(k2, oc, ps, m), img: imgFalta(k2, oc, ps, m), o: o - (desc.get('el:' + k2) || 0) }; }); // el orden de la ocasión pesa menos que el descanso: lo que no salió ayer pasa delante
    const ord = xs => xs.sort((a, b) => b.o - a.o), out = [...ord(cands.filter(x => x.p)), ...ord(cands.filter(x => !x.p))].slice(0, n); // primero lo que ya tiene (R1)
    return { plano, out };
  }
  // el botón solo en el Pro y donde hay algo que decir (no en Deporte ni en la playa)
  const IC_ELEVAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5l1.9 5.6 5.6 1.9-5.6 1.9L12 18.5l-1.9-5.6L4.5 11l5.6-1.9z"/><path d="M18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z"/></svg>';
  const conElevar = (ids, oc) => planDemo() === 'pro' && !!elevar(ids, oc);
  function abrirElevar(ids, oc, aplicar) {
    const r = elevar(ids, oc); if (!r) return; apuntarEleva(r.out);
    let cap = $('at-elevar'); if (!cap) { cap = document.createElement('div'); cap.id = 'at-elevar'; cap.className = 'ay-capa at-vj at-el'; cap.setAttribute('role', 'dialog'); cap.setAttribute('aria-modal', 'true'); cap.setAttribute('aria-labelledby', 'at-el-t'); document.body.append(cap); }
    const mios = r.out.filter(x => x.p), faltan = r.out.filter(x => !x.p), [ancho] = caja(), W = Math.min(280, ancho - 96), H = Math.round(W * 1.15);
    const vacio = r.completo ? t('Este look ya va completo.', 'This look is already complete.') : !r.out.length ? t('Este look no necesita nada más.', 'This look needs nothing more.') : '';
    cap.innerHTML = `<button class="x" aria-label="${t('Cerrar', 'Close')}"><svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5 5 19"/></svg></button><h1 id="at-el-t" tabindex="-1">${t('Eleva tu look', 'Elevate your look')}</h1>
      <div class="at-el-fig">${figura([...ids.map(P).filter(Boolean), ...mios.map(x => x.p)], W, H)}</div>${vacio ? `<p class="at-vj-sub">${vacio}</p>` : `${mios.length ? `<h2 class="at-vj-h2">${t('Con lo que tienes', 'With what you have')}</h2><ul class="at-el-lista">${mios.map(x => `<li class="at-el-con"><label><input type="checkbox" data-elchk="${esc(x.p.id)}" checked>${urlCat(x.p) ? `<img src="${urlCat(x.p)}" alt="">` : ''}<span>${esc(x.p.nombre)}</span></label></li>`).join('')}</ul>${mios.length > 1 ? `<p class="at-el-pista">${t('Quita la marca de los que no quieras.', 'Untick the ones you don’t want.')}</p>` : ''}` : ''}
      ${faltan.length ? `<h2 class="at-vj-h2">${t('Te iría bien', 'It would suit it')}</h2><ul class="at-el-lista">${faltan.map(x => x.img ? `<li class="at-el-con"><img src="${x.img}" alt="" width="56" height="56" loading="lazy"><span>${esc(mayus(x.nombre))}</span></li>` : `<li>${esc(mayus(x.nombre))}</li>`).join('')}</ul>` : ''}
      ${mios.length && aplicar ? `<div class="at-ropa-ops"><button class="at-btn" data-elsi>${t('Añadir al look', 'Add to the look')}${mios.length > 1 ? ` (${mios.length})` : ''}</button></div>` : ''}`}`;
    cap.scrollTop = 0; $('at-el-t').focus({ preventScroll: true });
    // 01/12 (Gabriela): cada accesorio se elige con su casilla; el look de arriba se dibuja con los marcados y «Añadir al look» pone solo esos
    const marcados = () => [...cap.querySelectorAll('[data-elchk]')].filter(c => c.checked).map(c => c.dataset.elchk);
    const repinta = () => { const sel = marcados(), b = cap.querySelector('[data-elsi]'), fg = cap.querySelector('.at-el-fig');
      if (fg) fg.innerHTML = figura([...ids.map(P).filter(Boolean), ...mios.filter(x => sel.includes(x.p.id)).map(x => x.p)], W, H);
      if (b) { b.disabled = !sel.length; b.textContent = t('Añadir al look', 'Add to the look') + (mios.length > 1 && sel.length ? ` (${sel.length})` : ''); } };
    cap.onchange = e => { if (e.target.matches('[data-elchk]')) repinta(); };
    cap.onclick = async e => { const b = e.target.closest('.x,[data-elsi]'); if (!b) return; const sel = b.dataset.elsi != null ? marcados() : []; if (b.dataset.elsi != null && !sel.length) return; cap.remove(); if (b.dataset.elsi != null) { registrar('elevar', { oc, n: sel.length, de: mios.length }); await aplicar(sel); } };
    cap.onkeydown = e => { if (e.key === 'Escape') cap.remove(); };
  }
  window.atPrueba && Object.assign(window.atPrueba, { elevar: (ids, oc) => elevar(ids, oc), abrirElevar: (ids, oc) => abrirElevar(ids, oc, async () => { }) });

  /* ---------- LOOK: el nombre, el look grande (cada prenda abre su ficha), «Me lo pongo» y, en enlaces, «Al calendario» y «Borrar» ---------- */
  const abrirLookViejo = abrirLook;
  abrirLook = function (id) {
    abrirLookViejo(id); const c = E.conjuntos.find(x => x.id === id); if (!c) return;
    E.vistaAct = () => abrirLook(id); // 11/12 (A1)
    let r = $('at-look'); if (!r) { r = document.createElement('div'); r.id = 'at-look'; r.className = 'at-abierto'; $('p-look').append(r); }
    const [ancho, alto] = caja(), W = Math.min(330, ancho - 60), H = Math.max(260, alto - 330), fav = c.fav || esFav(c.ids);
    const dias = Array.from({ length: 7 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() + i); return [diaISO(d), i === 0 ? t('Hoy', 'Today') : i === 1 ? t('Mañana', 'Tomorrow') : d.toLocaleDateString(loc(), { weekday: 'short', day: 'numeric' }).replace(/[.,]/g, '')]; });
    r.innerHTML = `<div class="at-barra-sup"><button class="at-volver" data-ir="looks" aria-label="${t('Volver', 'Back')}">${I.iz}</button><button class="at-fav${fav ? ' on' : ''}" data-atfav aria-pressed="${fav}" aria-label="${t('Favorito', 'Favourite')}">${I.corazon}</button></div>
      <h1 class="at-h1">${esc(nomLook(c) || ocNombre(c.ocasion || 'Diario'))}</h1>
      <div class="at-centro">${figura(psDe(c), W, H, true)}</div>
      <div class="at-acciones"><button class="at-btn" data-atl="pongo">${t('Me lo pongo', 'I’ll wear it')}</button>
        <div class="at-acc-ic at-acc-pal" role="group" aria-label="${t('Opciones del look', 'Look options')}">${botonPuesto() ? icoPuestoPal(psDe(c)) : ''}${conElevar(c.ids, c.ocasion) ? icoPal('data-atl="elevar"', IC_ELEVAR, t('Eleva', 'Elevate'), t('Eleva tu look', 'Elevate your look')) : ''}${icoPal('data-atl="prendas"', I.percha, t('Prendas', 'Garments'), t('Prendas: quitar o añadir', 'Garments: remove or add'))}${NUBE && cuenta() ? icoPal('data-atl="pareja"', I.pareja, t('Pareja', 'Partner'), t('Mandar a mi pareja', 'Send to my partner')) : ''}${icoPal(`data-atl="cal" aria-expanded="${!!E.atCal}"`, IC_CAL, t('Calendario', 'Calendar'), t('Añadir al calendario', 'Add to the calendar'))}${icoPal('data-atl="borrar"', I.papelera, t('Borrar', 'Delete'), t('Borrar el look', 'Delete the look'), ' at-acc-borrar')}</div>
        ${E.atCal ? `<div class="at-fila at-dias">${dias.map(([d, n]) => `<button data-atdia="${d}">${n}</button>`).join('')}</div>` : ''}</div>`;
    // 12/11 (Gabriela: «en Looks aparece en pequeño el avatar coloreado, indicando que ya tiene una prueba, pero cuando lo abres no sale el avatar, salen las prendas sueltas; no tiene sentido»):
    // el look que ya te has probado se abre puesto en tu avatar (la prueba guardada, sin gastar); el botón lo quita y vuelve a las prendas
    const bpu = r.querySelector('[data-puesto]'); if (bpu && yaProbado(psDe(c))) requestAnimationFrame(() => requestAnimationFrame(() => verPuesto(bpu, r.querySelector('.at-centro'), psDe(c), c.como, false, true)));
    const alLook = async ids => { if (!c.orig) c.orig = [...c.ids]; c.ids = ids; await guardar(); abrirLook(id); };
    const alOriginalLook = async () => { cambiosAlOriginal(c.orig); /* 10/12 (A4) */ if (c.orig?.every(P)) c.ids = c.orig; delete c.orig; await guardar(); toast(t('El look original', 'The original look')); return abrirLook(id); }; // 19/11 (Sheila, 2632 y 3060): cambiar o añadir una prenda también en un look guardado
    r.onclick = async e => {
      const f = e.target.closest('.at-centro [data-ficha]'); if (f) { e.stopPropagation(); return cambiarPieza(c, psDe(c), f.dataset.ficha, c.ocasion || 'Diario', alLook); }
      const b = e.target.closest('[data-atl],[data-atfav],[data-atdia]'); if (!b) return;
      if (b.dataset.atfav != null) { await alternarFav(c.ids, c.ocasion || 'Diario'); return abrirLook(id); }
      if (b.dataset.atdia) { // el look va al primer plan de ese día sin look; si no hay planes, se apunta uno con su ocasión
        const d = b.dataset.atdia, a = E.agenda[d] = E.agenda[d] || { planes: [] }, ev = eventosDe(d).find(x => !lookDe(d, x));
        const evId = ev ? ev.id : uid(); if (!ev) a.planes = [...(a.planes || []), { id: evId, oc: c.ocasion || 'Diario', fr: 'Mañana' }];
        a.looks = { ...(a.looks || {}), [evId]: [...c.ids] }; a.lookT = { ...(a.lookT || {}), [evId]: Date.now() }; E.atCal = false; await guardar(); E.propuestas = [];
        toast(t(`Guardado para ${b.textContent.trim().toLowerCase()}`, `Saved for ${b.textContent.trim()}`)); return abrirLook(id);
      }
      const k = b.dataset.atl;
      if (k === 'puesto') return verPuesto(b, r.querySelector('.at-centro'), psDe(c), c.como);
      if (k === 'anadir') return anadirPrenda(c, psDe(c), c.ocasion || 'Diario', alLook);
      if (k === 'quitar') return quitarPrenda(c, psDe(c), alLook);
      if (k === 'prendas') return abrirPrendas(c, psDe(c), c.ocasion || 'Diario', alLook, c.orig && claveLook(c.orig) !== claveLook(c.ids) ? alOriginalLook : null);
      if (k === 'pareja') return mandarPareja(c.ids, c.ocasion, c.como);
      if (k === 'elevar') return abrirElevar(c.ids, c.ocasion || 'Diario', async nuevos => { const antes = [...c.ids]; if (!c.orig) c.orig = [...c.ids]; c.ids = [...c.ids, ...nuevos]; await guardar(); trasElevar(antes, c.ids, c.ocasion || 'Diario'); abrirLook(id); });
      if (k === 'orig') return alOriginalLook();
      if (k === 'pongo') $('lk-pongo').click(); else if (k === 'borrar') $('lk-borrar').click(); else { E.atCal = !E.atCal; abrirLook(id); }
    };
  };

  /* ---------- LOOKS: Ideas · Mis looks · Calendario, en letras; los looks en baldosas de dos en dos. 17/11 (D5, sí de las dos): Favoritos deja de ser pestaña
     y pasa a filtro dentro de Mis looks («Todos · Favoritos»), sin pantalla nueva ---------- */
  // 18/11 (Sheila, 2827 y 2902: «una papelera de reciclaje donde se guarden todos los descartes»; «el icono de la papelera ponlo como yo te dije»): en Ideas, arriba
  // a la derecha, la papelera con el número de descartados; al tocarla se ven y se recuperan (antes, un enlace al final de las ideas que no se encontraba)
  const papeleraLooks = act => { const nd = act === 'ideas' ? descartados().length : 0;
    return nd ? `<button class="at-papelera" data-descartados aria-label="${t('Descartados', 'Discarded')}: ${nd}">${I.papelera}<span aria-hidden="true">${nd}</span></button>` : ''; };
  const filaLooks = act => `<header class="at-tit"><h1>${t('Looks', 'Looks')}</h1>${papeleraLooks(act)}</header><nav class="at-fila at-cats" aria-label="${t('Tipos de look', 'Look types')}">${[['ideas', t('Ideas', 'Ideas')], ['mios', t('Mis looks', 'My looks')], ['cal', t('Calendario', 'Calendar')]].map(([k, n]) => `<button class="${act === k ? 'on' : ''}" data-lktab="${k}"${act === k ? ' aria-current="true"' : ''}>${n}${DOS}</button>`).join('')}</nav>`;
  pintarLooks = function () {
    const raiz = $('lk-raiz'); document.documentElement.dataset.looks = 'at';
    if (E.lkTab === 'fav') { E.lkTab = 'mios'; E.lkFav = true; } // la pestaña vieja de Favoritos abre Mis looks con el filtro puesto
    if (!E.lkTocado || !['ideas', 'mios', 'cal'].includes(E.lkTab)) E.lkTab = 'ideas'; // se abre en Ideas hasta que ella elija otra
    if (E.lkTab === 'cal') return pintarCalendario(raiz);
    if (E.lkTab === 'ideas') return pintarIdeas(raiz);
    // 15/12 (cambio 2, A5 de depurar; sí de Gabriela): los looks que apunta solo «Me lo pongo» («Hoy 9 dic», auto) no salen en Mis looks salvo que sean favoritos
    // o hechos por ella (mano); siguen en el Calendario y en los usos de cada prenda, y no se borra nada
    const fav = !!E.lkFav, lista = E.conjuntos.filter(c => (fav ? c.fav || esFav(c.ids) : !c.auto || c.mano || c.fav || esFav(c.ids)));
    const [ancho] = caja(), TW = Math.floor((ancho - 40 - 12) / 2), TH = Math.round(TW * 1.25);
    // 09/11 (decisión 36, pedida por Gabriela): «Crear un look» y «Mi cápsula» en una fila corta. 13/11 (Gabriela: «salen cosas repetidas en ideas y en mis looks… quita lo que sobre»):
    // «Crear un look» y «Recrear un look» van solo en Ideas, que es donde se abre Looks; aquí queda «Mi cápsula» y los looks guardados justo debajo; «Mi semana» pasó al Calendario como «Planear varios días» (Gabriela, 13/11)
    // 11/12 (depurar, A3 y A4 de Producto; Gabriela, reunión del 9/12: crear un look, en «Mis looks», y los favoritos a la vista): aquí va «Crear un look», y
    // «Mi cápsula» pasa a Ideas; el filtro Todos · Favoritos sale siempre, también sin looks
    const acc = `<div class="at-iconos at-ideas-acc at-mios-acc" role="group" aria-label="${t('Crear un look', 'Create a look')}"><button class="at-ib" data-ir="nuevo-look"><span class="at-ib-c">${I.mas}</span><span class="at-ib-t">${t('Crear un look', 'Create a look')}</span></button></div>`
      + `<div class="at-fila at-vj-ops at-lk-fil" role="group" aria-label="${t('Filtrar mis looks', 'Filter my looks')}">${[[0, t('Todos', 'All')], [1, t('Favoritos', 'Favourites')]].map(([v, n]) => `<button class="${fav === !!v ? 'on' : ''}" data-lkfav="${v}" aria-pressed="${fav === !!v}">${n}${DOS}</button>`).join('')}</div>`;
    const t1 = c => `<figure class="at-t">${baldosa(psDe(c), TW, TH, ` data-look="${esc(c.id)}" aria-label="${esc(nomLook(c) || ocNombre(c.ocasion || 'Diario'))}"`)}<figcaption>${esc(nomLook(c) || ocNombre(c.ocasion || 'Diario'))}</figcaption></figure>`;
    raiz.innerHTML = filaLooks(E.lkTab) + acc + (lista.length ? `<div class="at-rej2">${lista.map(t1).join('')}</div>` : !fav || !E.conjuntos.length ? `<div class="at-vacio"><p>${t('Aún no has guardado ningún look. Crea uno o guárdalo desde Hoy.', 'You have not saved any looks yet. Create one or save it from Today.')}</p></div>`
      : `<div class="at-vacio"><p>${t('Aún no tienes favoritos. Abre un look y toca el corazón.', 'No favourites yet. Open a look and tap the heart.')}</p></div>`);
    raiz.onclick = e => { if (e.target.closest('[data-capsula]')) return abrirCapsula(); const f = e.target.closest('[data-lkfav]'); if (f) { E.lkFav = f.dataset.lkfav === '1'; return pintarLooks(); } const b = e.target.closest('[data-lktab]'); if (!b) return; E.lkTab = b.dataset.lktab; E.lkTocado = true; pintarLooks(); };
  };
  // el calendario de siempre, con la cabecera de Looks
  const pintarAgendaVieja = pintarAgenda;
  pintarAgenda = function (raiz) {
    pintarAgendaVieja(raiz); if (raiz.id !== 'lk-raiz') return;
    raiz.querySelector('.lk-cab')?.remove(); raiz.querySelector('.lk-tabs')?.remove();
    raiz.insertAdjacentHTML('afterbegin', filaLooks('cal') + (simEstaciones() && !E.cal.form ? filaEstaciones() : '')); // 11/12: «Otra estación», más abajo
  };

  /* ---------- EL MOTOR DE LOOKS (motor.js): un look solo sale si encaja en una fórmula del oficio y pasa los vetos. Primero lo apuntado en el calendario,
     luego las ideas del motor y después los looks guardados que valgan para el tiempo de hoy ---------- */
  let ultima = {};
  // 15/11: el plan concreto de hoy en esa ocasión (el elegido en Hoy, el de su evento o el que dice su texto); solo lo usa Hoy (proponer), no Ideas
  const subHoy = plan => { const ev = eventoAhora(); return ev && ev.oc === plan ? subPlan(ev) : null; };
  // 18/11: con pre, solo calcula y guarda (lo que se precalcula en Ideas no cuenta como visto hasta que se enseña)
  // 20/11: las opciones del motor y su firma, aparte, para poder calcularlas también en segundo plano (calcularFondo)
  const opcMotor = (plan, n, sub) => {
    if (E.perfil && !E.perfil.gustos?.guar && typeof guarSync === 'function') guarSync(); // 21/11: los looks guardados, para el motor (app.js)
    const g = E.perfil?.gustos, hoy = hoyISO(), excluir = [...(g?.fuera || []), ...(g?.hoy?.d === hoy ? g.hoy.k : [])], ins = insHoy(plan), pr = quitarPor(ins, limpias()), ev = sub && eventoAhora()?.oc === plan ? eventoAhora() : null, hora = ev?.hora && !ev.deHoy ? parseInt(ev.hora) : undefined;
    const firma = JSON.stringify([plan, n, sub, hora, hoy, ins?.firma, new Date().getHours(), E.tiempo, pr.length, pr.reduce((s, p) => s + (p.usos?.length || 0), 0), pr.map(p => [p.nombre, p.tipo, p.color, p.estacion, p.catM, p.detalles, p.est?.sub, p.uso].join('·')).join('|'), E.perfil?.estilos, g, E.perfil?.diag?.fecha, planDemo(), (E.perfil?.probados || []).length]); // 02/12: lo probado con «Verlo puesto» también cuenta en el motor
    return { kc: plan + n + (sub || ''), firma, hoy, pr, o: { prendas: pr, tiempo: E.tiempo, plan, perfil: E.perfil, n, hoy, excluir, pro: planDemo() === 'pro', colorEstacion: EST_COLOR[E.perfil?.colores?.est], complementos: true, ...(sub ? { sub, hora } : {}) } };
  };
  const pedirMotor = (plan, n, sub, pre) => {
    const { kc, firma, hoy, o } = opcMotor(plan, n, sub);
    const u = ultima[kc]; if (u?.firma === firma) { if (pre) return u.r; if (!u.visto) { u.visto = true; apuntarVistos(u.r.looks, hoy); } if (sub) E.subCorto = u.r.subCorto ? u.r.sub : null; return u.r; }
    const r = Motor.looks(o);
    ultima[kc] = { firma, r, visto: !pre }; if (pre) return r; apuntarVistos(r.looks, hoy); if (sub) E.subCorto = r.subCorto ? r.sub : null; return r;
  };
  // 20/11 (Gabriela, panel: «la app está lenta y los botones no están funcionando»; con 107 prendas un cálculo bloqueaba el móvil uno o dos segundos): el motor
  // corre en un Web Worker (motor-worker.js) y lo que devuelve entra en la caché de pedirMotor con la misma firma, así que pintar después es al instante y la
  // pantalla responde mientras tanto. Dos: «toque» para lo que se toca y «pre» para el cálculo por adelantado, que así nunca hace esperar a un toque.
  // Las piezas de cada look llevan su prenda en .p: al volver se enlazan con las prendas de verdad. Si el worker no está o falla, se calcula como antes
  const MW = {}, mwEsperan = new Map(); let mwId = 0;
  const mwNuevo = k => { try { const v = (document.querySelector('script[src*="motor.js"]')?.src.match(/[?&]v=([^&]+)/) || [])[1] || '', w = new Worker('motor-worker.js?v=' + v);
    w.onmessage = e => { const f = mwEsperan.get(e.data?.id); if (f) { mwEsperan.delete(e.data.id); f(e.data); } };
    w.onerror = () => { MW[k] = null; for (const [id, f] of mwEsperan) if (f.k === k) { mwEsperan.delete(id); f({ error: 'worker' }); } }; return w; } catch (e) { return null; } };
  const enlazar = (r, pr) => { const P0 = new Map(pr.map(p => [p.id, p])), ya = new Set();
    const ir = x => { if (!x || typeof x !== 'object' || ya.has(x)) return; ya.add(x); if (x._f && x.p && P0.has(x.id)) x.p = P0.get(x.id); for (const k in x) { const v = x[k]; if (v && typeof v === 'object') ir(v); } };
    ir(r); return r; };
  const calcularFondo = (plan, n, sub, k = 'toque') => new Promise(res => {
    if (typeof Worker === 'undefined' || MW[k] === null || !E.prendas.length) return res(false);
    let q; try { q = opcMotor(plan, n, sub); } catch (e) { return res(false); }
    if (ultima[q.kc]?.firma === q.firma) return res(true);
    const w = MW[k] || (MW[k] = mwNuevo(k)); if (!w) { MW[k] = null; return res(false); }
    const id = ++mwId, fin = setTimeout(() => { mwEsperan.delete(id); res(false); }, 10000);
    const f = d => { clearTimeout(fin); if (d.r && ultima[q.kc]?.firma !== q.firma) ultima[q.kc] = { firma: q.firma, r: enlazar(d.r, q.pr), visto: false }; res(!!d.r); };
    f.k = k; mwEsperan.set(id, f);
    try { w.postMessage({ id, o: q.o }); } catch (e) { clearTimeout(fin); mwEsperan.delete(id); res(false); }
  });
  window.atFondoHoy = oc => oc ? Promise.all([calcularFondo(oc, 8, null), subHoy(oc) ? calcularFondo(oc, 8, subHoy(oc)) : null]) : Promise.resolve();
  // 14/11 (Gabriela, 2293: «Diario, salen siempre las mismas combinaciones»): lo que la app enseña cada día se apunta en el perfil (hoy y los 3 días de antes;
  // la ropa de cada look y, aparte, su calzado y su bolso) para que mañana el motor lo deje descansar. Solo en el móvil; sube a la nube con el siguiente guardado.
  // 02/12 (Gabriela: «recomienda pasado un tiempo lo mismo»): ahora lo apunta el motor (Motor.apuntarVistos) y guarda 14 días, que es lo que recuerda el motor (antes, 4)
  function apuntarVistos(ls, hoy) {
    const pf = E.perfil; if (!pf || !ls.length || !Motor.claveRopa) return;
    if (Motor.apuntarVistos) { if (Motor.apuntarVistos(pf, ls, hoy)) BD.set('perfil', pf).catch(() => { }); return; }
    const v = (pf.vistos || []).filter(x => x.d <= hoy).slice(-4); let h = v.find(x => x.d === hoy), nuevo = false; if (!h) { h = { d: hoy, k: [], c: [] }; v.push(h); }
    for (const l of ls) { const k = Motor.claveRopa(l); if (!k || h.k.includes(k)) continue; h.k.push(k); nuevo = true; for (const x of [l.calzado, l.bolso, l.accesorio, l.accesorio2, l.joya]) if (x && !x.muestra) h.c.push(x.id); } // 18/11: también los complementos, para que descansen (Moda, A4)
    if (!nuevo) return; h.k = h.k.slice(-30); h.c = h.c.slice(-60); pf.vistos = v.slice(-4); BD.set('perfil', pf).catch(() => { });
  }
  // 06/11 (Gabriela: «mañana tengo un plan y el domingo otro, me gustaría ponerlo con el link de los lugares y una pequeña descripción para que planifique los outfits»):
  // los looks de un plan de la agenda salen con el tiempo de ese sitio a esa hora (Open-Meteo, hasta 16 días) y con lo que dicen el título, la descripción y el tipo
  // de sitio: arreglado o informal, mucho caminar, playa, campo, iglesia o boda (estas dos ya las sabe el motor). Lo leído pesa en cada prenda como la afinidad de «Inspírate en».
  const LEER_PLAN = [
    [/elegant|formal|arreglad|etiqueta|coctel|gala|de vestir|ceremonia/, [['formal', .5], ['informal', -.5], ['deportiva', -.8]], ['arreglado', 'dressy']],
    [/informal|casual|tranquil|relajad|sin arreglar|comod|en casa/, [['informal', .3], ['formal', -.4]], ['informal', 'casual']],
    [/camin|andar|ruta|paseo|pasear|visita|turismo|museo|mercad|feria|sender|excursi|de pie|tourism:|marketplace/, [['sub:zapatillas|alpargatas|sandalias_planas|bailarinas|mocasines|botines|botas_altas', .4], ['sub:tacones|sandalias_tacon', -.7]], ['para caminar', 'lots of walking']],
    [/playa|piscina|barco|yate|chiringuito|natural:beach/, [['sub:sandalias_planas|alpargatas|sandalias_tacon', .4], ['tejido:fluido|algodon', .2], ['tejido:lana|punto', -.4]], ['playa', 'beach']],
    [/campo|montana|granja|bodega|vinedo|cesped|jardin|picnic|parque|leisure:park/, [['sub:tacones|sandalias_tacon', -.6], ['sub:zapatillas|botines|alpargatas|sandalias_planas|botas_altas', .3]], ['campo', 'outdoors']],
    [/terraza|aire libre|fuera|exterior|al sol/, [], ['al aire libre', 'outdoors']],
  ];
  /* 11/11 (Gabriela: «cuando le diga algún evento y le dé instrucciones en lo de editar, que las cumpla: por ejemplo, si le digo que tengo que caminar y nada de
     tacones, que no me los ponga»). Lo que dice el plan ya no solo pesa en la nota: se cumple siempre. Caminar, estar de pie, una ruta o «cómodo» quitan los tacones;
     «nada de», «sin», «no», «ni», «evita» delante de una prenda o un color quitan esas prendas; «con», «en», «quiero», «ponme» delante de una prenda dejan solo los
     looks que la llevan (si con tu ropa no sale ninguno, se queda lo demás y se dice). Vale para el calendario y para Hoy cuando el plan de ahora es de esa ocasión. */
  const sinAc = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const fz = p => Motor.ficha(p), nomP = p => sinAc([p.nombre, ...(p.detalles || [])].join(' '));
  const TACON_Z = z => ['tacones', 'sandalias_tacon'].includes(z.tipo) || ['medio', 'alto'].includes(z.tacon);
  const PIDE = [ // [palabras, [es, en], grupo (r ropa, z calzado), la prenda que lo es, el zapato de muestra que lo es]
    [/tacon/, ['tacones', 'heels'], 'z', p => { const f = fz(p); return f.cat === 'calzado' && (['tacones', 'sandalias_tacon'].includes(f.subtipo) || ['medio', 'alto'].includes(f.tacon)); }, TACON_Z],
    [/zapatilla|deportivas|tenis\b|sneaker/, ['zapatillas', 'trainers'], 'z', p => fz(p).subtipo === 'zapatillas', z => z.tipo === 'zapatillas'],
    [/sandalia/, ['sandalias', 'sandals'], 'z', p => /sandalia/.test(fz(p).subtipo), z => /sandalia/.test(z.tipo)],
    [/\bbota|botin/, ['botas', 'boots'], 'z', p => /^bot/.test(fz(p).subtipo), z => /^bot/.test(z.tipo)],
    [/falda|minifalda/, ['falda', 'skirt'], 'r', p => /falda/.test(fz(p).subtipo) || catDe(p) === 'Faldas'],
    [/vestido|\bmono\b/, ['vestido', 'dress'], 'r', p => fz(p).cat === 'vestido'],
    [/short|pantalon(es)? cortos?/, ['shorts', 'shorts'], 'r', p => fz(p).subtipo === 'shorts'],
    [/vaquer|jeans?\b|denim|mezclilla/, ['vaqueros', 'denim'], 'r', p => /vaquer|jean|denim|mezclilla/.test(nomP(p))],
    [/pantalon(?!(es)? corto)/, ['pantalón', 'trousers'], 'r', p => fz(p).cat === 'abajo' && !/falda|shorts/.test(fz(p).subtipo)],
    [/tirante|sin mangas|escote/, ['tirantes ni escotes', 'straps or low necklines'], 'r', p => /tirante|sin mangas|palabra de honor|escote|halter/.test(nomP(p))],
    [/abrigo|chaqueta|americana|blazer|cazadora/, ['chaqueta', 'jacket'], 'r', p => fz(p).cat === 'capa' || esCapa(p)],
  ];
  const ANDAR = /camin|andar|andando|a pie|de pie|ruta|sender|excursi|pasear|paseo|turismo|visita guiada|comod|\bplanos?\b|mucho movimiento/;
  function instrucciones(txt) {
    const x = ' ' + sinAc(txt) + ' ', quita = new Set(), pide = new Set(), cols = new Set(), ventana = i => x.slice(i).split(/[.,;:!?\n]|\by\b|\bo\b|\bpero\b/)[0].slice(0, 32);
    if (ANDAR.test(x)) quita.add(0);
    const NEG = /(?:nada de|\bsin\b|\bno\b(?: (?:quiero|me pongas|pongas|llevo|llevar|uses|usar|puedo llevar|me apetece|me gustan?))?|\bni\b|\bevit\w*|\bfuera\b)\s+(?:(?:el|la|los|las|un|una|unos|unas|de|color|nada de)\s+)*/g;
    let m; while ((m = NEG.exec(x))) { const w = ventana(m.index + m[0].length); if (/^mangas/.test(w)) continue;
      PIDE.forEach(([re], i) => { if (re.test(w) && !(i === 8 && PIDE[6][0].test(w))) quita.add(i); });
      const c = COLORES.map(([c]) => sinAc(c)).filter(c => w.startsWith(c)).sort((a, b) => b.length - a.length)[0]; if (c) cols.add(c); } // «sin verde menta» no quita el verde
    const POS = /(?:\bcon\b|\ben\b|\bquiero\b|\bponme\b|\bllevo\b|\bllevar\b|\bir de\b)\s+(?:(?:el|la|los|las|un|una|unos|unas|mi|mis)\s+)*/g;
    while ((m = POS.exec(x))) { if (/\b(no|sin)\s*$/.test(x.slice(Math.max(0, m.index - 5), m.index))) continue; const w = ventana(m.index + m[0].length);
      PIDE.forEach(([re], i) => { if (re.test(w) && !quita.has(i) && i !== 9 && i !== 10 && !(i === 8 && PIDE[6][0].test(w))) pide.add(i); }); }
    if (!quita.size && !pide.size && !cols.size) return null;
    const dice = [...[...quita].map(i => t('sin ', 'no ') + PIDE[i][1][en() ? 1 : 0]), ...[...cols].map(c => t('sin ', 'no ') + c), ...[...pide].map(i => t('con ', 'with ') + PIDE[i][1][en() ? 1 : 0])];
    return { quita: [...quita].map(i => PIDE[i]), pide: [...pide].map(i => PIDE[i]), cols, dice, firma: dice.join(',') };
  }
  const quitarPor = (ins, pr) => !ins ? pr : pr.filter(p => !ins.quita.some(e => e[3](p)) && !ins.cols.has(sinAc(p.color)));
  // los looks que lo cumplen: nada de lo quitado (tampoco en el zapato de muestra) y, de cada grupo pedido (ropa, calzado), al menos una de sus prendas
  function cumplen(ins, l) {
    if (!ins) return l;
    const sinQuita = l.filter(x => !(x.zspec && ins.quita.some(e => e[4] && e[4](x.zspec))));
    const ok = sinQuita.filter(x => ['r', 'z'].every(g => { const es = ins.pide.filter(e => e[2] === g); return !es.length || x.ids.some(id => P(id) && es.some(e => e[3](P(id)))) || (g === 'z' && x.zspec && es.some(e => e[4]?.(x.zspec))); }));
    return ok.length ? ok : sinQuita;
  }
  // el plan de ahora, si es de la ocasión que se pide (o de todas): sus instrucciones valen también en Hoy
  const insHoy = plan => { const ev = eventoAhora(); return ev && (plan === 'Todos' || plan === ev.oc) ? instrucciones([ev.nombre, ev.desc].join(' ')) : null; };
  window.atPrueba.instrucciones = instrucciones; window.atPrueba.cumplen = cumplen; window.atPrueba.quitarPor = quitarPor;
  const TEV = {};
  const tiempoPlan = async (d, hh, ll) => {
    // 01/12: con límite de 8 s; sin él, una red lenta dejaba el plan en «Mirando el tiempo…» y no dejaba elegir el look
    const ctl = new AbortController(), to = setTimeout(() => ctl.abort(), 8000); let r;
    try { r = await (await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${ll.lat}&longitude=${ll.lon}&hourly=temperature_2m,apparent_temperature,precipitation_probability,wind_speed_10m,relative_humidity_2m,weather_code&daily=temperature_2m_max,temperature_2m_min,uv_index_max&timezone=auto&start_date=${d}&end_date=${d}`, { signal: ctl.signal })).json(); } finally { clearTimeout(to); }
    const H = r.hourly; if (!H?.temperature_2m?.length || H.temperature_2m[hh] == null) return null;
    const pr = H.precipitation_probability.slice(Math.max(0, hh - 1), hh + 4).filter(x => x != null);
    return { t: Math.round(H.temperature_2m[hh]), sens: H.apparent_temperature[hh], viento: H.wind_speed_10m[hh], hum: H.relative_humidity_2m[hh], max: Math.round(r.daily.temperature_2m_max[0]), min: Math.round(r.daily.temperature_2m_min[0]), uv: r.daily.uv_index_max?.[0], lluvia: pr.length ? Math.max(...pr) : 0, cod: H.weather_code[hh] };
  };
  // 18/11 (Gabriela, panel: «que acercándose el evento, si ya lo tiene planificado, le pregunte si no quiere cambiarlos porque hay ropa nueva»): el día antes y el mismo
  // día, si después de elegir el look de un evento ha subido ropa y el motor da para ese plan un look que la lleva, con nota igual o mejor que el suyo, Hoy lo pregunta en
  // una línea; «Ver» abre el evento en el calendario con esa idea para cambiarlo, y la ✕ no vuelve a preguntar por ese evento. En un viaje, en los dos días antes de la
  // ida: «¿Rehago la maleta?» (se queda lo marcado y los looks que cambió a mano). Nada cambia sin su sí
  const nuevaDesde = T => { const dT = T ? diaISO(new Date(T)) : null; return activas().filter(p => p.creadaT ? p.creadaT > T : !!dT && (p.creada || '') > dT).map(p => p.id); };
  function avisoNueva() { try { return avisoNueva0(); } catch (x) { return null; } } // un aviso que falla no puede tirar Hoy
  function avisoNueva0() {
    const hoy = hoyISO(), man = masDias(hoy, 1);
    for (const v of viajes()) if (!v.nuevaNo && v.desde >= hoy && v.desde <= masDias(hoy, 2) && nuevaDesde(v.rehecho || v.creado).length) return { viaje: v };
    for (const d of [hoy, man]) for (const ev of eventosDe(d)) {
      const a = E.agenda[d] || {}, T = a.lookT?.[ev.id]; if (!T || a.nuevaNo?.[ev.id] || ev.ref?.viaje) continue; const lk = lookDe(d, ev); if (!lk) continue;
      const nv = new Set(nuevaDesde(T)); if (!nv.size) continue;
      const r = looksEvento(d, ev); if (!r?.ideas?.length) continue;
      // entre las 3 mejores ideas de ese plan, una que lleve algo nuevo y no sea peor que la suya (si la suya está entre las ideas)
      const suyo = r.ideas.find(x => claveLook(x.ids) === claveLook(lk)), base = suyo?.nota ?? -Infinity, i = r.ideas.slice(0, 3).findIndex(x => claveLook(x.ids) !== claveLook(lk) && x.ids.some(id => nv.has(id)) && (x.nota ?? 0) >= base);
      if (i >= 0) return { d, ev, idea: i };
    }
    return null;
  }
  window.looksEvento = (d, ev) => {
    const hora = ev.hora || '13:00', hh = Math.min(23, +hora.slice(0, 2) || 13), lu = ev.lugar, ll = lu?.lat != null ? lu : E.tiempo?.lat != null ? E.tiempo : E.perfil?.lat != null ? E.perfil : null;
    const k = [d, hora, ll ? (+ll.lat).toFixed(2) + ',' + (+ll.lon).toFixed(2) : '-'].join('|'); let te = TEV[k];
    if (te?.cargando && Date.now() - te.t0 > 12000) te = TEV[k] = { w: null }; // 01/12: si la previsión no llega, se sigue con el tiempo de hoy
    if (!te) { TEV[k] = { cargando: true, t0: Date.now() }; (ll ? tiempoPlan(d, hh, ll) : Promise.resolve(null)).catch(() => null).then(w => { TEV[k] = { w }; if (E.pantalla === 'looks' && E.lkTab === 'cal') pintarLooks(); }); return null; }
    if (te.cargando) return null;
    const txt = [ev.nombre, ev.desc, lu?.nombre, lu?.tipo].join(' ').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''), leidas = LEER_PLAN.filter(([re]) => re.test(txt)), reglas = leidas.flatMap(x => x[1]);
    const evento = /boda/.test(txt) ? 'boda' : null, lugar = /iglesia|misa|bautiz|comunion|catedral|ermita|templo|mezquita|sinagoga|place_of_worship/.test(txt) ? 'religioso' : undefined;
    const ins = instrucciones([ev.nombre, ev.desc].join(' ')), tiempo = te.w || E.tiempo, plan = ev.oc || 'Diario', g = E.perfil?.gustos, pr = quitarPor(ins, activas()), sub = subPlan({ ...ev, oc: plan }); // 15/11: el plan concreto
    const firma = JSON.stringify([k, plan, sub, txt, pr.length, pr.reduce((s, p) => s + (p.usos?.length || 0), 0), E.perfil?.estilos, g?.fuera, planDemo()]);
    if (te.firma !== firma) {
      const r = Motor.looks({ prendas: pr, tiempo, plan, perfil: E.perfil, n: 6, hoy: d, hora: hh, excluir: g?.fuera || [], pro: planDemo() === 'pro', colorEstacion: EST_COLOR[E.perfil?.colores?.est], complementos: true, evento, lugar, sub: sub || undefined,
        afin: reglas.length ? (f, tx) => Math.max(-1, Math.min(1, reglas.reduce((s, [tok, n]) => s + (Motor.rasgo(f, tx, tok) ? n : 0), 0))) : undefined });
      const ideas = cumplen(ins, deVerdad(plan, (r.looks.length ? r.looks : r.casi).map(Motor.aPropuesta)));
      const donde = lu?.nombre ? '' : tiempo?.nombre || '', tt = tiempo ? `${tiempo.t}° ${t('a las', 'at')} ${hora}${tiempo.lluvia >= 30 ? ` · ${t('lluvia', 'rain')} ${tiempo.lluvia} %` : ''}` : '';
      const lee = [sub && subNom(sub) + (r.subCorto ? t(' (lo más arreglado de tu clóset)', ' (the dressiest you have)') : ''), ...leidas.map(x => x[2][en() ? 1 : 0]), !sub && evento && t('boda', 'wedding'), lugar && t('hombros y rodillas cubiertos', 'shoulders and knees covered')].filter(Boolean);
      te.firma = firma; te.ideas = ideas; te.t = tiempo?.t; // 01/12: la temperatura, para la nota de frío del plan
      te.info = [donde && tt ? `${donde}: ${tt}` : tt, te.w ? '' : (ll ? t('aún no hay previsión para ese día: se usa el tiempo de hoy', 'no forecast yet for that day: using today’s weather') : ''), lee.length ? t('Plan: ', 'Plan: ') + lee.join(', ') : '', ins ? t('Lo que pides: ', 'What you asked: ') + ins.dice.join(', ') : ''].filter(Boolean).join(' · ');
    }
    return { ideas: te.ideas, info: te.info, t: te.t };
  };
  // Gabriela, 03/11: «tampoco que te inventes categorías si no hay ropa para eso: por ejemplo deporte, no tengo subida ropa de deporte, ¿y me pones un conjunto?»
  const DEPORTIVO = new Set(['malla', 'jogger', 'camiseta_tecnica', 'top_deportivo', 'chaqueta_deportiva', 'forro_polar', 'botas_montana', 'falda_deportiva']);
  const esDeporte = p => { const f = Motor.ficha(p); return DEPORTIVO.has(f.subtipo) || f.uso === 'deporte'; };
  const deVerdad = (plan, l) => plan !== 'Deporte' ? l : l.filter(x => x.ids.some(id => P(id) && esDeporte(P(id))));
  const propuestasDe = (plan, n, sub) => { const r = pedirMotor(plan, n, sub); return cumplen(insHoy(plan), deVerdad(plan, (r.looks.length ? r.looks : r.casi).map(Motor.aPropuesta))); };
  // una ocasión sale en los filtros solo si con tu ropa hay al menos un look para ella
  const hayOcasion = o => o === 'Todos' || propuestasDe(o, 8).length > 0; // 18/11: con 8, como proponer, para que el motor calcule una vez (antes, 4 y luego 8)
  generarLooks = (n, plan) => propuestasDe(plan || 'Todos', n).map(x => ({ ...x, prin: x.ids[0] }));
  // al guardar un look del motor, también su zapato y cómo se lleva la de arriba
  const datosLook = async x => { if (!x.zspec && !x.como) return; const k = claveLook(x.ids), cj = E.conjuntos.find(c => claveLook(c.ids) === k); if (cj && !cj.zspec && !cj.como) { cj.zspec = x.zspec; cj.como = x.como; await guardar(); } };
  // 18/11 (Sheila, 2887: un bikini con zapatillas en Diario, «es totalmente imposible»): era un look suyo guardado como favorito el 13/11, antes de que la app reconociera
  // la ropa de baño, y Hoy enseña los guardados de la ocasión. Un look guardado con bikini o bañador no sale en Hoy (sigue en Mis looks)
  const valeHoy = c => {
    if (c.ids.some(id => esBano(P(id)))) return false;
    const o = { tiempo: E.tiempo, plan: c.ocasion || 'Diario', perfil: E.perfil, hoy: hoyISO(), hora: new Date().getHours() }, K = { Abajo: 'abajo', Vestidos: 'vestido', Abrigo: 'capa', Calzado: 'calzado', Bolsos: 'bolso' };
    for (const id of c.ids) { const p = P(id); if (!p) return false; if (p.tipo === 'Arriba') { if (esCapa(p) && !o.capa) o.capa = p; else if (!o.arriba) o.arriba = p; else o.base_interior = p; } else if (K[p.tipo]) o[K[p.tipo]] = p; }
    if (o.capa && !o.arriba) { o.arriba = o.capa; delete o.capa; }
    return !Motor.juzgar(o).veto.duros.length;
  };
  proponer = function () {
    // 07/11 (Gabriela: «si ya elegí mi outfit del viaje según el calendario, ¿por qué no sale en el inicio? … que salga en el inicio la ropa seleccionada para el evento
    // del calendario»): el look elegido para un plan de hoy que aún no ha pasado sale siempre el primero, aunque la ocasión elegida en Hoy sea otra (antes solo miraba
    // el plan «que toca», y la ocasión puesta en Hoy, sin look, tapaba el paseo de las 14:00 con su look)
    const hoyD = diaISO(new Date()), n = new Date(), ya = `${String(Math.max(0, n.getHours() - 1)).padStart(2, '0')}:${String(n.getMinutes()).padStart(2, '0')}`;
    // 13/11 (Gabriela: «todo lo que se elija para cualquier día, ese día sale de primero en Hoy»): si ya pasó la hora de todos los planes con look, sale el del último
    // 20/11 (Gabriela: «a Pablo le sale “Diario con Gabriela”, un diario, y es noche»): si el plan que toca no tiene look, primero el de otro plan de hoy de esa misma ocasión
    const evA0 = eventoAhora(), deOc = evA0 ? eventosDe(hoyD).filter(e => e.oc === evA0.oc && lookDe(hoyD, e)) : [];
    const evA = evA0 && lookDe(hoyD, evA0) ? evA0 : deOc.find(e => !horaEv(e) || horaEv(e) >= ya) || deOc.at(-1) || eventosDe(hoyD).find(e => (!horaEv(e) || horaEv(e) >= ya) && lookDe(hoyD, e)) || eventosDe(hoyD).filter(e => lookDe(hoyD, e)).at(-1) || evA0;
    const props = [], dia = E.agenda[hoyD], lkA = evA ? lookDe(hoyD, evA) : null, clave = claveLook, g = E.perfil?.gustos;
    // 11/11 (Gabriela: «los looks que se seleccionan desde cualquier sitio, como "me lo pongo hoy", deben salir los primeros en Hoy y después los otros»)
    // y si te has puesto dos, los dos, el último primero
    // 19/11 (Sheila, 3080: «si le das puesto hoy, el anterior te lo deja y puesto… si se decide un solo outfit, lo dejas, y el anterior lo puedes guardar en el
    // lookbook, pero no te siga saliendo»): en Hoy sale solo el último que te has puesto; los de antes siguen en Mis looks y en el calendario, pero no en Hoy
    const pus = puestosDeHoy(), pu = pus[0] || null, antes = new Set(pus.slice(1).map(x => claveLook(x)));
    for (const ids of pus.slice(0, 1)) props.push({ tipo: 'agenda', ids, ocasion: E.conjuntos.find(c => clave(c.ids) === clave(ids))?.ocasion || ocasionDe(ids.map(P)), puesto: 1 });
    if (lkA && pus.some(x => clave(x) === clave(lkA))) { /* ya está */ } else if (lkA) props.push({ tipo: 'agenda', ids: lkA, ocasion: evA.oc, ev: evA }); else if (dia?.look?.length && dia.look.every(P) && !pus.some(x => clave(x) === clave(dia.look))) props.push({ tipo: 'agenda', ids: dia.look, ocasion: dia.planes?.[0]?.oc });
    // 16/11: detrás del que toca, los demás looks apuntados para hoy (el día y la noche de un viaje son dos planes); Gabriela, 13/11: «todo lo que se elija para cualquier día, ese día sale de primero en Hoy»
    for (const e of eventosDe(hoyD)) { const l = lookDe(hoyD, e); if (l && !props.some(y => clave(y.ids) === clave(l))) props.push({ tipo: 'agenda', ids: l, ocasion: e.oc, ev: e }); }
    E.subCorto = null; for (const x of propuestasDe(E.plan, 8, subHoy(E.plan))) if (!props.some(y => clave(y.ids) === clave(x.ids))) props.push({ tipo: 'propuesta', ...x });
    const guardados = E.conjuntos.filter(c => c.ids.every(id => P(id) && !['guardada', 'donar', 'lavar'].includes(P(id).estado)) && (E.plan === 'Todos' || (c.ocasion || 'Diario') === E.plan) && !props.some(y => clave(y.ids) === clave(c.ids)) && valeHoy(c)).sort((a, b) => (b.fav ? 1 : 0) - (a.fav ? 1 : 0));
    for (const c of guardados.slice(0, 4)) props.push({ tipo: 'conjunto', c, ids: c.ids, zspec: c.zspec, como: c.como });
    const fuera = x => x.tipo !== 'agenda' && (g?.fuera?.includes(clave(x.ids)) || (g?.hoy?.d === hoyISO() && g.hoy.k.includes(clave(x.ids))));
    // 18/11 (Sheila, 2912: «hizo outfit ayer y le sigue saliendo hoy… tiene que estar más organizado»): lo que te pusiste en los 3 días anteriores descansa en Hoy,
    // como lo que la app enseña (descanso del motor); salía entre los looks guardados (el que guarda «Me lo pongo»). Si no queda ninguno, se enseñan igual
    const hace = i => new Date(Date.now() - i * 864e5), u3 = hace(3).toISOString().slice(0, 10), recien = new Set();
    for (const i of [1, 2, 3]) for (const x of Object.values(E.agenda[diaISO(hace(i))]?.puestos || {})) recien.add(clave(x.ids));
    for (const c of E.conjuntos) if ((c.usos || []).some(d => d >= u3 && d < hoyISO())) recien.add(clave(c.ids));
    // 04/12 («La uso para»: la camisa marcada «Trabajo» salía en Hoy): sin plan elegido, Hoy es el día a día («Diario» en el botón) aunque el motor mezcle ocasiones,
    // así que lo marcado solo para el trabajo o para salir no sale; lo apuntado para hoy, sí
    const usoHoy = x => x.tipo === 'agenda' || E.plan !== 'Todos' || x.ids.every(id => !P(id) || Motor.usoVale(P(id), 'Diario'));
    const sinRecien = props.filter(x => !fuera(x) && usoHoy(x) && !antes.has(clave(x.ids)) && (x.tipo === 'agenda' || !recien.has(clave(x.ids))));
    E.propuestas = sinRecien.length ? sinRecien : props.filter(x => !fuera(x) && usoHoy(x) && !antes.has(clave(x.ids))); if (E.hoyIdx >= E.propuestas.length) E.hoyIdx = 0;
  };

  // 18/11 (Sheila, 2749): mientras mira las ideas, las otras ocasiones de la fila se calculan de una en una en los ratos quietos (sin contarlas como vistas),
  // para que cambiar de una a otra sea al instante. Un toque en la pantalla aplaza el siguiente cálculo; al salir de Ideas, se para
  let preT = 0, prePaso = null;
  // 20/11 (Gabriela, panel: «la app está lenta y los botones no están funcionando»): con un clóset grande cada cálculo tarda casi un segundo en el móvil y bloquea
  // los toques; el cálculo por adelantado espera ahora 2,5 s sin tocar la pantalla para empezar y 1,2 s entre una ocasión y otra (antes, 1,2 s y 0,4 s)
  let preFondo = false; const conFondo = () => typeof Worker !== 'undefined' && MW.pre !== null; // 20/11: con el worker, el cálculo por adelantado no bloquea: sin esperas
  document.addEventListener('pointerdown', () => { if (prePaso && !preFondo && !conFondo()) { clearTimeout(preT); preT = setTimeout(prePaso, 2500); } }, { capture: true, passive: true });
  // En Hoy, lo mismo mientras está abierta la fila de ocasiones (los 8 looks que pide Hoy, sin plan concreto, como al tocar una ocasión)
  function precalcular(oc, n, sigue, subDe) {
    clearTimeout(preT); const orden = ['Diario', 'Oficina', 'Noche', 'Evento'], i = orden.indexOf(oc), pend = [...orden.slice(i + 1), ...orden.slice(0, Math.max(i, 0))];
    prePaso = () => { if (!sigue() || document.hidden || !pend.length || !E.prendas.length) { prePaso = null; return; }
      const o = pend.shift();
      if (conFondo()) { preFondo = true; calcularFondo(o, n, subDe(o), 'pre').then(ok => { preFondo = false; if (!ok && !conFondo()) pedirMotor(o, n, subDe(o), true); preT = setTimeout(prePaso, 50); }); return; }
      pedirMotor(o, n, subDe(o), true); preT = setTimeout(prePaso, 1200); };
    preT = setTimeout(prePaso, conFondo() ? 600 : 2500);
  }
  const precalcularIdeas = oc => precalcular(oc, 12, () => E.pantalla === 'looks' && E.lkTab === 'ideas', o => { const ss = subsFila(o); return ss.some(x => x.id === E.ideaSub?.[o]) ? E.ideaSub[o] : null; });
  const precalcularHoy = () => E.hzPreg && E.plan !== 'Todos' && precalcular(E.plan, 8, () => E.pantalla === 'hoy' && E.hzPreg, () => null);
  /* ---------- IDEAS: lo que el motor saca de su ropa para el tiempo de hoy, en rejilla como Pinterest; el corazón guarda sin abrir; sin frases a la vista ---------- */
  // 20/11: lo que va a pedir pintarIdeas, calculado antes en segundo plano (calcularFondo)
  const fondoIdeas = () => { const oc = E.ideaOc || 'Todos', sub = subsFila(oc).some(x => x.id === E.ideaSub?.[oc]) ? E.ideaSub[oc] : null; return calcularFondo(oc, 12, sub); };
  function pintarIdeas(raiz) {
    // 17/11 (Sheila, 2589: «aquí no te deja personalizar»): debajo de la ocasión, sus planes concretos, como en Hoy (opcional; otra vez el mismo, se quita).
    // Lo elegido aquí no toca Hoy ni el calendario: solo cambia las ideas. E.subCorto es de Hoy, así que se deja como estaba
    const oc = E.ideaOc || 'Todos', subs = subsFila(oc), sub = subs.some(x => x.id === E.ideaSub?.[oc]) ? E.ideaSub[oc] : null, sc0 = E.subCorto, r = pedirMotor(oc, 12, sub), w = E.tiempo; E.subCorto = sc0;
    // 16/11 (auditoría, Gabriela «3 sí»): Ideas no repite el look que está en Hoy (si no queda otro, se deja)
    const deHoy = (E.propuestas || [])[E.hoyIdx || 0], k0 = deHoy ? claveLook(deHoy.ids) : '', todas = deVerdad(oc, (r.looks.length ? r.looks : r.casi).map(Motor.aPropuesta)), sinHoy = todas.filter(x => claveLook(x.ids) !== k0);
    let lista = E.ideas = sinHoy.length ? sinHoy : todas;
    // 19/11, noche (Sheila, 3116: «mi usuaria propone que en look haya un botón de refresh para ver más combinaciones… si dices que son posibles un montón, el usuario
    // se queda con ganas de más»): ↻ «Más ideas» enseña las 12 siguientes de esa ocasión y ese plan, sin repetir las ya vistas; al acabarse, vuelve a las primeras.
    // Solo lo que se enseña cuenta como visto (para que descanse en Hoy los días siguientes)
    const kMas = oc + '|' + (sub || '') + '|' + hoyISO(), M = E.ideaMas?.k === kMas ? E.ideaMas : null;
    if (M?.pag) { const rr = pedirMotor(oc, 12 * (M.pag + 1), sub, true), nuevas = deVerdad(oc, (rr.looks.length ? rr.looks : rr.casi).map(Motor.aPropuesta)).filter(x => !M.vistas.has(claveLook(x.ids)) && claveLook(x.ids) !== k0).slice(0, 12);
      if (nuevas.length) { lista = E.ideas = nuevas; const ks = new Set(nuevas.map(x => claveLook(x.ids))); apuntarVistos((rr.looks.length ? rr.looks : rr.casi).filter(l => ks.has(claveLook(Motor.aPropuesta(l).ids))), hoyISO()); }
      else { E.ideaMas = null; toast(t('No hay más ideas con tu ropa para esto: vuelven las primeras', 'No more ideas with your clothes for this: back to the first ones')); } }
    const [ancho] = caja(), TW = Math.floor((ancho - 40 - 12) / 2), TH = Math.round(TW * 1.25);
    const fila = ['Todos', 'Diario', 'Oficina', 'Noche', 'Evento', 'Viaje', 'Deporte'].map(o => `<button class="${o === oc ? 'on' : ''}" data-ideaoc="${o}"${o === oc ? ' aria-current="true"' : ''}>${o === 'Todos' ? t('Todas', 'All') : ocNombre(o)}${DOS}</button>`).join('');
    const t1 = (x, i) => { const fav = esFav(x.ids); return `<figure class="at-t at-idea">${baldosa(psDe(x), TW, TH, ` data-idea="${i}" aria-label="${esc(ocNombre(x.ocasion))}"`)}<button class="at-fav at-fav-t${fav ? ' on' : ''}" data-ideafav="${i}" aria-pressed="${fav}" aria-label="${t('Favorito', 'Favourite')}">${I.corazon}</button><button class="at-desc at-desc-t" data-ideadesc="${i}" aria-label="${t('Descartar esta idea: no volverá a salir', 'Discard this idea: it won’t come back')}">${I.cerrar}</button></figure>`; };
    // 14/11 (Gabriela: «la función sigue apareciendo donde mismo, debe sugerirte lo que le falta o lo que le vendría bien a tu clóset»): sale de aquí; ahora es
    // «Qué le falta a tu clóset» en Yo, debajo de los colores de su clóset (faltasCloset en app.js)
    const vendria = false && r.falta?.length && !en() && activas().length ? `<button class="at-enlace at-vendria" data-ideavendria aria-expanded="${!!E.ideaVendria}">${t('Qué te vendría bien', 'What would help')}</button>${E.ideaVendria ? `<ul class="at-faltas">${r.falta.map(f => `<li>${esc(f.frase)}</li>`).join('')}</ul>` : ''}` : '';
    // 08/11 (Gabriela, mensaje 1909: «no le gusta cómo están distribuidos así en una columna en el centro»): las tres, en una fila de iconos como las acciones de la ficha
    // 13/11 (Gabriela, en el panel: «a mí no me sale crear un look ni recrear»; «con una prenda sale dos veces, en el inicio (hoy) y en looks, quítalo de una»): «Con una prenda»
    // se queda solo en Hoy y aquí, en Ideas, que es donde se abre Looks, van «Crear un look» y «Recrear un look»
    const ibI = (attr, ic, w, pro) => `<button class="at-ib" ${attr}><span class="at-ib-c">${ic}</span><span class="at-ib-t">${w}${pro ? '<span class="dg-pro">Pro</span>' : ''}</span></button>`;
    // 11/12 (depurar, A3; Gabriela, 13/11: «a mí no me sale crear un look ni recrear»): la fila ya no desaparece al elegir una ocasión (entonces va estrecha, en una
    // línea, para que las ideas sigan a la vista); «Crear un look» está en Mis looks y aquí va «Mi cápsula»
    const insp = `<div class="at-iconos at-ideas-acc${oc === 'Todos' ? '' : ' at-ideas-corta'}" role="group" aria-label="${t('Más formas de buscar looks', 'More ways to find looks')}">${ibI('data-capsula', I.armario, t('Mi cápsula', 'My capsule'))}${ibI('data-inspelige', I.chispa, t('Inspírate', 'Get inspired'))}${ibI('data-conprenda', I.percha, t('Con una prenda', 'With one garment'))}${ibI('data-compra', I.bolsa, t('Antes de comprar', 'Before you buy'))}${ibI('data-probador', I.probador, t('Probador', 'Fitting room'), planDemo() !== 'pro') /* 18/12 (Gabriela, panel: probador) */}${NUBE ? ibI('data-pareja', I.pareja, t('En pareja', 'As a couple')) : ''}</div>`;
    // 15/12 (cambio 5, B2 de depurar; sí de Gabriela): «Inspírate en…» y «Recrear un look», juntos en «Inspírate», con dos botones: «Con una foto mía» (Recrear) y
    // «Con un estilo» (Inspírate en…, Pro). De 6 herramientas a 5
    const vj = oc === 'Viaje' ? `<div class="at-vj-entrada"><button class="at-enlace" data-viaje>${t('Planear un viaje', 'Plan a trip')}${planDemo() === 'pro' ? '' : '<span class="dg-pro">Pro</span>'}</button>${viajes().map(v => `<button class="at-vj-franja" data-viaje="${esc(v.id)}" style="display:block;width:100%;text-align:left;border:1px solid var(--linea2, rgba(74,53,38,.28));background:none;color:inherit;padding:12px;margin:10px 0 0;font:inherit"><span style="display:block;font-size:17px">${esc(v.destino)} · ${rango(v)}</span><span style="display:flex;gap:8px;overflow:hidden;margin-top:10px" aria-hidden="true">${(v.plan || []).map(d => `<span style="flex:0 0 auto;width:64px;height:80px;display:inline-block;overflow:hidden">${figura(psDe(d), 60, 76)}</span>`).join('')}</span></button>`).join('')}</div>` : ''; // 05/12 (Gabriela, panel: «que me salga como una franja de dónde tengo el viaje… pueda ver los cinco outfits»)
    const filaSub = subs.length ? `<div class="at-fila at-subs at-subs-ideas" role="group" aria-label="${t('Qué plan es', 'What kind of plan')} (${t('opcional', 'optional')})">${subs.map(x => `<button class="${x.id === sub ? 'on' : ''}" data-ideasub="${esc(x.id)}" aria-pressed="${x.id === sub}">${t(x.nombre, x.en)}</button>`).join('')}</div>` : '';
    raiz.innerHTML = filaLooks('ideas') + `<nav class="at-fila at-ocs-ideas" aria-label="${t('Ocasión', 'Occasion')}">${fila}</nav>${filaSub}${insp}${vj}${(w && !vj) || lista.length > 1 ? `<div class="at-ideas-cab"><span></span>${w && !vj ? `<p class="at-para">${t('Con el tiempo de hoy', 'For today’s weather')}, ${Math.round(w.t)}°</p>` : '<span></span>'}${lista.length > 1 ? agAc('data-ideamas', 'girar', t('Más ideas', 'More ideas')) : '<span></span>'}</div>` : ''}`
      + (lista.length ? `<div class="at-rej2 at-rej-ideas">${lista.map(t1).join('')}</div>` : `<div class="at-vacio">${activas().length ? `<p>${oc === 'Deporte' ? (activas().some(esDeporte) ? t('Con tu ropa de deporte y el tiempo de hoy aún no sale un look completo.', 'Your sportswear doesn’t make a complete look for today’s weather yet.') : t('Aún no tienes ropa de deporte. Cuando la subas, tus looks saldrán aquí.', 'No sportswear yet. Once you add some, your looks will appear here.')) : t('Con lo que tienes aún no sale un look completo para esta ocasión. Cuando subas más, saldrá aquí.', 'What you have doesn’t make a complete look for this occasion yet.')}</p>` : `<p>${t('Sube tu ropa y aquí saldrán tus ideas.', 'Add your clothes and your ideas will appear here.')}</p><button class="at-btn" data-ir="subir">${t('Subir prendas', 'Add garments')}</button>`}</div>`) + `<div class="at-ideas-pie">${vendria}</div>`;
    deslizable(raiz.querySelector('.at-ocs-ideas')); if (filaSub) deslizable(raiz.querySelector('.at-subs-ideas')); setTimeout(() => precalcularIdeas(oc));
    raiz.onclick = async e => {
      const b = e.target.closest('[data-descartados],[data-ideamas],[data-lktab],[data-ideaoc],[data-ideasub],[data-idea],[data-ideafav],[data-ideadesc],[data-ideavendria],[data-viaje],[data-inspira],[data-recrear],[data-inspelige],[data-conprenda],[data-compra],[data-pareja],[data-capsula],[data-probador]'); if (!b) return;
      if (b.dataset.inspelige != null) return abrirInspElige();
      if (b.dataset.probador != null) return abrirProbador({ de: null, arriba: true }); // 18/12 (Gabriela, panel: probador)
      if (b.dataset.descartados != null) return abrirDescartados();
      if (b.dataset.capsula != null) return abrirCapsula();
      if (b.dataset.ideamas != null) { const k = (E.ideaOc || 'Todos') + '|' + (sub || '') + '|' + hoyISO(), M0 = E.ideaMas?.k === k ? E.ideaMas : { k, pag: 0, vistas: new Set() };
        lista.forEach(x => M0.vistas.add(claveLook(x.ids))); M0.pag++; E.ideaMas = M0; marcarYa(b, raiz.querySelector('.at-rej-ideas')); await trasPintar(); pintarLooks(); return raiz.querySelector('[data-ideamas]')?.focus({ preventScroll: true }); }
      if (b.dataset.recrear != null) return abrirRecrear();
      if (b.dataset.conprenda != null) return abrirConPrenda();
      if (b.dataset.pareja != null) return abrirPareja();
      if (b.dataset.viaje != null) return abrirViaje(b.dataset.viaje);
      if (b.dataset.compra != null) return abrirCompra();
      if (b.dataset.inspira != null) return abrirInspira();
      if (b.dataset.lktab) { E.lkTab = b.dataset.lktab; E.lkTocado = true; return pintarLooks(); }
      const velo = () => raiz.querySelector('.at-rej-ideas, .at-vacio');
      if (b.dataset.ideaoc) { E.ideaOc = b.dataset.ideaoc; E.ideaVendria = false; E.ideaMas = null; marcarYa(b, velo()); await trasPintar(); if (E.ideaOc !== b.dataset.ideaoc) return; await fondoIdeas(); if (E.ideaOc !== b.dataset.ideaoc) return; pintarLooks(); return raiz.querySelector(`[data-ideaoc="${b.dataset.ideaoc}"]`)?.focus({ preventScroll: true }); }
      if (b.dataset.ideasub) { const o = E.ideaOc || 'Todos'; E.ideaSub = E.ideaSub || {}; E.ideaMas = null; E.ideaSub[o] = E.ideaSub[o] === b.dataset.ideasub ? null : b.dataset.ideasub; marcarYa(b, velo()); await trasPintar(); const yaSub = E.ideaSub[o]; await fondoIdeas(); if (E.ideaSub[o] !== yaSub || (E.ideaOc || 'Todos') !== o) return; pintarLooks(); return raiz.querySelector(`[data-ideasub="${b.dataset.ideasub}"]`)?.focus({ preventScroll: true }); }
      if (b.dataset.ideavendria != null) { E.ideaVendria = !E.ideaVendria; return pintarLooks(); }
      if (b.dataset.ideadesc != null) { const x = lista[+b.dataset.ideadesc], i = +b.dataset.ideadesc; return confirmar(t('¿Descartar esta idea?', 'Discard this idea?'), t('No volverá a salir.', 'It won’t come back.'), t('Descartar', 'Discard')).then(ok => ok && descartarIdea(x, i)); }
      if (b.dataset.ideafav != null) { const x = lista[+b.dataset.ideafav]; await alternarFav(x.ids, x.ocasion); await datosLook(x); const on = esFav(x.ids); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); return; }
      abrirIdea(lista[+b.dataset.idea]);
    };
  }
  // 15/12 (cambio 11, B8 de depurar; sí de Gabriela): descartar, en Hoy y en Ideas, con la ✕ (I.cerrar); la papelera queda para borrar y para la lista de descartados
  // 17/11 (probadora, por Sheila, 2643: «en las ideas no me deja eliminar uno; mi idea era eliminarlo a ver si me generaba otra combinación nueva»): la ✕ de Hoy (12/11)
  // también en cada idea. La idea descartada no vuelve (gustos.fuera, que pedirMotor ya excluye), cuenta como «no me gusta» y la rejilla se rellena con la siguiente. Con «Deshacer».
  // los looks descartados (en Hoy o en Ideas), del último al primero, solo si sus prendas siguen en el clóset
  // 21/11 (Gabriela, panel: «en mis eliminados me dice que tengo 36… quisiera eliminarlo… como la papelera normal del ordenador que puedes vaciarla… cuando yo quiera»):
  // «Vaciar la papelera» los quita de la lista (`gustos.vaciada`) y ya no se pueden recuperar; siguen sin volver a salir (gustos.fuera, como siempre)
  const descartados = () => { const g = E.perfil?.gustos, ks = [...(g?.fuera || []), ...(g?.hoy?.d === hoyISO() ? g.hoy.k : [])], vistos = new Set(g?.vaciada || []), out = [];
    for (const k of ks.reverse()) { if (vistos.has(k)) continue; vistos.add(k); const ids = k.split(','); if (ids.length >= 2 && ids.every(id => P(id))) out.push({ k, ids }); }
    return out; };
  function abrirDescartados(foco) {
    let cap = $('at-descartes'); if (!cap) { cap = document.createElement('div'); cap.id = 'at-descartes'; cap.className = 'ay-capa at-vj at-descs'; cap.setAttribute('role', 'dialog'); cap.setAttribute('aria-modal', 'true'); cap.setAttribute('aria-label', t('Descartados', 'Discarded')); document.body.append(cap); }
    const xs = descartados().slice(0, 60), [ancho] = caja(), TW = Math.floor((ancho - 40 - 12) / 2), TH = Math.round(TW * 1.25);
    cap.innerHTML = `<button class="x" aria-label="${t('Cerrar', 'Close')}"><svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5 5 19"/></svg></button><h1>${t('Descartados', 'Discarded')}</h1>
      <p class="at-vj-sub">${t('No vuelven a salir. Con la flecha vuelven a tus ideas.', 'They won’t show again. The arrow brings them back to your ideas.')}</p>`
      + (xs.length ? `<p class="at-descs-vaciar">${icoAcc('data-vaciar', I.papelera, t('Vaciar la papelera', 'Empty the bin'))}</p>` : '')
      + (xs.length ? `<div class="at-rej2">${xs.map((x, i) => `<figure class="at-t">${baldosaFija(psDe(x), TW, TH, `${t('Look descartado', 'Discarded look')} ${i + 1}`)}<figcaption>${icoAcc(`data-recup="${i}"`, I.deshacer, `${t('Recuperar el look', 'Restore the look')} ${i + 1}`)}</figcaption></figure>`).join('')}</div>`
        : `<p class="at-vj-sub">${t('No hay looks descartados.', 'No discarded looks.')}</p>`);
    const cerrar = () => { cap.remove(); pintarLooks(); (document.querySelector('#p-looks [data-descartados]') || document.querySelector('#p-looks [data-ideaoc][aria-current]'))?.focus({ preventScroll: true }); };
    cap.onkeydown = e => { if (e.key === 'Escape') cerrar(); };
    cap.onclick = async e => { const b = e.target.closest('.x,[data-recup],[data-vaciar]'); if (!b) return; if (b.classList.contains('x')) return cerrar();
      if (b.dataset.vaciar != null) { if (!await confirmar(t('¿Vaciar la papelera?', 'Empty the bin?'), t('Lo descartado ya no se podrá recuperar.', 'Discarded looks can’t be recovered.'), t('Vaciar', 'Empty'))) return; const g = E.perfil.gustos, antes = g.vaciada, vivas = new Set([...(g.fuera || []), ...(g.hoy?.k || [])]);
        g.vaciada = [...new Set([...(antes || []).filter(k => vivas.has(k)), ...descartados().map(x => x.k)])]; await guardar(); programarNube(); abrirDescartados();
        return toast(t('Papelera vaciada', 'Bin emptied'), [t('Deshacer', 'Undo'), async () => { g.vaciada = antes; await guardar(); programarNube(); if ($('at-descartes')) abrirDescartados(); }]); }
      const x = xs[+b.dataset.recup], g = E.perfil.gustos; g.fuera = (g.fuera || []).filter(y => y !== x.k); if (g.hoy?.k) g.hoy.k = g.hoy.k.filter(y => y !== x.k);
      parejas(x.ids.map(P).filter(Boolean)).forEach(q => { if (g.no?.[q] > 1) g.no[q]--; else if (g.no) delete g.no[q]; });
      E.propuestas = []; await guardar(); programarNube(); toast(t('Recuperado: vuelve a tus ideas', 'Restored: back in your ideas')); abrirDescartados(+b.dataset.recup); };
    const bs = cap.querySelectorAll('[data-recup]'); (foco != null && bs.length ? bs[Math.min(foco, bs.length - 1)] : cap.querySelector('.x')).focus({ preventScroll: true });
  }
  async function descartarIdea(x, i) {
    if (!x || !E.perfil) return; const k = claveLook(x.ids); anotarGusto(x.ids, 'no'); const g = E.perfil.gustos; g.fuera = [...(g.fuera || []), k].slice(-300);
    await guardar(); programarNube(); pintarLooks();
    const foco = () => { const bs = document.querySelectorAll('#p-looks [data-ideadesc]'); (bs[Math.min(i, bs.length - 1)] || document.querySelector('#p-looks [data-ideaoc][aria-current]'))?.focus({ preventScroll: true }); }; foco();
    toast(t('Descartada. No volverá a salir', 'Discarded. It won’t come back'), [t('Deshacer', 'Undo'), async () => {
      g.fuera = (g.fuera || []).filter(y => y !== k); parejas(x.ids.map(P).filter(Boolean)).forEach(q => { if (g.no?.[q] > 1) g.no[q]--; else if (g.no) delete g.no[q]; });
      await guardar(); programarNube(); pintarLooks(); foco(); }]);
  }
  /* ---------- PLANNING TRAVEL (Pro; «Qué incluye cada plan»): destino, ida y días → un look por día con el tiempo de allí y la lista de la maleta.
     Gabriela, 03/11: «todo lo que falta incorporarlo ya». El tiempo es la previsión de Open-Meteo hasta 16 días; más lejos, cómo fue esos días el año
     pasado (y se dice). Los looks salen del motor con el tiempo de cada día y se eligen para repetir pantalón, calzado y abrigo y no repetir la parte
     de arriba: la maleta, ligera. Los viajes se guardan en el perfil (local y nube) solos; «Borrar el viaje» los quita. ---------- */
  const viajes = () => { E.perfil = E.perfil || {}; return (E.perfil.viajes = E.perfil.viajes || []); };
  // 16/11 (Gabriela, «7 sí»; Sheila, 2255): los looks del viaje se apuntan en el calendario, un plan por look con el destino de nombre (todo el día; la noche
  // de salir y el evento, aparte, a las 21:00), y esos días Hoy los saca los primeros. Borrar el viaje los quita; si ella cambia un look en el calendario, manda el
  // suyo. Los viajes de antes se apuntan solos al abrir la app (viajesAlCalendario, desde app.js)
  function viajeAlCalendario(v) {
    const hoy = diaISO(new Date());
    // 20/11 (la maleta de verdad): con lo que contó de ese plan y a su hora, como un plan de hoy; si ese día tiene un solo look de día, todo el día como antes
    (v.plan || []).forEach((d, i) => { if (d.fecha < hoy || !d.ids?.length) return; const id = `vj${v.id}-${i}`, a = E.agenda[d.fecha] = E.agenda[d.fecha] || { planes: [] }, noche = ['Noche', 'Evento'].includes(d.oc);
      const varios = v.plan.filter(x => x.fecha === d.fecha && x.hora < 19).length > 1, h = d.hora ?? (noche ? 21 : 12), nom = d.txt || (d.nombre ? t(d.nombre, d.en) : '');
      a.planes = a.planes || []; if (!a.planes.some(p => p.id === id)) a.planes.push({ id, nombre: nom ? `${nom} · ${v.destino}` : v.destino, oc: noche ? d.oc : h >= 19 ? 'Noche' : 'Viaje', ...(noche || h >= 19 || varios ? { hora: String(h).padStart(2, '0') + ':00' } : { dia: 1 }), viaje: v.id });
      a.looks = { ...(a.looks || {}), [id]: [...d.ids] }; });
    v.cal = 1;
  }
  function viajeFueraDelCalendario(v) {
    for (const f of new Set((v.plan || []).map(d => d.fecha))) { const a = E.agenda[f]; if (!a) continue; a.planes = (a.planes || []).filter(p => p.viaje !== v.id);
      if (a.looks) for (const k of Object.keys(a.looks)) if (k.startsWith(`vj${v.id}-`)) delete a.looks[k]; }
  }
  // 17/11 (Gabriela, 2678 y 2692: «quiero todo solucionado ya»): los viajes guardados con la maleta de antes (sin noches ni fechas señaladas), si aún no han empezado,
  // se rehacen solos al abrir la app con la de ahora (el mismo destino, días y plan; se queda lo marcado como metido en la maleta). Sin red, se quedan como estaban
  // 18/11: rehace un viaje con la ropa de ahora (el aviso de ropa nueva); se queda lo marcado como metido y los looks que ella cambió a mano en el calendario
  async function rehacerUno(v) {
    const suyos = {}; (v.plan || []).forEach((d, i) => { const l = E.agenda[d.fecha]?.looks?.[`vj${v.id}-${i}`]; if (l && claveLook(l) !== claveLook(d.ids)) suyos[d.fecha + '|' + d.hora] = l; });
    let n; try { n = await hacerViaje({ destino: v.destino, pais: v.pais, lat: v.lat, lon: v.lon, desde: v.desde, dias: v.dias, motivo: v.motivo, lugar: v.lugar, planes: v.planes, textos: v.textos, itin: v.itin, modo: v.modo, extras: v.extras || [], nocheMano: v.nocheMano }); } catch (x) { return false; }
    n.plan.forEach(d => { const k = d.fecha + '|' + d.hora; if (suyos[k]) d.ids = suyos[k]; });
    const igual = JSON.stringify(n.plan.map(d => d.ids)) === JSON.stringify(v.plan.map(d => d.ids)), ids = new Set([...n.plan.flatMap(d => d.ids), ...n.bano]);
    Object.assign(n, { id: v.id, destino: v.destino, pais: v.pais || n.pais, creado: v.creado, rehecho: Date.now(), listo: (v.listo || []).filter(k => ids.has(k) || ['bano', 'paraguas'].includes(k)) });
    const vs = viajes(), i = vs.indexOf(v); if (i < 0) return false; if (igual) { v.rehecho = n.rehecho; await guardar(); return false; }
    viajeFueraDelCalendario(v); vs[i] = n; viajeAlCalendario(n); E.propuestas = []; await guardar(); programarNube(); return true;
  }
  const VIAJE_V = 5; let rehaciendo = false; // 5 (05/12): la maleta con criterio (estrenar, zapatillas para andar, sin americana de abrigo en ocio); // 4 (04/12): maleta económica, frío de verdad y planes «en casa» sin look (Gabriela, 3723); // 3 (20/11, 21:3x): los viajes de antes se rehacen con las noches que escribió y sin vestido con zapatillas de noche
  async function rehacerViajes() {
    if (rehaciendo || !E.perfil) return; const hoy = diaISO(new Date()), viejos = viajes().filter(v => (v.ver || 1) < Math.min(VIAJE_V, 4) && v.desde >= hoy && !v.editado); // 05/12 (Gabriela: «tenía seleccionados yo los looks… me los quitaste»): solo los de antes del cuestionario y nunca uno que ella haya tocado if (!viejos.length) return; rehaciendo = true;
    try { for (const v of viejos) { try {
      const n = await hacerViaje({ destino: v.destino, pais: v.pais, lat: v.lat, lon: v.lon, desde: v.desde, dias: v.dias, motivo: v.motivo, lugar: v.lugar, planes: v.planes, salidas: v.salidas, zap: v.zap, abajo: v.abajo, abr: v.abr, arriba: v.arriba, extras: v.motivo !== 'Oficina' && v.dias >= 3 && !(v.extras || []).includes('Noche') ? [...(v.extras || []), 'Noche'] : v.extras || [] });
      const ids = new Set([...n.plan.flatMap(d => d.ids), ...n.bano]); Object.assign(n, { id: v.id, destino: v.destino, pais: v.pais || n.pais, creado: v.creado, listo: (v.listo || []).filter(k => ids.has(k) || ['bano', 'paraguas'].includes(k)) });
      const vs = viajes(), i = vs.indexOf(v); if (i < 0) continue; viajeFueraDelCalendario(v); vs[i] = n; viajeAlCalendario(n);
      if ($('at-viaje')?.dataset.vj === v.id) abrirViaje(v.id);
    } catch (x) { } }
    E.propuestas = []; await guardar(); programarNube(); if (E.pantalla === 'hoy' && typeof pintarHoy === 'function') pintarHoy(); } finally { rehaciendo = false; }
  }
  window.viajesAlCalendario = async () => { rehacerViajes(); const hoy = diaISO(new Date()), vs = (E.perfil?.viajes || []).filter(v => !v.cal || masDias(v.desde, (v.dias || 1) - 1) >= hoy); if (!vs.length) return 0;
    // 05/12 (Gabriela, panel: «borré en calendario el primer look y no sé cómo recuperarlo… en Hoy no me sale el que voy a poner»): los viajes que no han terminado se vuelven
    // a apuntar enteros en el calendario al abrir, como están en el viaje, que es el que manda
    vs.forEach(v => { for (const f of new Set((v.plan || []).map(d => d.fecha))) { if (f < hoy) continue; const a = E.agenda[f]; if (!a) continue; a.planes = (a.planes || []).filter(p => p.viaje !== v.id); // los días que ya pasaron se quedan como estaban
        if (a.looks) for (const k of Object.keys(a.looks)) if (k.startsWith(`vj${v.id}-`)) delete a.looks[k]; } viajeAlCalendario(v); v.cal = 1; }); await guardar(); E.propuestas = []; return vs.length; };
  const masDias = (d, n) => { const x = new Date(d + 'T12:00'); x.setDate(x.getDate() + n); return diaISO(x); };
  const fDia = (d, o) => new Date(d + 'T12:00').toLocaleDateString(loc(), o);
  const rango = v => { const a = v.desde, b = masDias(v.desde, v.dias - 1), m = { day: 'numeric', month: 'short' }; return a === b ? fDia(a, m) : a.slice(0, 7) === b.slice(0, 7) ? `${fDia(a, { day: 'numeric' })}–${fDia(b, m)}` : `${fDia(a, m)} – ${fDia(b, m)}`; };
  async function tiempoViaje(lat, lon, desde, dias) {
    const hasta = masDias(desde, dias - 1), previsto = hasta <= masDias(diaISO(new Date()), 15);
    // 22/12 (sí de las dos, como «Otra estación»): sin previsión, la media de 1996–2025 de ese mes en el destino (Copernicus); sin ella, el año pasado
    if (!previsto) { const c = await climaZona(lat, lon);
      if (c) { const out = []; for (let i = 0; i < dias; i++) { const m = +masDias(desde, i).slice(5, 7) - 1, max = c.dia[m], min = c.noche[m]; if (typeof max !== 'number' || typeof min !== 'number') { out.length = 0; break; }
          const mx = Math.round(max), mn = Math.round(min), mm = c.lluvia?.[m] ?? 30; out.push({ t: Math.round((2 * mx + mn) / 3), max: mx, min: mn, cod: 2, clave: claveTiempo(2), lluvia: mm >= 80 ? 50 : mm >= 40 ? 30 : 10, viento: 6, uv: [5, 6, 7].includes(m) ? 7 : [11, 0, 1].includes(m) ? 2 : 4 }); }
        if (out.length === dias) return { previsto: false, media: true, dias: out }; } }
    const atras = d => (+d.slice(0, 4) - 1) + (d.slice(4) === '-02-29' ? '-02-28' : d.slice(4));
    const url = previsto ? `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max,weather_code,wind_speed_10m_max,uv_index_max&timezone=auto&start_date=${desde}&end_date=${hasta}`
      : `https://archive-api.open-meteo.com/v1/archive?latitude=${lat}&longitude=${lon}&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,weather_code,wind_speed_10m_max&timezone=auto&start_date=${atras(desde)}&end_date=${atras(hasta)}`;
    const d = (await (await fetch(url)).json()).daily; if (!d?.time?.length) throw new Error('sin tiempo');
    return { previsto, dias: d.time.map((_, i) => { const max = Math.round(d.temperature_2m_max[i]), min = Math.round(d.temperature_2m_min[i]), cod = d.weather_code[i] ?? 2;
      return { t: Math.round((2 * max + min) / 3), max, min, cod, clave: claveTiempo(cod), lluvia: previsto ? d.precipitation_probability_max?.[i] ?? 0 : (d.precipitation_sum?.[i] >= 1 ? 70 : 10), viento: (d.wind_speed_10m_max?.[i] ?? 10) * .6, uv: d.uv_index_max?.[i] ?? 3 }; }) };
  }
  window.atPrueba && (window.atPrueba.tiempoViaje = tiempoViaje); // herramientas/pruebas/probar-clima-real.mjs
  // 17/11: el plan de cada día, las noches, las fechas señaladas y la elección de cada look están en el motor (Motor.planViaje), para probarlos con la ropa de cada una
  async function hacerViaje(f) {
    // al rehacer un viaje guardado, el mismo sitio (lat y lon); si es de antes, por su nombre, como se buscó entonces
    const g = f.lat != null ? { name: f.destino, latitude: f.lat, longitude: f.lon, country: f.pais } : (await (await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(f.destino)}&count=1&language=${idioma()}`)).json()).results?.[0];
    if (!g) throw new Error('destino');
    // 16/11 (Sheila, 2432: «5-sí»): en la playa, con 25° o más, los días de playa llevan el bañador o el bikini; sin ropa de baño, el de siempre (todo en Motor.planViaje)
    const tv = await tiempoViaje(g.latitude, g.longitude, f.desde, f.dias);
    const planes = (f.planes || []).filter(x => x.i < f.dias).map(x => ({ i: x.i, sub: x.sub, ...(x.f ? { f: x.f, k: x.k, txt: x.txt } : {}) }));
    // 20/11: si contó sus noches, solo esas (más noches de salir, si las marca ella)
    // 20/11 (Gabriela, panel: «si yo pongo el día 1 que hago tal cosa y en la noche tal cosa, ¿por qué me pone una noche de salir?»): si cuenta sus planes, las noches
    // son las que escribe; si no escribe nada, la app pone las suyas, como antes
    const extras = planes.some(x => x.f) ? (f.extras || []).filter(x => x !== 'Noche') : f.salidas != null ? [...(f.extras || []).filter(x => x !== 'Noche'), 'Noche'] : f.extras;
    // 04/12 (cuestionario): sus respuestas, como tope de la maleta y número de salidas
    const maleta = Object.fromEntries([['Calzado', f.zap], ['Abajo', f.abajo], ['Abrigo', f.abr]].filter(([, n]) => n > 0)), resp = { salidas: f.salidas ?? null, zap: f.zap ?? null, abajo: f.abajo ?? null, abr: f.abr ?? null, arriba: f.arriba?.length ? f.arriba.slice() : null };
    const { plan } = Motor.planViaje({ prendas: activas(), perfil: E.perfil, desde: f.desde, dias: tv.dias, lugar: f.lugar || 'ciudad', motivo: f.motivo, extras, nocheMano: !!f.nocheMano, planes, pro: true, arriba: f.arriba, colorEstacion: EST_COLOR[E.perfil?.colores?.est], maleta, ...(Number.isInteger(f.salidas) ? { noches: f.salidas } : {}) });
    const tmin = Math.min(...tv.dias.map(w => w.min)), tmax = Math.max(...tv.dias.map(w => w.max));
    if (!plan.length) { const e = new Error('sinlooks'); const g = n => String(n).replace('-', '−'); e.temp = t(`de ${g(tmin)}° a ${g(tmax)}°`, `${g(tmin)}° to ${g(tmax)}°`); e.falta = tmax < 12 ? t('te hace falta ropa de más abrigo', 'you need warmer clothes') : tmin > 22 ? t('te hace falta ropa más fresca', 'you need lighter clothes') : ''; throw e; }
    // de playa: la ropa de baño va en la maleta aunque no salga en ningún look (una pieza por cada dos días, hasta cuatro; primero las que más se pone)
    const bano = f.lugar === 'playa' ? activas().filter(esBano).sort((a, b) => (b.usos || []).length - (a.usos || []).length || String(b.creada || '').localeCompare(String(a.creada || ''))).slice(0, Math.min(4, Math.ceil(f.dias / 2))).map(p => p.id) : [];
    return { id: uid(), ver: VIAJE_V, destino: g.name, pais: g.country || '', lat: g.latitude, lon: g.longitude, desde: f.desde, dias: f.dias, motivo: f.motivo, extras: f.extras, nocheMano: !!f.nocheMano, planes, ...resp,
      ...(f.textos?.some(x => x?.d?.trim() || x?.n?.trim()) ? { textos: f.textos.slice(0, f.dias).map(x => ({ d: x?.d || '', n: x?.n || '' })) } : {}), ...(f.itin?.trim() ? { itin: f.itin } : {}), modo: f.modo === 'itin' ? 'itin' : 'dias', lugar: f.lugar || 'ciudad', bano, previsto: tv.previsto, ...(tv.media ? { media: true } : {}), plan, listo: [], lluvia: tv.dias.some(w => w.lluvia >= 50), tmin, tmax, creado: Date.now() };
  }
  window.abrirViaje = id => abrirViaje(id); // 13/11: también se abre desde el «+» del calendario (app.js)
  // 18/11 (Gabriela: «sí» a borrar el viaje entero desde un día del calendario): lo mismo que «Borrar el viaje»
  window.borrarViaje = id => { const v = viajes().find(x => x.id === id); if (!v) return false; viajeFueraDelCalendario(v); E.perfil.viajes = viajes().filter(x => x.id !== id); return true; };
  function abrirViaje(id) {
    let cap = $('at-viaje'); if (!cap) { cap = document.createElement('div'); cap.id = 'at-viaje'; cap.className = 'ay-capa at-vj'; cap.setAttribute('role', 'dialog'); cap.setAttribute('aria-modal', 'true'); cap.setAttribute('aria-label', t('Planear un viaje', 'Plan a trip')); document.body.append(cap); }
    const cerrar = () => { cap.remove(); if (E.pantalla === 'looks') pintarLooks(); };
    const X = `<button class="x" aria-label="${t('Cerrar', 'Close')}"><svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5 5 19"/></svg></button>`;
    const v = id && viajes().find(x => x.id === id); cap.dataset.vj = v ? v.id : '';
    if (planDemo() !== 'pro') { cap.innerHTML = `${X}<h1>${t('Tu viaje', 'Your trip')}</h1><p class="at-vj-sub">${t('Indica adónde vas y cuántos días: tendrás un look para cada día con el tiempo de allí y la lista de la maleta.', 'Tell me where and for how many days, and I’ll plan a look for each day with the weather there and your packing list.')}</p><p class="at-vj-sub"><span class="dg-pro">Pro</span></p>`; cap.querySelector('.x').onclick = cerrar; return; }
    if (!v) return formViaje(cap, X, cerrar);
    const [ancho] = caja(), TW = Math.floor((ancho - 40 - 12) / 2), TH = Math.round(TW * 1.25), m = Math.round(TW * .17), mh = Math.round(TH * .12);
    const maleta = [...new Set([...v.plan.flatMap(d => d.ids), ...(v.bano || [])])].map(P).filter(Boolean), ORD = ['Abrigo', 'Arriba', 'Vestidos', 'Abajo', 'Calzado', 'Bolsos', 'Accesorios'];
    maleta.sort((a, b) => ORD.indexOf(a.tipo) - ORD.indexOf(b.tipo) || catTxt(catDe(a)).localeCompare(catTxt(catDe(b))) || a.nombre.localeCompare(b.nombre));
    const cosas = [...maleta.map(p => [p.id, p.nombre]), ...(v.lugar === 'playa' && !maleta.some(esBano) ? [['bano', t('Bikini o bañador', 'Swimwear')]] : []), ...(v.lluvia ? [['paraguas', t('Paraguas', 'Umbrella')]] : [])];
    const tmin = v.tmin ?? Math.min(...v.plan.map(d => d.w.min)), tmax = v.tmax ?? Math.max(...v.plan.map(d => d.w.max));
    cap.innerHTML = `${X}<h1>${esc(v.destino)}</h1><p class="at-vj-datos">${rango(v)} · ${tmin}°–${tmax}°${v.lugar && v.lugar !== 'ciudad' ? ' · ' + nomLugar(v.lugar) : ''}</p>${v.previsto ? '' : `<p class="at-vj-nota">${v.media ? t('Aún no hay previsión: es la media de 1996 a 2025 en esas fechas (Copernicus).', 'No forecast yet: this is the 1996–2025 average for those dates (Copernicus).') : t('Aún no hay previsión: es el tiempo de esos días el año pasado.', 'No forecast yet: this is last year’s weather for those days.')}</p>`}
      ${v.plan.length ? `<div class="at-rej2 at-vj-dias at-vj-plan">${v.plan.map((d, i) => `<figure class="at-t" data-vjt="${i}"><div class="at-bal at-vj-bal" role="button" tabindex="0" data-vjlook="${i}" aria-label="${esc(t('Opciones del look', 'Look options') + ': ' + fDia(d.fecha, { weekday: 'long', day: 'numeric' }) + (d.hora >= 19 ? ' · ' + t('noche', 'night') : ''))}" style="width:${TW}px;height:${TH}px;position:relative">${figura(psDe(d), TW - 2 * m, TH - 2 * mh)}</div><figcaption><span class="at-vj-fd">${fDia(d.fecha, { weekday: 'short', day: 'numeric' })}</span>${ICO_T[d.w.clave === 'solnube' ? 'sol' : ['lluvia', 'tormenta'].includes(d.w.clave) ? 'nube' : d.w.clave] || ''}${d.w.max}°${d.w.lluvia >= 50 ? ICO_T.lluvia : ''}${(q => q ? `<span class="at-vj-que">${esc(q)}</span>` : '')(d.txt || (d.nombre ? t(d.nombre, d.en) : d.oc !== v.motivo ? ocNombre(d.oc) : ''))}</figcaption></figure>`).join('')}</div>`
        : `<p class="at-vj-sub">${t('Con tu ropa aún no sale un look para este viaje. Sube más prendas e inténtalo de nuevo.', 'Your clothes don’t make a look for this trip yet.')}</p>`}
      ${cosas.length ? `<h2 class="at-vj-h2">${t('En la maleta', 'In the suitcase')} · ${cosas.length}</h2><ul class="at-vj-maleta">${cosas.map(([k, n]) => { const on = v.listo.includes(k); return `<li><button data-vjk="${k}" aria-pressed="${on}" class="${on ? 'on' : ''}"><span class="at-vj-caja" aria-hidden="true"></span>${esc(n)}</button></li>`; }).join('')}</ul>` : ''}
      <div class="at-acc-ic at-acc-pal at-vj-pie" role="group" aria-label="${t('Opciones del viaje', 'Trip options')}">${v.hist?.length ? icoPal('data-vjdesh', I.deshacer, t('Deshacer', 'Undo'), t('Deshacer el último cambio', 'Undo the last change')) : ''}${v.desde >= diaISO(new Date()) ? icoPal('data-vjcambia', I.lapiz, t('Cambiar', 'Change'), t('Cambiar el viaje', 'Change the trip')) : ''}${icoPal('data-vjotra', I.mas, t('Otro viaje', 'Another trip'), t('Otro viaje', 'Another trip'))}${icoPal('data-vjborrar', I.papelera, t('Borrar', 'Delete'), t('Borrar el viaje', 'Delete the trip'), ' at-acc-borrar')}</div>`;
    cap.scrollTop = 0;
    // 15/12 (cambio 7 y B7 en el viaje; Gabriela: «revisa en el viaje, cuando se quita y se cambian piezas en un outfit, que hay mucho reguero de signos y botones,
    // optimízalo»): fuera los tres iconos de 18 px de cada look (Otra opción, Intercambiar, Cambiar este look). Se toca el look (también con el teclado) y sale su
    // panel: el look y cuatro iconos con su palabra, «Prendas» (Quitar y Añadir) y como mucho tres más: «Otra opción», «Intercambiar» y «Deshacer»
    const marcarMover = i => { cap.querySelectorAll('[data-vjt]').forEach(x => { x.style.outline = ''; x.classList.remove('at-vj-mv'); }); cap.dataset.mover = String(i); const fig = cap.querySelector(`[data-vjt="${i}"]`);
      if (fig) { fig.classList.add('at-vj-mv'); fig.style.outline = '3px solid var(--oro, #C9A24B)'; fig.style.outlineOffset = '2px'; }
      return toast(t('Toca el look con el que lo quieres cambiar', 'Tap the look you want to swap it with')); };
    const otraOpcion = async i => { const d = v.plan[i]; if (!d) return; const k0 = d.ids.slice().sort().join(), excl = [...new Set([...(d.otros || []), k0])];
        const dias = Array.from({ length: v.dias }, (_, x) => { const f = masDias(v.desde, x), w = (v.plan.find(y => y.fecha === f) || d).w; return { ...w, t: Math.round((2 * w.max + w.min) / 3), viento: 8, uv: 3 }; });
        const maleta = Object.fromEntries([['Calzado', v.zap], ['Abajo', v.abajo], ['Abrigo', v.abr]].filter(([, n]) => n > 0)), conTxt = (v.planes || []).some(x => x.f);
        const extras = conTxt ? (v.extras || []).filter(x => x !== 'Noche') : v.salidas != null ? [...(v.extras || []).filter(x => x !== 'Noche'), 'Noche'] : v.extras;
        let r; try { r = Motor.planViaje({ prendas: activas(), perfil: E.perfil, desde: v.desde, dias, lugar: v.lugar || 'ciudad', motivo: v.motivo, extras, nocheMano: !!v.nocheMano, planes: (v.planes || []).filter(x => x.i < v.dias), pro: true, arriba: v.arriba, colorEstacion: EST_COLOR[E.perfil?.colores?.est], maleta, ...(Number.isInteger(v.salidas) ? { noches: v.salidas } : {}),
          solo: { i: dias.findIndex((_, x) => masDias(v.desde, x) === d.fecha), hora: d.hora, sub: d.sub, oc: d.oc, senal: ['Nochebuena', 'Nochevieja'].includes(d.nombre) }, previos: v.plan, excluir: excl }); } catch (x) { r = null; }
        const n = r?.plan?.[0]; if (!n?.ids?.length) return toast(t('Con tu ropa no sale otra opción para este momento.', 'Your clothes don’t make another option for this moment.'));
        apuntarViaje(v); Object.assign(d, { ids: n.ids, zspec: n.zspec, como: n.como, otros: excl.slice(-20) }); v.editado = 1; anotarCambio(null, null, n.ids, d.oc);
        viajeFueraDelCalendario(v); viajeAlCalendario(v); E.propuestas = []; await guardar(); abrirViaje(v.id); return toast(t('Otra opción', 'Another option'), [t('Deshacer', 'Undo'), () => deshacerViaje(v)]); };
      // 05/12 (Gabriela, panel: «que te deje editar si quieres llevarte una cosa u otra»): en cada look del viaje, cambiar una prenda (como en Hoy); la maleta y el
      // calendario se ponen al día solos
      // 06/12 (Gabriela, panel: «cambié una chaqueta verde de un día y de pronto se me quitó de la maleta y de todo… que cuando la vayas a cambiar te diga si estás
      // seguro porque afecta a X looks del viaje… añadir o quitar más de una prenda a la vez»): un solo editor por look. Se marcan las prendas que se quitan y las que
      // se añaden (varias), y «Guardar» lo hace de una vez. Si lo quitado está en otros looks, pregunta: solo en este look (lo normal) o también en los otros. Con «Deshacer»
    const editarLook = i => { const d = v.plan[i]; if (!d) return; const ps = d.ids.map(P).filter(Boolean), quitar = new Set(), poner = new Set();
        const NOM_T = { Abrigo: t('Abrigos y chaquetas', 'Coats and jackets'), Arriba: t('Parte de arriba', 'Tops'), Vestidos: t('Vestidos', 'Dresses'), Abajo: t('Pantalones y faldas', 'Trousers and skirts'), Calzado: t('Calzado', 'Shoes'), Bolsos: t('Bolsos', 'Bags'), Accesorios: t('Accesorios', 'Accessories') };
        const celda = (q, k) => `<button class="at-cel${conCat(q) ? '' : ' sin-cat'}${k === 'data-vjqu' ? ' at-pr-q' : ''}" ${k}="${q.id}" aria-pressed="false" aria-label="${k === 'data-vjqu' ? t('Quitar', 'Remove') : t('Añadir', 'Add')} ${esc(q.nombre.toLowerCase())}"><img src="${urlCat(q) || ''}" alt="">${k === 'data-vjqu' ? `<span class="at-pr-menos" aria-hidden="true">${I.menos}</span>` : ''}</button>`;
        const libres = activas().filter(q => !d.ids.includes(q.id) && !esBano(q));
        const secc = Object.keys(NOM_T).map(tp => { const qs = libres.filter(q => q.tipo === tp).sort((a, b) => a.nombre.localeCompare(b.nombre)); return qs.length ? `<h3 class="at-cam-sub">${NOM_T[tp]}</h3><div class="at-con-rej">${qs.map(q => celda(q, 'data-vjpon')).join('')}</div>` : ''; }).join('');
        const alcance = n => new Promise(res => { const pan = abrirPanel(t('¿Solo en este look?', 'Only in this look?'), `<p class="at-con-txt">${n === 1 ? t('Está también en otro look del viaje.', 'It’s also in another look of the trip.') : t(`Está también en otros ${n} looks del viaje.`, `It’s also in ${n} other looks of the trip.`)}</p><button class="at-btn" data-al="0" style="display:block;width:100%;margin:14px 0 0">${t('Solo en este look', 'Only in this look')}</button><button class="at-btn at-btn-2" data-al="1" style="display:block;width:100%;margin:10px 0 0">${n === 1 ? t('También en el otro look', 'Also in the other look') : t(`También en los otros ${n}`, `Also in the other ${n}`)}</button>`,
          p => p.addEventListener('click', ev => { const c = ev.target.closest('[data-al]'); if (!c) return; p.remove(); res(c.dataset.al === '1'); })); pan.querySelector('.pn-volver').onclick = () => { pan.remove(); res(null); }; });
        // 15/12 (cambio 7 en el viaje; Gabriela: «hay mucho reguero de signos y botones, optimízalo»): el mismo panel «Prendas» que en un look, con «Quitar» y
        // «Añadir», varias a la vez y «Guardar» abajo; lo de solo este look o todos y «Deshacer» siguen igual
        const pan = abrirPanel(t('Prendas', 'Garments'), `<h2 class="at-pr-h">${t('Quitar', 'Remove')}</h2><p class="at-con-txt">${t('Toca las que quieres quitar.', 'Tap the ones you want to remove.')}</p><div class="at-con-rej">${ps.map(q => celda(q, 'data-vjqu')).join('')}</div><h2 class="at-pr-h">${t('Añadir', 'Add')}</h2><p class="at-con-txt">${t('Toca las que quieres añadir.', 'Tap the ones you want to add.')}</p>${secc}<div class="at-pr-pie"><button class="at-btn" data-vjguarda disabled>${t('Guardar', 'Save')}</button></div>`,
          p => { p.classList.add('at-pr-capa'); p.addEventListener('click', async ev => { const c = ev.target.closest('[data-vjqu],[data-vjpon],[data-vjguarda]'); if (!c) return;
            if (c.dataset.vjguarda == null) { const quita = c.dataset.vjqu != null, id = quita ? c.dataset.vjqu : c.dataset.vjpon, S = quita ? quitar : poner, on = !S.has(id); on ? S.add(id) : S.delete(id);
              c.classList.toggle('on', on); c.setAttribute('aria-pressed', on);
              const g = p.querySelector('[data-vjguarda]'), nq = quitar.size, np = poner.size; g.disabled = !nq && !np;
              g.textContent = !nq && !np ? t('Guardar', 'Save') : t(`Guardar${nq ? ` · quitas ${nq}` : ''}${np ? ` · añades ${np}` : ''}`, `Save${nq ? ` · remove ${nq}` : ''}${np ? ` · add ${np}` : ''}`); return; }
            const ids = [...d.ids.filter(x => !quitar.has(x)), ...poner]; if (!ids.length) return toast(t('El look no puede quedarse vacío', 'The look can’t be empty'));
            const otros = v.plan.filter((x, k) => k !== i && [...quitar].some(q => x.ids.includes(q))).length;
            let todo = false; if (otros) { const r = await alcance(otros); if (r == null) return; todo = r; }
            else if (quitar.size && !await confirmar(quitar.size === 1 ? t(`¿Quitar ${(P([...quitar][0])?.nombre || '').toLowerCase()} de este look?`, `Remove ${(P([...quitar][0])?.nombre || '').toLowerCase()} from this look?`) : t(`¿Quitar ${quitar.size} prendas de este look?`, `Remove ${quitar.size} garments from this look?`), t('Lo podrás deshacer después.', 'You can undo it afterwards.'), t('Quitar', 'Remove'))) return;
            p.remove(); apuntarViaje(v);
            const par = quitar.size === 1 && poner.size === 1 && P([...quitar][0])?.tipo === P([...poner][0])?.tipo ? [[...quitar][0], [...poner][0]] : null;
            const prV = { ids: d.ids, tipo: 'viaje', w: d.w?.max != null && d.w?.min != null ? { t: Math.round((2 * d.w.max + d.w.min) / 3), min: d.w.min, max: d.w.max } : null }; // 10/12 (A1): el look de partida, de dónde viene y el tiempo de ese día del viaje (no el de aquí)
            if (par) anotarCambio(par[0], par[1], ids, d.oc, prV); else { quitar.forEach(q => anotarCambio(q, null, ids, d.oc, prV)); poner.forEach(q => anotarCambio(null, q, ids, d.oc, prV)); }
            d.ids = ids; let n = 0;
            if (todo) for (const [k, x] of v.plan.entries()) { if (k === i || ![...quitar].some(q => x.ids.includes(q))) continue;
              const nx = par && x.ids.includes(par[0]) ? [...new Set(x.ids.map(y => y === par[0] ? par[1] : y))] : x.ids.filter(y => !quitar.has(y)); if (nx.length) { x.ids = nx; n++; } }
            v.editado = 1; viajeFueraDelCalendario(v); viajeAlCalendario(v); E.propuestas = []; await guardar(); abrirViaje(v.id);
            toast(n ? t(`Guardado en este look y en ${n} más`, `Saved in this look and ${n} more`) : t('Guardado en este look', 'Saved in this look'), [t('Deshacer', 'Undo'), () => deshacerViaje(v)]); }); });
    };
    const menuLook = i => { const d = v.plan[i]; if (!d) return; const [an] = caja(), BW = Math.min(170, an - 160), BH = Math.round(BW * 1.25);
      const pan = abrirPanel(`${fDia(d.fecha, { weekday: 'long', day: 'numeric' })}${d.hora >= 19 ? ' · ' + t('noche', 'night') : ''}`, `<div class="at-bal at-vj-menu-fig" style="width:${BW}px;height:${BH}px">${figura(psDe(d), BW - 2 * Math.round(BW * .17), BH - 2 * Math.round(BH * .12))}</div>`
        + `<div class="at-acc-ic at-acc-pal at-vj-menu" role="group" aria-label="${t('Opciones del look', 'Look options')}">${icoPal(`data-vjed="${i}"`, I.percha, t('Prendas', 'Garments'), t('Prendas: quitar o añadir', 'Garments: remove or add'))}${icoPal(`data-vjotro="${i}"`, IC_OTRA, t('Otra opción', 'Another option'), t('Otra opción para este look', 'Another option for this look'))}${icoPal(`data-vjmover="${i}"`, IC_SWAP, t('Intercambiar', 'Swap'), t('Intercambiar con otro día', 'Swap with another day'))}${v.hist?.length ? icoPal('data-vjdesh', I.deshacer, t('Deshacer', 'Undo'), t('Deshacer el último cambio', 'Undo the last change')) : ''}</div>`,
        p => p.addEventListener('click', ev => { const c = ev.target.closest('[data-vjed],[data-vjotro],[data-vjmover],[data-vjdesh]'); if (!c) return; p.remove();
          if (c.dataset.vjdesh != null) return deshacerViaje(v); if (c.dataset.vjed != null) return editarLook(i); if (c.dataset.vjotro != null) return otraOpcion(i); return marcarMover(i); }));
      pan.querySelector('[data-vjed]')?.focus({ preventScroll: true }); };
    cap.onkeydown = e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches?.('[data-vjlook]')) { e.preventDefault(); e.target.click(); } };
    cap.onclick = async e => {
      // 05/12 (Gabriela, panel: «cambiar de sábado noche para sábado normal… cambiar entre todos los días»): «Intercambiar» marca un look y el siguiente que se toca
      // se cambia por él (solo la ropa: cada rato se queda con su día, su hora y su tiempo); tocar el mismo otra vez lo deja
      const mv = cap.dataset.mover, otroT = mv != null && mv !== '' && e.target.closest('[data-vjt]');
      if (otroT) { const a = v.plan[+mv], z = v.plan[+otroT.dataset.vjt]; cap.dataset.mover = ''; if (!a || !z || a === z) { cap.querySelectorAll('.at-vj-mv').forEach(x => x.classList.remove('at-vj-mv')); cap.querySelectorAll('[data-vjt]').forEach(x => x.style.outline = ''); return; }
        apuntarViaje(v); for (const k of ['ids', 'zspec', 'como', 'otros']) { const x = a[k]; a[k] = z[k]; z[k] = x; } v.editado = 1;
        viajeFueraDelCalendario(v); viajeAlCalendario(v); E.propuestas = []; await guardar(); abrirViaje(v.id); return toast(t('Looks intercambiados', 'Looks swapped'), [t('Deshacer', 'Undo'), () => deshacerViaje(v)]); }
      // 05/12 (Gabriela, panel: «no sé dónde se pueden editar los looks… ni añadir ni eliminar piezas»): tocar el look abre sus opciones, con palabras
      const tt = e.target.closest('[data-vjlook]'); if (tt) return menuLook(+tt.dataset.vjlook);
      const b = e.target.closest('.x,[data-vjk],[data-vjotra],[data-vjborrar],[data-vjcambia],[data-vjdesh]'); if (!b) return;
      if (b.dataset.vjdesh != null) return deshacerViaje(v);
      // 18/11 (Gabriela: los planes con su día también en un viaje ya hecho): el formulario con sus datos; al guardarlo se rehace la maleta y se queda lo marcado
      if (b.dataset.vjcambia != null) { E.vjForm = { destino: v.destino, destino0: v.destino, lat: v.lat, lon: v.lon, pais: v.pais, desde: v.desde, dias: v.dias, motivo: v.motivo, extras: [...(v.extras || [])], nocheMano: v.nocheMano, salidas: v.salidas ?? null, zap: v.zap ?? null, abajo: v.abajo ?? null, abr: v.abr ?? null, arriba: v.arriba ? [...v.arriba] : null, lugar: v.lugar || 'ciudad', planes: (v.planes || []).map(x => ({ ...x })), textos: v.textos ? v.textos.map(x => ({ ...x })) : null, itin: v.itin || '', modo: v.modo || 'dias', edita: v.id }; return formViaje(cap, X, cerrar); }
      if (b.classList.contains('x')) return cerrar();
      if (b.dataset.vjk) { const k = b.dataset.vjk, on = !v.listo.includes(k); v.listo = on ? [...v.listo, k] : v.listo.filter(x => x !== k); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); return guardar(); }
      if (b.dataset.vjotra != null) return abrirViaje();
      if (b.dataset.vjborrar != null) { if (!await confirmar(t('¿Borrar este viaje?', 'Delete this trip?'), t('Se quitan también sus looks del calendario. Tu ropa no se toca.', 'Its looks also leave the calendar. Your clothes stay.'), t('Borrar', 'Delete'))) return; viajeFueraDelCalendario(v); E.perfil.viajes = viajes().filter(x => x.id !== v.id); E.propuestas = []; await guardar(); toast(t('Viaje borrado', 'Trip deleted')); return cerrar(); }
    };
  }
  // 14/11 (Gabriela, 13/11: «en viaje te tiene que poner el destino, los días… lo que creas, para que sepas qué recomendar»; del formulario del evento eligió la
  // propuesta A, «Con iconos»): «Tu viaje» va en las mismas filas que el evento del calendario (arriba el destino; debajo, cada dato en una línea con su icono; el
  // control del sistema va encima, transparente) y pregunta también el plan del viaje: ciudad, playa o campo
  const LUGARES = [['ciudad', 'Ciudad', 'City'], ['playa', 'Playa', 'Beach'], ['campo', 'Campo', 'Countryside']];
  const nomLugar = k => { const l = LUGARES.find(x => x[0] === k) || LUGARES[0]; return t(l[1], l[2]); };
  // 18/11 (Gabriela, panel: «que le puedas decir si vas a salir de fiesta qué día, si vas a cenar y ese tipo de planes y lo tenga en cuenta para recomendarte outfits»):
  // planes con su día, de los planes concretos de Moda (de noche, eventos y de día); el motor los pone ese día (Motor.planViaje, o.planes). Sustituyen a «Un evento»
  const nomPl = id => id === 'Playa' ? t('Día de playa', 'Beach day') : subNom(id) || id;
  // los planes elegidos de la lista (18/11), en texto para el formulario nuevo: los de noche en «Por la noche» y los demás en «Durante el día»
  const textosDePlanes = pl => { const x = []; for (const p of pl || []) { const k = /^(N\d|E[1347]|V4)$/.test(p.sub) || p.f === 'n' ? 'n' : 'd', o = x[p.i] = x[p.i] || { d: '', n: '' }; o[k] = [o[k], p.txt || nomPl(p.sub)].filter(Boolean).join(', '); } return x; };
  // 20/11: lo que escribió, en planes del motor; lo que no entiende el móvil (o un itinerario sin días marcados) se pregunta al servidor una vez; si no hay red,
  // lo de día cuenta como turismo a pie (o trabajo) y lo de noche como la cena del viaje
  async function entenderPlanes(F) {
    const N = F.dias; let partes = [], marcas = 1;
    if (F.modo === 'itin') { const r = Motor.itinerario(F.itin, N, F.desde); partes = r.partes; marcas = r.marcas; }
    else F.textos.slice(0, N).forEach((x, i) => ['d', 'n'].forEach(f => Motor.planesDeTexto(x?.[f] || '', f === 'n').forEach(p => partes.push({ i, ...p }))));
    const dudas = partes.filter(p => !p.sub), sinDias = F.modo === 'itin' && N > 1 && !marcas && partes.length > 1;
    if ((dudas.length || sinDias) && cuenta()?.token) try {
      const r = await api('/api/plan', { method: 'POST', json: sinDias ? { dias: N, desde: F.desde, texto: F.itin } : { dias: N, desde: F.desde, partes: dudas.map(({ i, f, txt }) => ({ i, f, txt })) }, tiempo: 15000 });
      const j = r.ok ? await r.json() : null, NOCHE = /^(N\d|E[1347]|V4)$/;
      if (sinDias && j?.planes?.length) partes = j.planes.map(x => ({ i: x.i, f: NOCHE.test(x.sub) ? 'n' : x.f, sub: x.sub, txt: x.txt.charAt(0).toUpperCase() + x.txt.slice(1) }));
      else if (Array.isArray(j?.subs)) dudas.forEach((p, k) => { if (j.subs[k]) { p.sub = j.subs[k]; if (NOCHE.test(p.sub)) p.f = 'n'; } });
    } catch (e) { }
    for (const p of partes) if (!p.sub) p.sub = p.f === 'n' ? 'V4' : F.motivo === 'Oficina' ? 'O2' : 'V2';
    return partes.map((p, k) => ({ i: p.i, f: p.f, sub: p.sub, txt: p.txt, k }));
  }
  // 15/12 (cambio 10): la maleta de la carga, con la marca (nogal y dorado), en la línea del armario dorado de la carga (cargaIco): el asa y la prenda en dorado,
  // el cuerpo en nogal; la tapa se abre, entra una prenda en su percha y se cierra (2,8 s). Con «reducir movimiento», quieta y cerrada
  const MALETA_CARGA = '<svg class="at-maleta" viewBox="0 0 48 48" aria-hidden="true"><defs><clipPath id="at-maleta-clip"><rect x="-8" y="-24" width="64" height="41"/></clipPath></defs>'
    + '<g clip-path="url(#at-maleta-clip)"><g class="at-maleta-ropa"><path class="at-maleta-oro" d="M24 3.4a1.6 1.6 0 1 1 1.6-1.6c0 .9-1.6 1.1-1.6 2.2v1.1M24 5.1l7 5c.5.4.2 1.2-.4 1.2H17.4c-.6 0-.9-.8-.4-1.2Z"/></g></g>'
    + '<rect class="at-maleta-cuerpo" x="8" y="17" width="32" height="23" rx="2"/><path class="at-maleta-cuerpo" d="M16 17v23M32 17v23"/><circle class="at-maleta-cuerpo" cx="13" cy="42.6" r="1.6"/><circle class="at-maleta-cuerpo" cx="35" cy="42.6" r="1.6"/>'
    + '<g class="at-maleta-tapa"><path class="at-maleta-cuerpo" d="M8 17v-1.5a2 2 0 0 1 2-2h28a2 2 0 0 1 2 2V17"/><path class="at-maleta-oro" d="M19.5 13.5v-3.2a1.8 1.8 0 0 1 1.8-1.8h5.4a1.8 1.8 0 0 1 1.8 1.8v3.2"/></g></svg>';
  function formViaje(cap, X, cerrar) {
    const F = E.vjForm = E.vjForm || { destino: '', desde: masDias(diaISO(new Date()), 1), dias: 3, motivo: 'Diario', extras: ['Noche'], lugar: 'ciudad' }; F.lugar = F.lugar || 'ciudad'; // 17/11 (Moda): la noche de salir, marcada de entrada
    F.planes = (F.planes || []).filter(x => x.i < F.dias); const edita = F.edita && viajes().find(x => x.id === F.edita);
    // 20/11 (Gabriela: «que funcione como una maleta de verdad, que le cuentes los planes o el itinerario y recomiende outfit»): lo que hace cada día, de día y de
    // noche, con sus palabras, o el itinerario entero pegado. Los planes elegidos de la lista (18/11) pasan a texto al cambiar un viaje de antes
    F.modo = F.modo || 'dias'; F.itin = F.itin || ''; F.textos = F.textos || textosDePlanes(F.planes);
    const diaPl = i => fDia(masDias(F.desde, i), { weekday: 'short', day: 'numeric', month: 'short' });
    const filaDia = i => { const x = F.textos[i] || {}, d = diaPl(i); return `<fieldset class="at-vj-dia"><legend>${d}</legend>`
      + `<label class="ag-f at-vj-tx">${agIc('sol')}<input type="text" data-vjtd="${i}" maxlength="160" autocomplete="off" enterkeyhint="next" aria-label="${t('Durante el día', 'During the day')}, ${d}" placeholder="${i ? t('Durante el día', 'During the day') : t('Durante el día: museo, playa…', 'During the day: museum, beach…')}" value="${esc(x.d || '')}"></label>`
      + `<label class="ag-f at-vj-tx">${agIc('luna')}<input type="text" data-vjtn="${i}" maxlength="160" autocomplete="off" enterkeyhint="next" aria-label="${t('Por la noche', 'At night')}, ${d}" placeholder="${i ? t('Por la noche', 'At night') : t('Por la noche: cena, luego copas…', 'At night: dinner, then drinks…')}" value="${esc(x.n || '')}"></label></fieldset>`; };
    const modo = (m, txt) => `<button type="button" class="at-op${F.modo === m ? ' on' : ''}" data-vjmodo="${m}" aria-pressed="${F.modo === m}" aria-label="${txt}" title="${txt}">${I[m === 'dias' ? 'diaadia' : 'pegar']}</button>`;
    const fila = (ic, id, valor, control) => `<label class="ag-f">${agIc(ic)}<span class="ag-v" aria-hidden="true"><span id="${id}-v">${valor}</span>${control.startsWith('<select') ? agIc('abajo') : ''}</span>${control}</label>`;
    const nDias = n => t(`${n} ${n === 1 ? 'día' : 'días'}`, `${n} day${n === 1 ? '' : 's'}`), nomMotivo = m => m === 'Oficina' ? t('De trabajo', 'For work') : t('De ocio', 'For leisure');
    const idaTxt = () => t('Ida: ', 'Leaving ') + fDia(F.desde, { weekday: 'short', day: 'numeric', month: 'short' });
    // 04/12 (Gabriela, notas de voz 3731–3734: «en vez de pasar el itinerario… genera un cuestionario: cuántos tipos de zapatos quieres, cuántas noches vas a salir,
    // cuántos jeans… y quitamos lo del itinerario»): cuatro preguntas; sin contestar, la maleta económica de la app
    // 06/12 (Gabriela, panel: «en los hombres puedes preguntar si quieren llevar camisas, sudaderas, camisetas y polos… las preguntas no son iguales»): según el perfil,
    // «Pantalones» o «Pantalones y faldas», y «¿Qué llevas para arriba?» con lo suyo; sin marcar nada, lo que haga falta
    const HV = E.perfil?.ropa === 'hombre';
    const ARR_VJ = HV ? [['camisetas', t('Camisetas', 'T-shirts')], ['camisas', t('Camisas', 'Shirts')], ['polos', t('Polos', 'Polo shirts')], ['sudaderas', t('Sudaderas', 'Sweatshirts')], ['jerseis', t('Jerséis', 'Jumpers')]]
      : [['camisetas', t('Camisetas', 'T-shirts')], ['camisas', t('Blusas y camisas', 'Blouses and shirts')], ['tops', t('Tops', 'Tops')], ['jerseis', t('Jerséis', 'Jumpers')], ['sudaderas', t('Sudaderas', 'Sweatshirts')], ['vestidos', t('Vestidos', 'Dresses')]];
    F.arriba = (F.arriba || []).filter(k => ARR_VJ.some(([x]) => x === k));
    const PREG_VJ = [['salidas', 'luna', t('Salidas de noche', 'Nights out'), null, () => Math.max(0, Math.min(F.dias - 1, 7))], ['zap', 'zapato', t('Pares de zapatos', 'Pairs of shoes'), null, 4],
      ['abajo', 'pantalon', HV ? t('Pantalones', 'Trousers') : t('Pantalones y faldas', 'Trousers and skirts'), null, 5], ['abr', 'abrigo', t('Abrigos', 'Coats'), null, 3]];
    function nomPreg(k, n) {
      if (k === 'salidas') return n == null ? t('Salidas de noche: las que toquen', 'Nights out: as usual') : n === 0 ? t('Sin salidas de noche', 'No nights out') : t(`${n} ${n === 1 ? 'salida' : 'salidas'} de noche`, `${n} night${n === 1 ? '' : 's'} out`);
      if (k === 'zap') return n == null ? t('Zapatos: los que hagan falta', 'Shoes: as needed') : t(`${n} ${n === 1 ? 'par' : 'pares'} de zapatos`, `${n} pair${n === 1 ? '' : 's'} of shoes`);
      if (k === 'abajo' && HV) return n == null ? t('Pantalones: los que hagan falta', 'Trousers: as needed') : n === 1 ? t('1 pantalón', '1 pair of trousers') : t(`${n} pantalones`, `${n} trousers`);
      if (k === 'abajo') return n == null ? t('Pantalones y faldas: los que hagan falta', 'Trousers and skirts: as needed') : n === 1 ? t('1 pantalón o falda', '1 pair of trousers or a skirt') : t(`${n} pantalones o faldas`, `${n} trousers or skirts`);
      return n == null ? t('Abrigos: los que hagan falta', 'Coats: as needed') : t(`${n} ${n === 1 ? 'abrigo' : 'abrigos'}`, `${n} coat${n === 1 ? '' : 's'}`);
    }
    // 15/12 (cambio 10, B7 de depurar; sí de Gabriela): a la vista, destino, ida, días y plan; el motivo, las salidas, los zapatos, los pantalones, los abrigos y lo
    // de arriba, plegados en «Ajustar la maleta (opcional)», que sale abierto si ya hay algo ajustado. Sin tocarlo, la maleta económica de siempre
    const ajAbierto = F.ajAbierto ?? (F.motivo !== 'Diario' || ['salidas', 'zap', 'abajo', 'abr'].some(k => F[k] != null) || F.arriba.length > 0);
    cap.innerHTML = `${X}<h1>${edita ? t('Cambiar el viaje', 'Change the trip') : t('Tu viaje', 'Your trip')}</h1>
      <form class="ag-form at-vj-f2" novalidate>
        <input id="vj-destino" class="ag-tit" type="text" autocomplete="off" enterkeyhint="done" maxlength="60" aria-label="${t('Destino', 'Destination')}" placeholder="${t('¿Adónde vas?', 'Where are you going?')}" value="${esc(F.destino)}" required>
        <p id="vj-clima" class="at-vj-clima" aria-live="polite" style="margin: 6px 0 0; min-height: 1.4em; font: 300 14px/1.4 var(--f); color: var(--sec)"></p>
        ${fila('cal', 'vj-desde', idaTxt(), `<input id="vj-desde" class="ag-nat" type="date" aria-label="${t('Día de ida', 'Leaving on')}" min="${diaISO(new Date())}" value="${F.desde}">`)}
        ${fila('dias', 'vj-dias', nDias(F.dias), `<select id="vj-dias" class="ag-nat" aria-label="${t('Cuántos días', 'How many days')}">${Array.from({ length: 14 }, (_, i) => `<option value="${i + 1}"${i + 1 === F.dias ? ' selected' : ''}>${nDias(i + 1)}</option>`).join('')}</select>`)}
        ${fila('pin', 'vj-lugar', nomLugar(F.lugar), `<select id="vj-lugar" class="ag-nat" aria-label="${t('Plan del viaje', 'Kind of trip')}">${LUGARES.map(([k]) => `<option value="${k}"${k === F.lugar ? ' selected' : ''}>${nomLugar(k)}</option>`).join('')}</select>`)}
        <details class="at-vj-aj" data-vjaj${ajAbierto ? ' open' : ''}><summary><span>${t('Ajustar la maleta (opcional)', 'Adjust the suitcase (optional)')}</span></summary>
        ${fila('percha', 'vj-motivo', nomMotivo(F.motivo), `<select id="vj-motivo" class="ag-nat" aria-label="${t('Motivo del viaje', 'Purpose of the trip')}">${['Diario', 'Oficina'].map(m => `<option value="${m}"${m === F.motivo ? ' selected' : ''}>${nomMotivo(m)}</option>`).join('')}</select>`)}
        ${PREG_VJ.map(([k, ic, et, , max]) => fila(ic, 'vj-' + k, nomPreg(k, F[k]), `<select id="vj-${k}" class="ag-nat" aria-label="${et}"><option value=""${F[k] == null ? ' selected' : ''}>${nomPreg(k, null)}</option>${Array.from({ length: (typeof max === 'function' ? max() : max) + 1 }, (_, n) => n).filter(n => k === 'salidas' || n > 0).map(n => `<option value="${n}"${F[k] === n ? ' selected' : ''}>${nomPreg(k, n)}</option>`).join('')}</select>`)).join('')}
        <div class="at-uso at-vj-arr" role="group" aria-labelledby="vj-arr-t" style="gap: 6px"><span class="at-uso-t" id="vj-arr-t">${t('¿Qué llevas para arriba?', 'Which tops are you packing?')}</span>${ARR_VJ.map(([k, txt]) => `<button type="button" class="at-uso-b" data-vjarr="${k}" aria-pressed="${F.arriba.includes(k)}" style="border-left-width: 1px">${txt}</button>`).join('')}</div></details>
        <p class="at-vj-error" role="alert"></p>
        <button class="at-btn" type="submit">${edita ? t('Rehacer la maleta', 'Repack my suitcase') : t('Preparar la maleta', 'Pack my suitcase')}</button>
      </form><div class="at-vj-prep" role="status" hidden>${MALETA_CARGA}<p>${edita ? t('Rehaciendo tu maleta…', 'Repacking your suitcase…') : t('Preparando tu maleta…', 'Packing your suitcase…')}</p></div>${viajes().length && !edita ? `<h2 class="at-vj-h2">${t('Tus viajes', 'Your trips')}</h2><div class="at-enlaces at-vj-lista">${viajes().map(v => `<button class="at-enlace" data-vjver="${esc(v.id)}">${esc(v.destino)} · ${rango(v)}</button>`).join('')}</div>` : ''}`;
    // 05/12 (Gabriela, panel: «tiene que estar en función del clima y el lugar al que vayas… si te vas a Argentina no te va a dar un abrigo»): con el destino y las
    // fechas, la app mira el tiempo de allí (como al preparar la maleta), lo enseña en una línea y solo pregunta por abrigos si alguna noche baja de 18°
    let climaT = 0; const nk = x => String(x || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
    const aplicaClima = () => { const c = F.clima, ok = c && c.k === `${nk(F.destino)}|${F.desde}|${F.dias}`, fil = $('vj-abr')?.closest('label'), p = $('vj-clima');
      if (p) p.textContent = ok ? t(`Allí: de ${String(c.tmin).replace('-', '−')}° a ${c.tmax}°`, `There: ${String(c.tmin).replace('-', '−')}° to ${c.tmax}°`) : '';
      if (fil) { const sin = ok && c.tmin >= 18; fil.hidden = sin; if (sin) { F.abr = null; const sel = $('vj-abr'); if (sel) sel.value = ''; } } };
    const pideClima = () => { clearTimeout(climaT); climaT = setTimeout(async () => { const q = F.destino?.trim(), k = `${nk(q || '')}|${F.desde}|${F.dias}`; if (!q || q.length < 3 || F.clima?.k === k) return aplicaClima();
      try { const g = F.lat != null && F.destino0 === F.destino ? { latitude: F.lat, longitude: F.lon } : (await (await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=1&language=${idioma()}`)).json()).results?.[0];
        if (!g) return; const tv = await tiempoViaje(g.latitude, g.longitude, F.desde, F.dias); if (`${nk(F.destino?.trim() || '')}|${F.desde}|${F.dias}` !== k) return;
        F.clima = { k, tmin: Math.min(...tv.dias.map(w => w.min)), tmax: Math.max(...tv.dias.map(w => w.max)) }; aplicaClima(); } catch (e) { } }, 700); };
    aplicaClima(); pideClima();
    const aj = cap.querySelector('[data-vjaj]'); if (aj) aj.ontoggle = () => { F.ajAbierto = aj.open; };
    cap.addEventListener('input', e => { if (e.target.id === 'vj-destino') { F.destino = e.target.value.trim(); pideClima(); } });
    const lee = () => { if (!$('vj-destino')) return; cap.querySelectorAll('[data-vjtd],[data-vjtn]').forEach(e => { const i = +(e.dataset.vjtd ?? e.dataset.vjtn); F.textos[i] = { ...(F.textos[i] || {}), [e.dataset.vjtd != null ? 'd' : 'n']: e.value }; });
      if ($('vj-itin')) F.itin = $('vj-itin').value; F.destino = $('vj-destino').value.trim(); if (F.destino0 && F.destino !== F.destino0) { delete F.lat; delete F.lon; delete F.destino0; } F.desde = $('vj-desde').value || F.desde; F.dias = +$('vj-dias').value || F.dias; F.lugar = $('vj-lugar').value || F.lugar; F.motivo = $('vj-motivo').value || F.motivo;
      for (const k of ['salidas', 'zap', 'abajo', 'abr']) { const v = $('vj-' + k)?.value; F[k] = v == null || v === '' ? null : +v; } };
    // el valor de cada fila lo pinta la app: al cambiar el control, se pone al día sin repintar el formulario (no se pierde el foco)
    cap.onchange = e => { if (!e.target.closest('.at-vj-f2')) return; const d = e.target.dataset; if (d.vjtd != null || d.vjtn != null || e.target.id === 'vj-itin') return lee();
      const dias0 = F.dias, desde0 = F.desde; lee(); if (F.dias !== dias0 || F.desde !== desde0) { if (F.salidas != null) F.salidas = Math.min(F.salidas, Math.max(0, F.dias - 1)); const id = e.target.id; formViaje(cap, X, cerrar); return $(id)?.focus(); } /* con otros días, otras salidas posibles */
      $('vj-desde-v').textContent = idaTxt(); $('vj-dias-v').textContent = nDias(F.dias); $('vj-lugar-v').textContent = nomLugar(F.lugar); $('vj-motivo-v').textContent = nomMotivo(F.motivo);
      for (const k of ['salidas', 'zap', 'abajo', 'abr']) if ($('vj-' + k + '-v')) $('vj-' + k + '-v').textContent = nomPreg(k, F[k]); pideClima(); };
    cap.onclick = e => {
      const b = e.target.closest('.x,[data-vjver],[data-vjmodo],[data-vjarr]'); if (!b) return; e.preventDefault(); lee();
      if (b.dataset.vjarr) { const k = b.dataset.vjarr, on = !F.arriba.includes(k); F.arriba = on ? [...F.arriba, k] : F.arriba.filter(x => x !== k); return b.setAttribute('aria-pressed', on); }
      if (b.dataset.vjmodo) { if (F.modo === b.dataset.vjmodo) return; F.modo = b.dataset.vjmodo; formViaje(cap, X, cerrar); return cap.querySelector(F.modo === 'itin' ? '#vj-itin' : '[data-vjtd="0"]')?.focus(); }
      if (b.classList.contains('x')) { E.vjForm = null; return cerrar(); }
      if (b.dataset.vjver) return abrirViaje(b.dataset.vjver);
    };
    cap.querySelector('form').onsubmit = async e => {
      e.preventDefault(); lee(); const err = cap.querySelector('.at-vj-error'), bt = cap.querySelector('[type=submit]');
      if (!F.destino) { err.textContent = t('Escribe adónde vas.', 'Write where you’re going.'); return $('vj-destino').focus(); }
      if (F.desde < diaISO(new Date())) { err.textContent = t('La ida no puede ser antes de hoy.', 'The trip can’t start before today.'); return; }
      bt.disabled = true; bt.textContent = t('Preparando…', 'Packing…'); err.textContent = '';
      // 15/12 (cambio 10; Gabriela: «una animación mientras se prepara la maleta, un icono de maleta con la marca de TuCloset»): el formulario se esconde y sale la
      // maleta en nogal y dorado (MALETA_CARGA), que se abre y recibe una prenda; con «reducir movimiento», quieta. Si falla, vuelve el formulario con el aviso
      const fm = cap.querySelector('form'), prep = cap.querySelector('.at-vj-prep'), t0 = Date.now(); if (fm && prep) { fm.hidden = true; prep.hidden = false; }
      try { F.planes = []; F.textos = []; F.itin = ''; // 04/12: la maleta sale del cuestionario
        const v = await hacerViaje(F), v0 = F.edita && viajes().find(x => x.id === F.edita);
        if (v0) { const ids = new Set([...v.plan.flatMap(d => d.ids), ...v.bano]); Object.assign(v, { id: v0.id, creado: v0.creado, listo: (v0.listo || []).filter(k => ids.has(k) || ['bano', 'paraguas'].includes(k)) });
          const vs = viajes(); viajeFueraDelCalendario(v0); vs[vs.indexOf(v0)] = v; } else { viajes().unshift(v); E.perfil.viajes = viajes().slice(0, 12); }
        viajeAlCalendario(v); E.propuestas = []; await guardar(); E.vjForm = null; const resta = 1200 - (Date.now() - t0); if (resta > 0) await new Promise(r => setTimeout(r, resta)); abrirViaje(v.id); }
      catch (x) { if (fm && prep) { fm.hidden = false; prep.hidden = true; } bt.disabled = false; bt.textContent = F.edita ? t('Rehacer la maleta', 'Repack my suitcase') : t('Preparar la maleta', 'Pack my suitcase'); err.textContent = x.message === 'sinlooks' ? t(`Con tu ropa no sale un look para el tiempo de allí (${x.temp}).`, `Your clothes don’t make a look for the weather there (${x.temp}).`) + (x.falta ? ` ${x.falta.charAt(0).toUpperCase() + x.falta.slice(1)}.` : '') : x.message === 'destino' ? t('No se encuentra ese destino. Prueba con el nombre de la ciudad.', 'I can’t find that place. Try the city name.') : t('No se ha podido obtener el tiempo de allí. Inténtalo de nuevo.', 'I can’t get the weather there right now. Try again shortly.'); }
    };
  }

  /* ---------- MI CÁPSULA (FUNCIONES 16; Gabriela, 03/11: «todo lo que falta incorporarlo ya»): eliges para qué y cuántas prendas, y la app elige de tu
     clóset las que más looks hacen entre sí, con el tiempo de ahora. Todos los looks salen del motor (fórmulas y vetos); se eligen las prendas a la
     manera golosa: cada vez, el look que más looks deja completos por prenda nueva. No se guarda: se rehace al abrirla. ---------- */
  function hacerCapsula(oc, N) {
    const r = Motor.looks({ prendas: activas(), tiempo: E.tiempo, plan: oc, perfil: E.perfil, n: 12, hoy: hoyISO(), pro: planDemo() === 'pro', colorEstacion: EST_COLOR[E.perfil?.colores?.est], depurar: true });
    const min = Motor.R.puntos?.umbrales?.mostrar_minimo ?? -1e9, vistos = new Set();
    const L = deVerdad(oc, (r.todos || []).filter(l => (l.casi || !l.veto.duros.length) && l.nota >= min).sort((a, b) => b.nota - a.nota || a.casi - b.casi).map(l => ({ ...Motor.aPropuesta(l), faltaCapa: !!l.casi })))
      .filter(x => { const k = x.ids.slice().sort().join(); return x.ids.length && !vistos.has(k) && vistos.add(k); }).slice(0, 160).map((x, i) => ({ x, ids: x.ids, i }));
    const C = new Set(), hechos = () => L.filter(l => l.ids.every(id => C.has(id)));
    while (C.size < N) {
      const ya = hechos().length; let mejor = null, nota = 0;
      for (const l of L) {
        const nuevos = l.ids.filter(id => !C.has(id)); if (!nuevos.length || C.size + nuevos.length > N) continue;
        const C2 = new Set([...C, ...nuevos]), g = L.filter(m => m.ids.every(id => C2.has(id))).length - ya, v = g / nuevos.length - l.i * .002;
        if (v > nota) { nota = v; mejor = nuevos; }
      }
      if (!mejor) break; mejor.forEach(id => C.add(id));
    }
    return { prendas: [...C].map(P).filter(Boolean), looks: hechos().map(l => l.x) };
  }
  function abrirCapsula() {
    let cap = $('at-capsula'); if (!cap) { cap = document.createElement('div'); cap.id = 'at-capsula'; cap.className = 'ay-capa at-vj at-cap'; cap.setAttribute('role', 'dialog'); cap.setAttribute('aria-modal', 'true'); cap.setAttribute('aria-label', t('Mi cápsula', 'My capsule')); document.body.append(cap); }
    const F = E.capF = E.capF || { oc: 'Diario', n: 10 }, { prendas, looks } = hacerCapsula(F.oc, F.n), ORD = ['Abrigo', 'Arriba', 'Vestidos', 'Abajo', 'Calzado', 'Bolsos', 'Accesorios'];
    prendas.sort((a, b) => ORD.indexOf(a.tipo) - ORD.indexOf(b.tipo));
    const [ancho] = caja(), TW = Math.floor((ancho - 40 - 12) / 2), TH = Math.round(TW * 1.25), PW = Math.floor((ancho - 40 - 16) / 3);
    const opc = (k, v, txt) => `<button class="${F[k] === v ? 'on' : ''}" data-cap${k}="${v}" aria-pressed="${F[k] === v}">${txt}${DOS}</button>`;
    cap.innerHTML = `<button class="x" aria-label="${t('Cerrar', 'Close')}"><svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5 5 19"/></svg></button><h1>${t('Mi cápsula', 'My capsule')}</h1>
      <p class="at-vj-sub">${t('Las prendas de tu clóset que más looks hacen entre sí, para el tiempo de ahora.', 'The pieces in your closet that make the most looks together, for the weather now.')}</p>
      <div class="at-fila at-vj-ops">${opc('oc', 'Diario', t('Diario', 'Everyday'))}${opc('oc', 'Oficina', t('Oficina', 'Office'))}${opc('oc', 'Noche', t('Noche', 'Night'))}</div>
      <div class="at-fila at-vj-ops">${[10, 15, 20].map(n => opc('n', n, t(`${n} prendas`, `${n} pieces`))).join('')}</div>
      ${looks.length ? `<p class="at-vj-datos at-cap-cuenta">${t(`${prendas.length} ${prendas.length === 1 ? 'prenda' : 'prendas'} · ${looks.length} ${looks.length === 1 ? 'look' : 'looks'}`, `${prendas.length} ${prendas.length === 1 ? 'piece' : 'pieces'} · ${looks.length} ${looks.length === 1 ? 'look' : 'looks'}`)}</p>
        ${prendas.length < F.n ? `<p class="at-vj-nota">${t(`Pediste ${F.n}; con tu ropa salen ${prendas.length}.`, `You asked for ${F.n}; your clothes make ${prendas.length}.`)}</p>` : ''}
        ${looks.some(x => x.faltaCapa) ? `<p class="at-vj-nota">${t('Con este tiempo, con tu abrigo encima.', 'In this weather, with your coat on top.')}</p>` : ''}
        <div class="at-cap-prendas">${prendas.map(p => `<button class="at-cap-p" style="width:${PW}px;height:${Math.round(PW * 1.25)}px" data-capficha="${esc(p.id)}" aria-label="${esc(p.nombre)}"><img src="${urlCat(p)}" alt="" loading="eager"></button>`).join('')}</div>
        <h2 class="at-vj-h2">${t('Los looks que salen', 'The looks it makes')}</h2>
        <div class="at-rej2 at-vj-dias">${looks.slice(0, 24).map((x, i) => `<figure class="at-t">${baldosa(psDe(x), TW, TH, ` data-caplook="${i}" aria-label="${esc(ocNombre(x.ocasion || F.oc))}"`)}</figure>`).join('')}</div>`
        : `<p class="at-vj-sub">${t('Con tu ropa aún no sale una cápsula para esto. Sube más prendas y vuelve.', 'Your clothes don’t make a capsule for this yet. Add more and come back.')}</p>`}`;
    cap.onclick = e => {
      const b = e.target.closest('.x,[data-capoc],[data-capn],[data-capficha],[data-caplook]'); if (!b) return;
      if (b.classList.contains('x')) return cap.remove();
      if (b.dataset.capoc) { F.oc = b.dataset.capoc; return abrirCapsula(); }
      if (b.dataset.capn) { F.n = +b.dataset.capn; return abrirCapsula(); }
      if (b.dataset.capficha) { atDejarCapa(cap); return abrirFicha(b.dataset.capficha); } // 11/12 (A1): la cápsula vuelve al volver
      if (b.dataset.caplook) { atDejarCapa(cap); return abrirIdea(looks[+b.dataset.caplook]); }
    };
  }

  const capaDe = (id, cls, nombre) => { let cap = $(id); if (!cap) { cap = document.createElement('div'); cap.id = id; cap.className = 'ay-capa at-vj ' + cls; cap.setAttribute('role', 'dialog'); cap.setAttribute('aria-modal', 'true'); document.body.append(cap); } cap.setAttribute('aria-label', nombre); return cap; };
  const X_CERRAR = `<svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5 5 19"/></svg>`;

  /* ---------- OTRA ESTACIÓN (reunión del 9/12, acta, apartado 6: «Simulador de estaciones: probarse y combinar la ropa de otra estación»; en la reunión:
     «en calendario… ¿Qué te pones en la que estás ahora? ¿Y a cuál quieres ir?»; Gabriela, panel, 11/12: «se podría poner temperaturas medias según el sitio
     donde viva»). En Looks › Calendario eliges otra estación y salen tus looks con el tiempo de esa época, de día (Diario y Oficina) y por la noche (Noche), con
     toda tu ropa, también la guardada y la que está para lavar; solo se deja fuera la de donar. Los looks salen del motor, en el móvil y sin IA; «Verlo puesto»
     cuenta como siempre. No se apunta nada como visto ni se guarda nada salvo lo que ella guarde con el corazón. Mientras no estén las medias de Copernicus de
     cada ciudad (ERA5, ruta /api/clima del servidor, cuenta pendiente), temperaturas típicas de cada estación según el hemisferio. Hasta el sí de las socias, solo
     lo ven ellas (socia() de app.js) ---------- */
  const ESTACIONES = [['primavera', 'Primavera', 'Spring'], ['verano', 'Verano', 'Summer'], ['otono', 'Otoño', 'Autumn'], ['invierno', 'Invierno', 'Winter']];
  // [de día, por la tarde; por la noche, de 21:00 a medianoche], en grados: zona templada del hemisferio norte o del sur (la estación se da la vuelta)
  const EST_TIPICA = { primavera: [19, 13], verano: [30, 22], otono: [21, 15], invierno: [12, 6] };
  const simEstaciones = () => true; // 15/12 (cambio 1, sí de Gabriela): para todas
  const latSim = () => E.tiempo?.lat ?? E.perfil?.lat ?? null;
  const estacionDe = (d = new Date(), lat = latSim()) => { const m = (d.getMonth() + (lat != null && lat < 0 ? 6 : 0)) % 12; return m === 11 || m <= 1 ? 'invierno' : m <= 4 ? 'primavera' : m <= 7 ? 'verano' : 'otono'; };
  const estNom = k => { const x = ESTACIONES.find(e => e[0] === k); return x ? x[en() ? 2 : 1] : k; };
  // 22/12 (sí de las dos: Gabriela, panel, 21/12 «1. si lcima real»; Sheila, grupo 4588): las medias de 1996–2025 de su zona (ERA5 de Copernicus, /api/clima del
  // servidor, celda de 1°: se manda la zona redondeada a un grado y el servidor no la guarda); en el móvil se guardan las de las últimas 12 zonas (tc_clima).
  // Sin red, sin sesión o sin el fichero: la típica, como antes. dia = las 15:00 solares; noche = las 05:00 (la mínima)
  const CLIMA = {}, celdaClima = (lat, lon) => Math.round(lat) + ',' + Math.round(lon);
  const climaGuardado = k => { if (CLIMA[k]) return CLIMA[k]; try { const v = JSON.parse(localStorage.getItem('tc_clima') || '{}')[k]; if (Array.isArray(v?.dia) && v.dia.length === 12) return (CLIMA[k] = v); } catch (e) { } return null; };
  async function climaZona(lat, lon) {
    if (lat == null || lon == null || !isFinite(lat) || !isFinite(lon)) return null; const k = celdaClima(lat, lon), ya = climaGuardado(k); if (ya) return ya;
    try { const r = await api(`/api/clima?lat=${Math.round(lat)}&lon=${Math.round(lon)}`, { tiempo: 6000 }); if (!r.ok) return null;
      const j = await r.json(); if (!Array.isArray(j.dia) || j.dia.length !== 12 || !Array.isArray(j.noche) || j.noche.length !== 12) return null;
      const v = { dia: j.dia, noche: j.noche, lluvia: Array.isArray(j.lluvia) ? j.lluvia : [] }; CLIMA[k] = v;
      try { const g = JSON.parse(localStorage.getItem('tc_clima') || '{}'); delete g[k]; g[k] = v; const ks = Object.keys(g); while (ks.length > 12) delete g[ks.shift()]; localStorage.setItem('tc_clima', JSON.stringify(g)); } catch (e) { }
      return v; } catch (e) { return null; } }
  const MESES_EST = { invierno: [11, 0, 1], primavera: [2, 3, 4], verano: [5, 6, 7], otono: [8, 9, 10] };
  const lonSim = () => E.tiempo?.lon ?? E.perfil?.lon ?? null;
  const climaEstacion = k => { const lat = latSim(), lon = lonSim(), c = lat != null && lon != null ? climaGuardado(celdaClima(lat, lon)) : null;
    if (c) { const ms = (MESES_EST[k] || MESES_EST.verano).map(m => (m + (lat < 0 ? 6 : 0)) % 12), med = a => { const v = ms.map(m => a[m]).filter(x => typeof x === 'number'); return v.length ? Math.round(v.reduce((s, x) => s + x, 0) / v.length) : null; };
      const dia = med(c.dia), noche = med(c.noche); if (dia != null && noche != null) return { dia, noche, fuente: 'ciudad', ciudad: E.tiempo?.nombre || '' }; }
    const [dia, noche] = EST_TIPICA[k] || EST_TIPICA.verano; return { dia, noche, fuente: 'tipica' }; };
  const tiempoSim = (k, noche) => { const c = climaEstacion(k), w0 = E.tiempo || {}, t0 = noche ? c.noche : c.dia;
    return { t: t0, sens: t0, max: c.dia, min: c.noche - 4, lluvia: 0, lluviaH: null, viento: 10, hum: 55, uv: k === 'verano' ? 8 : k === 'invierno' ? 2 : 5, clave: 'sol', txt: '', nombre: w0.nombre, lat: w0.lat, lon: w0.lon, zona: w0.zona, off: w0.off, dia: null }; };
  const filaEstaciones = () => { const k0 = estacionDe(), ahora = estNom(k0).toLowerCase();
    return `<div class="at-est-sim" role="group" aria-label="${t('Otra estación', 'Another season')}"><p class="at-para">${t(`Ahora es ${ahora}. Tus looks en:`, `It’s ${ahora} now. Your looks in:`)}</p><div class="at-fila at-vj-ops">${ESTACIONES.filter(e => e[0] !== k0).map(([k]) => `<button data-estsim="${k}">${estNom(k)}${DOS}</button>`).join('')}</div></div>`; };
  function looksEstacion(k, oc) {
    const noche = oc === 'Noche', g = E.perfil?.gustos, pr = verPrendas().filter(p => p.estado !== 'donar');
    const r = Motor.looks({ prendas: pr, tiempo: tiempoSim(k, noche), plan: oc, perfil: E.perfil, n: 12, hoy: hoyISO(), hora: noche ? 21 : oc === 'Oficina' ? 9 : 13, excluir: g?.fuera || [], pro: planDemo() === 'pro', colorEstacion: EST_COLOR[E.perfil?.colores?.est], complementos: true });
    return deVerdad(oc, (r.looks.length ? r.looks : r.casi || []).map(Motor.aPropuesta));
  }
  function abrirEstacion(k) {
    const S = E.estSim = { k: k || E.estSim?.k || 'verano', oc: E.estSim?.oc || 'Diario' }, cap = capaDe('at-estacion', 'at-cap at-est', t('Otra estación', 'Another season')), y = cap.scrollTop;
    const c = climaEstacion(S.k), guardada = verPrendas().some(p => p.estado === 'guardada');
    const opc = (a, v, txt) => `<button class="${S[a] === v ? 'on' : ''}" data-est${a}="${v}" aria-pressed="${S[a] === v}">${txt}${DOS}</button>`;
    cap.innerHTML = `<button class="x" aria-label="${t('Cerrar', 'Close')}">${X_CERRAR}</button><h1>${t(`Tus looks en ${estNom(S.k).toLowerCase()}`, `Your looks in ${estNom(S.k).toLowerCase()}`)}</h1>
      <p class="at-vj-sub">${t(`De día, unos ${c.dia}°; por la noche, unos ${c.noche}°.`, `By day, about ${c.dia}°; at night, about ${c.noche}°.`)}</p>
      <p class="at-vj-nota">${c.fuente === 'ciudad' ? (c.ciudad ? t(`Media de 1996 a 2025 en ${esc(c.ciudad)} (Copernicus).`, `1996–2025 average in ${esc(c.ciudad)} (Copernicus).`) : t('Media de 1996 a 2025 en tu zona (Copernicus).', '1996–2025 average in your area (Copernicus).')) : t('Temperaturas típicas de la estación.', 'Typical temperatures for the season.')}${guardada ? ' ' + t('Cuenta también tu ropa guardada.', 'Your stored clothes count too.') : ''}</p>
      <div class="at-fila at-vj-ops" role="group" aria-label="${t('Estación', 'Season')}">${ESTACIONES.map(([v]) => opc('k', v, estNom(v))).join('')}</div>
      <div class="at-fila at-vj-ops" role="group" aria-label="${t('Ocasión', 'Occasion')}">${['Diario', 'Oficina', 'Noche'].map(o => opc('oc', o, ocNombre(o))).join('')}</div>
      <div class="at-est-crear"><button type="button" data-estcrear>${I.mas}<span>${t('Crear un look', 'Create a look')}</span></button></div>
      <div class="at-est-looks tc-velo" aria-busy="true">${cargaIco('tc-carga-c')}</div>`;
    cap.scrollTop = y;
    if (c.fuente !== 'ciudad' && latSim() != null && lonSim() != null && !E.estClimaPedido) { E.estClimaPedido = true;
      climaZona(latSim(), lonSim()).then(v => { E.estClimaPedido = false; if (v && cap.isConnected && E.estSim === S && climaEstacion(S.k).fuente === 'ciudad') abrirEstacion(S.k); }); }
    const zona = cap.querySelector('.at-est-looks'), turno = E.estTurno = (E.estTurno || 0) + 1;
    setTimeout(() => { if (turno !== E.estTurno || !cap.isConnected) return; let L = []; try { L = looksEstacion(S.k, S.oc); } catch (e) { L = []; } E.estLooks = L;
      const [ancho] = caja(), TW = Math.floor((ancho - 40 - 12) / 2), TH = Math.round(TW * 1.25);
      zona.classList.remove('tc-velo'); zona.removeAttribute('aria-busy');
      zona.innerHTML = L.length ? `<div class="at-rej2 at-vj-dias">${L.map((x, i) => `<figure class="at-t">${baldosa(psDe(x), TW, TH, ` data-estlook="${i}" aria-label="${esc(ocNombre(x.ocasion || S.oc))}"`)}</figure>`).join('')}</div>`
        : `<p class="at-vj-sub">${t('Con tu ropa aún no sale un look para este tiempo.', 'Your clothes don’t make a look for this weather yet.')}</p>`; }, 30);
    cap.onclick = e => {
      const b = e.target.closest('.x,[data-estk],[data-estoc],[data-estlook],[data-estcrear]'); if (!b) return;
      if (b.classList.contains('x')) return cap.remove();
      // 16/12 (Gabriela: «que en las estaciones esté la opción de crear look»): «Crear un look» para esta estación y esta ocasión (prepararNuevoLook, abajo)
      if (b.dataset.estcrear != null) { E.nlEstacion = { k: S.k, oc: S.oc }; atDejarCapa(cap); return ir('nuevo-look'); }
      if (b.dataset.estk || b.dataset.estoc) { if (b.dataset.estk) S.k = b.dataset.estk; else S.oc = b.dataset.estoc; abrirEstacion(S.k); return cap.querySelector(`[data-est${b.dataset.estk ? 'k' : 'oc'}="${b.dataset.estk || b.dataset.estoc}"]`)?.focus({ preventScroll: true }); }
      const x = E.estLooks?.[+b.dataset.estlook]; if (!x) return; atDejarCapa(cap); abrirIdea({ ...x, sim: S.k });
    };
  }
  document.addEventListener('click', e => { const b = e.target.closest('[data-estsim]'); if (b) abrirEstacion(b.dataset.estsim); });
  // el look sin botón (cuando no se puede abrir: la prenda aún no es tuya)
  const baldosaFija = (ps, W, H, lbl) => `<div class="at-bal" role="img" aria-label="${esc(lbl)}" style="width:${W}px;height:${H}px">${figura(ps, W - 2 * Math.round(W * .17), H - 2 * Math.round(H * .12))}</div>`;
  // 08/11 (estudio de diseño, cambio 2): se elige como en el Clóset: la fila de tipos de prenda arriba y una sola rejilla de 3 a todo el ancho (antes, una
  // rejilla por tipo con media pantalla vacía cuando había una o dos prendas). La fila solo enseña u oculta las celdas: no se vuelve a pintar nada
  const rejillaPrendas = (ps, attr, sel) => { const cats = ['Todo', ...CATS_ORDEN.filter(c => ps.some(p => catDe(p) === c))];
    return `<div class="at-elegir">${cats.length > 2 ? `<nav class="at-fila at-cats" aria-label="${t('Tipo de prenda', 'Garment type')}">${cats.map((c, i) => `<button class="${i ? '' : 'on'}" data-elcat="${c}" aria-pressed="${!i}">${catTxt(c)}${DOS}</button>`).join('')}</nav>` : ''}
      <div class="at-con-rej">${ps.map(p => `<button class="at-cel${conCat(p) ? '' : ' sin-cat'}${p.id === sel ? ' on' : ''}" ${attr}="${p.id}" data-cat="${esc(catDe(p))}" aria-label="${esc(p.nombre)}"${p.id === sel ? ' aria-current="true"' : ''}><img src="${urlCat(p)}" alt=""></button>`).join('')}</div></div>`; };
  document.addEventListener('click', e => { const b = e.target.closest('[data-elcat]'); if (!b) return; const caja = b.closest('.at-elegir'), c = b.dataset.elcat;
    caja.querySelectorAll('[data-elcat]').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); });
    caja.querySelectorAll('.at-con-rej .at-cel').forEach(x => { x.hidden = c !== 'Todo' && x.dataset.cat !== c; }); });

  /* ---------- CON UNA PRENDA, en Looks → Ideas (08/11, Gabriela: «que selecciones una pieza que sí o sí quieras usar, por ejemplo un jean, y que la app te
     proponga outfits en función del estilo que quieres»): eliges la prenda y, si quieres, un estilo; salen hasta seis looks con ella. Desde el 13/11 solo aquí
     (Gabriela: «debería estar en Looks → Ideas por lógica»); en Hoy ya no está ---------- */
  /* 17/11 (Sheila, 2599): si con su ropa no sale ningún look con la prenda elegida, una línea con la pieza que lo completaría (Motor.faltaCon), como D8 en
     «Inspírate en…» (Gabriela: «que te sugiera qué necesitas, pero corto y profesional»); sin enlaces de compra */
  const PIEZA_FALTA = { malla: ['unas mallas', 'leggings'], jogger: ['un pantalón jogger', 'joggers'], camiseta_tecnica: ['una camiseta técnica', 'a sports top'], top_deportivo: ['un top deportivo', 'a sports bra'],
    shorts: ['unos shorts', 'shorts'], falda_deportiva: ['una falda deportiva', 'a sports skirt'], pantalon_cargo: ['un pantalón cargo', 'cargo trousers'], chino: ['un chino', 'chinos'], pantalon_recto: ['un pantalón recto', 'straight trousers'],
    camisa: ['una camisa', 'a shirt'], blusa: ['una blusa', 'a blouse'], gabardina: ['una gabardina', 'a trench coat'], chubasquero: ['un chubasquero', 'a rain jacket'], parka: ['una parka', 'a parka'], plumifero: ['un plumífero', 'a puffer jacket'],
    bailarinas: ['unas bailarinas', 'ballet flats'], sandalias_planas: ['unas sandalias planas', 'flat sandals'], sandalias_tacon: ['unas sandalias de tacón', 'heeled sandals'], tacones: ['unos zapatos de tacón', 'heels'], mocasines: ['unos mocasines', 'loafers'],
    botas_altas: ['unas botas altas', 'knee-high boots'], zapato_cordones: ['unos zapatos de cordones', 'lace-up shoes'], zapato_cerrado: ['unos zapatos cerrados', 'closed shoes'] };
  const conArticulo = id => { const x = PIEZA_FALTA[id] || PIEZA_ARQ[id]; if (x) return x[en() ? 1 : 0]; const nom = Motor.nombreTipo(id);
    return en() ? id.replace(/_/g, ' ') : (/as$/.test(nom.split(' ')[0]) ? 'unas ' : /[oe]s$/.test(nom.split(' ')[0]) ? 'unos ' : /a$/.test(nom.split(' ')[0]) ? 'una ' : 'un ') + nom; };
  function faltaConPrenda(p) {
    let ts = []; try { ts = Motor.faltaCon({ prenda: p, prendas: activas(), perfil: E.perfil }); } catch (x) { ts = []; }
    const sin = t('Con tu ropa aún no sale un look con esta prenda.', 'Your clothes don’t make a look with this garment yet.'); if (!ts.length) return sin;
    const ns = ts.map(conArticulo), plural = ns.length > 1 || /^(unos|unas) /.test(ns[0]);
    return t(`Con tu ropa aún no sale un look con esta prenda; ${plural ? 'lo completarían' : 'lo completaría'} ${ns.join(' y ')}.`, `Your clothes don’t make a look with this garment yet; ${ns.join(' and ')} would complete it.`);
  }
  function abrirConPrenda() {
    const cap = capaDe('at-conprenda', 'at-cp', t('Con una prenda', 'With one garment')), S = E.conP = E.conP || { id: null, oc: '' };
    const X = `<button class="x" aria-label="${t('Cerrar', 'Close')}">${X_CERRAR}</button>`;
    let p = S.id ? P(S.id) : null; if (p && !limpias().includes(p)) p = null;
    if (!p || S.cambiar) {
      const ps = limpias().filter(q => urlCat(q) && !sinFoto(q));
      cap.innerHTML = `${p ? `<button class="x" aria-label="${t('Volver', 'Back')}">${I.iz}</button>` : X}<h1>${t('Con una prenda', 'With one garment')}</h1>
        <p class="at-vj-sub">${t('Elige la prenda que quieres llevar y verás looks con ella.', 'Pick the one you want to wear no matter what and I’ll suggest looks with it.')}</p>
        ${ps.length ? rejillaPrendas(ps, 'data-cpp', p?.id) : `<p class="at-vj-sub">${t('Sube tu ropa y aquí podrás elegir.', 'Add your clothes and you’ll be able to pick here.')}</p>`}`;
      deslizable(cap.querySelector('.at-elegir .at-cats'));
    } else {
      // 11/12 (Gabriela, panel: «debería hacer con las ocasiones»): se elige la ocasión (las que le van a la prenda, con «La uso para») y salen sus looks por planes
      const ocsP = ['Diario', 'Oficina', 'Noche', 'Evento', 'Deporte'].filter(o => Motor.ocasionesDe(p).includes(o)); if (!ocsP.length) ocsP.push('Diario');
      if (!ocsP.includes(S.oc)) S.oc = ocsP[0];
      const looks = looksConPrenda(p, S.oc, null, true), nomPlan = x => { const sb = x.sub && Motor.subocasiones(x.ocasion).find(y => y.id === x.sub); return sb ? t(sb.nombre, sb.en) : ocNombre(x.ocasion); };
      const otroDia = looks.length && looks.every(x => x.conT != null), capa = looks.length && looks.every(x => x.faltaCapa) ? looks[0].capaFalta || 'abrigo' : '';
      const [ancho] = caja(), TW = Math.floor((ancho - 40 - 12) / 2), TH = Math.round(TW * 1.25), L = e => e.n[en() ? 1 : 0];
      const chip = (k, txt) => `<button class="${S.oc === k ? 'on' : ''}" data-cpoc="${k}" aria-pressed="${S.oc === k}">${txt}${DOS}</button>`;
      E.cpLooks = looks;
      cap.innerHTML = `${X}<h1>${t('Con una prenda', 'With one garment')}</h1>
        <div class="at-cp-elegida"><img src="${urlCat(p)}" alt=""><span class="at-cp-n">${esc(p.nombre)}</span>${icoAcc('data-cpcambiar', I.girar, t('Cambiar la prenda', 'Change the garment'))}</div>
        <p class="at-cp-et" id="at-cp-et">${t('Para qué ocasión', 'For which occasion')}</p>
        <nav class="at-fila at-cp-est" aria-labelledby="at-cp-et">${ocsP.map(o => chip(o, ocNombre(o))).join('')}</nav>
        ${otroDia ? `<p class="at-vj-nota at-cp-aviso">${t(`Con el tiempo de hoy no le va. Así la llevarías un día de unos ${looks[0].conT}°.`, `It doesn’t suit today’s weather. This is how you’d wear it on a day of about ${looks[0].conT}°.`)}</p>` : ''}
        ${capa ? `<p class="at-vj-nota at-cp-aviso">${t(`Para completarlos, con tu ${capa} encima. Si aún no está en tu clóset, ${/a$/.test(capa) ? 'súbela' : 'súbelo'}.`, `To complete them, wear your ${capa} on top. If it isn’t in your closet yet, add it.`)}</p>` : ''}
        ${looks.length ? `<div class="at-rej2 at-vj-dias">${looks.map((x, i) => `<figure class="at-t">${baldosa(psDe(x), TW, TH, ` data-cplook="${i}" aria-label="${esc(nomPlan(x))}"`)}<figcaption>${esc(nomPlan(x))}${x.conT != null && !otroDia ? ` · ${t(`para un día de ${x.conT}°`, `for a ${x.conT}° day`)}` : ''}</figcaption></figure>`).join('')}</div>`
          : `<p class="at-vj-sub">${ocsP.length > 1 ? t(`Con tu ropa aún no sale un look de ${ocNombre(S.oc).toLowerCase()} con esta prenda. Prueba otra ocasión.`, `Your clothes don’t make a ${ocNombre(S.oc).toLowerCase()} look with this garment yet. Try another occasion.`) : faltaConPrenda(p)}</p>`}`;
      deslizable(cap.querySelector('.at-cp-est'));
      const on = cap.querySelector('.at-cp-est .on'); if (on && S.oc !== ocsP[0]) requestAnimationFrame(() => on.scrollIntoView({ block: 'nearest', inline: 'center' }));
    }
    cap.onclick = e => {
      const b = e.target.closest('.x,[data-cpp],[data-cpcambiar],[data-cpoc],[data-cplook]'); if (!b) return;
      if (b.classList.contains('x')) { if (S.cambiar && p) { S.cambiar = false; return abrirConPrenda(); } return cap.remove(); }
      if (b.dataset.cpp) { S.id = b.dataset.cpp; S.cambiar = false; cap.scrollTop = 0; return abrirConPrenda(); }
      if (b.dataset.cpcambiar != null) { S.cambiar = true; cap.scrollTop = 0; return abrirConPrenda(); }
      if (b.dataset.cpoc != null) { S.oc = b.dataset.cpoc; return abrirConPrenda(); }
      if (b.dataset.cplook) { const x = E.cpLooks[+b.dataset.cplook]; atDejarCapa(cap); return abrirIdea(x); } // 11/12 (A1)
    };
  }

  /* ---------- 18/12 (Gabriela, panel: probador). PROBADOR, en Looks → Ideas (Gabriela, panel: «abre algo que sea como probador virtual donde puedas probarte
     cualquier cosa»). Te pruebas en tu avatar prendas tuyas y de fuera (la foto de una tienda, una captura, la de una amiga), solas o con tu ropa completando
     el look. La de fuera se lee como en «Antes de comprar» (procesarPrenda y prendaCompra) y no entra en el clóset: solo con «Añadirla a mi clóset», que
     pregunta antes y la lleva a Subir como cualquier prenda nueva. «Probármelo» es el «Verlo puesto» de siempre (verPuesto → puestoEnMi → /api/avatar?que=puesto):
     la de fuera va como una prenda más del look, con su foto; solo eso gasta, y solo al tocarlo. Lo incompatible se bloquea con la regla de «Crear un look»
     (nlMotivo). Completar es el motor, en el móvil y sin IA: de cada categoría elegida solo entran las elegidas, como en «Con una prenda». Hasta 6 prendas,
     las que caben en un «Verlo puesto» ---------- */
  const PV_MAX = 6;
  I.probador = svg('<path d="M3 4.5h18M5 4.5v15h3.6c-1.1-5-1.1-10 0-15M6.9 4.5v15"/><rect x="12.5" y="7" width="7" height="11.5" rx="3.5"/><path d="M16 18.5v2.5M14 21h4"/>');
  const pvS = () => E.probador = E.probador || { fijas: [], fuera: new Map(), its: new Map(), modo: 'completar', idx: 0, looks: null, vista: '', de: null, error: '', leyendo: null, guardado: null };
  const pvP = id => E.probador?.fuera?.get(id) || P(id); // las de fuera no están en E.prendas
  const pvFijas = S => S.fijas.filter(id => S.fuera.has(id) || activas().some(p => p.id === id));
  const pvCompleto = ps => { const h = ps.map(nlHueco); return h.includes('calzado') && (h.includes('vestido') || h.includes('mono') || (h.includes('arriba') && h.includes('abajo'))); };
  const pvUrls = new WeakMap(), pvUrl = b => { if (!(b instanceof Blob)) return ''; if (!pvUrls.has(b)) pvUrls.set(b, URL.createObjectURL(b)); return pvUrls.get(b); };
  const pvFoto = S => ({ fijas: [...S.fijas], fuera: new Map(S.fuera), its: new Map(S.its), idx: S.idx, modo: S.modo });
  const pvCambio = S => { S.looks = null; S.idx = 0; S.guardado = null; };
  const pvVolverA = (S, f) => { Object.assign(S, f); S.looks = null; S.guardado = null; };
  const pvMax = () => t('Como mucho 6 prendas a la vez.', 'Up to 6 garments at a time.');
  // las ocasiones: la elegida en Ideas (o en Hoy) si les va a todas, y después las que comparten las elegidas
  const pvOcs = ps => { const o0 = [E.ideaOc, E.plan].find(o => OCASIONES.includes(o) && o !== 'Viaje') || 'Diario', sets = ps.map(p => new Set(Motor.ocasionesDe(p)));
    const comun = OCASIONES.filter(o => o !== 'Viaje' && sets.every(s => s.has(o))); return comun.includes(o0) ? [o0, ...comun.filter(o => o !== o0)] : comun.length ? comun : [o0]; };
  // los looks del motor que llevan todas las elegidas (las de fuera también, como en «Antes de comprar»); con el tiempo de hoy y, si no les va, con el de su estación
  function pvLooks(S) {
    const fij = pvFijas(S).map(pvP).filter(Boolean); if (!fij.length) return [];
    const fs = fij.map(p => Motor.ficha(p)), cats = new Set(fs.map(f => f.cat)), ids = fij.map(p => p.id);
    const pool = [...fij, ...limpias().filter(x => !ids.includes(x.id) && !esBano(x) && !cats.has(Motor.ficha(x).cat))];
    const w = E.tiempo?.t != null ? E.tiempo : { t: 18, max: 21, min: 12 }, tmin = Math.max(5, ...fs.map(f => f.tmin ?? 5)), tmax = Math.min(28, ...fs.map(f => f.tmax ?? 28)), m = Math.round((tmin + tmax) / 2);
    const tiempos = [w, ...(tmin <= tmax && Math.abs(m - w.t) >= 4 ? [{ t: m, max: m + 3, min: m - 6 }] : [])];
    const min = Motor.R.puntos.umbrales.pasable, g = E.perfil?.gustos, comp = fs.some(f => ['bolso', 'accesorio'].includes(f.cat)), out = [], vistos = new Set();
    const buscar = casi => { for (const tiempo of tiempos) { if (out.length >= 3) break;
      for (const plan of pvOcs(fij)) { if (out.length >= 12) break; let r = null;
        try { r = Motor.looks({ prendas: pool, tiempo, plan, perfil: E.perfil, n: 8, hoy: hoyISO(), ...(plan === 'Noche' ? { hora: 20 } : {}), excluir: g?.fuera || [], pro: planDemo() === 'pro', colorEstacion: EST_COLOR[E.perfil?.colores?.est], depurar: true, complementos: comp }); } catch (e) { continue; }
        const ls = (r.todos || []).filter(l => (casi ? l.casi : !l.veto.duros.length && !l.casi) && l.nota >= min).sort((a, b) => b.nota - a.nota);
        for (const l of ls) { if (out.length >= 12) break; const k = Motor.claveLook(l), ks = k.split(','); if (vistos.has(k) || !ids.every(id => ks.includes(id))) continue;
          const x = Motor.aPropuesta(casi ? { ...l, faltaCapa: true } : l), kx = [...x.ids].sort().join(); if (vistos.has(kx)) continue;
          if (plan === 'Deporte' && !x.ids.some(id => { const q = pvP(id); return q && esDeporte(q); })) continue; // como deVerdad, con las de fuera
          vistos.add(k); vistos.add(kx); out.push({ ...x, ocasion: plan, conT: tiempo === w ? null : tiempo.t }); } } } };
    buscar(false); if (!out.length) buscar(true);
    return out;
  }
  // lo que añade la app, sin pasar de 6 con las elegidas: primero lo que más se ve (el orden de «Verlo puesto»)
  const pvExtras = (x, psF) => { const ids = psF.map(p => p.id), io = p => { const i = ORDEN_PUESTO.indexOf(p.tipo); return i < 0 ? 99 : i; };
    return x.ids.filter(id => !ids.includes(id)).map(P).filter(p => p && !p.muestra).sort((a, b) => io(a) - io(b)).slice(0, Math.max(0, PV_MAX - psF.length)); };
  // para meter una de fuera que no cabe con lo elegido: qué habría que quitar (una prenda y, si no basta, dos)
  const pvQueQuitar = (p, S) => { const f = S.fijas;
    for (const a of f) if (!nlMotivo(p, f.filter(x => x !== a), pvP)) return [a];
    for (let i = 0; i < f.length; i++) for (let j = i + 1; j < f.length; j++) if (!nlMotivo(p, f.filter(x => x !== f[i] && x !== f[j]), pvP)) return [f[i], f[j]];
    return null; };
  async function pvMeterFuera(S, p, it) {
    const poner = () => { S.fuera.set(p.id, p); if (it) S.its.set(p.id, it); S.fijas.push(p.id); pvCambio(S); };
    const m = nlMotivo(p, S.fijas, pvP); if (!m) { poner(); return true; }
    const quitar = pvQueQuitar(p, S); if (!quitar) { S.error = m; return false; }
    const noms = quitar.map(id => pvP(id)?.nombre).filter(Boolean).join(t(' y ', ' and '));
    if (!await confirmar(t(`¿Probártela en lugar de ${noms}?`, `Try it on instead of ${noms}?`), m, t('Cambiar', 'Swap'))) return false;
    const f = pvFoto(S); S.fijas = S.fijas.filter(id => !quitar.includes(id)); quitar.forEach(id => { S.fuera.delete(id); S.its.delete(id); }); poner();
    toast(t('Cambiada', 'Swapped'), [t('Deshacer', 'Undo'), () => { pvVolverA(S, f); if ($('at-probador')) abrirProbador(); }]);
    return true;
  }
  const pvCerrar = cap => { const S = E.probador; cap.remove(); if (S?.de === 'compra' && E.compra) { S.de = null; abrirCompra(); } };
  // sin avatar o sin su permiso: a la tarjeta del avatar de Yo, el paso de siempre
  const pvIrAvatar = cap => { cap.remove(); avatarAbierto = true; ir('yo'); requestAnimationFrame(() => document.querySelector('.av-tarjeta')?.scrollIntoView({ block: 'center' })); };
  function abrirProbador(o = {}) {
    const S = pvS(); if ('de' in o) { S.de = o.de; S.vista = ''; S.error = ''; }
    const cap = capaDe('at-probador', 'at-pv', t('Probador', 'Fitting room')), y = o.arriba ? 0 : cap.scrollTop;
    const X = S.de === 'compra' && E.compra ? `<button class="x" aria-label="${t('Volver', 'Back')}">${I.iz}</button>` : `<button class="x" aria-label="${t('Cerrar', 'Close')}">${X_CERRAR}</button>`, h1 = `<h1>${t('Probador', 'Fitting room')}</h1>`;
    const lema = `<p class="at-vj-sub">${t('Pruébate en tu avatar ropa tuya o de cualquier tienda.', 'Try on your own clothes, or any shop’s, on your avatar.')}</p>`;
    if (planDemo() !== 'pro') { cap.innerHTML = `${X}${h1}${lema}<p class="at-vj-sub"><span class="dg-pro">Pro</span></p>`; cap.onclick = e => { if (e.target.closest('.x')) pvCerrar(cap); }; return; }
    if (S.vista === 'anadir') return pvAnadir(cap, S, o.arriba);
    S.fijas = pvFijas(S);
    const psF = S.fijas.map(pvP), completar = psF.length && !pvCompleto(psF) && S.modo === 'completar', calcular = completar && !S.looks;
    const x = completar && S.looks?.length ? S.looks[S.idx % S.looks.length] : null, extras = x ? pvExtras(x, psF) : [], ps = [...psF, ...extras];
    const [ancho, alto] = caja(), W = ancho - 40, av = tieneAvatar(), kf = av ? puestoFijo() : '', avB = av ? (kf ? E.puestos[kf] : E.perfil.avatar) : null;
    const H = avB || ps.length ? Math.max(260, Math.min(Math.round(alto * .46), 460)) : 150;
    const fig = avB ? `<div class="at-look at-pv-av" style="width:${W}px;height:${H}px"><img src="${pvUrl(avB)}" alt="${t('Tu avatar', 'Your avatar')}"></div>`
      : ps.length ? figura(ps, W, H) : `<div class="at-look at-pv-av at-pv-vacio" style="width:${W}px;height:${H}px">${IC_PUESTO}</div>`;
    const acc = !av ? `<p class="at-vj-nota">${E.perfil?.avatar instanceof Blob ? t('Para verte la ropa puesta, activa el permiso de tu avatar.', 'To see clothes on you, turn on your avatar permission.') : t('Para verte la ropa puesta, primero crea tu avatar.', 'To see clothes on you, first create your avatar.')}</p><button class="at-btn at-btn-2" data-pvavatar>${t('Ir a tu avatar', 'Go to your avatar')}</button>`
      : ps.length ? `<button class="at-btn" data-pvprobar aria-pressed="false">${t('Probármelo', 'Try it on')}</button>` : '';
    const ficha = (p, app) => { const nom = esc(p.nombre || ''), fuera = S.fuera.has(p.id);
      return `<li class="at-pv-p${app ? ' at-pv-app' : ''}"><span class="at-pv-f${conCat(p) ? '' : ' sin-cat'}"><img src="${urlCat(p)}" alt=""></span><span class="at-pv-n">${nom}</span>${fuera ? `<span class="at-pv-de">${t('De fuera', 'Not in your closet')}</span>` : ''}${app ? '' : `<button class="at-pv-menos" data-pvquitar="${esc(p.id)}" aria-label="${t(`Quitar ${nom}`, `Remove ${nom}`)}" title="${t('Quitar', 'Remove')}"><span>${I.menos}</span></button>`}</li>`; };
    const mas = S.fijas.length < PV_MAX ? `<li class="at-pv-p at-pv-mas"><button data-pvanadir><span class="at-pv-f">${I.mas}</span><span class="at-pv-n">${t('Añadir una prenda', 'Add a garment')}</span></button></li>` : '';
    const modo = psF.length && !pvCompleto(psF) ? `<div class="at-fila at-vj-ops at-pv-modo" role="group" aria-label="${t('Cómo probártelo', 'How to try it on')}">${[['completar', t('Completar con mi ropa', 'Complete with my clothes')], ['solo', t('Solo esto', 'Just this')]].map(([k, n]) => `<button class="${S.modo === k ? 'on' : ''}" data-pvmodo="${k}" aria-pressed="${S.modo === k}">${n}${DOS}</button>`).join('')}</div>` : '';
    const app = !completar ? '' : calcular ? `<div class="at-pv-cargando tc-velo" aria-busy="true">${cargaIco('tc-carga-c')}</div>`
      : !x ? `<p class="at-vj-nota at-pv-nada">${t('Con tu ropa aún no se completa este look.', 'Your clothes don’t complete this look yet.')}</p>`
      : `${extras.length ? `<p class="at-pv-et" id="at-pv-app">${t(`Lo añade la app · ${ocNombre(x.ocasion)}`, `Added by the app · ${ocNombre(x.ocasion)}`)}</p><ul class="at-pv-tira at-pv-tira-app" aria-labelledby="at-pv-app">${extras.map(p => ficha(p, true)).join('')}</ul>` : ''}
        ${x.conT != null ? `<p class="at-vj-nota">${t(`Con el tiempo de hoy no les va: así, un día de unos ${x.conT}°.`, `Not for today’s weather: like this on a day of about ${x.conT}°.`)}</p>` : ''}
        ${S.looks.length > 1 ? `<p class="at-pv-otrap"><button type="button" class="at-enlace" data-pvotra>${t('Otra combinación', 'Another combination')}</button></p>` : ''}`;
    const nFuera = S.fijas.filter(id => S.fuera.has(id)).length, kLook = ps.map(p => p.id).sort().join(), hecho = S.guardado === kLook;
    const pie = !ps.length ? '' : nFuera ? `<button class="at-btn at-btn-2" data-pvalcloset>${nFuera > 1 ? t('Añadirlas a mi clóset', 'Add them to my closet') : t('Añadirla a mi clóset', 'Add it to my closet')}</button><p class="at-cm-pie">${t('Lo de fuera no entra en tu clóset si no lo añades.', 'Items from outside stay out of your closet unless you add them.')}</p>`
      : ps.length >= 2 ? `<button class="at-btn at-btn-2${hecho ? ' hecho' : ''}" data-pvguardar${hecho ? ' disabled' : ''}>${hecho ? t('Guardado en Mis looks', 'Saved in My looks') : t('Guardar el look', 'Save the look')}</button>` : '';
    cap.innerHTML = `${X}${h1}${psF.length ? '' : lema}
      <div class="at-pv-zona" style="height:${H}px">${fig}</div>
      <div class="at-pv-acc">${acc}</div>
      ${psF.length ? `<p class="at-pv-et" id="at-pv-tuyas">${t('Lo que te pruebas', 'What you’re trying on')}</p><ul class="at-pv-tira" aria-labelledby="at-pv-tuyas">${psF.map(p => ficha(p)).join('')}${mas}</ul>${S.fijas.length >= PV_MAX ? `<p class="at-vj-nota at-pv-tope">${pvMax()}</p>` : ''}`
        : `<div class="at-pv-acc"><button class="at-btn" data-pvanadir>${t('Añadir una prenda', 'Add a garment')}</button></div>`}
      ${modo}${app}
      <div class="at-pv-pie">${pie}</div>`;
    cap.scrollTop = y;
    const zona = cap.querySelector('.at-pv-zona'), bP = cap.querySelector('[data-pvprobar]'), im = zona.querySelector('.at-pv-av img');
    if (im && avB) sinBlanco(avB).then(v => { if (im.isConnected && v && v !== avB) im.src = pvUrl(v); }); // como el «Verlo puesto»: sin el blanco de alrededor
    if (bP) { // con el look puesto, el botón se esconde: debajo ya está «Otra vez»; si falla, vuelve
      new MutationObserver(() => { bP.hidden = bP.getAttribute('aria-pressed') === 'true'; }).observe(bP, { attributes: true, attributeFilter: ['aria-pressed'] });
      if (yaProbado(ps)) verPuesto(bP, zona, ps, x?.como, false, true); } // lo ya probado sale solo, sin gastar
    if (calcular) { const turno = S.turno = (S.turno || 0) + 1;
      setTimeout(() => { if (turno !== S.turno || !cap.isConnected || S.vista) return; try { S.looks = pvLooks(S); } catch (e) { S.looks = []; } abrirProbador(); }, 30); }
    cap.onclick = e => {
      const b = e.target.closest('.x,[data-pvprobar],[data-pvavatar],[data-pvanadir],[data-pvquitar],[data-pvmodo],[data-pvotra],[data-pvguardar],[data-pvalcloset]'); if (!b) return;
      if (b.classList.contains('x')) return pvCerrar(cap);
      if (b.dataset.pvprobar != null) { if (b.getAttribute('aria-pressed') === 'true') return; return verPuesto(b, zona, ps, x?.como); }
      if (b.dataset.pvavatar != null) return pvIrAvatar(cap);
      if (b.dataset.pvanadir != null) { S.vista = 'anadir'; S.error = ''; return abrirProbador({ arriba: true }); }
      if (b.dataset.pvmodo) { if (S.modo === b.dataset.pvmodo) return; S.modo = b.dataset.pvmodo; S.idx = 0; S.guardado = null; abrirProbador(); return cap.querySelector(`[data-pvmodo="${S.modo}"]`)?.focus({ preventScroll: true }); }
      if (b.dataset.pvotra != null) { S.idx = (S.idx + 1) % (S.looks?.length || 1); S.guardado = null; abrirProbador(); return cap.querySelector('[data-pvotra]')?.focus({ preventScroll: true }); }
      if (b.dataset.pvquitar) return pvQuitar(cap, S, b.dataset.pvquitar);
      if (b.dataset.pvguardar != null) return pvGuardar(b, S, ps, x);
      if (b.dataset.pvalcloset != null) return pvAlCloset(cap, S);
    };
  }
  // «−»: pregunta antes y deja «Deshacer» (Gabriela, 06/12: «en todo lo que sea eliminar, que pregunte antes»)
  async function pvQuitar(cap, S, id) {
    const p = pvP(id); if (!p) return;
    if (!await confirmar(t(`¿Quitar ${p.nombre}?`, `Remove ${p.nombre}?`), S.fuera.has(id) ? t('Sale del probador. No estaba en tu clóset.', 'It leaves the fitting room. It wasn’t in your closet.') : t('Sale del probador. Tu clóset no cambia.', 'It leaves the fitting room. Your closet doesn’t change.'), t('Quitar', 'Remove'))) return;
    const f = pvFoto(S); S.fijas = S.fijas.filter(q => q !== id); S.fuera.delete(id); S.its.delete(id); pvCambio(S);
    if (!cap.isConnected) return; abrirProbador();
    (cap.querySelector('[data-pvquitar]') || cap.querySelector('[data-pvanadir]'))?.focus({ preventScroll: true });
    toast(t('Prenda quitada', 'Garment removed'), [t('Deshacer', 'Undo'), () => { pvVolverA(S, f); const c = $('at-probador'); if (c?.isConnected && !S.vista) abrirProbador(); }]);
  }
  // todo es suyo: «Guardar el look», como en «Crear un look» (guardarLook de app.js), pero sin salir del probador
  async function pvGuardar(b, S, ps, x) {
    const ids = ps.map(p => p.id); if (ids.length < 2 || ids.some(id => !P(id))) return;
    const oc = x?.ocasion || pvOcs(ps)[0] || 'Diario', k = [...ids].sort().join();
    const c = { id: uid(), nombre: `${ocNombre(oc)} ${E.conjuntos.length + 1}`, ocasion: oc, ids, creada: hoyISO(), usos: [], mano: 1 };
    const g0 = E.perfil?.gustos ? structuredClone(E.perfil.gustos) : null, pr0 = E.perfil?.propios ? [...E.perfil.propios] : null, f0 = E.nlFoto;
    E.nlFoto = null; E.conjuntos.unshift(c); lookPropio(ids, c); E.nlFoto = f0; S.guardado = k;
    const marcar = on => { const bt = b.isConnected ? b : $('at-probador')?.querySelector('[data-pvguardar]'); if (!bt) return; bt.classList.toggle('hecho', on); bt.disabled = on; bt.textContent = on ? t('Guardado en Mis looks', 'Saved in My looks') : t('Guardar el look', 'Save the look'); };
    marcar(true);
    const deshacer = async () => { E.conjuntos = E.conjuntos.filter(q => q.id !== c.id); if (E.perfil) { if (g0) E.perfil.gustos = g0; if (pr0) E.perfil.propios = pr0; }
      await guardar(); programarNube(); E.propuestas = []; if (S.guardado === k) { S.guardado = null; marcar(false); } toast(t('Look quitado', 'Look removed')); };
    await guardar(); programarNube(); E.propuestas = []; E.generados = [];
    toast(t('Look guardado en Mis looks', 'Look saved in My looks'), [t('Deshacer', 'Undo'), deshacer]);
  }
  // hay algo de fuera: el look no se guarda; «Añadirla a mi clóset» pregunta y la lleva a Subir, como «La he comprado» de «Antes de comprar»
  async function pvAlCloset(cap, S) {
    const ids = S.fijas.filter(id => S.fuera.has(id) && S.its.has(id)); if (!ids.length) return;
    const varias = ids.length > 1;
    if (!await confirmar(varias ? t('¿Añadirlas a tu clóset?', 'Add them to your closet?') : t('¿Añadirla a tu clóset?', 'Add it to your closet?'),
      varias ? t('Pasan a Subir, como cualquier prenda nueva.', 'They go to Upload, like any new garment.') : t('Pasa a Subir, como cualquier prenda nueva.', 'It goes to Upload, like any new garment.'), t('Añadir', 'Add'))) return;
    const its = ids.map(id => { const it = S.its.get(id); delete it.alfa; delete it.alfaAR; delete it.pid; delete it.propio; if (it.catM) it.cat = it.catM; if (it.corregida) it.clas = 1; delete it.corregida; return it; });
    if (E.compra && its.includes(E.compra.it)) E.compra = null;
    S.fijas = S.fijas.filter(id => !ids.includes(id)); ids.forEach(id => { S.fuera.delete(id); S.its.delete(id); }); pvCambio(S); S.de = null;
    cap.remove(); E.subida = its; E.sDet = null; ir('subir', 1); pintarSubida();
  }
  // «Añadir una prenda»: una foto (se lee como en «Antes de comprar» y no se guarda) o una de tu clóset (la fila de tipos y la rejilla de «Con una prenda»)
  function pvAnadir(cap, S, arriba) {
    const y = arriba ? 0 : cap.scrollTop, lleno = S.fijas.length >= PV_MAX, ps = activas().filter(q => urlCat(q) && !sinFoto(q) && !esBano(q)), txtF = t('Hacer o elegir una foto', 'Take or choose a photo');
    const mini = () => S.fijas.map(pvP).filter(Boolean).map(p => `<img src="${urlCat(p)}" alt="${esc(p.nombre)}">`).join('');
    cap.innerHTML = `<button class="x" aria-label="${t('Volver', 'Back')}">${I.iz}</button><h1>${t('Añadir una prenda', 'Add a garment')}</h1>
      ${S.leyendo ? `<div class="at-cm-prenda"><img src="${S.leyendo}" alt=""></div><p class="at-vj-sub" role="status">${t('Mirando la prenda…', 'Looking at the garment…')}</p>` : `
      ${S.error ? `<p class="at-cm-error" role="alert">${esc(S.error)}</p>` : ''}
      <div class="at-pv-acc"><label class="at-btn at-cm-foto${lleno ? ' at-pv-off' : ''}">${txtF}<input type="file" accept="image/*" data-pvfoto aria-label="${txtF}"${lleno ? ' disabled' : ''}></label></div>
      <p class="at-cm-pie">${t('De una tienda, una captura o de alguien. No se guarda en tu clóset.', 'From a shop, a screenshot or someone else’s. It isn’t saved to your closet.')}</p>
      <p class="at-pv-et">${t('De mi clóset', 'From my closet')}</p>${lleno ? `<p class="at-vj-nota at-pv-tope">${pvMax()}</p>` : ''}
      ${ps.length ? rejillaPrendas(ps, 'data-pvp') : `<p class="at-vj-sub">${t('Sube tu ropa y aquí podrás elegir.', 'Add your clothes and you’ll be able to pick here.')}</p>`}
      <div class="at-pv-barra"><span class="at-pv-mini">${mini()}</span><button class="at-btn at-btn-2" data-pvlisto>${t('Listo', 'Done')}</button></div>`}`;
    cap.scrollTop = y; deslizable(cap.querySelector('.at-elegir .at-cats'));
    // lo elegido, marcado; lo que ya no cabe, atenuado con su motivo (la regla de «Crear un look»)
    const pintarRej = () => { const lleno2 = S.fijas.length >= PV_MAX;
      cap.querySelectorAll('[data-pvp]').forEach(b => { const id = b.dataset.pvp, on = S.fijas.includes(id), p = P(id), m = on || !p ? '' : lleno2 ? pvMax() : nlMotivo(p, S.fijas, pvP);
        if (b.dataset.pvnom == null) b.dataset.pvnom = b.getAttribute('aria-label') || '';
        b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); b.removeAttribute('aria-current'); b.classList.toggle('nl-no', !!m);
        if (m) { b.setAttribute('aria-disabled', 'true'); b.dataset.pvno = m; b.setAttribute('aria-label', `${b.dataset.pvnom}. ${t('No disponible', 'Not available')}: ${m}`); }
        else { b.removeAttribute('aria-disabled'); delete b.dataset.pvno; b.setAttribute('aria-label', b.dataset.pvnom); } });
      const mi = cap.querySelector('.at-pv-mini'); if (mi) mi.innerHTML = mini(); };
    pintarRej();
    cap.querySelectorAll('[data-pvfoto]').forEach(inp => inp.onchange = async e => {
      const file = e.target.files?.[0]; e.target.value = ''; if (!file || S.fijas.length >= PV_MAX || S.leyendo) return;
      S.error = ''; S.leyendo = URL.createObjectURL(file); pvAnadir(cap, S, true);
      let p = null, it = null;
      try {
        const r = await procesarPrenda(file, { alfa: true });
        if (r.noPrenda) throw new Error(t('Esta foto no parece una prenda. Prueba con la prenda sola, sin gente delante.', 'This photo doesn’t look like a garment. Try with just the garment, nobody in front.'));
        it = Object.assign(r, { id: uid(), pid: 'fuera-' + uid(), estado: 'listo', url: URL.createObjectURL(r.blob), nombre: nombreReconocido(r.x, r.color) || (r.cat ? nombreSubida(r, r.cat) : nombreAuto(r.tipo, r.color)) });
        p = prendaCompra(it);
        if (esBano(p)) { p = null; throw new Error(t('La ropa de baño no se puede ver puesta.', 'Swimwear can’t be shown on you.')); }
      } catch (x) { S.error = x?.message && !/^[A-Z]\w+Error/.test(x.message) ? x.message : t('No se ha podido leer la foto. Prueba con otra.', 'I couldn’t read the photo. Try another one.'); }
      URL.revokeObjectURL(S.leyendo); S.leyendo = null;
      const dentro = p ? await pvMeterFuera(S, p, it) : false;
      if (dentro) { S.vista = ''; S.error = ''; } else if (S.vista !== 'anadir' && S.error) toast(S.error); // si ya había vuelto atrás, el motivo en una línea
      if (cap.isConnected) abrirProbador({ arriba: dentro });
    });
    cap.onclick = e => {
      const b = e.target.closest('.x,[data-pvp],[data-pvlisto]'); if (!b) return;
      if (b.classList.contains('x') || b.dataset.pvlisto != null) { S.vista = ''; S.error = ''; return abrirProbador({ arriba: true }); }
      if (S.leyendo) return;
      if (b.getAttribute('aria-disabled') === 'true') return toast(b.dataset.pvno || t('No se puede elegir con lo que ya tienes.', 'It can’t go with what you picked.'));
      const id = b.dataset.pvp; if (S.fijas.includes(id)) S.fijas = S.fijas.filter(q => q !== id); else S.fijas.push(id); // elegir y desmarcar, como en «Crear un look»
      pvCambio(S); S.error = ''; pintarRej();
    };
  }
  // desde «Antes de comprar» («Probármela»): el probador con esa prenda; si ya estaba dentro, se queda lo de antes (con la prenda al día, por si se corrigió)
  function abrirProbadorCon(p, it) {
    if (!E.probador?.fuera?.has(p.id)) E.probador = null;
    const S = pvS(); S.fuera.set(p.id, p); if (it) S.its.set(p.id, it); if (!S.fijas.includes(p.id)) S.fijas.push(p.id); pvCambio(S);
    abrirProbador({ de: 'compra', arriba: true });
  }
  window.atPrueba && Object.assign(window.atPrueba, { abrirProbador: () => abrirProbador({ de: null, arriba: true }), abrirProbadorCon: (p, it) => abrirProbadorCon(p, it), pvLooks: () => pvLooks(pvS()), probador: () => E.probador }); // herramientas/pruebas/probar-probador.mjs

  /* ---------- EN PAREJA, en Looks → Ideas (10/11; Gabriela, 08/11: «una opción de parejas»; eligió cuentas propias enlazadas con un código, Ajustes → Pareja):
     para la ocasión elegida, el motor saca tus looks con tu ropa y los de tu pareja con la suya (con su «¿Qué ropa llevas?» y sus estilos) y se emparejan
     los que mejor combinan entre sí: un color vivo en común, o los dos en neutros; dos colores vivos distintos compiten. Tres parejas, sin repetir look.
     La ropa de la pareja no se guarda en este móvil: se pide a su cuenta al abrir y sus fotos viven solo en memoria. ---------- */
  // 18/11 (Sheila, 2834: «la idea es tener looks similares que sean como un conjunto; yo tengo un vestido gris que no lo sugeriste mientras el outfit era
  // completamente gris»; Moda, equipo/moda/pareja-1811): antes contaba los colores por su nombre (Antracita o Gris claro eran «vivos») y con el bolso y los accesorios.
  // Ahora solo la ropa (vestido 2, arriba y abajo 1, capa 0,5), con la familia de color del motor: un hilo entre los dos (un color vivo en común 1,3; la misma familia
  // dominante 1; una familia en alguna pieza 0,6; los dos en neutros de la misma calidez 0,3), el mismo nivel de arreglo (fmedia: a 2 o más de distancia no van juntos),
  // un tejido en común (+0,15, el algodón no cuenta) y sin ir de uniforme (dos piezas gemelas −0,5; todas, fuera)
  const PESO_PAR = { vestido: 2, arriba: 1, abajo: 1, capa: .5 };
  const FAM_PAR = { tierra: ['tonos tierra', 'earth tones'], metal: ['metalizado', 'metallic'], gris: ['gris', 'grey'], negro: ['negro', 'black'], blanco: ['blanco', 'white'], azul: ['azul', 'blue'], verde: ['verde', 'green'], rojo: ['rojo', 'red'], rosa: ['rosa', 'pink'], amarillo: ['amarillo', 'yellow'], naranja: ['naranja', 'orange'], violeta: ['violeta', 'purple'] };
  // 18/11 (Sheila, 2939: «sigue sin hacer match»): «Los dos en …» solo si ese color es más de la mitad de la ropa de cada uno (antes bastaba una prenda beige en cada uno);
  // compartir un neutro en una sola prenda es «un toque» y pesa menos; el arreglo, a 1 o más de distancia, ya no va junto (salir de noche frente a diario); y los zapatos
  // de los dos cuentan: del mismo registro (nada de botín de tacón con zapatillas) y sin negro frente a marrón. Al elegir las tres parejas, los zapatos no se repiten si hay otros
  const FAM_NEUTRA = { tierra: ['tierra', 'earthy'], gris: ['gris', 'grey'], negro: ['negro', 'black'], blanco: ['blanco', 'white'] };
  function tonoPar(ps) {
    const fs = ps.map(p => Motor.ficha(p)).filter(f => PESO_PAR[f.cat]), peso = {}; let total = 0;
    for (const f of fs) { total += PESO_PAR[f.cat]; if (f.familia && f.familia !== 'estampado') peso[f.familia] = (peso[f.familia] || 0) + PESO_PAR[f.cat]; }
    const [dom = null, pd = 0] = Object.entries(peso).sort((a, b) => b[1] - a[1])[0] || [], neutro = f => String(f.color_clase).startsWith('neutro');
    return { fs, dom, manda: total > 0 && pd / total > .5, zap: ps.map(p => Motor.ficha(p)).find(f => f.cat === 'calzado') || null, fams: new Set(Object.keys(peso)), vivos: [...new Set(fs.filter(f => !neutro(f) && f.color_clase !== 'estampado').map(f => f.color))], todoNeutro: fs.length > 0 && fs.every(neutro),
      calidez: new Set(fs.map(f => f.calidez)), tejidos: new Set(fs.map(f => f.tejido).filter(x => x && x !== 'algodon')) };
  }
  function parZapatos(a, b) {
    if (!a || !b) return { n: 0 };
    const zapa = f => f.deportiva || f.subtipo === 'zapatillas', tacon = f => f.tacon_num >= 1, fam = new Set([a.familia, b.familia]);
    if (Math.abs(a.form - b.form) >= 2 || (tacon(a) && zapa(b)) || (tacon(b) && zapa(a))) return { n: -1.2, choca: true };
    return { n: a.familia === b.familia ? .25 : fam.has('negro') && fam.has('tierra') ? -.25 : 0 };
  }
  function combinanPareja(a, b, xa = {}, xb = {}) {
    const A = tonoPar(a), B = tonoPar(b), famN = k => t(...(FAM_PAR[k] || [k, k])), col = c => c.toLowerCase();
    const cv = A.vivos.find(c => B.vivos.includes(c)), famC = [...A.fams].find(k => B.fams.has(k) && k !== 'negro' && k !== 'blanco') || [...A.fams].find(k => B.fams.has(k));
    let hilo = 0, por = '';
    if (cv) { hilo = 1.3; por = t(`Los dos con ${col(cv)}`, `Both with ${col(cv)}`); }
    else if (A.dom && A.dom === B.dom && A.manda && B.manda) { hilo = 1; por = t(`Los dos en ${famN(A.dom)}`, `Both in ${famN(A.dom)}`); }
    else if (famC && FAM_NEUTRA[famC]) { hilo = .45; por = t(`Un toque ${FAM_NEUTRA[famC][0]} en los dos`, `A ${FAM_NEUTRA[famC][1]} touch on both`); }
    else if (famC) { hilo = .6; por = t(`Los dos con ${famN(famC)}`, `Both with ${famN(famC)}`); }
    else if (A.todoNeutro && B.todoNeutro && [...A.calidez].some(c => B.calidez.has(c))) { hilo = .3; por = t('Los dos en tonos neutros', 'Both in neutral tones'); }
    if (A.todoNeutro && B.todoNeutro && hilo >= .3 && hilo < 1) por = t('Los dos en tonos neutros', 'Both in neutral tones');
    const inten = A.vivos.length && B.vivos.length && !hilo ? -.8 : 0;
    const df = xa.fmedia != null && xb.fmedia != null ? Math.abs(xa.fmedia - xb.fmedia) : 0; if (df >= 1) return { n: -9, por: '', fuera: true, hilo };
    const arreglo = df <= .5 ? .4 : -.3, Z = parZapatos(A.zap, B.zap);
    const tejido = [...A.tejidos].some(x => B.tejidos.has(x)) ? .15 : 0;
    // 19/11 (Gabriela: «las opciones de pareja tienen que tener todo tipo de parejas, no solo heterosexuales»): cada uno sale con su ropa y su «¿Qué ropa llevas?»; el vestido
    // también cuenta para no ir iguales (dos vestidos del mismo tipo y color, en una pareja de dos mujeres, era «ir iguales» y pasaba)
    const gem = A.fs.filter(f => B.fs.some(g => g.cat === f.cat && g.subtipo === f.subtipo && g.color === f.color)).length;
    if (gem && gem >= Math.min(A.fs.length, B.fs.length)) return { n: -9, por: '', fuera: true, hilo };
    return { n: hilo + inten + arreglo + Z.n + tejido + (gem >= 2 ? -.5 : 0), por, hilo, choca: !!Z.choca };
  }
  function parOpc(d, oc, sub) {
    if (PAREJA.base !== d) { PAREJA.base = d; PAREJA.ps = new Map(d.prendas.map(p => [p.id, { ...p, usos: [], estado: '', detalles: p.detalles || [] }])); }
    const opc = { tiempo: E.tiempo, plan: oc, n: 8, hoy: hoyISO(), ...(oc === 'Noche' ? { hora: 20 } : {}), ...(sub ? { sub } : {}) }; // 19/11: con el plan concreto, si lo hay
    const lista = r => (r.looks.length ? r.looks : r.casi || []).map(Motor.aPropuesta);
    const suyosPs = [...PAREJA.ps.values()], miOpc = { ...opc, prendas: limpias(), perfil: E.perfil, excluir: E.perfil?.gustos?.fuera || [], pro: planDemo() === 'pro', colorEstacion: EST_COLOR[E.perfil?.colores?.est] };
    const suOpc = { ...opc, prendas: suyosPs, perfil: { ropa: d.ropa || '', estilos: d.estilos || [] } };
    const misLooks = r => deVerdad(oc, lista(r)), susLooks = r => lista(r).filter(x => oc !== 'Deporte' || x.ids.some(id => esDeporte(PAREJA.ps.get(id) || {})));
    const conPs = (x, m) => { if (m) return { x, ps: psDe(x) }; const ps = x.ids.map(id => PAREJA.ps.get(id)).filter(Boolean); if (x.como) ps.como = x.como; return { x, ps }; }; // tuyos como antes (con el zapato de muestra si falta)
    // los looks de uno a partir de un look del otro: lo de su familia de color, un poco por delante, y con los zapatos que casan con los suyos si tiene alguno
    const afinDe = T => f => f.cat === 'calzado' ? (T.zap ? (z => z.choca ? -1 : Math.sign(z.n))(parZapatos(f, T.zap)) : 0) : ['bolso', 'accesorio', 'joya'].includes(f.cat) ? 0 : f.familia && f.familia === T.dom ? 1 : T.todoNeutro && String(f.color_clase).startsWith('neutro') ? .3 : 0;
    const conZap = (o, T) => { const zOk = T.zap ? o.prendas.filter(p => { const f = Motor.ficha(p); return f.cat === 'calzado' && !parZapatos(f, T.zap).choca; }) : []; return zOk.length ? { prendas: o.prendas.filter(p => Motor.ficha(p).cat !== 'calzado' || zOk.includes(p)) } : {}; };
    return { suyosPs, miOpc, suOpc, misLooks, susLooks, conPs, afinDe, conZap };
  }
  function hacerPares(d, oc, sub) {
    const { suyosPs, miOpc, suOpc, misLooks, susLooks, conPs, afinDe, conZap } = parOpc(d, oc, sub);
    const mios = misLooks(Motor.looks(miOpc)).slice(0, 6), suyos = susLooks(Motor.looks(suOpc)).slice(0, 6);
    // 18/11: además de las dos listas hechas por separado, el motor busca los looks de uno a partir de los dos primeros del otro (lo de su familia de color,
    // un poco por delante; nunca un look que el motor no enseñaría: nota ≥ la mejor − 0,10). Primero los tuyos como punto de partida; si nada hace conjunto, al revés
    const desde = (semillas, mias, o, sel) => semillas.slice(0, 2).flatMap(s => {
      const T = tonoPar(s.ps), r = Motor.looks({ ...o, n: 14, afin: afinDe(T), ...conZap(o, T) }), ls = r.looks.length ? r.looks : r.casi || [], top = Math.max(...ls.map(l => l.nota ?? 0));
      return sel({ looks: ls.filter(l => (l.nota ?? 0) >= top - .1), casi: [] }).map(x => conPs(x, mias));
    });
    const junta = (base, extra) => { const ks = new Set(base.map(z => z.x.ids.slice().sort().join())); for (const z of extra) { const k = z.x.ids.slice().sort().join(); if (!ks.has(k)) { ks.add(k); base.push(z); } } return base; };
    const A = mios.map(x => conPs(x, true)), B = suyos.map(x => conPs(x, false));
    const puntuar = () => { const todos = []; A.forEach((a, i) => B.forEach((b, j) => { const c = combinanPareja(a.ps, b.ps, a.x, b.x); if (!c.fuera) todos.push({ a, b, por: c.por, hilo: c.hilo, choca: c.choca, n: c.n + .5 * ((a.x.nota || 0) + (b.x.nota || 0)) - .03 * (i + j) }); })); return todos.sort((p, q) => q.n - p.n); };
    if (A.length && suyosPs.length) junta(B, desde(A, false, suOpc, susLooks));
    let todos = puntuar();
    if (todos.filter(p => p.hilo >= .6 && !p.choca).length < 3 && B.length) { junta(A, desde(B, true, miOpc, misLooks)); todos = puntuar(); }
    const usados = new Set(), pares = [], zU = new Set(), zid = (k, ps) => (z => z ? k + z : '')(ps.find(p => Motor.ficha(p).cat === 'calzado')?.id);
    while (pares.length < 3) { // las tres mejores sin repetir look y, si se puede, sin repetir zapatos (−0,5 por cada par que ya ha salido)
      let mejor = null, mv = -Infinity;
      for (const p of todos) { if (usados.has('a' + A.indexOf(p.a)) || usados.has('b' + B.indexOf(p.b))) continue; const v = p.n - .5 * (zU.has(zid('a', p.a.ps)) + zU.has(zid('b', p.b.ps))); if (v > mv) { mv = v; mejor = p; } }
      if (!mejor) break; usados.add('a' + A.indexOf(mejor.a)); usados.add('b' + B.indexOf(mejor.b)); [zid('a', mejor.a.ps), zid('b', mejor.b.ps)].filter(Boolean).forEach(z => zU.add(z)); pares.push(mejor);
    }
    const nz = L => new Set(L.map(z => z.ps.find(p => Motor.ficha(p).cat === 'calzado')?.id).filter(Boolean)).size;
    return { pares, mios: mios.length, suyos: suyos.length, suyasPrendas: suyosPs.length, zapatos: [nz(A), nz(B)], candidatas: todos };
  }
  window.atPrueba && Object.assign(window.atPrueba, { hacerPares: (d, oc) => hacerPares(d, oc), abrirPareja: () => abrirPareja() }); // para herramientas/pruebas/probar-pareja-eleva.mjs
  // 20/11 (Gabriela, 3123, nota de voz: «quien está seguro de lo que se va a poner, porque ya lo eligió, busca tres opciones para que el otro vaya combinado con él…
  // tu look de hoy o tu look para este evento… tu pareja tres probables, y que tu pareja elija desde su perfil y que se vean con los avatar»). Sustituye al ✓/↻ del 19/11.
  // Quien ya sabe lo que se pone parte de su look (el de «Me lo pongo» de hoy en esa ocasión, el de un plan del calendario de los próximos 7 días, o uno que elige)
  // y la app busca con la ropa de su pareja las tres que mejor combinan con él. Se las manda (/api/pareja/propuesta) y su pareja elige una, con una prenda cambiada
  // si quiere (Sheila, 3120), o dice que ninguna. Elegida: «Combinados», apuntarlo para los dos y, con avatar, los dos juntos (/api/pareja/puesto)
  const claveL = x => x.ids.slice().sort().join();
  const diaTxt = f => { const h = diaISO(new Date()), m = diaISO(new Date(Date.now() + 864e5)); return f === h ? t('hoy', 'today') : f === m ? t('mañana', 'tomorrow') : new Date(f + 'T12:00').toLocaleDateString(idioma() === 'en' ? 'en-GB' : 'es-ES', { weekday: 'short', day: 'numeric' }); };
  // 20/11 (Sheila, 3172: «me falta algo para abajo»): el servidor solo guarda en la propuesta la ropa en uso y quitaba sin avisar la falda guardada de un look guardado;
  // ahora los looks con ropa guardada, para donar, para lavar o sucia no se ofrecen ni se mandan
  const enUsoPar = id => { const p = P(id); return !!p && !['guardada', 'donar', 'lavar', 'sucia'].includes(p.estado); };
  // 16/12 (Sheila, grupo, 4375: en «¿Qué te vas a poner?» salían looks a medias —una sobrecamisa con botines; falda, cazadora y botines sin nada arriba— y un
  // bikini con zapatillas en «Cena con amigos»): en En pareja, solo looks completos, como en Hoy: algo de arriba y algo de abajo, o un vestido o un mono, y calzado
  // (el suyo o el de muestra del motor, zspec); la ropa de baño, solo en la playa
  const completoPar = (x, oc) => { const fs = (x.ids || []).map(P).filter(Boolean).map(p => ({ p, f: Motor.ficha(p) })), hay = c => fs.some(y => y.f.cat === c);
    if (fs.some(y => y.f.cat === 'bano') && oc !== 'Playa') return false;
    return (hay('calzado') || !!x.zspec) && (hay('vestido') || (hay('arriba') && hay('abajo')) || (oc === 'Playa' && hay('bano'))); };
  window.atPrueba && (window.atPrueba.completoPar = completoPar); // herramientas/pruebas/probar-pareja-completos.mjs
  function misDecididos(oc) { // lo que ya sabes que te pones en esta ocasión: lo de hoy y lo de los planes del calendario de los próximos 7 días
    const L = [], ya = new Set(), pon = x => { if (!x.ids?.length || !x.ids.every(enUsoPar) || !completoPar(x, oc)) return; const k = claveLook(x.ids); if (ya.has(k)) return; ya.add(k); L.push({ ...x, ids: [...x.ids] }); };
    const hoy = diaISO(new Date()), pu = E.agenda[hoy]?.puestos?.[oc]; if (pu) pon({ ids: pu.ids, fecha: hoy, nombre: '', cal: 0 });
    for (let i = 0; i < 7; i++) { const d = diaISO(new Date(Date.now() + i * 864e5)); eventosDe(d).filter(ev => ev.oc === oc).forEach(ev => pon({ ids: lookDe(d, ev) || [], fecha: d, nombre: ev.nombre || '', sub: subPlan(ev), cal: 1 })); }
    return L;
  }
  function paraElegir(d, S) { // sin look decidido: lo decidido, tus looks guardados de esta ocasión y las primeras ideas del motor
    const { miOpc, misLooks } = parOpc(d, S.oc, S.sub), L = [], ya = new Set(), pon = x => { const k = claveL(x); if (ya.has(k) || !x.ids.every(enUsoPar) || !completoPar(x, S.oc)) return; ya.add(k); L.push({ ...x, ids: [...x.ids] }); };
    misDecididos(S.oc).forEach(pon);
    (E.conjuntos || []).filter(c => !c.auto && c.ocasion === S.oc).slice(-6).reverse().forEach(c => pon({ ids: c.ids }));
    misLooks(Motor.looks(miOpc)).slice(0, 6).forEach(x => pon({ ids: x.ids, como: x.como, ...(x.zspec ? { zspec: x.zspec } : {}) }));
    return L.slice(0, 12);
  }
  function tresPara(d, S, fijo, vistas) { // las tres de tu pareja que mejor van con tu look: primero con los zapatos que casan con los tuyos y, si se puede, sin repetir zapatos
    const { suOpc, susLooks, conPs, afinDe, conZap } = parOpc(d, S.oc, S.sub), T = tonoPar(fijo.ps), todos = [], ks = new Set();
    for (const extra of [{ afin: afinDe(T), ...conZap(suOpc, T) }, { afin: afinDe(T) }]) {
      const r = Motor.looks({ ...suOpc, n: 24, ...extra });
      [[r.looks, 0], [r.casi || [], -1]].forEach(([ls, pen]) => susLooks({ looks: ls, casi: [] }).map(x => conPs(x, false)).forEach(z => {
        const k = claveL(z.x); if (!z.ps.length || ks.has(k) || vistas.has(k)) return; ks.add(k);
        const c = combinanPareja(fijo.ps, z.ps, fijo.x, z.x); if (!c.fuera) todos.push({ z, c, n: c.n + .5 * (z.x.nota || 0) + pen - (c.choca ? .3 : 0) });
      }));
    }
    const out = [], zU = new Set(), zid = q => q.z.ps.find(p => Motor.ficha(p).cat === 'calzado')?.id;
    while (out.length < 3) { let m = null, mv = -Infinity; for (const q of todos) { if (out.includes(q)) continue; const v = q.n - (zU.has(zid(q)) ? .5 : 0); if (v > mv) { mv = v; m = q; } } if (!m) break; out.push(m); if (zid(m)) zU.add(zid(m)); }
    return out.map(q => ({ ...q.z, por: q.c.por }));
  }
  window.atPrueba && Object.assign(window.atPrueba, { misDecididos, trasElevar: (a, b, oc) => trasElevar(a, b, oc), abrirIdea: x => abrirIdea(x), tresPara: (d, oc, ids) => tresPara(d, { oc }, { x: { ids, ocasion: oc }, ps: psDe({ ids, ocasion: oc }) }, new Set()) });
  const propuestas = async () => { try { const r = await api('/api/pareja/propuestas', { tiempo: 12000 }); if (!r.ok) return null; const j = await r.json(); if (j.quien) E.parQuien = j.quien; return j.propuestas || []; } catch (e) { return null; } };
  const lookP = s => [...new Set([...(s?.ids || []), ...(s?.mas || [])])]; // el look de cada uno en la propuesta, con lo que añadió con «Eleva»
  const clavePar = q => q.id + '|' + claveLook(lookP(q.yo)) + '|' + claveLook(lookP(q.el));
  // 20/11 (Gabriela: «todo tiene que tener iconos y sustituir las palabras»): «En el calendario», el calendario con la marca, sin texto
  const IC_CALSI = '<svg class="ag-ic" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="5.5" width="16" height="14" rx="1"/><path d="M4 9.5h16M8.5 3.5v4M15.5 3.5v4"/><path d="m8.5 14.6 2.4 2.4 4.6-4.6"/></svg>';
  // 20/11 (Gabriela: «si ya te lo probaste una vez se queda guardado ese outfit con tu avatar… que se genera automáticamente»): al quedar combinados, la foto de los dos
  // se pide sola (la guardada, si la hay; si no, se hace una vez y se guarda para los dos). Una cada vez y sin avisos; si falla, queda el botón
  async function autoFotoPar(L, cap) {
    const F = E.parFotos = E.parFotos || {}, A = E.parAuto = E.parAuto || {};
    const q = L.find(q => !F[clavePar(q)] && !A[clavePar(q)]); if (!q) return; const k = clavePar(q); A[k] = 1;
    const r = await puestoPar(q, false, true).catch(() => ({ error: 1 }));
    if (r.blob) { F[k] = URL.createObjectURL(r.blob); A[k] = 2; } else if (r.haciendo) { A[k] = 0; return setTimeout(() => cap.isConnected && abrirPareja(), 25000); } else A[k] = 3;
    if (cap.isConnected && !cap.dataset.ocupado) abrirPareja();
  }
  // 20/11 (Gabriela, panel: «que salga en Hoy directamente cuando yo dé en Noche… a él no le sale lo que seleccionó, ya que va conjuntado conmigo»): cuando los dos han
  // elegido, el look de cada uno se apunta solo en su calendario, ese día y en esa ocasión (antes había que pulsar «Apuntar para los dos»). Si cambia lo elegido o lo
  // añadido con «Eleva», se cambia; si se quita la elección o la propuesta, se quita. Si el look salió de un plan de tu calendario, se queda en ese plan
  async function combinadosAlCal(L, quien) {
    if (!Array.isArray(L)) return 0; const hoy = diaISO(new Date()), estan = new Set(L.map(q => q.id)), sube = []; let n = 0, enHoy = false;
    const quitar = (a, pl, d) => { const k = pl.prp; a.prp = (a.prp || []).filter(x => x !== k); if (pl.par) { a.planes = a.planes.filter(p => p !== pl); if (a.looks) delete a.looks[pl.id]; } else delete pl.prp; n++; enHoy ||= d === hoy; };
    for (const q of L) {
      if (!q.fecha || q.fecha < hoy) continue;
      const a = E.agenda[q.fecha] = E.agenda[q.fecha] || { planes: [] }; a.planes = a.planes || [];
      const pl = a.planes.find(p => p.prp === q.id), ok = q.yo.ok && q.el.ok && lookP(q.yo).filter(P).length >= 2; let ids = lookP(q.yo).filter(P);
      if (!ok) { if (pl) quitar(a, pl, q.fecha); continue; }
      // 20/11, 18:3x (Gabriela: «ya generé mi avatar con él y a mí me sigue saliendo sin lo de elevar el look»): si tu look de ese plan ya lleva más (lo añadido con «Eleva»
      // en «Me lo pongo» o en el plan del calendario), va a la propuesta («mas»), y así lo ven los dos y sale en la foto
      const sup = [q.fecha === hoy ? a.puestos?.[q.oc]?.ids : null, pl ? a.looks?.[pl.id] : null].filter(l => Array.isArray(l) && l.every(P) && q.yo.ids.every(i => l.includes(i))).sort((x, y) => y.length - x.length)[0];
      if (sup && sup.length > ids.length && sup.some(i => !ids.includes(i))) { const mas = sup.filter(i => !q.yo.ids.includes(i)).slice(0, 4); sube.push({ q, mas }); ids = [...q.yo.ids, ...mas]; }
      if (pl) { if (claveLook(a.looks?.[pl.id] || []) !== claveLook(ids)) { a.looks = { ...(a.looks || {}), [pl.id]: ids }; n++; enHoy ||= q.fecha === hoy; } continue; }
      if ((a.prp || []).includes(q.id)) continue; // ya apuntado con «Apuntar para los dos» (antes del 20/11)
      const base = a.planes.find(p => !p.deHoy && !p.prp && p.oc === q.oc && claveLook(a.looks?.[p.id] || []) === claveLook(q.yo.ids));
      if (base) { base.prp = q.id; a.looks = { ...(a.looks || {}), [base.id]: ids }; }
      else { const sb = q.sub && Motor.subocasiones(q.oc).find(x => x.id === q.sub), nom = q.nombre || (sb ? t(sb.nombre, sb.en) : ocNombre(q.oc)), id = 'par' + uid(), noche = ['Noche', 'Evento'].includes(q.oc);
        a.planes.push({ id, nombre: `${nom} · ${t('con', 'with')} ${quien}`, oc: q.oc, ...(q.sub ? { sub: q.sub } : {}), ...(noche ? { hora: '21:00', fr: 'Noche' } : { dia: 1 }), par: 1, prp: q.id }); a.looks = { ...(a.looks || {}), [id]: ids }; }
      a.prp = [...new Set([...(a.prp || []), q.id])]; n++; enHoy ||= q.fecha === hoy;
    }
    if (L.length < 12) for (const [d, a] of Object.entries(E.agenda)) { if (d < hoy || !a?.planes) continue; for (const pl of a.planes.filter(p => p.prp && !estan.has(p.prp))) quitar(a, pl, d); } // la propuesta ya no está
    for (const { q, mas } of sube) { const j = await api('/api/pareja/propuesta', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: q.id, v: q.v, mas }), tiempo: 15000 }).then(r => r?.ok ? r.json() : null).catch(() => null); if (j?.propuesta) Object.assign(q, j.propuesta); }
    if (!n) return sube.length; await guardar(); programarNube();
    if (enHoy) { E.propuestas = []; if (E.pantalla === 'hoy') pintarHoy(); }
    return n;
  }
  window.atCombinados = async () => { if (!cuenta()) return 0; const L = await propuestas(); return L ? combinadosAlCal(L, E.parQuien || t('tu pareja', 'your partner')) : 0; };
  // 20/11 (Gabriela: «ya yo elevé mi outfit… y me sigue saliendo sin elevar»): lo que añade «Eleva» se queda en el look de hoy (el de su plan y el de «Me lo pongo») y, si es
  // el look de una propuesta en pareja ya combinada, en la propuesta («mas»), para que los dos lo vean y salga en la foto de los dos
  async function trasElevar(viejos, todos, oc) {
    const k0 = claveLook(viejos), d = diaISO(new Date()), a = E.agenda[d]; let cambio = false, prp = null;
    if (a) { for (const [id, l] of Object.entries(a.looks || {})) if (claveLook(l) === k0) { a.looks[id] = [...todos]; cambio = true; prp = prp || a.planes?.find(p => p.id === id)?.prp || null; }
      for (const x of Object.values(a.puestos || {})) if (claveLook(x.ids) === k0) { x.ids = [...todos]; cambio = true; todos.forEach(id => { const p = P(id); if (p) { p.usos = p.usos || []; if (!p.usos.includes(hoyISO())) p.usos.push(hoyISO()); } }); }
      if (a.puesto && claveLook(a.puesto) === k0) { a.puesto = [...todos]; cambio = true; } }
    if (cambio) { await guardar(); programarNube(); }
    if (!cuenta()) return; const L = await propuestas(); if (!L) return;
    const q = L.find(q => q.yo.ok && q.el.ok && q.fecha >= d && (prp ? q.id === prp : q.oc === oc && claveLook(lookP(q.yo)) === k0)); if (!q) return;
    const r = await api('/api/pareja/propuesta', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: q.id, v: q.v, mas: todos.filter(id => !q.yo.ids.includes(id)) }), tiempo: 15000 }).catch(() => null);
    if (r?.ok) { const j = await r.json().catch(() => ({})); if (j.propuesta) await combinadosAlCal(L.map(x => x.id === q.id ? j.propuesta : x), E.parQuien || t('tu pareja', 'your partner')); }
  }
  async function guardarProp(cuerpo) { // true: hecho, o la otra persona lo acaba de cambiar (se vuelve a pintar)
    const r = await api('/api/pareja/propuesta', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(cuerpo), tiempo: 15000 }).catch(() => null);
    if (r?.ok) return true;
    toast(r?.status === 409 ? t(`${E.parR.quien} acaba de cambiarlo`, `${E.parR.quien} has just changed it`) : t('Sin conexión. Inténtalo de nuevo.', 'No connection. Try again.')); return r?.status === 409;
  }
  // 19/11 (Gabriela: «quizás se pueda también poner el plan en común, para que ambos vayan en conjunto»): tu look va a tu calendario y el suyo, por el servidor, al de
  // tu pareja, que lo recoge al abrir la app (recogerPlanesPareja de app.js). 20/11: lo que ya estaba en un calendario (el look del plan del que se partió) no se repite
  async function planParaDos(q, quien, { mio = true, suyo = true } = {}) {
    const sb = q.sub && Motor.subocasiones(q.oc).find(x => x.id === q.sub), base = q.nombre || (sb ? t(sb.nombre, sb.en) : ocNombre(q.oc)), id = 'par' + uid(), noche = ['Noche', 'Evento'].includes(q.oc);
    const a = E.agenda[q.fecha] = E.agenda[q.fecha] || { planes: [] }; a.planes = a.planes || []; a.prp = [...new Set([...(a.prp || []), q.id])];
    if (mio) { a.planes.push({ id, nombre: `${base} · ${t('con', 'with')} ${quien}`, oc: q.oc, ...(q.sub ? { sub: q.sub } : {}), ...(noche ? { hora: '21:00', fr: 'Noche' } : { dia: 1 }), par: 1 }); a.looks = { ...(a.looks || {}), [id]: [...q.yo.ids] }; }
    await guardar();
    const r = suyo ? await api('/api/pareja/plan', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id, fecha: q.fecha, oc: q.oc, sub: q.sub || '', nombre: base, ids: q.el.ids }), tiempo: 15000 }).catch(() => null) : { ok: true };
    toast(r?.ok ? t('Apuntado en el calendario de los dos', 'Added to both calendars') : t('Apuntado en tu calendario. No se ha podido avisar a tu pareja: inténtalo de nuevo.', 'Added to your calendar. Your partner could not be notified: try again.'));
  }
  // 20/11 (Gabriela: «a Pablo y a mí nos salen diferentes imágenes… quiero que lo homogenices y que salga igual en ambos perfiles»): la foto de los dos la hace el servidor
  // con lo guardado en las dos cuentas, una vez por propuesta, y la ven igual los dos; antes la hacía cada móvil con lo suyo y salían distintas. «otra»: rehacerla
  async function puestoPar(q, otra, solo) {
    const pf = E.perfil || {}, quien = E.parR.quien;
    if (!otra) { const r0 = await api('/api/pareja/puesto?prp=' + encodeURIComponent(q.id), { tiempo: 20000 }).catch(() => null); if (r0?.ok) return { blob: await sinBlanco(await r0.blob()) }; }
    if (!(pf.avatar instanceof Blob)) return { error: t('Primero crea tu avatar en Yo', 'First create your avatar in Me') };
    if (!permiso('avatar')) return { error: errorAvatar(403, 'permiso') };
    try {
      const r = await apiAvatar('/api/pareja/puesto?prp=' + encodeURIComponent(q.id) + (otra ? '&otra=1' : ''), new FormData());
      if (!r.ok) { const j = await r.json().catch(() => ({})); if (j.error === 'haciendo') return { haciendo: 1 };
        return { error: j.error === 'permiso-pareja' ? t(`${quien} aún no ha dado permiso para su avatar`, `${quien} hasn’t allowed their avatar yet`) : j.error === 'sin-avatar-pareja' ? t(`${quien} aún no tiene avatar`, `${quien} has no avatar yet`)
          : j.error === 'sin-avatar' ? t('Tu avatar aún no está en tu cuenta: ábrelo en Yo', 'Your avatar isn’t in your account yet: open it in Me') : j.error === 'look' ? t('Falta que elijáis los dos', 'You both need to choose first')
          : errorAvatar(r.status, j.error === 'sin-imagen' && /SAFETY|PROHIBITED/.test(j.d || '') ? 'filtro' : j.error, true) }; }
      return { blob: await sinBlanco(await r.blob()) };
    } catch (e) { return { error: t('Sin conexión. Inténtalo de nuevo', 'No connection: try again') }; }
  }
  function elegirPrenda(q, i, ids) { // en una de las tres que te mandaron, cambiar una prenda (Sheila, 3120): primero cuál y después la nueva, avisando si ya no combina
    const ps = psDe({ ids, ocasion: q.oc }).filter(p => !p.muestra), suyo = q.el.ids.map(id => PAREJA.ps.get(id)).filter(Boolean), quien = E.parR.quien;
    const html = `<p class="at-con-txt">${t('¿Qué prenda cambias?', 'Which garment do you want to swap?')}</p><div class="at-con-rej">${ps.map(p => `<button class="at-cel${conCat(p) ? '' : ' sin-cat'}" data-parcual="${esc(p.id)}" aria-label="${esc(p.nombre)}"><img src="${urlCat(p)}" alt=""></button>`).join('')}</div>`;
    abrirPanel(t('Cambiar una prenda', 'Swap a garment'), html, cap => cap.addEventListener('click', e => { const b = e.target.closest('[data-parcual]'); if (!b) return; cap.remove();
      cambiarPieza({ ids }, ps, b.dataset.parcual, q.oc, nuevos => { E.parEd = E.parEd || {}; E.parEd[q.id] = { ...(E.parEd[q.id] || {}), [i]: nuevos }; E.parFoco = `[data-parelige="${esc(q.id)}.${i}"]`; abrirPareja(); },
        psN => combinanPareja(psN, suyo).fuera ? t(`No combina con el look de ${quien}`, `Doesn’t go with ${quien}’s look`) : ''); }));
  }
  // 20/11 (Gabriela, panel: «yo quisiera enviar ese outfit… que tenemos una salida, y que me propongas tres opciones, que te diga cuál es la ocasión»): desde el look que
  // estás viendo (guardado o idea), En pareja con ese look como el tuyo
  const mandarPareja = (ids, oc, como) => { if (!ids.every(enUsoPar)) return toast(t('Este look lleva ropa guardada o para lavar', 'This look has clothes put away or in the wash')); E.parS = { oc: OCASIONES.includes(oc) ? oc : 'Diario', mio: { ids: [...ids], como, fecha: '', nombre: '', cal: 0 } }; return abrirPareja(); };
  // 22/11: la campana de En pareja. El servidor dice si la suscripción de este móvil tiene los avisos de En pareja; al tocarla se activan (permiso del navegador y
  // suscripción, la misma de «Tu look de hoy» si ya la había) o se quitan (el móvil se da de baja solo si no le queda ningún aviso). En iPhone, solo con la app en la
  // pantalla de inicio: si no, una línea que lo dice
  const estadoAvisoPar = async () => { if (!AV.ok() || Notification.permission !== 'granted') return false; const reg = await navigator.serviceWorker.getRegistration(), sub = reg && await reg.pushManager.getSubscription(); if (!sub) return false;
    const r = await api('/api/push?e=' + encodeURIComponent(sub.endpoint), { tiempo: 10000 }); return r.ok ? !!(await r.json()).pareja : false; };
  async function avisoPareja(b, cap) {
    const nota = txt => { let p = cap.querySelector('.at-par-avnota'); if (!p) { p = document.createElement('p'); p.className = 'at-vj-sub at-par-avnota'; p.setAttribute('role', 'status'); cap.querySelector('h1')?.after(p); } p.textContent = txt; };
    if (AV.ios() && !AV.instalada()) return nota(t('En iPhone, los avisos llegan con TuCloset en la pantalla de inicio: en Safari, Compartir → «Añadir a pantalla de inicio».', 'On iPhone, notifications arrive with TuCloset on the home screen: in Safari, Share → «Add to Home Screen».'));
    if (!AV.ok()) return nota(t('Este navegador no admite avisos.', 'This browser does not support notifications.'));
    if (b.disabled) return; b.disabled = true;
    try {
      const reg = await navigator.serviceWorker.ready; let sub = await reg.pushManager.getSubscription();
      if (E.parAviso) {
        if (sub) { const r = await api('/api/push', { method: 'DELETE', json: { endpoint: sub.endpoint, que: 'pareja' }, tiempo: 15000 }); if (!r.ok) throw new Error('push ' + r.status); if (!(await r.json()).queda) await sub.unsubscribe().catch(() => { }); }
        E.parAviso = false; toast(t('Avisos de En pareja desactivados', 'Couple notifications off'));
      } else {
        if (Notification.permission === 'denied') return nota(AVISO_BLOQ());
        if (AV.dentroDeApp()) return nota(AVISO_NO());
        if (await Notification.requestPermission() !== 'granted') return toast(t('Sin permiso no te pueden llegar avisos', 'Without permission, notifications cannot arrive'));
        if (!sub) { const r = await api('/api/push/clave', { tiempo: 15000 }); if (!r.ok) throw new Error('clave ' + r.status);
          try { sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: deB64u((await r.json()).clave) }); } catch (x) { avisarFallo('avisos-pareja', x); return nota(AVISO_NO()); } } // 16/12 (Sheila, 4376): sin servicio de avisos, lo dice
        const j = sub.toJSON(), r = await api('/api/push', { method: 'POST', json: { endpoint: j.endpoint, keys: j.keys, pareja: 1, tz: Intl.DateTimeFormat().resolvedOptions().timeZone }, tiempo: 15000 }); if (!r.ok) throw new Error('push ' + r.status);
        E.parAviso = true; toast(t('Avisos de En pareja activados', 'Couple notifications on'));
      }
    } catch (x) { avisarFallo('avisos-pareja', x); toast(t('No se ha podido cambiar. Inténtalo de nuevo.', 'It could not be changed. Try again.')); }
    finally { b.disabled = false; b.classList.toggle('on', !!E.parAviso); b.setAttribute('aria-pressed', String(!!E.parAviso)); }
  }
  window.atAbrirPareja = () => { if (cuenta()) abrirPareja(); }; // al tocar un aviso de En pareja (sw.js y ?pantalla=pareja de app.js)
  async function abrirPareja() {
    const cap = capaDe('at-pareja', 'at-cp at-par', t('En pareja', 'As a couple')), S = E.parS = E.parS || { oc: 'Diario' };
    const cab = `<button class="x" aria-label="${t('Cerrar', 'Close')}">${X_CERRAR}</button><h1>${t('En pareja', 'As a couple')}</h1>`;
    // 22/11 (Sheila, 3172: «además debería llegar como notificación»): la campana de los avisos de En pareja, arriba a la derecha; rellena = activados
    const campana = () => `<button class="at-par-av${E.parAviso ? ' on' : ''}" data-paraviso aria-pressed="${!!E.parAviso}" aria-label="${t('Avisos de En pareja', 'Couple notifications')}" title="${t('Avisos de En pareja', 'Couple notifications')}">${icY('aviso')}</button>`;
    const enlazar = txt => `${cab}<p class="at-vj-sub">${txt}</p><button class="boton linea at-par-enl" data-parajustes>${t('Enlazar con mi pareja', 'Link with my partner')}</button>`;
    const prop = id => E.parR?.L.find(x => x.id === id), hecho = (b, cuerpo, tras) => { if (cap.dataset.ocupado) return; cap.dataset.ocupado = 1; b.disabled = true;
      return guardarProp(cuerpo).then(re => { delete cap.dataset.ocupado; if (re) { tras?.(); abrirPareja(); } else b.disabled = false; }); };
    cap.onclick = e => {
      const b = e.target.closest('.x,[data-paraviso],[data-paroc],[data-parsub],[data-parajustes],[data-parotra],[data-parcambio],[data-parmio],[data-parmas],[data-parmanda],[data-parelige],[data-parpz],[data-parno],[data-parquita],[data-parotras],[data-parok],[data-pardos],[data-parotrav]'); if (!b) return;
      if (b.classList.contains('x')) return cap.remove();
      if (b.dataset.paraviso != null) return avisoPareja(b, cap);
      if (b.dataset.parajustes != null) { cap.remove(); return panelPareja(); }
      if (b.dataset.parotra != null) { PAREJA.datos = null; return abrirPareja(); }
      if (b.dataset.paroc) { S.oc = b.dataset.paroc; S.sub = null; S.mio = undefined; S.elegir = false; S.vistas = null; return abrirPareja(); }
      if (b.dataset.parsub) { S.sub = S.sub === b.dataset.parsub ? null : b.dataset.parsub; S.vistas = null; return abrirPareja(); }
      if (b.dataset.parcambio != null) { S.elegir = true; E.parFoco = '[data-parmio="0"]'; return abrirPareja(); }
      if (b.dataset.parmio) { S.mio = E.parR.elegir[+b.dataset.parmio]; S.elegir = false; S.vistas = null; E.parFoco = '[data-parmanda]'; return abrirPareja(); }
      if (b.dataset.parmas != null) { S.vistas = S.vistas || new Set(); E.parR.tres.forEach(z => S.vistas.add(claveL(z.x))); E.parFoco = '[data-parmas]'; return abrirPareja(); }
      if (b.dataset.parmanda != null) { // mandar tu look y las tres; si ya mandaste algo para esa ocasión y ese día y aún no ha elegido, se cambia por esto
        const hoy = diaISO(new Date()), f = cap.querySelector('[data-parfecha]')?.value || hoy; if (!/^\d{4}-\d\d-\d\d$/.test(f) || f < hoy) return toast(t('Elige un día de hoy en adelante', 'Choose today or a later day'));
        const opc = E.parR.tres.map(z => z.x.ids), ya = E.parR.L.find(q => q.mia && q.oc === S.oc && q.fecha === f && !q.el.ok);
        const cuerpo = ya ? { id: ya.id, v: ya.v, yo: { ids: S.mio.ids }, opc } : { id: 'prp' + uid(), v: 0, oc: S.oc, sub: S.sub || S.mio.sub || '', fecha: f, nombre: S.mio.fecha === f ? S.mio.nombre || '' : '', cal: S.mio.cal && S.mio.fecha === f ? 1 : 0, yo: { ids: S.mio.ids }, opc };
        return hecho(b, cuerpo, () => { toast(t(`Mandado a ${E.parR.quien}`, `Sent to ${E.parR.quien}`)); S.mio = undefined; S.vistas = null; });
      }
      if (b.dataset.parelige) { const [id, i] = b.dataset.parelige.split('.'), q = prop(id); if (!q) return; E.parFoco = `[data-parok="${esc(id)}"]`; return hecho(b, { id, v: q.v, elige: E.parEd?.[id]?.[i] || q.yo.opc[+i] }); }
      if (b.dataset.parpz) { const [id, i] = b.dataset.parpz.split('.'), q = prop(id); if (q) elegirPrenda(q, +i, E.parEd?.[id]?.[i] || q.yo.opc[+i]); return; }
      if (b.dataset.parno) { const q = prop(b.dataset.parno); if (q) return hecho(b, { id: q.id, v: q.v, no: 1 }); return; }
      if (b.dataset.parquita) { const q = prop(b.dataset.parquita); if (q) return confirmar(t('¿Quitar esta propuesta?', 'Remove this proposal?'), q.mia ? t('Se borra para los dos.', 'It’s deleted for both of you.') : t('Se quita tu elección.', 'Your choice is removed.'), t('Quitar', 'Remove')).then(ok => ok && hecho(b, q.mia ? { id: q.id, v: q.v, borrar: 1 } : { id: q.id, v: q.v, elige: null })); return; }
      if (b.dataset.parotras) { // otras tres para lo que ya mandaste, mientras no haya elegido
        const q = prop(b.dataset.parotras); if (!q) return; const V = E.parVistosP = E.parVistosP || {}, vist = V[q.id] = V[q.id] || new Set(); (q.el.opc || []).forEach(l => vist.add(claveLook(l)));
        const z = tresPara(E.parR.d, q, { x: { ids: q.yo.ids, ocasion: q.oc }, ps: psDe({ ids: q.yo.ids, ocasion: q.oc }) }, vist);
        if (!z.length) { V[q.id] = null; return toast(t('No hay más que combinen con tu look', 'Nothing else goes with your look')); }
        E.parFoco = `[data-parotras="${esc(q.id)}"]`; return hecho(b, { id: q.id, v: q.v, opc: z.map(x => x.x.ids) });
      }
      if (b.dataset.parok) { const q = prop(b.dataset.parok); if (!q || cap.dataset.ocupado) return; b.disabled = true; // lo que ya estaba en el calendario de quien mandó no se repite
        return planParaDos(q, E.parR.quien, { mio: !(q.mia && q.cal), suyo: !(!q.mia && q.cal) }).then(() => abrirPareja()); }
      if (b.dataset.pardos || b.dataset.parotrav) { // los dos avatares juntos (otra vez el botón, vuelven los looks); «Otra versión», la rehace para los dos
        const otra = !!b.dataset.parotrav, q = prop(b.dataset.pardos || b.dataset.parotrav); if (!q) return; const k = clavePar(q), F = E.parFotos = E.parFotos || {}, OFF = E.parOff = E.parOff || new Set();
        E.parFoco = otra ? `[data-parotrav="${esc(q.id)}"]` : `[data-pardos="${esc(q.id)}"]`;
        if (!otra && F[k]) { if (OFF.has(k)) OFF.delete(k); else OFF.add(k); return abrirPareja(); }
        if (cap.dataset.ocupado) return; cap.dataset.ocupado = 1; b.disabled = true; b.classList.add('at-cargando'); toast(t('Un momento: tarda unos 20 segundos', 'One moment: it takes about 20 seconds'));
        return puestoPar(q, otra).then(r => { delete cap.dataset.ocupado;
          if (r.haciendo) { b.disabled = false; b.classList.remove('at-cargando'); toast(t('La foto de los dos ya se está haciendo: sale en un momento', 'The photo of you both is being made: it will appear shortly')); return setTimeout(() => cap.isConnected && abrirPareja(), 25000); }
          if (r.error) { b.disabled = false; b.classList.remove('at-cargando'); return toast(r.error); } if (F[k]) URL.revokeObjectURL(F[k]); F[k] = URL.createObjectURL(r.blob); OFF.delete(k); abrirPareja(); });
      }
    };
    if (!cuenta()) { cap.innerHTML = enlazar(t('Entra en tu cuenta y enlázala con la de tu pareja: eliges tu look y le propones tres que van con él.', 'Sign in and link your account with your partner’s: pick your look and suggest three that go with it.')); return; }
    if (!cap.querySelector('.at-par-nuevo')) cap.innerHTML = `${cab}<p class="at-vj-sub">${cargaIco()}${t('Un momento…', 'One moment…')}</p>`;
    let d; try { d = await parejaDatos(); } catch (e) { cap.innerHTML = `${cab}<p class="at-vj-sub">${t('Sin conexión. Inténtalo de nuevo.', 'No connection. Try again in a moment.')}</p>${agAc('data-parotra', 'girar', t('Probar otra vez', 'Try again'))}`; return; }
    if (!cap.isConnected) return;
    if (!d) { cap.innerHTML = enlazar(t('Enlaza tu clóset con el de tu pareja: eliges tu look y le propones tres que van con él. Cada persona conserva su cuenta y su ropa.', 'Link your closet with your partner’s: pick your look and suggest three that go with it. Each keeps their own account and clothes.')); return; }
    const subs = subsFila(S.oc); if (S.sub && !subs.some(x => x.id === S.sub)) S.sub = null;
    parOpc(d, S.oc, S.sub); const quien = d.nombre || t('Tu pareja', 'Your partner'), Q = escH(quien), PR = await propuestas();
    if (!cap.isConnected) return; if (PR) await combinadosAlCal(PR, quien);
    const hoy = diaISO(new Date()), L = PR || [], suPs = ids => (ids || []).map(id => PAREJA.ps.get(id)).filter(Boolean), miPs = (ids, oc) => psDe({ ids, ocasion: oc });
    const pend = L.filter(q => !q.mia && !q.yo.ok && !q.yo.no && q.fecha >= hoy && (q.yo.opc || []).some(l => l.some(P))), comb = L.filter(q => q.yo.ok && q.el.ok), env = L.filter(q => q.mia && !q.el.ok && q.fecha >= hoy);
    // tu look: el que ya sabes que te pones (sin lo que ya has mandado) o el que eliges; con él, las tres de tu pareja
    const ya = new Set(L.filter(q => q.mia).map(q => q.oc + '|' + claveLook(q.yo.ids)));
    if (S.mio === undefined) S.mio = misDecididos(S.oc).find(x => !ya.has(S.oc + '|' + claveLook(x.ids))) || null;
    if (S.mio && !S.mio.ids.every(P)) S.mio = null;
    let elegir = [], tres = [];
    if (!S.mio || S.elegir) elegir = paraElegir(d, S);
    else { const fijo = { x: { ids: S.mio.ids, ocasion: S.oc, como: S.mio.como }, ps: psDe({ ids: S.mio.ids, ocasion: S.oc, como: S.mio.como }) };
      tres = tresPara(d, S, fijo, S.vistas || new Set()); if (!tres.length && S.vistas) { S.vistas = null; toast(t('No hay más que combinen: vuelven las primeras', 'Nothing else goes with it: back to the first ones')); tres = tresPara(d, S, fijo, new Set()); } }
    E.parR = { L, quien, d, elegir, tres };
    await fotosPareja([...new Set([...pend.flatMap(q => suPs(q.el.ids)), ...comb.flatMap(q => suPs(lookP(q.el))), ...env.flatMap(q => (q.el.opc || []).flatMap(suPs)), ...tres.flatMap(z => z.ps)])]);
    if (!cap.isConnected) return;
    const [ancho] = caja(), W2 = Math.floor((ancho - 40 - 12) / 2), H2 = Math.round(W2 * 1.25), W3 = Math.floor((ancho - 40 - 16) / 3), H3 = Math.round(W3 * 1.25), W4 = Math.floor((ancho - 40 - 18) / 4), H4 = Math.round(W4 * 1.25);
    const cuando = q => `${q.nombre ? escH(q.nombre) : subNom(q.sub) || ocNombre(q.oc)}, ${diaTxt(q.fecha)}`;
    const chip = k => `<button class="${S.oc === k ? 'on' : ''}" data-paroc="${k}" aria-pressed="${S.oc === k}">${ocNombre(k)}${DOS}</button>`;
    // 20/11 (Gabriela: «como generé el avatar, me tiene que salir el muñequito coloreado»): con la foto hecha, la figura rellena de dorado, como en los looks probados
    const btPuesto = (q, on) => { if (planDemo() !== 'pro' || !tieneAvatar()) return ''; const k = clavePar(q), hecha = !!E.parFotos?.[k], va = !hecha && E.parAuto?.[k] === 1;
      return `<button class="ag-ac${hecha ? ' probado' : ''}${va ? ' at-cargando' : ''}" data-pardos="${esc(q.id)}" aria-pressed="${on}" aria-label="${t('Vernos puestos a los dos', 'See us both wearing them')}" title="${t('Vernos puestos a los dos', 'See us both wearing them')}">${IC_PUESTO}</button>`; };
    const secPend = q => `<section class="at-par-prop" aria-label="${t(`Lo que te propone ${quien}`, `${quien}’s suggestion`)}"><h2 class="at-par-tit">${t(`${Q} ya eligió su look`, `${Q} has chosen their look`)}</h2><p class="at-par-cuando">${cuando(q)}</p>
      <div class="at-par-fijo">${baldosaFija(suPs(q.el.ids), W2, H2, t(`Look de ${quien}`, `${quien}’s look`))}</div>
      <p class="at-par-txt">${t('Elige el tuyo', 'Pick yours')}</p>
      <div class="at-par-tres">${q.yo.opc.map((l, i) => { const ids = E.parEd?.[q.id]?.[i] || l, ps = miPs(ids, q.oc); return ps.length ? `<figure class="at-t">${baldosaFija(ps, W3, H3, `${t('Opción', 'Option')} ${i + 1}`)}
        <div class="at-par-acc">${agAc(`data-parpz="${esc(q.id)}.${i}"`, 'percha', t('Cambiar una prenda', 'Swap a garment'))}${agAc(`data-parelige="${esc(q.id)}.${i}"`, 'si', t('Me pongo este', 'I’ll wear this one'))}</div></figure>` : ''; }).join('')}</div>
      <p class="at-enlaces"><button class="at-enlace" data-parno="${esc(q.id)}">${t('Ninguno me convence', 'None of them')}</button></p></section>`;
    const secComb = q => { const k = clavePar(q), ver = !E.parOff?.has(k) && E.parFotos?.[k], apunt = (E.agenda[q.fecha]?.prp || []).includes(q.id);
      return `<section class="at-par-prop at-par-hecho" aria-label="${t('Combinados', 'Matched')}"><h2 class="at-par-tit">${t('Combinados', 'Matched')}</h2><p class="at-par-cuando">${cuando(q)}</p>
      ${ver ? `<figure class="at-par-foto"><img src="${ver}" alt="${t(`Tú y ${quien}, cada uno con su look`, `You and ${quien}, each in your look`)}"></figure>` : `<div class="at-rej2"><figure class="at-t">${baldosaFija(miPs(lookP(q.yo), q.oc), W2, H2, t('Tu look', 'Your look'))}<figcaption>${t('Tú', 'You')}</figcaption></figure><figure class="at-t">${baldosaFija(suPs(lookP(q.el)), W2, H2, t(`Look de ${quien}`, `${quien}’s look`))}<figcaption>${Q}</figcaption></figure></div>`}
      <div class="at-par-acc">${apunt ? `<span class="at-par-si" role="img" aria-label="${t('En el calendario', 'In the calendar')}" title="${t('En el calendario', 'In the calendar')}">${IC_CALSI}</span>` : q.fecha >= hoy ? agAc(`data-parok="${esc(q.id)}"`, 'cal', t('Apuntar para los dos', 'Add for both')) : ''}${btPuesto(q, !!ver)}${ver ? agAc(`data-parotrav="${esc(q.id)}"`, 'girar', t('Otra versión', 'Another version')) : ''}${agAc(`data-parquita="${esc(q.id)}"`, q.mia ? 'cerrar' : 'deshacer', q.mia ? t('Quitar', 'Remove') : t('Cambiar mi elección', 'Change my choice'))}</div></section>`; };
    const secEnv = q => `<section class="at-par-prop" aria-label="${t('Lo que has mandado', 'What you sent')}"><h2 class="at-par-tit">${q.el.no ? t(`A ${Q} no le convence ninguno`, `${Q} didn’t like any`) : t(`Mandado a ${Q}`, `Sent to ${Q}`)}</h2><p class="at-par-cuando">${cuando(q)}</p>
      <div class="at-par-tres at-par-cuatro"><figure class="at-t">${baldosaFija(miPs(q.yo.ids, q.oc), W4, H4, t('Tu look', 'Your look'))}<figcaption>${t('Tú', 'You')}</figcaption></figure>${(q.el.opc || []).map((l, i) => `<figure class="at-t">${baldosaFija(suPs(l), W4, H4, `${t('Opción', 'Option')} ${i + 1}`)}<figcaption>${i + 1}</figcaption></figure>`).join('')}</div>
      <div class="at-par-acc">${agAc(`data-parotras="${esc(q.id)}"`, 'girar', t('Otras tres', 'Three more'))}${agAc(`data-parquita="${esc(q.id)}"`, 'cerrar', t('Quitar', 'Remove'))}</div></section>`;
    const vacio = !d.prendas?.length ? t(`${Q} aún no tiene ropa en su clóset. Cuando suba la suya, aquí saldrán sus looks.`, `${Q} has no clothes in their closet yet. Once they add some, their looks will appear here.`)
      : t(`Con la ropa de ${Q} no sale nada que combine con este look. Prueba otro.`, `Nothing from ${Q}’s clothes goes with this look. Try another.`);
    const mioTxt = S.mio?.fecha ? `${S.mio.nombre ? escH(S.mio.nombre) + ', ' : ''}${diaTxt(S.mio.fecha)}` : '';
    const nuevo = `<section class="at-par-nuevo" aria-label="${t('Tu look', 'Your look')}"><h2 class="at-par-tit">${t('Tu look', 'Your look')}</h2>
      <nav class="at-fila at-cp-est at-par-ocs" aria-label="${t('Ocasión', 'Occasion')}">${OCASIONES.map(chip).join('')}</nav>
      ${subs.length ? `<div class="at-fila at-subs at-par-subs" role="group" aria-label="${t('Qué plan es', 'What kind of plan')} (${t('opcional', 'optional')})">${subs.map(x => `<button class="${x.id === S.sub ? 'on' : ''}" data-parsub="${esc(x.id)}" aria-pressed="${x.id === S.sub}">${t(x.nombre, x.en)}</button>`).join('')}</div>` : ''}
      ${elegir.length || !S.mio ? `<p class="at-par-txt">${t('¿Qué te vas a poner?', 'What will you wear?')}</p>${elegir.length ? `<div class="at-par-tres at-par-elegir">${elegir.map((x, i) => `<figure class="at-t">${baldosa(miPs(x.ids, S.oc), W3, H3, ` data-parmio="${i}" aria-label="${t('Elegir este look', 'Pick this look')}${x.fecha ? ': ' + esc((x.nombre ? x.nombre + ', ' : '') + diaTxt(x.fecha)) : ''}"`)}${x.fecha ? `<figcaption>${x.nombre ? escH(x.nombre) + ', ' : ''}${diaTxt(x.fecha)}</figcaption>` : ''}</figure>`).join('')}</div>` : `<p class="at-vj-sub">${t('Con tu ropa aún no sale un look para esta ocasión. Prueba otra.', 'Your clothes don’t make a look for this occasion yet. Try another.')}</p>`}`
      : `${mioTxt ? `<p class="at-par-cuando">${mioTxt}</p>` : ''}<div class="at-par-mio">${baldosaFija(miPs(S.mio.ids, S.oc), W2, H2, t('Tu look', 'Your look'))}<div class="at-par-acc">${agAc('data-parcambio', 'lapiz', t('Elegir otro look', 'Pick another look'))}</div></div>
      <h2 class="at-par-tit">${t(`Tres para ${Q}`, `Three for ${Q}`)}</h2>
      ${tres.length ? `<div class="at-par-tres">${tres.map((z, i) => `<figure class="at-t">${baldosaFija(z.ps, W3, H3, `${t('Opción', 'Option')} ${i + 1}${z.por ? '. ' + esc(z.por) : ''}`)}</figure>`).join('')}</div>
      <div class="at-par-manda"><label>${t('Para el día', 'For')} <input type="date" min="${hoy}" value="${S.mio.fecha && S.mio.fecha >= hoy ? S.mio.fecha : hoy}" data-parfecha></label>${agAc('data-parmas', 'girar', t('Otras tres', 'Three more'))}</div>
      <button class="at-btn at-par-mandar" data-parmanda>${t(`Mandar a ${Q}`, `Send to ${Q}`)}</button>` : `<p class="at-vj-sub">${vacio}</p>`}`}</section>`;
    cap.innerHTML = `${cab}${campana()}<p class="at-vj-sub">${t(`Elige tu look y propón a ${Q} tres que van con él.`, `Pick your look and suggest three to ${Q} that go with it.`)}</p>
      ${pend.map(secPend).join('')}${comb.map(secComb).join('')}${nuevo}${env.map(secEnv).join('')}
      <p class="at-enlaces"><button class="at-enlace" data-parajustes>${t('Gestionar el enlace', 'Manage the link')}</button></p>`; // 16/11 (Gabriela: «lo de pareja ya sale en Looks, ¿por qué ponerlo de nuevo en Ajustes?»): se gestiona desde aquí
    deslizable(cap.querySelector('.at-par-ocs')); if (cap.querySelector('.at-par-subs')) deslizable(cap.querySelector('.at-par-subs'));
    if (E.parAviso === undefined) { E.parAviso = false; estadoAvisoPar().then(v => { E.parAviso = v; const bt = cap.querySelector('[data-paraviso]'); if (bt) { bt.classList.toggle('on', v); bt.setAttribute('aria-pressed', String(v)); } }).catch(() => { }); }
    if (planDemo() === 'pro' && tieneAvatar() && permiso('avatar')) autoFotoPar(comb.filter(q => q.fecha >= hoy), cap);
    const on = cap.querySelector('.at-par-ocs .on'); if (on) requestAnimationFrame(() => on.scrollIntoView({ block: 'nearest', inline: 'center' }));
    if (E.parFoco) { cap.querySelector(E.parFoco)?.focus({ preventScroll: true }); E.parFoco = null; }
    // mientras está abierta, mira cada 20 s si tu pareja ha mandado, elegido o cambiado algo
    clearTimeout(E.parT); const firma = X => (X || []).map(x => x.id + ':' + x.v).join(), vigila = () => { E.parT = setTimeout(async () => {
      if (!cap.isConnected || PR == null) return; if (document.hidden || cap.dataset.ocupado || cap.contains(document.activeElement?.matches?.('input') ? document.activeElement : null)) return vigila();
      const P2 = await propuestas(); if (!cap.isConnected) return; if (P2 && firma(P2) !== firma(E.parR.L)) return abrirPareja(); vigila(); }, 20000); };
    if (PR) vigila();
  }

  /* ---------- ¿ME LO COMPRO?, en Looks → Ideas (08/11, Gabriela: «uno escanea piezas en tiendas y que la app le diga un porcentaje de utilidad, es decir, si
     tendría muchas combinaciones en su clóset»): una foto en la tienda; se le quita el fondo como al subir y el motor la prueba con tu ropa en su temporada
     (Motor.utilidad): de tus prendas que irían con ella, con cuántas sale en algún look bueno; cuántos looks, para qué ocasiones, si ya tienes algo igual y
     los mejores looks. No se guarda nada: si la compras, «La he comprado» la lleva a Subir con todo rellenado ---------- */
  const NOM_CON = { Arriba: ['prendas de abajo', 'bottoms'], Abajo: ['prendas de arriba', 'tops'], Vestidos: ['zapatos y abrigos', 'shoes and coats'], Abrigo: ['prendas', 'garments'], Calzado: ['prendas', 'garments'], Bolsos: ['prendas', 'garments'], Accesorios: ['prendas', 'garments'] };
  // 23/11 (Gabriela: «el jersey pone 100 % utilidad y tiene uno parecido? eso no tiene sentido»): con algo parecido, la cifra es lo que aporta de nuevo (Motor.utilidad, `aporta`)
  // 17/12 (Sheila, 16/12, nota de voz 4410: «si saca un 75 %… está verde, entre 35 y 74 amarillo y menos de 35 rojo… según las directrices que tenemos de no comprar»):
  // el número lleva un nivel con color, palabra e icono. Los cortes son los de las frases de siempre, para que el color no contradiga nunca a la frase:
  // desde UT_ALTA dice «mucho partido» (verde); por debajo de UT_BAJA, «te aporta poco» o «casi no combina» (rojo); en medio, amarillo
  const UT_ALTA = 70, UT_BAJA = 20;
  const nivelUtil = v => v == null ? null : v >= UT_ALTA ? 'alta' : v >= UT_BAJA ? 'media' : 'baja';
  const NIVEL_TXT = { alta: ['Utilidad alta', 'High use'], media: ['Utilidad media', 'Medium use'], baja: ['Utilidad baja', 'Low use'] };
  // el icono, tres barras como las de la cobertura: llenas según el nivel (así el nivel se lee también sin ver el color)
  const icNivel = n => { const k = { alta: 3, media: 2, baja: 1 }[n]; return `<svg viewBox="0 0 18 14" aria-hidden="true">${[[1, 9, 4], [7, 5, 8], [13, 1, 12]].map(([x, y, h], i) => `<rect x="${x}" y="${y}" width="4" height="${h}"${i < k ? '' : ' class="vac"'}/>`).join('')}</svg>`; };
  const fraseUtil = u => u.bano ? t('Es ropa de baño: no entra en tus looks de diario', 'It’s swimwear: it stays out of your everyday looks') : !u.nLooks ? t('Con tu ropa no sale ningún look con ella', 'Your clothes don’t make any look with it')
    : u.aporta != null ? (u.aporta < UT_BAJA ? t('Ya tienes algo parecido, así que te aporta poco', 'You already have something similar, so it adds little') : t('Ya tienes algo parecido, pero suma looks nuevos', 'You already have something similar, but it adds new looks'))
    : u.pct >= UT_ALTA ? t('Le sacarías mucho partido', 'You’d get a lot of wear from it') : u.pct >= 45 ? t('Le sacarías partido', 'You’d get good wear from it')
    : u.pct >= UT_BAJA ? t('Combina con poco de lo que tienes', 'It goes with little of what you have') : t('Casi no combina con tu ropa', 'It barely goes with your clothes');
  // 17/12 (Sheila, 4409: «esto de dos de sus 6 looks no los sacas ya con tu ropa es un poco difícil de comprender»): en positivo y diciendo qué pasa con los demás
  const fraseNuevos = u => { const n = u.nNuevos, N = u.nLooks, r = N - n;
    if (!n) return N === 1 ? t('Su look ya lo haces con tu ropa', 'You can already make its look') : t(`Sus ${N} looks ya los haces con tu ropa`, `You can already make its ${N} looks`);
    if (n === N) return N === 1 ? t('Su look es nuevo para tu clóset', 'Its look is new to your closet') : t(`Sus ${N} looks son nuevos para tu clóset`, `Its ${N} looks are new to your closet`);
    return t(`${n} de sus ${N} looks ${n === 1 ? 'es nuevo' : 'son nuevos'}; ${r === 1 ? 'el otro ya lo haces' : `los otros ${r} ya los haces`} con tu ropa`,
      `${n} of its ${N} looks ${n === 1 ? 'is' : 'are'} new; you can already make the other ${r === 1 ? 'one' : r}`); };
  function prendaCompra(it) { // la prenda tal y como la vería el motor, sin guardarla
    const p = { id: it.pid, nombre: it.nombre, tipo: it.tipo, color: it.color, x: it.x, catM: it.catM, detalles: it.detalles || [], color2: it.color2, estampado: it.estampado, est: it.est, usos: [], estado: '' };
    if (it.alfa) { p.cat = it.alfa; p.catAR = it.alfaAR; } else p.foto = it.blob;
    p.estacion = it.estacion = estacionPorPrenda(p); return p;
  }
  function calcularCompra(C) {
    C.p = prendaCompra(C.it);
    // 17/12 (Sheila, 4413: «dice que haría 17 looks… la mayoría de los 6 que me muestran no me gustan»): todos sus looks, no solo 6; se enseñan 6 y, con cada «Ver más», 12 más
    C.u = Motor.utilidad({ prenda: C.p, prendas: activas(), perfil: E.perfil, hoy: hoyISO(), excluir: E.perfil?.gustos?.fuera || [], colorEstacion: EST_COLOR[E.perfil?.colores?.est], complementos: true, n: 999 });
    C.ver = CM_VER;
  }
  const CM_VER = 6, CM_MAS = 12; // los looks que se ven al principio y los que añade cada «Ver más» (un jersey puede tener más de 150)
  // 17/12 (Sheila, 4408: «primero tiene que haber un aceptar para cuando corrige, y segundo, donde dice nombre, deberías deslizar para elegir el tipo de prenda»):
  // el tipo se elige de una lista (categoría y tipo juntos, como en las tiendas) y manda sobre el nombre: el nombre es solo cómo se llama. Lo corregido
  // se queda en un borrador (C.bor) y se aplica todo junto con «Aceptar»
  const valTipo = (c, x) => `${c}|${x || ''}`;
  function opsTipo(cat, x) {
    const h = E.perfil?.ropa === 'hombre', en0 = idioma() === 'en' ? 1 : 0;
    return CATS_ORDEN.filter(c => c === cat || !(h && ['Faldas', 'Vestidos', 'Tops'].includes(c))).map(c => {
      const subs = (SUBCATS[c] || []).filter(k => NOM_X[k] && (k === x || !(h && SUB_MUJER.has(k)))), sel = c === cat ? (subs.includes(x) ? x : '') : null;
      const sin = sel === '' ? `<option value="${valTipo(c)}" selected>${catTxt(c)}</option>` : '';
      return `<optgroup label="${esc(catTxt(c))}">${sin}${subs.map(k => `<option value="${valTipo(c, k)}"${k === sel ? ' selected' : ''}>${NOM_X[k][en0]}</option>`).join('')}</optgroup>`;
    }).join('');
  }
  const nombreDe = (c, x, color) => (x && NOM_X[x] ? nombreReconocido(x, color) : null) || nombreSubida({ tipo: TIPO_DE_CAT[c], color }, c);
  function borradorCompra(C) { const it = C.it, cat = catDe(C.p); return { cat, x: subDe(cat, it.x, it.nombre) || null, nombre: it.nombre, color: it.color, propio: !!it.propio }; }
  function abrirCompra() {
    const cap = capaDe('at-compra', 'at-cm', t('Antes de comprar', 'Before you buy')), C = E.compra = E.compra || { fase: 'foto' };
    const X = `<button class="x" aria-label="${t('Cerrar', 'Close')}">${X_CERRAR}</button>`, h1 = `<h1>${t('Antes de comprar', 'Before you buy')}</h1>`;
    let verMas = null;
    const foto = txt => `<label class="at-btn at-cm-foto">${txt}<input type="file" accept="image/*" data-cmfoto aria-label="${txt}"></label>`;
    if (C.fase === 'foto') cap.innerHTML = `${X}${h1}<p class="at-vj-sub">${t('Haz una foto de la prenda en la tienda y comprueba cuánto partido le sacarías con tu ropa.', 'Take a photo in the shop and I’ll tell you how much wear you’d get from it with your clothes.')}</p>
      <div class="at-cm-guia" aria-hidden="true"><svg viewBox="0 0 24 24"><use href="#ic-camara"/></svg></div>
      ${C.error ? `<p class="at-cm-error" role="alert">${esc(C.error)}</p>` : ''}${foto(t('Hacer o elegir una foto', 'Take or choose a photo'))}
      <p class="at-cm-pie">${t('La prenda sola, colgada o en la mano. La foto no se guarda en tu clóset.', 'Just the garment, hanging or in your hand. The photo isn’t saved to your closet.')}</p>`;
    else if (C.fase === 'mirando') cap.innerHTML = `${X}${h1}${C.url ? `<div class="at-cm-prenda"><img src="${C.url}" alt=""></div>` : ''}<p class="at-vj-sub" role="status">${t('Mirando la prenda y probándola con tu ropa…', 'Looking at the garment and trying it with your clothes…')}</p>`;
    else {
      const { it, u } = C, [ancho] = caja(), TW = Math.floor((ancho - 40 - 12) / 2), TH = Math.round(TW * 1.25), nom = NOM_CON[it.tipo] || NOM_CON.Abrigo, L = x => x[en() ? 1 : 0];
      // el tiro (pantalones, faldas) o el largo (lo de arriba) cambian mucho: con «prefiero no enseñar la cintura», un pantalón de tiro bajo casi no va con tops cortos
      const fc = Motor.ficha(C.p), forma = it.tipo === 'Abajo' && fc.subtipo !== 'malla' ? [t('Tiro', 'Rise'), 'tiro', [['alto', t('Alto', 'High')], ['medio', t('Medio', 'Mid')], ['bajo', t('Bajo', 'Low')]]]
        : it.tipo === 'Arriba' ? [t('Hasta dónde llega', 'Where it ends'), 'largo', [['crop', t('Sobre el ombligo', 'Above the navel')], ['cintura', t('Cintura', 'Waist')], ['cadera', t('Cadera', 'Hip')], ['largo', t('Más abajo', 'Longer')]]] : null;
      const par = u.parecidas.map(P).filter(Boolean).slice(0, 3), psL = x => conZapato(x.ids.map(id => id === C.p.id ? C.p : P(id)).filter(Boolean), specDe(x), x.como);
      const B = C.bor || borradorCompra(C), tesela = x => `<figure class="at-t">${baldosaFija(psL(x), TW, TH, ocNombre(x.ocasion))}<figcaption>${esc(ocNombre(x.ocasion))}</figcaption></figure>`;
      // «Ver más», dentro de la misma lista: cada toque añade los 12 siguientes hasta llegar a todos (u.nLooks)
      const botonMas = () => { const q = u.looks.length - Math.min(u.looks.length, C.ver || CM_VER); return q > 0 ? `<p class="at-cm-masp"><button type="button" class="at-enlace at-cm-mas" data-cmmas aria-controls="at-cm-looks">${t(`Ver más (${q})`, `See more (${q})`)}</button></p>` : ''; };
      verMas = () => { // añade los siguientes sin volver a pintar la capa (la posición y lo de arriba se quedan igual) y lleva el foco al primero nuevo
        const rej = cap.querySelector('#at-cm-looks'), desde = C.ver || CM_VER; if (!rej) return; C.ver = desde + CM_MAS;
        rej.insertAdjacentHTML('beforeend', u.looks.slice(desde, C.ver).map(tesela).join(''));
        const nuevo = rej.children[desde]; cap.querySelector('.at-cm-masp')?.remove(); rej.insertAdjacentHTML('afterend', botonMas());
        if (nuevo) { nuevo.tabIndex = -1; nuevo.focus({ preventScroll: true }); nuevo.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } };
      cap.innerHTML = `${X}${h1}
        <div class="at-cm-prenda"><img src="${urlCat(C.p)}" alt="${esc(it.nombre)}"></div>
        <p class="at-cm-nom">${esc(it.nombre)}</p>
        ${u.pct != null ? `<p class="at-cm-pct"><b>${u.aporta ?? u.pct}</b><span>%</span></p><p class="at-cm-nivel at-cm-n-${nivelUtil(u.aporta ?? u.pct)}">${icNivel(nivelUtil(u.aporta ?? u.pct))}<span>${L(NIVEL_TXT[nivelUtil(u.aporta ?? u.pct)])}</span></p><p class="at-cm-frase">${fraseUtil(u)}</p>` : `<p class="at-cm-frase">${fraseUtil(u)}</p>`}
        <ul class="at-cm-datos">
          ${u.posibles ? `<li>${t(`Va con ${u.con.length} de tus ${u.posibles} ${L(nom)} de su temporada`, `Goes with ${u.con.length} of your ${u.posibles} ${L(nom)} for its season`)}</li>` : ''}
          ${u.nLooks && u.nNuevos != null ? `<li class="at-cm-nuevos">${fraseNuevos(u)}</li>`
            : u.nLooks ? `<li>${t(`${u.nLooks} ${u.nLooks === 1 ? 'look' : 'looks'}: ${u.ocasiones.map(ocNombre).join(', ').toLowerCase()}`, `${u.nLooks} looks: ${u.ocasiones.map(ocNombre).join(', ').toLowerCase()}`)}</li>` : ''}
        </ul>
        ${forma ? `<div class="at-cm-fb"><p class="at-cm-et" id="at-cm-fe">${forma[0]}</p><div class="at-fila at-cm-forma" role="group" aria-labelledby="at-cm-fe" style="--n:${forma[2].length > 3 ? 2 : forma[2].length}">${forma[2].map(([k, n]) => `<button class="${it.est?.[forma[1]] === k ? 'on' : ''}" data-cmforma="${k}" aria-pressed="${it.est?.[forma[1]] === k}">${n}${DOS}</button>`).join('')}</div>${it.est?.[forma[1]] ? '' : `<p class="at-cm-pie">${t('Márcalo: cambia mucho con qué lo puedes llevar.', 'Mark it: it changes a lot what you can wear it with.')}</p>`}</div>` : ''}
        ${par.length ? `<div class="at-cm-par"><p>${t('Ya tienes algo muy parecido', 'You already have something very similar')}</p><div>${par.map(q => `<button class="at-cm-parb" data-cmficha="${esc(q.id)}" aria-label="${esc(q.nombre)}"><img src="${urlCat(q)}" alt=""><span>${esc(q.nombre)}</span></button>`).join('')}</div></div>` : ''}
        <details class="at-cm-corr"${C.bor ? ' open' : ''}><summary>${t('¿No es esto? Corrígelo', 'Not right? Fix it')}</summary>
          <label class="campo at-cm-campo"><span>${t('Tipo de prenda', 'Type of garment')}</span><select data-cmtipo>${opsTipo(B.cat, B.x)}</select></label>
          <label class="campo at-cm-campo"><span>${t('Nombre', 'Name')}</span><input data-cmnom value="${esc(B.nombre)}" autocomplete="off"></label>
          <div class="campo at-cm-campo" role="group" aria-labelledby="at-cm-colet"><span id="at-cm-colet">${t('Color', 'Colour')}</span><div class="at-cm-col">${COLORES.filter(([c]) => c !== 'Estampado').map(([c, h]) => `<button type="button" class="${c === B.color ? 'on' : ''}" data-cmcolor="${c}" title="${nomColor(c)}" aria-label="${nomColor(c)}" aria-pressed="${c === B.color}" style="background:${h}"></button>`).join('')}</div><p class="col-nom">${B.color ? nomColor(B.color) : ''}</p></div>
          <button type="button" class="at-btn at-cm-ok" data-cmok>${t('Aceptar', 'Accept')}</button>
        </details>
        ${u.looks.length ? `<h2 class="at-vj-h2">${t('Así te la pondrías', 'How you’d wear it')}</h2><div class="at-rej2 at-vj-dias" id="at-cm-looks">${u.looks.slice(0, C.ver || CM_VER).map(tesela).join('')}</div>${botonMas()}` : ''}
        <div class="at-cm-bts"><button class="at-btn" data-cmanadir>${t('La he comprado: a mi clóset', 'I bought it: add to my closet')}</button>${planDemo() === 'pro' ? `<button class="at-btn at-btn-2" data-cmprobar>${t('Probármela', 'Try it on')}</button>` : '' /* 18/12 (Gabriela, panel: probador) */}${foto(t('Probar otra prenda', 'Try another garment')).replace('at-btn at-cm-foto', 'at-enlace at-cm-foto at-cm-otra')}</div>`;
    }
    cap.querySelectorAll('[data-cmfoto]').forEach(inp => inp.onchange = async e => {
      const file = e.target.files?.[0]; e.target.value = ''; if (!file) return;
      if (C.url) URL.revokeObjectURL(C.url); Object.assign(C, { fase: 'mirando', error: null, corr: false, bor: null, url: URL.createObjectURL(file) }); abrirCompra(); cap.scrollTop = 0;
      try {
        const r = await procesarPrenda(file, { alfa: true });
        if (r.noPrenda) throw new Error(t('Esta foto no parece una prenda. Prueba con la prenda sola, sin gente delante.', 'This photo doesn’t look like a garment. Try with just the garment, nobody in front.'));
        C.it = Object.assign(r, { id: uid(), pid: 'compra-' + uid(), estado: 'listo', url: URL.createObjectURL(r.blob), nombre: nombreReconocido(r.x, r.color) || (r.cat ? nombreSubida(r, r.cat) : nombreAuto(r.tipo, r.color)) });
        await new Promise(res => requestAnimationFrame(() => setTimeout(res, 30))); // que se vea «Mirando…» antes del cálculo
        calcularCompra(C); C.fase = 'listo';
      } catch (x) { C.fase = 'foto'; C.error = x?.message && !/^[A-Z]\w+Error/.test(x.message) ? x.message : t('No se ha podido leer la foto. Prueba con otra.', 'I couldn’t read the photo. Try another one.'); }
      if (cap.isConnected) { abrirCompra(); cap.scrollTop = 0; }
    });
    const rehacer = () => { C.corr = true; calcularCompra(C); const y = cap.scrollTop; abrirCompra(); cap.scrollTop = y; };
    // la corrección, en borrador: abrirla lo crea con lo de ahora; cerrarla sin «Aceptar» lo descarta
    const det = cap.querySelector('.at-cm-corr'), selT = cap.querySelector('[data-cmtipo]'), nm = cap.querySelector('[data-cmnom]');
    if (det) det.ontoggle = () => { if (det.open && !C.bor) C.bor = borradorCompra(C); else if (!det.open && C.bor) { C.bor = null; const y = cap.scrollTop; abrirCompra(); cap.scrollTop = y; } };
    const autoNom = () => { const B = C.bor; if (!B || B.propio || !nm) return; B.nombre = nombreDe(B.cat, B.x, B.color); nm.value = B.nombre; };
    if (selT) selT.onchange = e => { const B = C.bor = C.bor || borradorCompra(C), [c, x] = e.target.value.split('|'); B.cat = c; B.x = x || null; autoNom(); };
    if (nm) nm.oninput = e => { const B = C.bor = C.bor || borradorCompra(C); B.nombre = e.target.value; B.propio = !!e.target.value.trim(); };
    cap.onclick = e => {
      const b = e.target.closest('.x,[data-cmcolor],[data-cmok],[data-cmmas],[data-cmanadir],[data-cmficha],[data-cmforma],[data-cmprobar]'); if (!b) return;
      if (b.dataset.cmmas != null) return verMas?.();
      // 18/12 (Gabriela, panel: probador): «Probármela» abre el Probador con esta prenda puesta; la flecha del Probador vuelve aquí (E.compra se queda)
      if (b.dataset.cmprobar != null) { if (!C.p) return; cap.remove(); return abrirProbadorCon(C.p, C.it); }
      if (b.dataset.cmforma) { const it = C.it, k = it.tipo === 'Abajo' ? 'tiro' : 'largo'; it.est = { ...(it.est || {}) }; if (it.est[k] === b.dataset.cmforma) delete it.est[k]; else it.est[k] = b.dataset.cmforma; return rehacer(); }
      if (b.classList.contains('x')) { if (C.url) URL.revokeObjectURL(C.url); E.compra = null; return cap.remove(); }
      if (b.dataset.cmcolor) { const B = C.bor = C.bor || borradorCompra(C), c = b.dataset.cmcolor; if (c === B.color) return; B.color = c;
        cap.querySelectorAll('[data-cmcolor]').forEach(x => { const on = x.dataset.cmcolor === c; x.classList.toggle('on', on); x.setAttribute('aria-pressed', String(on)); });
        const cn = cap.querySelector('.at-cm-corr .col-nom'); if (cn) cn.textContent = nomColor(c); return autoNom(); }
      if (b.dataset.cmok != null) { // «Aceptar»: el tipo elegido manda (categoría → tipo del motor); el nombre, si está vacío, el del tipo
        const B = C.bor || borradorCompra(C), it = C.it, tipo = TIPO_DE_CAT[B.cat]; if (!tipo) return;
        if (tipo !== it.tipo) delete it.est;
        Object.assign(it, { tipo, catM: B.cat, x: B.x || null, color: B.color, nombre: B.nombre.trim() || nombreDe(B.cat, B.x, B.color) });
        if (B.propio && B.nombre.trim()) it.propio = 1; else delete it.propio;
        it.corregida = 1; // al guardarla, la IA de las prendas viejas (clasificarViejas de app.js) no le vuelve a cambiar el tipo
        C.bor = null; C.corr = false; calcularCompra(C); abrirCompra(); cap.scrollTop = 0;
        cap.querySelector('.at-cm-pct, .at-cm-frase')?.setAttribute('tabindex', '-1'); cap.querySelector('.at-cm-pct, .at-cm-frase')?.focus({ preventScroll: true });
        return toast(t('Corregido', 'Fixed')); }
      if (b.dataset.cmficha) { cap.remove(); return abrirFicha(b.dataset.cmficha); }
      if (b.dataset.cmanadir != null) { // a Subir, con la foto y lo corregido; desde ahí se guarda como cualquier prenda
        const it = C.it; delete it.alfa; delete it.alfaAR; delete it.pid; delete it.propio; if (it.catM) it.cat = it.catM; if (it.corregida) it.clas = 1; delete it.corregida;
        cap.remove(); E.compra = null; E.subida = [it]; E.sDet = null; ir('subir', 1); pintarSubida();
      }
    };
  }

  // 18/12 (Gabriela, panel: «en inspírate pon recrea look y inspírate en… porque como está puesto está confuso»): los dos botones se llaman «Recrear un look» e
  // «Inspírate en…», como sus pantallas (antes, «Con una foto mía» y «Con un estilo»)
  // 15/12 (cambio 5): «Inspírate» elige entre recrear un look de una foto suya y los looks de un estilo; cada uno abre lo de siempre
  function abrirInspElige() {
    const bot = (k, tit, sub, pro) => `<button class="at-insp-op" data-insop="${k}"><span class="at-insp-op-t">${tit}${pro ? '<span class="dg-pro">Pro</span>' : ''}</span><span class="at-insp-op-s">${sub}</span></button>`;
    const pan = abrirPanel(t('Inspírate', 'Get inspired'), `<div class="at-insp-ops">${bot('foto', t('Recrear un look', 'Recreate a look'), t('Sube un look que te guste y se recrea con tu ropa.', 'Upload a look you like and it’s recreated with your clothes.'))}${bot('estilo', t('Inspírate en…', 'Get inspired by…'), t('Elige una referencia y verás looks con tu ropa.', 'Pick a reference and see looks with your clothes.'), planDemo() !== 'pro')}</div>`,
      p => p.addEventListener('click', e => { const b = e.target.closest('[data-insop]'); if (!b) return; p.remove(); return b.dataset.insop === 'foto' ? abrirRecrear() : abrirInspira(); }));
    pan.querySelector('[data-insop]')?.focus({ preventScroll: true });
  }
  /* ---------- INSPÍRATE EN… (Pro; equipo/moda/2026-10-22-inspirate-en.md, «sí a todos» de Gabriela el 22/10): once arquetipos de estilo, sin nombres de
     famosas ni fotos (recomendación de la nota legal hasta que Legal diga otra cosa). Al elegir uno, el motor busca looks con tu ropa como si tus estilos
     fueran los suyos (solo para esa búsqueda: tu perfil no cambia) y se ordenan por las fórmulas que comparten esos estilos. ---------- */
  /* ---------- ¿QUÉ ROPA LLEVAS? (Gabriela, 03/11: «¿dónde te preguntan el sexo? … hay cosas que cambian si eres masculino, por ejemplo los modelos
     a inspirarse»; eligió «al crear la cuenta y en Yo»): se pregunta una vez al entrar (con «Ahora no», vuelve en la próxima sesión) y se cambia en Yo → Mi estilo.
     Cambia las referencias de Inspírate, lo que te vendría bien y, con ropa de hombre, quita las fórmulas solo de mujer. ---------- */
  const ROPAS = [['mujer', ['Ropa de mujer', 'Womenswear']], ['hombre', ['Ropa de hombre', 'Menswear']], ['dos', ['De las dos', 'Both']]];
  async function ponerRopa(v) { E.perfil = Object.assign(E.perfil || {}, { ropa: v }); E.inspG = null; E.propuestas = []; await guardar(); }
  // 05/11 (Gabriela: «que la app no me pregunte cada vez que entro si uso ropa de mujer o de hombre, ya con una vez es suficiente; siempre se podrá editar»):
  // se pregunta una sola vez por cuenta (`perfil.ropaVista`, también en este móvil) y nunca antes de bajar los datos de la nube; «Ahora no» también cuenta. Se cambia en Yo → Mi estilo.
  const ropaLuego = () => { try { return !!E.perfil?.ropaVista || !!localStorage.getItem('tc_ropa_vista') || window.top !== window || (cuenta() && !E.nubeBajada); } catch (e) { return true; } };
  function preguntarRopa() {
    if ($('at-ropa') || E.perfil?.ropa || ropaLuego()) return;
    const cap = document.createElement('div'); cap.id = 'at-ropa'; cap.className = 'ay-capa at-vj at-ropa'; cap.setAttribute('role', 'dialog'); cap.setAttribute('aria-modal', 'true'); cap.setAttribute('aria-labelledby', 'at-ropa-t');
    cap.innerHTML = `<h1 id="at-ropa-t" tabindex="-1">${t('¿Qué ropa llevas?', 'What do you wear?')}</h1><p class="at-vj-sub">${t('Para proponerte looks y referencias a tu medida.', 'So your looks and references fit you.')}</p>
      <div class="at-ropa-ops">${ROPAS.map(([v, n]) => `<button class="at-btn" data-ropa="${v}">${n[en() ? 1 : 0]}</button>`).join('')}</div>
      <button class="at-enlace" data-ropa="">${t('Ahora no', 'Not now')}</button>`;
    document.body.append(cap); $('at-ropa-t').focus({ preventScroll: true });
    try { localStorage.setItem('tc_ropa_vista', '1'); } catch (x) { }
    cap.onclick = async e => { const b = e.target.closest('[data-ropa]'); if (!b) return; cap.remove(); E.perfil = Object.assign(E.perfil || {}, { ropaVista: 1 }); if (b.dataset.ropa) { await ponerRopa(b.dataset.ropa); if (E.pantalla === 'hoy') pintarHoy(); preguntarHoyUno(); } else await guardar(); };
  }
  // 19/11 (Sheila, 2914, 3065 y 3071: fatiga de decisión con varios looks en Hoy; «debe ser una opción inicial al decidir cómo va a funcionar tu app»): justo después de
  // «¿Qué ropa llevas?», y una vez a quien ya la contestó, «¿Cuántos looks quieres en Hoy?»; se guarda en perfil.hoyUno y se cambia en Yo → Ajustes. Mismo diálogo (#at-ropa)
  function preguntarHoyUno() {
    let visto = true; try { visto = !!localStorage.getItem('tc_hoyuno_visto') || window.top !== window || (cuenta() && !E.nubeBajada); } catch (e) { }
    if ($('at-ropa') || $('at-gusto') || $('at-gu-preg') || document.querySelector('dialog[open]') || !E.perfil || E.perfil.hoyUno != null || visto) return;
    if (EV2 && !(E.pantalla === 'hoy' && E.propuestas.length)) return; // 15/12, entrada nueva: espera a que Hoy enseñe un look (con el clóset vacío no se entiende la pregunta)
    const cap = document.createElement('div'); cap.id = 'at-ropa'; cap.className = 'ay-capa at-vj at-ropa'; cap.setAttribute('role', 'dialog'); cap.setAttribute('aria-modal', 'true'); cap.setAttribute('aria-labelledby', 'at-ropa-t');
    cap.innerHTML = `<h1 id="at-ropa-t" tabindex="-1">${t('¿Cuántos looks quieres en Hoy?', 'How many looks do you want in Today?')}</h1><p class="at-vj-sub">${t('Lo cambias cuando quieras en Yo → Ajustes.', 'You can change it any time in Me → Settings.')}</p>
      <div class="at-ropa-ops"><button class="at-btn" data-hoyuno="1">${t('Uno al día', 'One a day')}</button><button class="at-btn" data-hoyuno="0">${t('Varios para elegir', 'Several to choose from')}</button></div>${EV2 ? `<button class="at-enlace" data-hoyuno="">${t('Ahora no', 'Not now')}</button>` : ''}`;
    document.body.append(cap); $('at-ropa-t').focus({ preventScroll: true });
    try { localStorage.setItem('tc_hoyuno_visto', '1'); } catch (x) { }
    cap.onclick = async e => { const b = e.target.closest('[data-hoyuno]'); if (!b) return; cap.remove(); if (b.dataset.hoyuno === '') return; /* 15/12, entrada nueva: «Ahora no» deja lo de siempre (varios) y no vuelve a preguntar */ E.perfil.hoyUno = b.dataset.hoyuno === '1'; E.hoyIdx = 0; await guardar(); programarNube(); if (E.pantalla === 'hoy') pintarHoy(); };
  }

  // 15/12 (cambio 12, B9 de depurar; Gabriela: las preguntas del primer día «en una sola ventana», y «que siempre se puedan cambiar después»): «¿Qué ropa llevas?» y
  // «¿Cuántos looks quieres en Hoy?» en el mismo diálogo (#at-ropa), cada una con sus opciones; al contestar la última se guarda y se cierra. Si solo queda una, sale
  // sola, como antes. «Ahora no» cuenta como vista para las dos. Se cambian en Yo › Mi estilo (la ropa) y Yo › Ajustes (los looks de Hoy). «Afina tus looks» ya no
  // se ofrece solo: está en Yo › Mi estilo. preguntarRopa y preguntarHoyUno quedan para quien las llame
  function preguntarPrimerDia() {
    if ($('at-ropa') || $('at-gusto') || $('at-gu-preg') || document.querySelector('dialog[open]') || !E.perfil) return;
    let visto = true; try { visto = !!localStorage.getItem('tc_hoyuno_visto') || window.top !== window || (cuenta() && !E.nubeBajada); } catch (e) { }
    const pRopa = !E.perfil.ropa && !ropaLuego(), pHoy = E.perfil.hoyUno == null && !visto && !(EV2 && !(E.pantalla === 'hoy' && E.propuestas.length));
    if (!pRopa && !pHoy) return;
    const dos = pRopa && pHoy, S = {}, tRopa = t('¿Qué ropa llevas?', 'What do you wear?'), tHoy = t('¿Cuántos looks quieres en Hoy?', 'How many looks do you want in Today?');
    const grupo = (tit, k, ops) => `${dos ? `<h2 class="at-pd-t" id="at-pd-${k}">${tit}</h2>` : ''}<div class="at-uso at-pd-ops" role="group" aria-label="${tit}">${ops.map(([v, n]) => `<button type="button" class="at-uso-b" data-${k}="${v}" aria-pressed="false">${n}</button>`).join('')}</div>`; // como «La uso para» de la ficha
    const cap = document.createElement('div'); cap.id = 'at-ropa'; cap.className = 'ay-capa at-vj at-ropa at-pd'; cap.setAttribute('role', 'dialog'); cap.setAttribute('aria-modal', 'true'); cap.setAttribute('aria-labelledby', 'at-ropa-t');
    cap.innerHTML = `<h1 id="at-ropa-t" tabindex="-1">${dos ? t('Antes de empezar', 'Before you start') : pRopa ? tRopa : tHoy}</h1><p class="at-vj-sub">${dos ? t('Lo cambias cuando quieras en Yo.', 'You can change it any time in Me.') : pRopa ? t('Lo cambias cuando quieras en Yo → Mi estilo.', 'You can change it any time in Me → My style.') : t('Lo cambias cuando quieras en Yo → Ajustes.', 'You can change it any time in Me → Settings.')}</p>`
      + (pRopa ? grupo(tRopa, 'ropa', ROPAS.map(([v, n]) => [v, n[en() ? 1 : 0]])) : '') + (pHoy ? grupo(tHoy, 'hoyuno', [['1', t('Uno al día', 'One a day')], ['0', t('Varios para elegir', 'Several to choose from')]]) : '')
      + `<button class="at-enlace" data-pdno>${t('Ahora no', 'Not now')}</button>`;
    document.body.append(cap); $('at-ropa-t').focus({ preventScroll: true });
    const fin = async () => {
      cap.remove(); E.perfil = Object.assign(E.perfil || {}, pRopa ? { ropaVista: 1 } : {});
      try { if (pRopa) localStorage.setItem('tc_ropa_vista', '1'); if (pHoy) localStorage.setItem('tc_hoyuno_visto', '1'); } catch (x) { }
      if (S.ropa) await ponerRopa(S.ropa); if (S.hoyuno != null) { E.perfil.hoyUno = S.hoyuno === '1'; E.hoyIdx = 0; }
      await guardar(); if (S.ropa || S.hoyuno != null) programarNube(); if (E.pantalla === 'hoy') pintarHoy(); else if (E.pantalla === 'closet' && S.ropa) pintarCloset();
    };
    cap.onclick = async e => {
      if (e.target.closest('[data-pdno]')) return fin();
      const b = e.target.closest('[data-ropa],[data-hoyuno]'); if (!b) return; const k = b.dataset.ropa != null ? 'ropa' : 'hoyuno';
      S[k] = b.dataset[k]; b.parentNode.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
      if ((!pRopa || S.ropa) && (!pHoy || S.hoyuno != null)) { await new Promise(r => setTimeout(r, dos ? 250 : 0)); return fin(); }
      cap.querySelector('#at-pd-hoyuno')?.scrollIntoView({ block: 'nearest' });
    };
  }

  /* ---------- TU GUSTO (Sheila, 11/11: «Deberías diseñar un mecanismo con al menos unos 10 primeros outfits sugeridos por ti de me lo pondría o no me lo
     pondría con la ropa de la usuaria para que detecte si le gusta lo que le propones»). Diez looks de su ropa, variados (fórmulas, estilos y ocasiones
     distintos, sin repetir prendas si se puede), uno a uno. Cada respuesta: las parejas de prendas suman o restan (como el corazón y «Me lo pongo»), el «no»
     saca ese look de las propuestas, y el estilo y la fórmula del look van a perfil.calib, que el motor usa al proponer (reglas U14–U17). Se ofrece una vez
     en Hoy con 10 prendas o más y está siempre en Yo → Mi estilo → Tu gusto. Para todos los planes: no gasta IA. ---------- */
  const GU_OC = ['Diario', 'Oficina', 'Noche', 'Evento', 'Viaje'];
  function lookCalib(n = 10) {
    const hoy = hoyISO(), vistos = new Set([...(E.perfil?.calib?.r || []).map(x => x.k), ...(E.perfil?.gustos?.fuera || [])]), cand = [];
    // no es sobre el tiempo de hoy, es sobre su gusto: el de hoy y un día templado (20°, sin lluvia), y también los looks que solo piden abrigo encima
    const W = [E.tiempo, { ...(E.tiempo || {}), t: 20, sens: 20, max: 23, min: 15, lluvia: 0, lluviaH: null, viento: 8, hum: 50, uv: 4 }].filter(Boolean);
    for (const oc of GU_OC) for (const w of W) {
      const r = Motor.looks({ prendas: activas(), tiempo: w, plan: oc, perfil: E.perfil, n: 14, hoy, hora: oc === 'Noche' ? 20 : 13, pro: planDemo() === 'pro', colorEstacion: EST_COLOR[E.perfil?.colores?.est], complementos: true });
      deVerdad(oc, [...r.looks, ...(r.casi || []).filter(l => l.faltaCapa)].map(Motor.aPropuesta)).forEach((x, i) => { const k = x.ids.slice().sort().join(); if (!vistos.has(k) && !cand.some(y => y.k === k)) cand.push({ ...x, oc, i, k }); });
    }
    const out = [], fs = new Set(), es = new Map(), usadas = new Map(), porOc = new Map(), ks = new Set();
    while (out.length < n && cand.length) { // cada vez, el que más cosas nuevas enseña: otra fórmula, otro estilo, otra ocasión y otras prendas
      let j0 = -1, mv = -1e9;
      cand.forEach((x, j) => { if (ks.has(x.k)) return; let v = -x.i * .15 + (x.formula && !fs.has(x.formula) ? 1 : 0) - 1.2 * (porOc.get(x.oc) || 0);
        (x.estilos || []).slice(0, 2).forEach((e, q) => { v += (es.get(e) ? -.4 : .8) * (q ? .5 : 1); });
        for (const id of x.ids) { const p = P(id); if (p && ['Arriba', 'Abajo', 'Vestidos'].includes(p.tipo)) v -= .9 * (usadas.get(id) || 0); }
        if (v > mv) { mv = v; j0 = j; } });
      if (j0 < 0) break; const x = cand.splice(j0, 1)[0]; out.push(x); ks.add(x.k); if (x.formula) fs.add(x.formula); porOc.set(x.oc, (porOc.get(x.oc) || 0) + 1);
      (x.estilos || []).slice(0, 2).forEach(e => es.set(e, (es.get(e) || 0) + 1)); x.ids.forEach(id => usadas.set(id, (usadas.get(id) || 0) + 1));
    }
    return out;
  }
  function anotarCalib(x, si) {
    const pf = E.perfil = E.perfil || {}, c = pf.calib = pf.calib || { r: [] }, ahora = new Date().toISOString();
    anotarGusto(x.ids, si ? 'si' : 'no');
    if (!si) { const g = pf.gustos; g.fuera = [...(g.fuera || []).filter(k => k !== x.k), x.k].slice(-300); }
    c.r = [...c.r.filter(y => y.k !== x.k), { k: x.k, ids: [...x.ids], oc: x.oc, f: x.formula || '', e: (x.estilos || []).slice(0, 2), si: si ? 1 : 0, t: ahora }].slice(-60); c.t = ahora;
    registrar('gusto', { si: si ? 1 : 0, oc: x.oc, formula: x.formula || '' });
  }
  function resumenGusto() { // los estilos con más «sí» que «no» y al revés, con su nombre
    const est = {}; for (const x of E.perfil?.calib?.r || []) (x.e || []).forEach((e, i) => { est[e] = (est[e] || 0) + (x.si ? 1 : -1) * (i ? .5 : 1); });
    const nom = k => ESTILOS.find(x => x.k === k)?.n[en() ? 1 : 0], l = Object.entries(est).filter(([k]) => nom(k));
    return { si: l.filter(([, v]) => v >= 1).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([k]) => nom(k)), no: l.filter(([, v]) => v <= -1).sort((a, b) => a[1] - b[1]).slice(0, 2).map(([k]) => nom(k)) };
  }
  function abrirGusto() {
    let cap = $('at-gusto'); if (!cap) { cap = document.createElement('div'); cap.id = 'at-gusto'; cap.className = 'ay-capa at-vj at-gu'; cap.setAttribute('role', 'dialog'); cap.setAttribute('aria-modal', 'true'); cap.setAttribute('aria-labelledby', 'at-gu-t'); document.body.append(cap); }
    const G = E.gu = E.gu || { L: lookCalib(), i: 0, si: 0, no: 0 };
    const cerrar = async () => { cap.remove(); const hubo = G.si + G.no; E.gu = null; if (hubo) { E.propuestas = []; await guardar(); }
      if (E.pantalla === 'estilo') pintarEstilo(); else if (E.pantalla === 'hoy') pintarHoy(); else if (E.pantalla === 'looks') pintarLooks(); };
    const X = `<button class="x" aria-label="${t('Cerrar', 'Close')}"><svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5 5 19"/></svg></button>`;
    if (!G.L.length) cap.innerHTML = `${X}<h1 id="at-gu-t" tabindex="-1">${t('Tu gusto', 'Your taste')}</h1><p class="at-vj-sub">${G.si + G.no ? t('Ya has visto todos los looks nuevos que salen con tu ropa. Sube más prendas para ver otros.', 'You’ve seen every new look your clothes make. Add more and I’ll show you others.') : t('Aún no hay looks que mostrar. Sube ropa de arriba, de abajo y calzado.', 'I don’t have looks to show you yet. Add tops, bottoms and shoes, then come back.')}</p>`;
    else if (G.i >= G.L.length) {
      const r = resumenGusto(), y = l => l.join(t(' y ', ' and ')).replace(/ y (?=.* y )/, ', ');
      cap.innerHTML = `${X}<h1 id="at-gu-t" tabindex="-1">${t('Respuestas guardadas', 'I know you better now')}</h1>
        <p class="at-vj-sub">${t(`${G.si} sí y ${G.no} no. Desde ahora, tus looks de Hoy e Ideas lo tienen en cuenta.`, `${G.si} yes and ${G.no} no. From now on, your looks in Today and Ideas take it into account.`)}</p>
        ${r.si.length ? `<p class="at-gu-res">${t('Te pones más', 'You wear more')}<b>${esc(y(r.si))}</b></p>` : ''}${r.no.length ? `<p class="at-gu-res">${t('Te pones menos', 'You wear less')}<b>${esc(y(r.no))}</b></p>` : ''}
        <div class="at-gu-pie"><button class="at-btn" data-guhoy>${t('Ver mi look de hoy', 'See today’s look')}</button>${agAc('data-gumas', 'girar', t('Otros 10 looks', 'Another 10 looks'))}</div>`;
    } else {
      const x = G.L[G.i], [ancho, alto] = caja(), W = Math.min(ancho - 40, 340), H = Math.max(240, Math.min(Math.round(W * 1.25), Math.round(alto * .52))), m = Math.round(W * .1), mh = Math.round(H * .07);
      cap.innerHTML = `${X}<h1 id="at-gu-t" tabindex="-1">${t('¿Te lo pondrías?', 'Would you wear it?')}</h1>
        <p class="at-gu-paso" aria-live="polite">${t(`${G.i + 1} de ${G.L.length}`, `${G.i + 1} of ${G.L.length}`)} · ${esc(ocNombre(x.oc))}</p>
        <div class="at-gu-barra" aria-hidden="true"><i style="width:${G.i / G.L.length * 100}%"></i></div>
        <div class="at-bal at-gu-look" style="width:${W}px;height:${H}px" role="img" aria-label="${esc(x.ids.map(id => P(id)?.nombre).filter(Boolean).join(', '))}">${figura(psDe(x), W - 2 * m, H - 2 * mh)}</div>
        ${x.faltaCapa ? `<p class="at-gu-capa">${t('Con una chaqueta encima', 'With a jacket on top')}</p>` : ''}<div class="at-gu-bot"><button class="at-gu-no" data-gu="0">${t('No me lo pondría', 'I wouldn’t wear it')}</button><button class="at-gu-si" data-gu="1">${t('Me lo pondría', 'I’d wear it')}</button></div>
        <button class="at-enlace" data-gufin>${G.si + G.no ? t('Terminar aquí', 'Stop here') : t('Ahora no', 'Not now')}</button>`;
    }
    cap.scrollTop = 0;
    cap.onclick = async e => {
      const b = e.target.closest('.x,[data-gu],[data-gufin],[data-guhoy],[data-gumas]'); if (!b) return;
      if (b.classList.contains('x')) return cerrar();
      if (b.dataset.gu != null) { const si = b.dataset.gu === '1'; anotarCalib(G.L[G.i], si); G[si ? 'si' : 'no']++; G.i++; await guardar(); abrirGusto(); return cap.querySelector(`[data-gu="${b.dataset.gu}"]`)?.focus({ preventScroll: true }) || $('at-gu-t')?.focus({ preventScroll: true }); }
      if (b.dataset.gufin != null) { if (G.si + G.no) { G.i = G.L.length; return abrirGusto(); } return cerrar(); }
      if (b.dataset.gumas != null) { E.gu = { L: lookCalib(), i: 0, si: G.si, no: G.no }; abrirGusto(); return $('at-gu-t')?.focus({ preventScroll: true }); }
      if (b.dataset.guhoy != null) { await cerrar(); ir('hoy'); }
    };
  }
  window.abrirGusto = () => { E.gu = null; abrirGusto(); $('at-gu-t')?.focus({ preventScroll: true }); };
  // se ofrece una vez, en Hoy, cuando ya hay ropa para variar (y después de «¿Qué ropa llevas?»); «Ahora no» también cuenta
  function preguntarGusto() {
    try { if (window.top !== window) return; } catch (x) { return; }
    if (E.pantalla !== 'hoy' || $('at-ropa') || $('at-gusto') || $('at-gu-preg') || document.querySelector('dialog[open]') || E.perfil?.calib || E.perfil?.calibVista || !(E.perfil?.ropa || E.perfil?.ropaVista) || (cuenta() && !E.nubeBajada) || activas().length < 10) return;
    if (E.guHay == null) E.guHay = lookCalib(6).length >= 6; if (!E.guHay) return;
    const cap = document.createElement('div'); cap.id = 'at-gu-preg'; cap.className = 'ay-capa at-vj at-ropa'; cap.setAttribute('role', 'dialog'); cap.setAttribute('aria-modal', 'true'); cap.setAttribute('aria-labelledby', 'at-gup-t');
    cap.innerHTML = `<h1 id="at-gup-t" tabindex="-1">${t('Afina tus looks', 'Will you show me your taste?')}</h1><p class="at-vj-sub">${t('Verás 10 looks con tu ropa: indica cuáles te pondrías. Así se ajustan más a tu gusto. Es un minuto.', 'I’ll show you 10 looks with your clothes and you tell me if you’d wear them. That way I get it right. It takes a minute.')}</p>
      <div class="at-ropa-ops"><button class="at-btn" data-gup="1">${t('Empezar', 'Start')}</button></div><button class="at-enlace" data-gup="">${t('Ahora no', 'Not now')}</button><p class="at-gu-nota">${t('Lo tienes siempre en Yo → Mi estilo.', 'It’s always in Me → My style.')}</p>`;
    document.body.append(cap); $('at-gup-t').focus({ preventScroll: true });
    E.perfil.calibVista = 1; guardar();
    cap.onclick = e => { const b = e.target.closest('[data-gup]'); if (!b) return; cap.remove(); if (b.dataset.gup) window.abrirGusto(); };
  }
  document.addEventListener('click', e => { if (e.target.closest('[data-gusto]')) window.abrirGusto(); });

  /* ---------- PLANEAR VARIOS DÍAS (Sheila, 11/11: «tengo una amiga que suele planificar su ropa semanalmente… debería haber una opción de visualizar los 5 outfits
     de la semana si por ejemplo tiene oficina»; 13/11, Gabriela: «el calendario de mi semana no se entiende… creo que la opción de mi semana debe estar en calendario,
     y que deje planificar outfits de los 5 días si trabajas, por ejemplo… con un evento específico que dure 5 días»). Vive en el Calendario: un evento que dura varios
     días (o uno que se repite, como el trabajo) planea un look por día con la previsión de cada día, sin repetir la parte de arriba y sin el mismo pantalón más de
     dos días. Se ve en lista, un día por fila; «Otro» cambia solo ese día y «Guardar los looks» los apunta en ese evento, día a día, y Hoy enseña el de cada día el
     primero. Los looks que ella ya eligió para algún día salen tal cual. No gasta IA. ---------- */
  const difDias = (a, b) => Math.round((new Date(a + 'T12:00') - new Date(b + 'T12:00')) / 864e5);
  function lookDeSemana(w, oc, dia, usos, hechos, prev) {
    const r = Motor.looks({ prendas: activas(), tiempo: w, plan: oc, perfil: E.perfil, n: 16, hoy: dia, hora: oc === 'Oficina' ? 9 : 12, excluir: E.perfil?.gustos?.fuera || [], pro: planDemo() === 'pro', colorEstacion: EST_COLOR[E.perfil?.colores?.est], complementos: true });
    const todos = deVerdad(oc, (r.looks.length ? r.looks : r.casi).map(Motor.aPropuesta)), nuevos = todos.filter(x => !hechos.has(x.ids.slice().sort().join()));
    const cs = nuevos.length ? nuevos : todos; // con poca ropa, mejor repetir un look que dejar el día vacío
    let mejor = null, min = 1e9;
    cs.forEach((x, i) => { let c = i * .12 + (prev && x.formula && x.formula === prev ? .5 : 0);
      for (const id of x.ids) { const p = P(id), n = usos.get(id) || 0; if (!p || !n) continue; c += (p.tipo === 'Arriba' && !esCapa(p)) || p.tipo === 'Vestidos' ? 3 * n : p.tipo === 'Abajo' ? (n >= 2 ? 3 : .6) : p.tipo === 'Calzado' ? .25 * n : .1 * n; }
      if (c < min) { min = c; mejor = x; } });
    return mejor;
  }
  function contarUsos(plan, sin) { const u = new Map(), h = new Set(); plan.forEach((d, i) => { if (i === sin || !d.ids) return; d.ids.forEach(id => u.set(id, (u.get(id) || 0) + 1)); h.add(d.ids.slice().sort().join()); }); return [u, h]; }
  // los días del evento que quedan por delante: el de varios días, todos (hasta 14); el que se repite, los de los 7 días desde el que mira
  function diasDeEvento(ev, desde) {
    const hoy = diaISO(new Date()), f = ev.ref || {}, ini = [hoy, desde || hoy, f.hasta ? f.desde || hoy : hoy].sort().at(-1), r = [];
    for (let k = 0; k < 14; k++) { const d = masDias(ini, k); if (f.hasta ? d > f.hasta : k >= 7) break; if (eventosDe(d).some(x => x.id === ev.id)) r.push(d); }
    return r;
  }
  async function hacerSemana(ev, fechas) {
    if (!E.tiempo?.lat) await cargarTiempo(); const w0 = E.tiempo; if (!w0?.lat) throw new Error('tiempo');
    const l = fechas[0], tv = await tiempoViaje(w0.lat, w0.lon, l, difDias(fechas.at(-1), l) + 1), plan = [];
    for (const d of fechas) { const w = tv.dias[difDias(d, l)] || tv.dias[0], suyo = !E.agenda[d]?.sem?.[ev.id] && lookDe(d, ev);
      if (suyo) { plan.push({ fecha: d, w, ids: [...suyo], suyo: 1 }); continue; }
      const [u, h] = contarUsos(plan), x = lookDeSemana(w, ev.oc, d, u, h, plan.at(-1)?.formula);
      plan.push({ fecha: d, w, ...(x ? { ids: x.ids, zspec: x.zspec, como: x.como, formula: x.formula, faltaCapa: x.faltaCapa, capaFalta: x.capaFalta } : {}) }); }
    return { ev: ev.id, nombre: nomEv(ev), oc: ev.oc, previsto: tv.previsto, plan, lugar: w0.nombre || '' };
  }
  function guardarSemana(s) {
    let n = 0;
    for (const d of s.plan) { if (!d.ids) continue; const a = E.agenda[d.fecha] = E.agenda[d.fecha] || { planes: [] };
      a.looks = { ...(a.looks || {}), [s.ev]: [...d.ids] }; a.lookT = { ...(a.lookT || {}), [s.ev]: Date.now() }; a.sem = { ...(a.sem || {}) }; if (d.suyo) delete a.sem[s.ev]; else a.sem[s.ev] = 1; n++; }
    registrar('semana', { oc: s.oc, dias: n });
    return n;
  }
  async function planearVarios(ev, desde) {
    const fechas = diasDeEvento(ev, desde); if (!fechas.length) return toast(t('Ese evento ya ha pasado', 'That event is over'));
    E.semana = { cargando: 1, nombre: nomEv(ev) }; abrirSemana(); $('at-sem-t')?.focus({ preventScroll: true });
    try { const s = await hacerSemana(ev, fechas); if (!$('at-semana')) return; E.semana = s; }
    catch (x) { E.semana = null; $('at-semana')?.remove(); return toast(x.message === 'tiempo' ? t('No se ha podido obtener el tiempo de tu ciudad. Indícala en Ajustes e inténtalo de nuevo.', 'I can’t get your city’s weather. Set it in Settings and try again.') : t('No se han podido planear esos días. Inténtalo de nuevo.', 'I couldn’t plan those days. Try again in a moment.')); }
    abrirSemana(); $('at-sem-t')?.focus({ preventScroll: true });
  }
  window.planearVarios = planearVarios;
  function abrirSemana() {
    let cap = $('at-semana'); if (!cap) { cap = document.createElement('div'); cap.id = 'at-semana'; cap.className = 'ay-capa at-vj at-sem'; cap.setAttribute('role', 'dialog'); cap.setAttribute('aria-modal', 'true'); cap.setAttribute('aria-labelledby', 'at-sem-t'); document.body.append(cap); }
    const s = E.semana, cerrar = () => { cap.remove(); E.semana = null; };
    const X = `<button class="x" aria-label="${t('Cerrar', 'Close')}"><svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5 5 19"/></svg></button>`;
    if (!s) return cerrar();
    if (s.cargando) { cap.innerHTML = `${X}<h1 id="at-sem-t" tabindex="-1">${esc(s.nombre)}</h1><p class="at-vj-sub" role="status">${t('Preparando un look para cada día…', 'Planning a look for each day…')}</p>`; cap.onclick = e => { if (e.target.closest('.x')) cerrar(); }; return; }
    const [ancho] = caja(), TW = Math.min(170, Math.floor((ancho - 40) * .46)), TH = Math.round(TW * 1.25), m = Math.round(TW * .17), mh = Math.round(TH * .12);
    const dl = d => fDia(d, { weekday: 'long', day: 'numeric' }), r0 = s.plan[0]?.fecha, r1 = s.plan.at(-1)?.fecha, mm = { day: 'numeric', month: 'short' };
    const rangoTxt = r0 === r1 ? fDia(r0, mm) : `${fDia(r0, { day: 'numeric' })}–${fDia(r1, mm)}`, hay = s.plan.filter(d => d.ids).length;
    const ico = w => ICO_T[w.clave === 'solnube' ? 'sol' : ['lluvia', 'tormenta'].includes(w.clave) ? 'nube' : w.clave] || '';
    cap.innerHTML = `${X}<h1 id="at-sem-t" tabindex="-1">${esc(s.nombre)}</h1><p class="at-vj-datos">${rangoTxt}${s.lugar ? ' · ' + esc(s.lugar) : ''}</p>${s.previsto ? '' : `<p class="at-vj-nota">${t('Aún no hay previsión para todos los días: es el tiempo de esos días el año pasado.', 'No forecast yet for every day: this is last year’s weather.')}</p>`}
      <ol class="at-sem-lista">${s.plan.map((d, i) => `<li class="at-sem-f"><div class="at-sem-d"><b>${mayus(fDia(d.fecha, { weekday: 'long' }))}</b><span>${fDia(d.fecha, { day: 'numeric', month: 'long' })}</span><span class="at-sem-w">${ico(d.w)}${d.w.max}°${d.w.lluvia >= 50 ? ` · ${t('lluvia', 'rain')}` : ''}</span>
        ${d.faltaCapa ? `<span>${t('Con tu chaqueta encima', 'With your jacket on top')}</span>` : ''}${d.ids ? `<button class="at-ic-acc at-sem-otro" data-semotro="${i}" aria-label="${t('Otro look para el', 'Another look for')} ${dl(d.fecha)}" title="${t('Otro look', 'Another look')}">${I.girar}</button>` : ''}</div>
        ${d.ids ? `<div class="at-bal" style="width:${TW}px;height:${TH}px" role="img" aria-label="${esc(d.ids.map(id => P(id)?.nombre).filter(Boolean).join(', '))}">${figura(psDe(d), TW - 2 * m, TH - 2 * mh)}</div>` : `<div class="at-bal at-sem-vacio" style="width:${TW}px;height:${TH}px"><p>${t('Con tu ropa no sale un look para ese tiempo', 'Your clothes don’t make a look for that weather')}</p></div>`}</li>`).join('')}</ol>
      <div class="at-gu-pie">${hay ? `<button class="at-btn" data-semguarda>${t('Guardar los looks', 'Save the looks')}</button>` : ''}</div>`;
    cap.scrollTop = 0;
    cap.onclick = async e => {
      const b = e.target.closest('.x,[data-semotro],[data-semguarda]'); if (!b) return;
      if (b.classList.contains('x')) return cerrar();
      if (b.dataset.semotro != null) { const i = +b.dataset.semotro, d = s.plan[i], [u, h] = contarUsos(s.plan, i); h.add(d.ids.slice().sort().join()); (d.otros = d.otros || []).push(d.ids.slice().sort().join()); d.otros.forEach(k => h.add(k));
        const x = lookDeSemana(d.w, s.oc, d.fecha, u, h, s.plan[i - 1]?.formula);
        if (!x || x.ids.slice().sort().join() === d.ids.slice().sort().join()) { d.otros = []; return toast(t('No hay otro look distinto para ese día', 'No other look for that day')); }
        Object.assign(d, { ids: x.ids, zspec: x.zspec, como: x.como, formula: x.formula, faltaCapa: x.faltaCapa, capaFalta: x.capaFalta, suyo: 0 }); abrirSemana(); return cap.querySelector(`[data-semotro="${i}"]`)?.focus({ preventScroll: true }); }
      if (b.dataset.semguarda != null) { const n = guardarSemana(s); await guardar(); programarNube(); E.propuestas = []; cerrar();
        toast(t(`Looks guardados para ${n} ${n === 1 ? 'día' : 'días'}. Cada día sale el primero en Hoy.`, `Looks saved for ${n} ${n === 1 ? 'day' : 'days'}. Each one comes first in Today on its day.`));
        if (E.pantalla === 'looks') pintarLooks(); }
    };
  }

  // 03/11 (Gabriela: «pensé que de Inspírate en… salían famosos»; eligió «Nombre como título»): el nombre arriba y el arquetipo debajo;
  // las 8 referencias de hombre de la nota de Moda (apdo. 2b, pedidas el 22/10: «agrega a los modelos masculinos»). Sin fotos de personas.
  // [clave, nombre, [arquetipo es, en], [línea es, en], estilos, g: 'a' ellas / 'o' ellos]
  const ARQ = [
    ['hollywood', 'Dakota Johnson', ['Hollywood relajado', 'Relaxed Hollywood'], ['Neutros, prendas grandes sobre básicos y vaqueros.', 'Neutrals, oversized pieces over basics, denim.'], ['frances', 'minimalista', 'casual'], 'a'],
    ['tonal', 'Kim Kardashian', ['Tonal de lujo', 'Tonal luxe'], ['Todo del mismo tono, en tierras y nudes, líneas limpias.', 'One tone head to toe, earthy and nude, clean lines.'], ['glam', 'minimalista'], 'a'],
    ['modelo', 'Kendall Jenner', ['Modelo fuera de servicio', 'Off-duty model'], ['Básicos bien elegidos, vaqueros, cuero y siluetas largas.', 'Well-chosen basics, denim, leather, long lines.'], ['casual', 'urbano', 'minimalista'], 'a'],
    ['limpia', 'Hailey Bieber', ['Limpia, deportiva y elegante', 'Clean, sporty and polished'], ['Blancos y neutros, americana sobre ropa cómoda.', 'Whites and neutrals, a blazer over comfy pieces.'], ['minimalista', 'deportivo'], 'a'],
    ['sastreria', 'Zendaya', ['Sastrería con juego', 'Playful tailoring'], ['Sastrería, conjuntos coordinados y color con intención.', 'Tailoring, matching sets, colour on purpose.'], ['clasico', 'glam', 'eclectico'], 'a'],
    ['americano', 'Jennifer Aniston', ['Clásico americano relajado', 'Relaxed American classic'], ['Vaqueros, camisetas y jerséis finos, en neutros.', 'Jeans, tees and fine knits in neutrals.'], ['clasico', 'casual', 'minimalista'], 'a'],
    ['oldmoney', 'Sofia Richie Grainge', ['Old money', 'Old money'], ['Crema, beige y blanco, tejidos finos, sin logos.', 'Cream, beige and white, fine fabrics, no logos.'], ['oldmoney', 'minimalista'], 'a'],
    ['boho', 'Sienna Miller', ['Boho chic', 'Boho chic'], ['Capas, vestidos largos, tierra y estampados.', 'Layers, long dresses, earth tones and prints.'], ['boho', 'casual'], 'a'],
    ['sinreglas', 'Rihanna', ['Sin reglas', 'No rules'], ['Grande con ceñido, color y brillo, sin miedo.', 'Big with fitted, colour and shine, fearless.'], ['eclectico', 'urbano', 'glam'], 'a'],
    ['preppy', 'Taylor Swift', ['Romántico con un punto preppy', 'Romantic with a preppy touch'], ['Vestidos y faldas, jerséis y cárdigan, un toque rojo.', 'Dresses and skirts, jumpers and cardigans, a touch of red.'], ['romantico', 'oldmoney'], 'a'],
    ['brillo', 'Rosalía', ['Urbano con brillo', 'Street with shine'], ['Deportivo, cuero y brillo con actitud.', 'Sporty, leather and shine with attitude.'], ['urbano', 'glam', 'retro'], 'a'],
    ['badbunny', 'Bad Bunny', ['Urbano holgado', 'Loose street'], ['Camiseta y vaqueros holgados, gorra de béisbol y zapatillas.', 'Loose tee and jeans, a baseball cap and trainers.'], ['urbano', 'deportivo', 'eclectico'], 'o'],
    ['bieber', 'Justin Bieber', ['Sudadera y pantalón ancho', 'Hoodie and wide trousers'], ['Sudadera con capucha y pantalón ancho; toques de morado.', 'Hoodie and wide trousers; touches of purple.'], ['casual', 'urbano'], 'o'],
    ['beckham', 'David Beckham', ['Sastrería británica', 'British tailoring'], ['Traje gris, cuello alto y abrigo largo; cuero el fin de semana.', 'Grey suit, roll-neck, long coat; leather at weekends.'], ['clasico', 'oldmoney'], 'o'],
    ['styles', 'Harry Styles', ['Retro con color', 'Retro with colour'], ['Camisa estampada, pinzas de tiro alto y cárdigan de color.', 'Printed shirt, high-rise pleats, a colourful cardigan.'], ['retro', 'eclectico', 'romantico'], 'o'],
    ['reeves', 'Keanu Reeves', ['Negro sobrio', 'Sober black'], ['Traje negro con camiseta negra, cazadora de moto y botas de ante.', 'Black suit over a black tee, a biker jacket and suede boots.'], ['minimalista', 'urbano', 'clasico'], 'o'],
    ['pascal', 'Pedro Pascal', ['Clásico cálido', 'Warm classic'], ['Camisa de cuello abierto, pantalón ancho y punto; pana en invierno.', 'Open-collar shirt, wide trousers and knits; corduroy in winter.'], ['clasico', 'casual'], 'o'],
    ['clooney', 'George Clooney', ['Clásico atemporal', 'Timeless classic'], ['Traje gris o marino con camisa blanca; americana sobre camiseta blanca.', 'Grey or navy suit with a white shirt; a blazer over a white tee.'], ['clasico', 'minimalista'], 'o'],
    ['gosling', 'Ryan Gosling', ['Americano retro', 'Retro American'], ['Chaqueta vaquera, camiseta blanca, vaqueros o chinos y botas de trabajo.', 'Denim jacket, white tee, jeans or chinos and work boots.'], ['casual', 'retro'], 'o'],
  ];
  // 06/11 (Gabriela: «las combinaciones de Inspírate en… son siempre las mismas»): con su clóset, 45 looks distintos entre las 19 referencias y alguno en 7 de ellas.
  // Ahora cada referencia puntúa cada prenda por sus rasgos (los de sus estilos y los suyos propios, abajo) y eso pesa más que la nota general; y de cada una salen
  // seis looks sin repetir parte de arriba, de abajo ni capa. Medido con su ropa: 93 distintos de 114, ninguno en más de 5 referencias.
  const ARQ_RASGOS = {
    hollywood: [['volumen', .3], ['vaquero', .3], ['neutro', .2]],
    tonal: [['tierra', .4], ['txt:beige|camel|crema|nude|arena|marron|chocolate|caqui', .4], ['estampado', -.4]],
    modelo: [['vaquero', .3], ['cuero', .4], ['negro', .2], ['sub:vestido_largo|falda_larga|abrigo_lana', .2]],
    limpia: [['blanco', .3], ['neutro', .2], ['sub:americana', .4], ['deportiva', .2], ['sub:sudadera|camiseta', .2]],
    sastreria: [['sastre', .4], ['sub:americana|pantalon_vestir|chaleco_traje', .4], ['vivo', .3]],
    americano: [['vaquero', .4], ['sub:camiseta|henley|jersey', .3], ['neutro', .2], ['foco', -.3]],
    oldmoney: [['txt:crema|beige|camel|marino|blanco|marfil', .4], ['tejido:punto|lana', .2], ['vivo', -.4]],
    boho: [['sub:vestido_largo|falda_larga', .4], ['tierra', .3], ['flores', .3], ['tejido:ante', .4]],
    sinreglas: [['volumen', .3], ['vivo', .3], ['brillo', .4], ['cuero', .2], ['crop', .2]],
    preppy: [['sub:vestido_corto|vestido_midi|falda_mini|falda_larga|jersey|cardigan', .4], ['rojo', .4], ['cuadros', .3], ['deportiva', -.4]],
    brillo: [['deportiva', .2], ['cuero', .4], ['brillo', .5], ['negro', .2]],
    badbunny: [['volumen', .4], ['sub:zapatillas|sudadera|camiseta', .3], ['vaquero', .2], ['deportiva', .2]],
    bieber: [['sub:sudadera', .5], ['volumen', .3], ['vaquero', .2], ['txt:morado|lila|violeta', .2], ['sastre', -.4]],
    beckham: [['gris', .3], ['sastre', .4], ['sub:jersey_cuello_alto|abrigo_lana', .4], ['cuero', .2]],
    styles: [['estampado', .4], ['tiro:alto', .3], ['sub:cardigan', .3], ['vivo', .3]],
    reeves: [['negro', .5], ['sub:americana|cazadora_cuero|botines', .3], ['cuero', .2], ['estampado', -.4], ['vivo', -.4]],
    pascal: [['tejido:punto|lana', .3], ['sub:camisa|americana|jersey|cardigan', .3], ['corte:ancho', .3], ['txt:pana|mostaza', .2]], // 18/11: con «punto» solo y camisa o americana, el clóset de hombre de muestra no daba ningún look
    clooney: [['sub:americana', .4], ['gris', .3], ['txt:marino', .3], ['blanco', .2], ['estampado', -.3]],
    gosling: [['sub:chaqueta_vaquera|camiseta', .4], ['vaquero', .4], ['blanco', .2], ['txt:marron|caqui|camel', .2]],
  };
  function afinArq(a) { const reglas = ARQ_RASGOS[a[0]] || [];
    return (f, txt) => .5 * Motor.afinEstilo(f, txt, a[4]) + .5 * Math.max(-1, Math.min(1, reglas.reduce((s, [tok, n]) => s + (Motor.rasgo(f, txt, tok) ? n : 0), 0))); }
  /* 17/11 (D8, sí de las dos; puntos 66 y 67 del análisis de Producto: «los looks con tu ropa no se parecen a la referencia»): solo sale un look que comparte con
     la referencia al menos dos de sus rasgos, ninguno en contra y una afinidad media de 0,25; debajo, en qué se parece. Si no sale ninguno, lo dice y propone
     la pieza que más lo acercaría (Gabriela: «que te sugiera qué necesitas, pero corto y profesional») */
  const PIEZA_ARQ = { vestido_largo: ['un vestido largo', 'a long dress'], falda_larga: ['una falda larga', 'a long skirt'], abrigo_lana: ['un abrigo de lana', 'a wool coat'], americana: ['una americana', 'a blazer'],
    sudadera: ['una sudadera', 'a sweatshirt'], camiseta: ['una camiseta', 'a T-shirt'], pantalon_vestir: ['un pantalón de vestir', 'tailored trousers'], chaleco_traje: ['un chaleco de traje', 'a suit waistcoat'],
    henley: ['una camiseta henley', 'a henley top'], jersey: ['un jersey', 'a jumper'], vestido_corto: ['un vestido corto', 'a short dress'], vestido_midi: ['un vestido midi', 'a midi dress'], falda_mini: ['una minifalda', 'a mini skirt'],
    cardigan: ['un cárdigan', 'a cardigan'], polo: ['un polo', 'a polo shirt'], mocasines: ['unos mocasines', 'loafers'], zapatillas: ['unas zapatillas', 'trainers'], jersey_cuello_alto: ['un jersey de cuello alto', 'a roll-neck jumper'],
    botas_altas: ['unas botas', 'boots'], botines: ['unos botines', 'ankle boots'],
    cazadora_cuero: ['una cazadora de cuero', 'a leather jacket'], chaqueta_vaquera: ['una chaqueta vaquera', 'a denim jacket'], camisa: ['una camisa', 'a shirt'],
    cuero: ['una prenda de cuero', 'a leather piece'], vaquero: ['unos vaqueros', 'jeans'], sastre: ['una prenda de sastrería', 'a tailored piece'], flores: ['una prenda de flores', 'a floral piece'], cuadros: ['una prenda de cuadros', 'a checked piece'],
    brillo: ['una prenda con brillo', 'a shiny piece'], estampado: ['una prenda estampada', 'a printed piece'], vivo: ['una prenda de color vivo', 'a bright piece'], tierra: ['una prenda en tonos tierra', 'an earth-tone piece'] };
  const NOM_RASGO = { neutro: ['neutros', 'neutrals'], vivo: ['color vivo', 'bright colour'], estampado: ['estampado', 'print'], flores: ['flores', 'florals'], cuadros: ['cuadros', 'checks'], vaquero: ['vaquero', 'denim'],
    cuero: ['cuero', 'leather'], sastre: ['sastrería', 'tailoring'], deportiva: ['aire deportivo', 'sporty feel'], brillo: ['brillo', 'shine'], foco: ['una pieza protagonista', 'a statement piece'], volumen: ['volumen', 'volume'],
    crop: ['corto', 'cropped'], negro: ['negro', 'black'], tierra: ['tonos tierra', 'earth tones'], blanco: ['blanco', 'white'], gris: ['gris', 'grey'], rojo: ['rojo', 'red'], verde: ['verde', 'green'],
    punto: ['punto', 'knit'], lana: ['lana', 'wool'], ante: ['ante', 'suede'], ancho: ['corte ancho', 'wide cut'], alto: ['tiro alto', 'high rise'] };
  const sinArt = x => x.replace(/^(un|una|unos|unas|a|an) /, '');
  function parecidoArq(a, l) { const reglas = ARQ_RASGOS[a[0]] || [], pos = new Map(), neg = new Set();
    for (const k of ['arriba', 'abajo', 'vestido', 'capa', 'calzado']) { const x = l[k]; if (!x?._f) continue; const txt = Motor.txtAfin(x.p);
      for (const [tok, n] of reglas) if (Motor.rasgo(x._f, txt, tok)) { if (n < 0) { neg.add(tok); continue; } const [kk, v] = tok.split(':');
        const nom = kk === 'sub' ? (PIEZA_ARQ[x._f.subtipo] || []).map(sinArt) : kk === 'txt' ? [(new RegExp(v).exec(txt)?.[0] || 'sus colores').replace('marron', 'marrón'), 'its colours'] : NOM_RASGO[v ? x._f[kk] : kk] || NOM_RASGO[kk];
        if (nom?.length && (!pos.has(tok) || pos.get(tok).n < n)) pos.set(tok, { n, nom }); } }
    const vale = pos.size >= 2 && !neg.size, top = [...pos.values()].sort((x, y) => y.n - x.n).map(x => x.nom[en() ? 1 : 0]).filter((x, i, v) => v.indexOf(x) === i).slice(0, 2);
    return { vale, en: top.length ? top.join(en() ? ' and ' : ' y ').replace(/^./, c => c.toUpperCase()) : '' }; }
  // la pieza que más acercaría su ropa a la referencia: primero las prendas que nombra y no tiene; si las tiene todas, el rasgo de más peso que no tiene
  function faltaArq(a, ps) { const reglas = (ARQ_RASGOS[a[0]] || []).filter(([, n]) => n > 0).sort((x, y) => y[1] - x[1]), tiene = new Set(ps.map(p => Motor.ficha(p).subtipo)), r = [];
    for (const [tok] of reglas) if (tok.startsWith('sub:')) for (const s of tok.slice(4).split('|')) if (!tiene.has(s) && PIEZA_ARQ[s]) r.push(PIEZA_ARQ[s]);
    if (!r.length) for (const [tok] of reglas) if (PIEZA_ARQ[tok] && !ps.some(p => Motor.rasgo(Motor.ficha(p), Motor.txtAfin(p), tok))) r.push(PIEZA_ARQ[tok]);
    return r.slice(0, 2).map(x => x[en() ? 1 : 0]).join(en() ? ' or ' : ' o '); }
  // nota de cada candidato para esa referencia: la del motor (ya lleva la afinidad), más su fórmula si es de ese estilo y, en «tonal», todo de la misma familia
  function notaArq(a, l, FS) { const fe = (FS.find(y => y?.id === l.formula?.id) || l.formula || {}).estilos || [], c = fe.filter(e => a[4].includes(e)).length, prim = a[4].includes(fe[0]);
    const ks = ['arriba', 'abajo', 'vestido', 'capa', 'calzado'].filter(k => l[k]), af = ks.reduce((s, k) => s + (l[k]._af || 0), 0) / Math.max(1, ks.length);
    let n = .5 * l.nota + 1.2 * af + (prim ? .08 : 0) + .02 * c;
    if (a[0] === 'tonal') { const fam = ['arriba', 'abajo', 'vestido', 'capa'].map(k => l[k]?._f?.familia).filter(Boolean); if (fam.length && fam.every(x => x === fam[0])) n += .25; }
    return { n, c, prim, af }; }
  // seis looks que no se parezcan: primero, ninguna parte de arriba, de abajo ni capa repetida; luego, como mucho dos veces cada una; al final, solo looks distintos
  function elegirArq(lista, n) { const sel = [], vistos = new Set(), uso = new Map(), cuenta = (k, id) => uso.get(k + id) || 0;
    for (const tope of [1, 2, 99]) for (const { l } of lista) { if (sel.length >= n) break;
      const partes = [['a', (l.arriba || l.vestido)?.id], ['b', l.abajo?.id], ['c', l.capa?.id]].filter(x => x[1]), clave = partes.map(x => x[1]).concat(l.base_interior?.id || []).sort().join();
      if (vistos.has(clave) || partes.some(([k, id]) => cuenta(k, id) >= tope)) continue;
      vistos.add(clave); partes.forEach(([k, id]) => uso.set(k + id, cuenta(k, id) + 1)); sel.push(l); }
    return sel; }
  // una imagen de su estilo junto a la descripción (Gabriela, 22/10: «debe salir un visual de alguna forma del estilo de esa famosa»): collage de ropa sin personas, hecho con Gemini
  const FOTO_INSP = new Set(['hollywood', 'tonal', 'modelo', 'limpia', 'sastreria', 'americano', 'oldmoney', 'boho', 'sinreglas', 'preppy', 'brillo', 'badbunny', 'bieber', 'beckham', 'styles', 'reeves', 'pascal', 'clooney', 'gosling']); // 18/11 (Sheila, 2852): referentes de hombre más conocidos (Moda, equipo/moda/inspira-hombre-1811/) y foto en todos
  function abrirInspira(k) {
    let cap = $('at-inspira'); if (!cap) { cap = document.createElement('div'); cap.id = 'at-inspira'; cap.className = 'ay-capa at-vj at-insp'; cap.setAttribute('role', 'dialog'); cap.setAttribute('aria-modal', 'true'); cap.setAttribute('aria-label', t('Inspírate en…', 'Get inspired by…')); document.body.append(cap); }
    const X = `<button class="x" aria-label="${k ? t('Volver', 'Back') : t('Cerrar', 'Close')}">${k ? I.iz : '<svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5 5 19"/></svg>'}</button>`, L = i => i[en() ? 1 : 0];
    if (planDemo() !== 'pro') { cap.innerHTML = `${X}<h1>${t('Inspírate en…', 'Get inspired by…')}</h1><p class="at-vj-sub">${t('Elige un estilo y verás looks con tu ropa a su manera.', 'Pick a style and I’ll put together looks from your clothes its way.')}</p><p class="at-vj-sub"><span class="dg-pro">Pro</span></p>`; cap.onclick = e => e.target.closest('.x') && cap.remove(); return; }
    const a = k && ARQ.find(x => x[0] === k), ropa = E.perfil?.ropa;
    if (!E.inspG) E.inspG = ropa === 'hombre' ? 'o' : 'a';
    const g = ropa === 'mujer' ? 'a' : ropa === 'hombre' ? 'o' : E.inspG, foto = x => FOTO_INSP.has(x[0]) ? `<img class="at-insp-f" src="inspira/${x[0]}.webp?v=2" alt="" loading="eager">` : '';
    if (!a) {
      cap.innerHTML = `${X}<h1>${t('Inspírate en…', 'Get inspired by…')}</h1><p class="at-vj-sub">${t('Elige a quién: verás looks con tu ropa a su manera.', 'Pick someone: I’ll put together looks from your clothes their way.')}</p>
        ${ropa === 'mujer' || ropa === 'hombre' ? '' : `<div class="at-fila at-vj-ops at-insp-g">${[['a', t('Ellas', 'Women')], ['o', t('Ellos', 'Men')]].map(([v, n]) => `<button class="${g === v ? 'on' : ''}" data-ginsp="${v}" aria-pressed="${g === v}">${n}${DOS}</button>`).join('')}</div>`}
        <ul class="at-insp-lista">${ARQ.filter(x => x[5] === g).map(x => `<li><button data-arq="${x[0]}">${foto(x)}<span class="at-insp-n">${x[1]}<svg class="at-insp-fl" viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg></span><span class="at-insp-a">${L(x[2])}</span><span class="at-insp-d">${L(x[3])}</span></button></li>`).join('')}</ul>
        <p class="at-insp-legal">${t('Inspirado en su estilo en público. Sin relación con TuCloset.', 'Inspired by their public style. Not affiliated with TuCloset.')}</p>`;
    } else {
      // todos los candidatos del motor con la afinidad de esa referencia; valen los de una fórmula de su estilo (principal o compartido)
      const r = Motor.looks({ prendas: limpias(), tiempo: E.tiempo, plan: 'Todos', perfil: { ...(E.perfil || {}), estilos: a[4] }, n: 12, hoy: hoyISO(), pro: true, colorEstacion: EST_COLOR[E.perfil?.colores?.est], depurar: true, afin: afinArq(a) });
      const FS = Array.isArray(Motor.F) ? Motor.F : Motor.F?.formulas || Object.values(Motor.F || {}), min = Motor.R.puntos?.umbrales?.mostrar_minimo ?? -1e9;
      const lista = (r.todos || []).filter(l => (l.casi || !l.veto.duros.length) && l.nota >= min).map(l => ({ l, ...notaArq(a, l, FS), par: parecidoArq(a, l) })).filter(o => (o.prim || o.c >= 1) && o.af >= .25 && o.par.vale).sort((x, y) => y.n - x.n);
      const deporte = new Set(deVerdad('Deporte', lista.map(o => Motor.aPropuesta(o.l))).map(x => x.ids.join())); // en Deporte, solo los que llevan ropa de deporte
      const looks = elegirArq(lista.filter(o => o.l.ctx.ocasion !== 'Deporte' || deporte.has(Motor.aPropuesta(o.l).ids.join())), 6).map(l => ({ ...Motor.aPropuesta(l), faltaCapa: !!l.casi, parece: lista.find(o => o.l === l)?.par.en || '' }));
      const [ancho] = caja(), TW = Math.floor((ancho - 40 - 12) / 2), TH = Math.round(TW * 1.25);
      E.inspLooks = looks;
      cap.innerHTML = `${X}<h1>${a[1]}</h1><p class="at-insp-a">${L(a[2])}</p>${foto(a)}<p class="at-vj-sub">${L(a[3])}</p>
        ${looks.length ? `<div class="at-rej2 at-vj-dias">${looks.map((x, i) => `<figure class="at-t">${baldosa(psDe(x), TW, TH, ` data-insplook="${i}" aria-label="${esc(ocNombre(x.ocasion || 'Diario') + (x.parece ? '. ' + t('Se parece en: ', 'Similar in: ') + x.parece : ''))}"`)}<figcaption>${esc(x.parece || ocNombre(x.ocasion || 'Diario'))}</figcaption></figure>`).join('')}</div>
          ${looks.some(x => x.faltaCapa) ? `<p class="at-vj-nota">${t('Con este tiempo, con tu abrigo encima.', 'In this weather, with your coat on top.')}</p>` : ''}`
          : (f => `<p class="at-vj-sub at-insp-falta">${f ? t(`Con tu ropa aún no sale este estilo; lo acercaría ${f}.`, `Your clothes can’t make this style yet; ${f} would bring it closer.`) : t('Con tu ropa aún no sale este estilo.', 'Your clothes can’t make this style yet.')}</p>`)(faltaArq(a, activas()))}`;
    }
    cap.scrollTop = 0;
    cap.onclick = e => {
      const b = e.target.closest('.x,[data-arq],[data-insplook],[data-ginsp]'); if (!b) return;
      if (b.classList.contains('x')) return k ? abrirInspira() : cap.remove();
      if (b.dataset.ginsp) { E.inspG = b.dataset.ginsp; return abrirInspira(); }
      if (b.dataset.arq) return abrirInspira(b.dataset.arq);
      if (b.dataset.insplook) { const x = E.inspLooks[+b.dataset.insplook]; atDejarCapa(cap); return abrirIdea(x); } // 11/12 (A1): vuelve con la referencia elegida
    };
  }

  /* ---------- 13/11 RECREAR UN LOOK (Sheila, mensaje 2139: «subir una captura de un look que le gusta en otra persona y que la app le haga uno del mismo
     estilo con su ropa»; encargo suyo). La foto se lee como en «Looks que te encantan» (/api/inspo, gratis; no se guarda en ningún sitio: solo se ve en este
     móvil mientras está abierta) y Motor.recrear busca lo más parecido de su clóset y lo pasa por el juez. «Tu versión» sale al lado de la foto, con lo que
     se parece y lo que falta, sin enlaces de compra. Ponérselo o guardarlo cuenta como gusto: las parejas de prendas y los estilos y colores de la foto ---------- */
  const HEX = Object.fromEntries(COLORES), EST_TXT = { rayas: ['de rayas', 'striped'], cuadros: ['de cuadros', 'checked'], flores: ['de flores', 'floral'], lunares: ['de lunares', 'polka-dot'], animal: ['de animal print', 'animal-print'] };
  const generoDe = txt => { const w = String(txt || '').toLowerCase().split(/\s+/)[0] || ''; return { pl: /s$/.test(w), f: /as?$/.test(w) }; };
  const mayus = x => x.charAt(0).toUpperCase() + x.slice(1);
  // 19/11: el lector de fotos escribe algunos tipos sin tilde («sueter»); se ponen al enseñarlos
  const TILDES = { sueter: 'suéter', sueteres: 'suéteres', cardigan: 'cárdigan', cardigans: 'cárdigans', pantalon: 'pantalón', cinturon: 'cinturón', tacon: 'tacón', algodon: 'algodón', saten: 'satén', camison: 'camisón', boton: 'botón', botones: 'botones' };
  const conTilde = s => String(s || '').replace(/[a-zñ]+/gi, w => TILDES[w.toLowerCase()] || w);
  const prendaFoto = x => { const { pl, f } = generoDe(x.tipo), es = EST_TXT[x.estampado];
    return en() ? [x.color ? nomColor(x.color).toLowerCase() : '', es ? es[1] : '', x.tipo].filter(Boolean).join(' ')
      : [f ? (pl ? 'unas' : 'una') : (pl ? 'unos' : 'un'), conTilde(x.tipo), x.color ? adjColor(x.color, f, pl) : '', es ? es[0] : ''].filter(Boolean).join(' '); };
  const tuPrenda = p => { const n = String(p.nombre || ''); return en() ? `your ${n.toLowerCase()}` : `${generoDe(n).pl ? 'tus' : 'tu'} ${n.charAt(0).toLowerCase() + n.slice(1)}`; };
  const aprenderRc = (C, id) => { if (C.aprendido) return; C.aprendido = 1; const l = C.lec; E.perfil = E.perfil || {};
    E.perfil.propios = [...(E.perfil.propios || []), { id: id || 'rc-' + uid(), estilos: l.estilos || [], colores: l.colores || [], formalidad: l.formalidad || null, fecha: hoyISO() }].slice(-MAX_PROPIOS); };
  function abrirRecrear() {
    const cap = capaDe('at-recrear', 'at-rc', t('Recrear un look', 'Recreate a look')), C = E.recrear = E.recrear || { fase: 'foto' };
    const X = `<button class="x" aria-label="${t('Cerrar', 'Close')}">${X_CERRAR}</button>`, h1 = `<h1>${t('Recrear un look', 'Recreate a look')}</h1>`;
    const foto = (txt, cls) => `<label class="${cls || 'at-btn'} at-cm-foto">${txt}<input type="file" accept="image/*" data-rcfoto aria-label="${txt}"></label>`;
    if (C.fase === 'foto') cap.innerHTML = `${X}${h1}<p class="at-vj-sub">${t('Sube la foto de un look que te guste y se recrea con tu ropa.', 'Upload a photo of a look you like, whoever is wearing it, and I’ll put it together from your clothes.')}</p>
      <div class="at-cm-guia" aria-hidden="true">${I.recrear}</div>${C.error ? `<p class="at-cm-error" role="alert">${esc(C.error)}</p>` : ''}
      ${!cuenta()?.token ? `<button class="at-btn" data-ir="entrar">${t('Entra en tu cuenta para usarlo', 'Sign in to use it')}</button>` : activas().length < 3 ? `<p class="at-vj-sub">${t('Primero sube tu ropa: con tres prendas ya se puede empezar.', 'Add your clothes first: three garments are enough to start.')}</p>` : foto(t('Elegir una foto', 'Choose a photo'))}
      <p class="at-cm-pie">${t('Una captura, una foto de revista o de alguien cercano. Se lee la ropa y la foto no se guarda.', 'A screenshot, a magazine photo or a friend’s. I read the clothes and the photo isn’t kept.')}</p>`;
    else if (C.fase === 'leyendo') cap.innerHTML = `${X}${h1}<div class="at-rc-par"><figure class="at-rc-f tc-leyendo"><img src="${C.url}" alt="${t('Tu foto', 'Your photo')}" style="width:180px;height:225px">${cargaIco('tc-carga-c')}</figure></div><p class="at-vj-sub" role="status">${t('Leyendo el look y buscando en tu clóset…', 'Reading the look and searching your closet…')}</p>`;
    else {
      const v = C.r.versiones[C.i], n = C.r.versiones.length, [ancho] = caja(), TW = Math.floor((Math.min(ancho, 480) - 40 - 12) / 2), TH = Math.round(TW * 1.25);
      const det = v.detalle.filter(d => d.foto && P(d.id)), se = det.filter(d => d.nivel === 'igual'), falta = det.filter(d => !se.includes(d));
      const fila = (p, txt, sub) => `<li>${p ? `<img src="${urlCat(p)}" alt="">` : '<span class="at-rc-hueco" aria-hidden="true"></span>'}<span><b>${esc(txt)}</b>${sub ? `<small>${esc(sub)}</small>` : ''}</span></li>`;
      const avisos = { frio: t('Con el tiempo de hoy no es para hoy: guárdalo para un día más templado.', 'Not for today’s weather: save it for a milder day.'), calor: t('Hoy hace demasiado calor para él: guárdalo para un día más fresco.', 'Too warm for it today: save it for a cooler day.'),
        lluvia: t('Hoy llueve: guárdalo para un día seco.', 'It’s raining today: save it for a dry day.'), estacion: t('Es de otra temporada: guárdalo para entonces.', 'It’s for another season: save it for then.') };
      const nota = [v.aviso ? avisos[v.aviso] : v.adaptado ? t('Se ha cambiado alguna prenda por el tiempo de hoy.', 'I swapped a piece for today’s weather.') : '', v.faltaCapa ? t('Con este tiempo, con tu abrigo encima.', 'In this weather, with your coat on top.') : ''].filter(Boolean).join(' ');
      const puesto = C.puesto === C.i, guardado = C.guardado[C.i];
      // 19/11, noche (Gabriela, por Coordinación: «al lado dice tu versión 3 de 4, no entiendo… son 5 piezas las que tiene la foto… solo tienes una gabardina similar,
      // lo demás es con cosas tuyas que no son iguales»): debajo de «Tu versión», cuántas prendas de la foto tienes iguales, en vez del número de la versión (3 de 4)
      const total = det.length + C.r.faltan.length, cuentaRc = total ? t(`${se.length} de ${total} como en la foto`, `${se.length} of ${total} as in the photo`) : ''; // como «Se parece… Como en la foto» de debajo
      cap.innerHTML = `${X}${h1}
        <div class="at-rc-par">
          <figure class="at-rc-f"><img src="${C.url}" alt="${t('Tu foto', 'Your photo')}" style="width:${TW}px;height:${TH}px"><figcaption>${t('La foto', 'The photo')}</figcaption></figure>
          <figure class="at-t at-rc-v" style="width:${TW}px">${baldosaFija(psDe(v), TW, TH, t('Tu versión, con tu ropa', 'Your version, with your clothes'))}<figcaption>${t('Tu versión', 'Your version')}<small class="at-rc-cuenta">${cuentaRc}</small></figcaption></figure>
        </div>
        ${nota ? `<p class="at-vj-nota at-rc-nota">${nota}</p>` : ''}
        ${se.length ? `<h2 class="at-vj-h2">${t('Se parece', 'Close match')}</h2><ul class="at-rc-l">${se.map(d => fila(P(d.id), P(d.id).nombre, t('Como en la foto', 'As in the photo'))).join('')}</ul>` : ''}
        ${falta.length || C.r.faltan.length ? `<h2 class="at-vj-h2">${t('Te faltaría', 'You’d need')}</h2><ul class="at-rc-l">${falta.map(d => fila(P(d.id), mayus(prendaFoto(d.foto)), d.nivel === 'parecido' ? t(`Con ${tuPrenda(P(d.id))} queda parecido.`, `With ${tuPrenda(P(d.id))} it looks similar.`) : t(`Lo más cercano: ${tuPrenda(P(d.id))}.`, `Closest: ${tuPrenda(P(d.id))}.`))).join('')}${C.r.faltan.map(x => fila(null, mayus(prendaFoto(x)))).join('')}</ul>` : ''}
        <div class="at-cm-bts">${v.aviso ? '' : `<button class="at-btn${puesto ? ' hecho' : ''}" data-rc="pongo"${puesto ? ' aria-disabled="true"' : ''}>${puesto ? t('Puesto hoy', 'Worn today') : t('Me lo pongo', 'I’ll wear it')}</button>`}
          <button class="at-btn${v.aviso ? '' : ' at-btn-2'}${guardado ? ' hecho' : ''}" data-rc="guardar"${guardado ? ' aria-disabled="true"' : ''}>${guardado ? t('Guardado en Mis looks', 'Saved to My looks') : t('Guardar', 'Save')}</button>
          ${n > 1 ? icoAcc('data-rc="otra"', I.girar, t('Otra versión', 'Another version')) : ''}${foto(t('Probar con otra foto', 'Try another photo'), 'at-enlace')}</div>`;
    }
    cap.querySelectorAll('[data-rcfoto]').forEach(inp => inp.onchange = async e => {
      const file = e.target.files?.[0]; e.target.value = ''; if (!file) return;
      if (C.url) URL.revokeObjectURL(C.url); Object.assign(C, { fase: 'leyendo', error: null, url: URL.createObjectURL(file), r: null, i: 0, puesto: -1, guardado: {}, aprendido: 0 }); abrirRecrear(); cap.scrollTop = 0;
      const lec = await leerInspo(file); let err = null;
      if (lec.sinRopa) err = t('No se ve ropa en esa foto. Prueba con otra en la que se vea el look entero.', 'I can’t see clothes in that photo. Try one that shows the whole look.');
      else if (lec.error) err = ['tope', 'tope-ia'].includes(lec.error) ? t('Has llegado al límite de fotos de hoy. Inténtalo mañana.', 'I can’t read more photos today. Try tomorrow.') : t('No se ha podido leer la foto. Inténtalo de nuevo.', 'I couldn’t read the photo. Try again.');
      else try {
        const r = Motor.recrear({ lectura: lec, prendas: limpias(), tiempo: E.tiempo, perfil: E.perfil, hoy: hoyISO(), hex: HEX });
        if (r.pocas) err = t('En esa foto no se ve un look entero. Prueba con otra de arriba abajo.', 'I can’t see a whole look in that photo. Try one that shows it top to bottom.');
        else if (!r.versiones.length) err = t('Con tu ropa aún no sale una versión que funcione. Prueba con otra foto.', 'I can’t make a version that works with your clothes yet. Try another photo.');
        else Object.assign(C, { lec, r, fase: 'listo' });
      } catch (x) { err = t('No se ha podido crear el look. Inténtalo de nuevo.', 'I couldn’t put it together. Try again.'); }
      if (err) Object.assign(C, { fase: 'foto', error: err });
      if (cap.isConnected) { abrirRecrear(); cap.scrollTop = 0; }
    });
    cap.onclick = async e => {
      const b = e.target.closest('.x,[data-rc]'); if (!b) return;
      if (b.classList.contains('x')) { if (C.url) URL.revokeObjectURL(C.url); E.recrear = null; return cap.remove(); }
      const v = C.r?.versiones[C.i]; if (!v || b.getAttribute('aria-disabled')) return;
      if (b.dataset.rc === 'otra') C.i = (C.i + 1) % C.r.versiones.length;
      else if (b.dataset.rc === 'pongo') { aprenderRc(C, null); await ponerse(v.ids, null); C.puesto = C.i; E.propuestas = []; }
      else {
        const k = claveLook(v.ids); let cj = E.conjuntos.find(c => claveLook(c.ids) === k);
        if (!cj) { cj = { id: uid(), nombre: t('Recreado de una foto', 'Recreated from a photo'), ocasion: v.ocasion || 'Diario', ids: [...v.ids], creada: hoyISO(), usos: [], deFoto: 1, zspec: v.zspec, como: v.como }; E.conjuntos.unshift(cj); anotarGusto(v.ids, 'si'); }
        aprenderRc(C, cj.id); C.guardado[C.i] = 1; E.propuestas = []; E.generados = [];
        await guardar(); programarNube(); toast(t('Guardado en Mis looks', 'Saved to My looks'));
      }
      const y = cap.scrollTop; abrirRecrear(); cap.scrollTop = y;
      cap.querySelector(`[data-rc="${b.dataset.rc}"]`)?.focus({ preventScroll: true });
    };
  }

  // una idea abierta: igual que un look, pero aún sin guardar
  function abrirIdea(x) {
    ir('look'); E.vistaAct = () => abrirIdea(x); let r = $('at-look'); if (!r) { r = document.createElement('div'); r.id = 'at-look'; r.className = 'at-abierto'; $('p-look').append(r); }
    const [ancho, alto] = caja(), W = Math.min(330, ancho - 60), H = Math.max(260, alto - 330), fav = esFav(x.ids), porque = !en() && x.porque, pu = !!botonPuesto(), prob = pu && yaProbado(psDe(x)), el = !x.sim && conElevar(x.ids, x.ocasion);
    // 11/12: un look de «Otra estación» (x.sim) no lleva «Me lo pongo», porque es para otra época del año, ni «Eleva tu look», que elige los complementos con el
    // tiempo de hoy; se puede guardar con el corazón y verlo puesto
    r.innerHTML = `<div class="at-barra-sup"><button class="at-volver" data-ir="looks" aria-label="${t('Volver', 'Back')}">${I.iz}</button><button class="at-fav${fav ? ' on' : ''}" data-atfav aria-pressed="${fav}" aria-label="${t('Favorito', 'Favourite')}">${I.corazon}</button></div>
      <h1 class="at-h1">${esc(ocNombre(x.ocasion))}${x.sim ? ` · ${esc(estNom(x.sim))}` : ''}</h1>
      <div class="at-centro">${figura(psDe(x), W, H, true)}</div>${mediasNota(psDe(x), x.ocasion || 'Diario', x.sub || (x.sim ? null : E.ideaSub?.[x.ocasion]), x.sim ? tiempoSim(x.sim, x.ocasion === 'Noche') : E.tiempo, x.sim ? (x.ocasion === 'Noche' ? 21 : 13) : null)}
      <div class="at-acciones">${x.sim ? '' : `<button class="at-btn" data-atl="pongo">${t('Me lo pongo', 'I’ll wear it')}</button>`}
        ${`<div class="at-acc-ic at-acc-pal" role="group" aria-label="${t('Opciones del look', 'Look options')}">${pu ? icoPuestoPal(psDe(x)) : ''}${el ? icoPal('data-atl="elevar"', IC_ELEVAR, t('Eleva', 'Elevate'), t('Eleva tu look', 'Elevate your look')) : ''}${icoPal('data-atl="prendas"', I.percha, t('Prendas', 'Garments'), t('Prendas: quitar o añadir', 'Garments: remove or add'))}${NUBE && cuenta() ? icoPal('data-atl="pareja"', I.pareja, t('Pareja', 'Partner'), t('Mandar a mi pareja', 'Send to my partner')) : ''}${porque ? icoPal(`data-atl="porque" aria-expanded="${!!E.ideaPorque}"`, IC_INFO, t('Por qué', 'Why'), t('Por qué funciona', 'Why it works')) : ''}</div>${porque && E.ideaPorque ? `<p class="at-porque">${esc(porque)}</p>` : ''}`}</div>`;
    // 12/11 (Gabriela: «esto aún no me sale»): las ideas de Looks (y las de viaje, con esta prenda, inspiración y pareja) se abren por aquí, sin avatar ni «Verlo puesto».
    // Ahora llevan el botón como los looks guardados, y la que ya te has probado se abre puesta en tu avatar (la prueba guardada, sin gastar).
    const bpu = r.querySelector('[data-puesto]'); if (bpu && prob) requestAnimationFrame(() => requestAnimationFrame(() => verPuesto(bpu, r.querySelector('.at-centro'), psDe(x), x.como, false, true)));
    const alIdea = ids => { if (!x.orig) x.orig = { ids: [...x.ids], tipo: x.tipo, c: x.c }; x.ids = ids; if (x.tipo === 'conjunto') { delete x.tipo; delete x.c; } abrirIdea(x); };
    const alOriginalIdea = () => { const o = x.orig; cambiosAlOriginal(o?.ids); guardar(); /* 10/12 (A4) */ delete x.orig; if (o) { x.ids = o.ids; if (o.tipo) { x.tipo = o.tipo; x.c = o.c; } } toast(t('El look original', 'The original look')); return abrirIdea(x); }; // 19/11 (Sheila, 2632 y 3060): cambiar o añadir una prenda en una idea
    r.onclick = async e => {
      const f = e.target.closest('.at-centro [data-ficha]'); if (f) { e.stopPropagation(); return cambiarPieza(x, psDe(x), f.dataset.ficha, x.ocasion, alIdea); }
      const b = e.target.closest('[data-atl],[data-atfav]'); if (!b) return;
      if (b.dataset.atl === 'anadir') return anadirPrenda(x, psDe(x), x.ocasion, alIdea);
      if (b.dataset.atl === 'quitar') return quitarPrenda(x, psDe(x), alIdea);
      if (b.dataset.atl === 'prendas') return abrirPrendas(x, psDe(x), x.ocasion, alIdea, x.orig && claveLook(x.orig.ids) !== claveLook(x.ids) ? alOriginalIdea : null);
      if (b.dataset.atl === 'pareja') return mandarPareja(x.ids, x.ocasion, x.como);
      if (b.dataset.atfav != null) { await alternarFav(x.ids, x.ocasion); await datosLook(x); return abrirIdea(x); }
      if (b.dataset.atl === 'porque') { E.ideaPorque = !E.ideaPorque; return abrirIdea(x); }
      if (b.dataset.atl === 'elevar') return abrirElevar(x.ids, x.ocasion, nuevos => { if (!x.orig) x.orig = { ids: [...x.ids], tipo: x.tipo, c: x.c }; x.ids = [...x.ids, ...nuevos]; abrirIdea(x); });
      if (b.dataset.atl === 'orig') return alOriginalIdea();
      if (b.dataset.atl === 'puesto') return verPuesto(b, r.querySelector('.at-centro'), psDe(x), x.como);
      await ponerse(x.ids, null, x.ocasion, !!x.orig && claveLook(x.orig.ids) !== claveLook(x.ids)); await datosLook(x); E.propuestas = []; b.textContent = t('Puesto hoy', 'Worn today'); b.classList.add('hecho');
    };
  }

  /* ---------- NUEVO LOOK: las prendas, con su foto de catálogo ---------- */
  // 12/12 · A2 de Producto (equipo/producto/2026-12-10-depurar-app.md; Sheila, en la reunión del 9/12: al crear un look «nos vemos perdidas»): un solo orden.
  // Arriba, «Nombre y ocasión (opcional)» plegado y las prendas con la fila de tipos (rejillaPrendas, como en Con una prenda); abajo, el look que sale y
  // «Guardar el look», que solo se activa con dos prendas (si no, la línea fija «Elige al menos dos prendas»). La flecha, con dos o más elegidas, pregunta
  // «¿Salir sin guardar?», y el aviso de guardar lleva «Deshacer» (guardarLook de app.js). Hasta el sí de las tres, solo para las socias (socia()).
  const nlA2 = () => true; // 15/12 (cambio 14, sí de Gabriela): el «Crear un look» nuevo, para todas
  const prepararNuevoLookViejo = prepararNuevoLook;
  prepararNuevoLook = function (pre) {
    prepararNuevoLookViejo(pre);
    const pg = $('p-nuevo-look'), tit = pg.querySelector('.cab .et'); if (tit) tit.textContent = t('Nuevo look', 'New look');
    $('nl-guardar').textContent = t('Guardar el look', 'Save the look');
    pg.classList.toggle('nl-a2', nlA2());
    if (!nlA2()) { $('nl-prendas').classList.add('elegir'); $('nl-prendas').querySelectorAll('[data-sel]').forEach(b => { const p = P(b.dataset.sel), im = b.querySelector('img'); if (p && im && conCat(p)) im.src = urlCat(p); }); return; }
    let mas = $('nl-mas');
    if (!mas) { mas = document.createElement('details'); mas.id = 'nl-mas'; mas.className = 'nl-mas'; mas.innerHTML = '<summary></summary>';
      pg.querySelector('.cab').after(mas); [$('nl-nombre').closest('.campo'), $('nl-ocasiones').closest('.campo')].forEach(c => c && mas.append(c)); }
    mas.open = false; mas.querySelector('summary').innerHTML = `<span>${t('Nombre y ocasión (opcional)', 'Name and occasion (optional)')}</span>${I.abajo}`;
    let act = activas();
    // 16/12 (Gabriela: «que en las estaciones esté la opción de crear look»): desde «Otra estación», el look es para esa estación: arriba, la estación y su
    // temperatura típica; la ocasión, la que estaba elegida; el nombre, «Diario de verano»; y las prendas, toda su ropa menos la de donar (también la guardada,
    // como en «Otra estación»), primero las que van con ese tiempo (Motor.vaHoy, sin tocar el motor). Al volver con la flecha, vuelve a «Otra estación»
    const es = E.nlEstacion; E.nlEstacion = null; pg.dataset.nlest = es ? es.k : ''; pg.querySelector('.nl-est')?.remove();
    if (es) { const c = climaEstacion(es.k), noche = es.oc === 'Noche', oc = OCASIONES.includes(es.oc) ? es.oc : 'Diario'; E.nlEstVolver = es;
      pg.querySelector('.cab').insertAdjacentHTML('afterend', `<p class="nl-est">${t(`Para ${estNom(es.k).toLowerCase()}: de día, unos ${c.dia}°; por la noche, unos ${c.noche}°.`, `For ${estNom(es.k).toLowerCase()}: about ${c.dia}° by day, ${c.noche}° at night.`)}</p>`);
      $('nl-ocasiones').dataset.sel = oc; $('nl-ocasiones').querySelectorAll('.chip').forEach(x => x.classList.toggle('sel', x.dataset.oc === oc));
      $('nl-nombre').value = t(`${ocNombre(oc)} de ${estNom(es.k).toLowerCase()}`, `${estNom(es.k)} ${ocNombre(oc).toLowerCase()}`);
      let ctx = null; try { ctx = Motor.contexto(tiempoSim(es.k, noche), oc, { hora: noche ? 21 : 13 }); } catch (e) { ctx = null; }
      const va = p => { try { return !ctx || Motor.vaHoy({ p, _f: Motor.ficha(p) }, ctx); } catch (e) { return true; } };
      const todas = verPrendas().filter(p => p.estado !== 'donar'); act = [...todas.filter(va), ...todas.filter(p => !va(p))];
    } else E.nlEstVolver = null;
    $('nl-prendas').classList.remove('elegir'); // 12/12: sin la rejilla vieja (app.css .elegir), que encajonaba la nueva en una columna
    if (act.length) $('nl-prendas').innerHTML = rejillaPrendas(act, 'data-sel');
    pintarElegidas();
  };
  // al guardar, se va a Mis looks como siempre: la estación que esperaba escondida ya no vuelve
  document.addEventListener('click', e => { if (!e.target.closest('#nl-guardar') || !E.nlEstVolver || E.preseleccion.filter(P).length < 2) return; E.nlEstVolver = null; const c = $('at-estacion'); if (c && c.style.display === 'none') c.remove(); });
  // la flecha de «Crear un look» abierto desde «Otra estación» vuelve a la estación (después de «¿Salir sin guardar?», si se ha preguntado)
  document.addEventListener('click', e => { const b = e.target.closest('#p-nuevo-look .cab [data-ir]'); if (!b || !E.nlEstVolver) return; const es = E.nlEstVolver; E.nlEstVolver = null;
    setTimeout(() => { if (E.pantalla !== 'looks') return; const c = $('at-estacion'); E.estSim = { k: es.k, oc: es.oc }; if (c) { c.style.display = ''; c.querySelector('[data-estcrear]')?.focus({ preventScroll: true }); } else abrirEstacion(es.k); }, 0); });
  /* 16/12 (Gabriela, panel: «si ya elegiste unos zapatos que no te deje seleccionar otro, que salga en rojo no sé… ese tipo de cosas. Igual que cosas para
     incompatibles», «dos pantalones… etc»): en «Crear un look», lo que ya no cabe con lo elegido se ve no disponible (atenuado y con la marca roja de la app) y,
     al tocarlo, una línea dice por qué. Un calzado, una prenda de abajo, un vestido o un mono (que quitan la de abajo; el mono, también la de arriba), un bolso,
     un abrigo, una chaqueta y un chaleco, y un complemento de cada tipo. Dos prendas de arriba solo si el motor las pone una encima de otra (rellenar() de
     motor.js: «encima» y bajoOk; camisa o camiseta bajo un jersey, sí; dos jerséis, no). Lo ya elegido nunca se quita solo. */
  const NL_NO_DEBAJO = /volant|encaje|transparen|abullon|peplum|campana|acampanad|fruncid|drapead|cruzad|asimetric|lentejuel|brillo|saten|un hombro/; // BLUSA_NO_DEBAJO de motor.js
  const NL_ACC = { gafas: ['unas gafas', 'las', 'otras', 'sunglasses'], gafas_vista: ['unas gafas', 'las', 'otras', 'glasses'], bufanda: ['una bufanda', 'la', 'otra', 'a scarf'], gorra: ['una gorra', 'la', 'otra', 'a cap'], corbata: ['una corbata', 'la', 'otra', 'a tie'],
    cinturon: ['un cinturón', 'lo', 'otro', 'a belt'], gorro: ['un gorro', 'lo', 'otro', 'a hat'], sombrero: ['un sombrero', 'lo', 'otro', 'a hat'], guantes: ['unos guantes', 'los', 'otros', 'gloves'], panuelo: ['un pañuelo', 'lo', 'otro', 'a scarf'],
    panuelo_pelo: ['un pañuelo', 'lo', 'otro', 'a headscarf'], paraguas: ['un paraguas', 'lo', 'otro', 'an umbrella'], tirantes: ['unos tirantes', 'los', 'otros', 'braces'] };
  const nlNorm = s => (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const nlF = p => { try { return Motor.ficha(p); } catch (e) { return {}; } };
  const nlHueco = p => { const f = nlF(p), c = f.cat;
    if (c === 'vestido') return f.subtipo === 'mono' ? 'mono' : 'vestido';
    if (c === 'capa') return f.rol === 'abrigo' ? 'abrigo' : String(f.subtipo).startsWith('chaleco') ? 'chaleco' : 'chaqueta';
    return ['calzado', 'abajo', 'arriba', 'bolso', 'accesorio', 'bano'].includes(c) ? c : p.tipo === 'Calzado' ? 'calzado' : p.tipo === 'Abajo' ? 'abajo' : p.tipo === 'Bolsos' ? 'bolso' : p.tipo === 'Arriba' ? 'arriba' : 'otro'; };
  const nlEncima = f => !f.hombros && (String(f.subtipo).startsWith('chaleco') || !['sin_mangas', 'tirantes'].includes(f.manga)) && ['jersey', 'jersey_cuello_alto', 'cardigan', 'sudadera', 'chaleco_punto', 'chaleco_traje', 'americana'].includes(f.subtipo);
  const nlDebajo = (p, top) => { const f = nlF(p), fA = nlF(top), nom = nlNorm(p.nombre);
    if (f.largo === 'crop' || f.hombros || (fA.subtipo === 'jersey_cuello_alto' && ['camisa', 'blusa', 'polo'].includes(f.subtipo))) return false;
    if (f.subtipo === 'camisa') return true;
    if (f.subtipo === 'blusa') return f.estampado === 'liso' && f.manga === 'larga' && !NL_NO_DEBAJO.test(nom);
    if (f.subtipo === 'jersey_cuello_alto') return f.grosor !== 'grueso' && !['jersey', 'jersey_cuello_alto', 'sudadera'].includes(fA.subtipo);
    return ['camiseta', 'camiseta_tirantes', 'henley', 'body', 'polo', 'top'].includes(f.subtipo) && !NL_NO_DEBAJO.test(nom); };
  const nlCapas = (a, b) => (nlEncima(nlF(a)) && nlDebajo(b, a)) || (nlEncima(nlF(b)) && nlDebajo(a, b));
  // el motivo, en una línea; '' si se puede elegir
  // 18/12 (Gabriela, panel: probador): PP busca cada id (en el Probador, también las prendas de fuera, que no están en el clóset); sin él, P, como siempre
  function nlMotivo(p, ids, PP = P) {
    const h = nlHueco(p), otros = ids.filter(id => id !== p.id).map(PP).filter(Boolean), de = k => otros.filter(x => nlHueco(x) === k), una = k => de(k)[0];
    switch (h) {
      case 'calzado': return de('calzado').length ? t('Ya tienes unos zapatos. Quítalos para elegir otros.', 'You already have shoes. Remove them to pick others.') : '';
      case 'abajo':
        if (de('abajo').length) return t('Ya tienes una prenda de abajo. Quítala para elegir otra.', 'You already have a bottom. Remove it to pick another.');
        if (de('mono').length) return t('Con un mono no va otra prenda de abajo. Quítalo para elegirla.', 'A jumpsuit needs no bottom. Remove it to pick this.');
        return de('vestido').length ? t('Con un vestido no va otra prenda de abajo. Quítalo para elegirla.', 'A dress needs no bottom. Remove it to pick this.') : '';
      case 'vestido': case 'mono': {
        const v = una('vestido') || una('mono'), mono = h === 'mono';
        if (v) return nlHueco(v) === 'mono' ? t('Ya tienes un mono. Quítalo para elegir otro.', 'You already have a jumpsuit. Remove it to pick another.') : t('Ya tienes un vestido. Quítalo para elegir otro.', 'You already have a dress. Remove it to pick another.');
        if (de('abajo').length) return mono ? t('Ya tienes una prenda de abajo. Quítala para elegir un mono.', 'You already have a bottom. Remove it to pick a jumpsuit.') : t('Ya tienes una prenda de abajo. Quítala para elegir un vestido.', 'You already have a bottom. Remove it to pick a dress.');
        if (mono && de('arriba').length) return t('Ya tienes una prenda de arriba. Quítala para elegir un mono.', 'You already have a top. Remove it to pick a jumpsuit.');
        if (de('arriba').length > 1) return t('Con un vestido, una sola prenda de arriba. Quita una para elegirlo.', 'With a dress, just one top. Remove one to pick it.');
        return ''; }
      case 'arriba': {
        if (de('mono').length) return t('Con un mono no va otra prenda de arriba. Quítalo para elegirla.', 'A jumpsuit needs no top. Remove it to pick this.');
        const ar = de('arriba'); if (!ar.length) return '';
        if (ar.length > 1) return t('Ya tienes dos prendas de arriba. Quita una para elegir otra.', 'You already have two tops. Remove one to pick another.');
        if (de('vestido').length) return t('Con un vestido, una sola prenda de arriba. Quítala para elegir otra.', 'With a dress, just one top. Remove it to pick another.');
        return nlCapas(p, ar[0]) ? '' : t('No va con tu prenda de arriba. Quítala para elegir esta.', 'It doesn’t layer with your top. Remove it to pick this one.'); }
      case 'bolso': { const b = una('bolso'); return !b ? '' : nlF(b).subtipo === 'mochila' ? t('Ya tienes una mochila. Quítala para elegir otra.', 'You already have a backpack. Remove it to pick another.') : t('Ya tienes un bolso. Quítalo para elegir otro.', 'You already have a bag. Remove it to pick another.'); }
      case 'abrigo': return de('abrigo').length ? t('Ya tienes un abrigo. Quítalo para elegir otro.', 'You already have a coat. Remove it to pick another.') : '';
      case 'chaqueta': return de('chaqueta').length ? t('Ya tienes una chaqueta. Quítala para elegir otra.', 'You already have a jacket. Remove it to pick another.') : '';
      case 'chaleco': return de('chaleco').length ? t('Ya tienes un chaleco. Quítalo para elegir otro.', 'You already have a waistcoat. Remove it to pick another.') : '';
      case 'bano': return de('bano').length ? t('Ya tienes una prenda de baño. Quítala para elegir otra.', 'You already have swimwear. Remove it to pick another.') : '';
      case 'accesorio': { const s = nlF(p).subtipo; if (['joyas', 'accesorio'].includes(s) || !de('accesorio').some(q => nlF(q).subtipo === s)) return '';
        const [y, lo, otro, ing] = NL_ACC[s] || ['uno de este tipo', 'lo', 'otro', 'one of these']; return t(`Ya tienes ${y}. Quíta${lo} para elegir ${otro}.`, `You already have ${ing}. Remove it to pick another.`); }
    }
    return '';
  }
  // al tocar lo que no se puede elegir: la línea, sin elegirla (antes del manejador de app.js, que elige)
  document.addEventListener('click', e => {
    const b = e.target.closest('#p-nuevo-look.nl-a2 #nl-prendas [data-sel][aria-disabled="true"]'); if (!b) return;
    e.preventDefault(); e.stopImmediatePropagation(); toast(b.dataset.nlno || t('No se puede elegir con lo que ya tienes.', 'It can’t go with what you picked.'));
  }, true);
  // abajo, el look que sale con lo elegido; «Guardar el look», activo solo con dos prendas
  const pintarElegidasViejo = pintarElegidas;
  pintarElegidas = function () {
    if (!nlA2()) return pintarElegidasViejo();
    const z = $('nl-elegidas'); if (!z) return; const ids = E.preseleccion.filter(P), ps = ids.map(P);
    $('nl-prendas')?.querySelectorAll('[data-sel]').forEach(b => { const on = ids.includes(b.dataset.sel); b.classList.toggle('sel', on); b.setAttribute('aria-pressed', String(on));
      const p = P(b.dataset.sel), m = on || !p ? '' : nlMotivo(p, ids); if (b.dataset.nlnom == null) b.dataset.nlnom = b.getAttribute('aria-label') || '';
      b.classList.toggle('nl-no', !!m); if (m) { b.setAttribute('aria-disabled', 'true'); b.dataset.nlno = m; b.setAttribute('aria-label', `${b.dataset.nlnom}. ${t('No disponible', 'Not available')}: ${m}`); }
      else { b.removeAttribute('aria-disabled'); delete b.dataset.nlno; b.setAttribute('aria-label', b.dataset.nlnom); } });
    const g = $('nl-guardar'); if (g) g.disabled = ids.length < 2;
    z.innerHTML = ids.length >= 2 ? `${baldosaFija(psDe({ ids, ocasion: $('nl-ocasiones')?.dataset.sel || 'Diario' }), 72, 90, t('Tu look', 'Your look'))}<p>${ids.length} ${t('prendas', 'garments')}</p>`
      : `${ps.map(p => `<img src="${urlCat(p)}" alt="${esc(p.nombre)}">`).join('')}<p class="nl-falta">${t('Elige al menos dos prendas', 'Pick at least two garments')}</p>`;
  };
  // la flecha, con dos o más prendas elegidas, pregunta antes de salir
  document.addEventListener('click', e => {
    const b = e.target.closest('#p-nuevo-look .cab [data-ir]'); if (!b || !nlA2() || b.dataset.nlsi || E.preseleccion.filter(P).length < 2) return;
    e.preventDefault(); e.stopImmediatePropagation();
    confirmar(t('¿Salir sin guardar?', 'Leave without saving?'), t('Se perderán las prendas elegidas.', 'The garments you picked will be lost.'), t('Salir', 'Leave'))
      .then(ok => { if (!ok) return; b.dataset.nlsi = '1'; b.click(); delete b.dataset.nlsi; });
  }, true);

  /* ---------- ENTRADA NUEVA (15/12/2026; Gabriela, panel, sobre el estudio de Closfi de Mercado, equipo/mercado/2026-12-15-closfi.md, apdo. 4: «hazlo como veas, no
     copiemos, solo mejoremos lo que tenemos con esa información, fieles a nuestro estilo, y me enseñas»). Solo con EV2 (ENTRADA_V2 de app.js; en local, ?entrada=2):
     sin él no se ejecuta nada de esto y la entrada es la de siempre. Es lo que ya había, reordenado: la portada con «Empezar»; una pregunta por pantalla, de un toque
     (qué ropa llevas, hasta tres estilos con sus muestras, cómo quieres tus looks, dónde vives); un momento con el armario dorado de la carga; «Tu estilo», con su
     paleta y tres looks que hace el motor con el clóset de demostración (fotos de producto hechas con IA, sin personas: muestra/ev2-*.webp, que salen de
     equipo/producto/entrada-v2/hacer-muestras.py), y la cuenta al final. Sin fotos de la cara ni del cuerpo ni planes: siguen en Yo. Lo elegido va al perfil con los
     campos de siempre (ropa y ropaVista, estilos, usoRopa, ciudad o lat/lon, nombre, alta). Barra fina de 7 tramos y «Atrás» en cada paso; al cambiar de paso, 220 ms.
     La portada «Muy pronto» de quien llega de las redes (portadaPronto) no cambia. Prueba: herramientas/pruebas/probar-entrada-v2.mjs; detalle: equipo/producto/entrada-v2/LEEME.md
     15/12, tarde (Gabriela, al ver las capturas: «de la entrada nueva rectifica: que no recortes los outfits, que el fondo no sea gris, que no se vea cargado, que
     aparezca algún avatar predeterminado probándose ropa, lo que pones en cómo quieres tus looks»): las muestras de estilo enteras y sobre blanco
     (muestra/ev2-est-*.webp y ev2-esth-*.webp, las de Mi estilo con el fondo pasado a blanco), «Mujer» y «Hombre» con su look entero y «Las dos» en una fila;
     estilos de dos en dos y sin la tira de colores; en «¿Cómo quieres tus looks?», un avatar de muestra (persona inventada, muestra/ev2-av-*.webp) que se
     prueba varios looks una vez, en menos de 5 s; en «Tu estilo», un look grande y debajo Diario, Oficina y Noche para cambiarlo; textos de una línea.
     15/12, noche (Gabriela: «lo que sigue sin convencerme son las preguntas de cómo quieres tus looks»): fuera «Variar / Estrenar / Repetir / Me da igual» (sigue en
     Mi estilo; la entrada no escribe usoRopa). En su lugar, «¿Para qué te vistes más?», hasta tres de las seis ocasiones del motor (perfil.ocasionesFav, solo si se
     toca), con «Seguir» y «Más tarde»; el avatar de muestra se pone el look de cada ocasión que se toca (el que el motor juzga mejor para ella entre los que tiene
     puestos, ev2AvMapa); «Tu estilo» enseña looks de esas ocasiones y Hoy, sin plan, empieza por la primera (pintarHoy). Además, la línea del avatar en «Guarda tu
     clóset» y, en Hoy, el aviso de las fotos al llegar a 10 prendas, una vez («B sí a lo de las fotos»). */
  if (EV2) {
    const EV2_PASOS = 7, EV2_MAX = 3;
    // el clóset de demostración (equipo/marca/redes/closet-demo y closet-demo-hombre): [n, nombre, tipo, color, estación, alto / ancho de su foto, campos de más]
    const EV2_DEMO = {
      m: [[1, 'Camiseta blanca', 'Arriba', 'Blanco', 'Todo el año', 1.0, { est: { largo: 'cadera' }, manga: 'corta' }], [2, 'Camiseta de rayas', 'Arriba', 'Estampado', 'Entretiempo', 0.972, { est: { largo: 'cadera' }, manga: 'larga' }], [3, 'Top de tirantes negro', 'Arriba', 'Negro', 'Verano', 1.525, { detalles: ['Punto'], est: { largo: 'cadera' } }],
        [4, 'Camisa blanca', 'Arriba', 'Blanco', 'Todo el año', 1.139, { est: { largo: 'cadera' }, manga: 'larga' }], [5, 'Blusa de satén champán', 'Arriba', 'Beige', 'Entretiempo', 1.0, { detalles: ['Satén'], est: { largo: 'cadera' }, manga: 'larga' }], [6, 'Camisa de lino azul', 'Arriba', 'Azul claro', 'Verano', 1.108, { est: { largo: 'cadera' }, manga: 'larga' }],
        [7, 'Jersey gris perla', 'Arriba', 'Gris claro', 'Entretiempo', 1.184, { detalles: ['Punto'], est: { largo: 'cadera' }, manga: 'larga' }], [8, 'Jersey cuello alto crudo', 'Arriba', 'Crema', 'Invierno', 1.084, { detalles: ['Punto'], est: { largo: 'cadera' }, manga: 'larga' }], [9, 'Cárdigan camel', 'Arriba', 'Camel', 'Entretiempo', 1.165, { detalles: ['Punto'], est: { largo: 'cadera' }, manga: 'larga' }],
        [10, 'Gabardina beige', 'Abrigo', 'Beige', 'Entretiempo', 1.364, { manga: 'larga' }], [11, 'Abrigo de lana camel', 'Abrigo', 'Camel', 'Invierno', 1.506, { manga: 'larga' }], [12, 'Blazer negro', 'Abrigo', 'Negro', 'Todo el año', 1.132, { manga: 'larga' }], [13, 'Chaqueta vaquera clara', 'Abrigo', 'Azul claro', 'Entretiempo', 1.034, { detalles: ['Vaquero'], manga: 'larga' }],
        [14, 'Pantalón ancho gris', 'Abajo', 'Antracita', 'Todo el año', 1.827, { est: { tiro: 'alto' } }], [15, 'Pantalón recto negro', 'Abajo', 'Negro', 'Todo el año', 2.264, { est: { tiro: 'alto' } }], [16, 'Pantalón de lino crudo', 'Abajo', 'Crema', 'Verano', 1.895, { est: { tiro: 'alto' } }],
        [17, 'Vaqueros rectos azul oscuro', 'Abajo', 'Azul marino', 'Todo el año', 2.045, { est: { tiro: 'alto' } }], [18, 'Falda midi plisada verde oliva', 'Abajo', 'Verde oliva', 'Todo el año', 1.525], [19, 'Falda de tubo marino', 'Abajo', 'Azul marino', 'Todo el año', 1.614], [20, 'Short de lino beige', 'Abajo', 'Beige', 'Verano', 0.983, { est: { tiro: 'alto' } }],
        [21, 'Vestido midi negro', 'Vestidos', 'Negro', 'Verano', 2.353, { manga: 'sin_mangas' }], [22, 'Vestido camisero de lino', 'Vestidos', 'Blanco', 'Verano', 1.739, { manga: 'corta' }], [23, 'Vestido de punto burdeos', 'Vestidos', 'Burdeos', 'Entretiempo', 1.946, { detalles: ['Punto'], manga: 'larga' }],
        [24, 'Zapatillas blancas', 'Calzado', 'Blanco', 'Todo el año', 0.506, { detalles: ['Piel'] }], [25, 'Botines negros', 'Calzado', 'Negro', 'Entretiempo', 0.742, { detalles: ['Piel'] }], [26, 'Sandalias planas camel', 'Calzado', 'Camel', 'Verano', 0.497, { detalles: ['Piel'] }], [27, 'Mocasines marrón', 'Calzado', 'Marrón', 'Todo el año', 0.503, { detalles: ['Piel'] }],
        [28, 'Bolso de mano camel', 'Bolsos', 'Camel', 'Todo el año', 1.158, { detalles: ['Piel'] }], [29, 'Bolso bandolera negro', 'Bolsos', 'Negro', 'Todo el año', 1.0, { detalles: ['Piel'] }], [30, 'Bufanda gris', 'Accesorios', 'Gris', 'Invierno', 1.417]],
      h: [[1, 'Camiseta blanca', 'Arriba', 'Blanco', 'Todo el año', 1.008], [2, 'Camiseta gris jaspeada', 'Arriba', 'Gris', 'Todo el año', 1.023], [3, 'Polo azul marino', 'Arriba', 'Azul marino', 'Verano', 1.125, { detalles: ['Punto'] }], [4, 'Camisa Oxford azul claro', 'Arriba', 'Azul claro', 'Todo el año', 1.129],
        [5, 'Camisa blanca', 'Arriba', 'Blanco', 'Todo el año', 1.158], [6, 'Camisa de lino cruda', 'Arriba', 'Crema', 'Verano', 1.071], [7, 'Jersey azul marino', 'Arriba', 'Azul marino', 'Entretiempo', 1.184, { detalles: ['Punto'] }], [8, 'Jersey de cuello alto gris', 'Arriba', 'Gris', 'Invierno', 1.268, { detalles: ['Punto'] }],
        [9, 'Americana azul marino', 'Abrigo', 'Azul marino', 'Todo el año', 1.065], [10, 'Chaqueta vaquera', 'Abrigo', 'Azul', 'Entretiempo', 1.125, { detalles: ['Vaquero'] }], [11, 'Abrigo de lana camel', 'Abrigo', 'Camel', 'Invierno', 1.475], [12, 'Sobrecamisa verde oliva', 'Abrigo', 'Verde oliva', 'Entretiempo', 1.075],
        [13, 'Vaqueros rectos azul oscuro', 'Abajo', 'Azul marino', 'Todo el año', 1.957], [14, 'Chinos beige', 'Abajo', 'Beige', 'Todo el año', 2.105], [15, 'Pantalón de traje gris', 'Abajo', 'Gris', 'Todo el año', 2.13], [16, 'Pantalón negro', 'Abajo', 'Negro', 'Todo el año', 2.069], [17, 'Bermudas azul marino', 'Abajo', 'Azul marino', 'Verano', 1.017],
        [18, 'Zapatillas blancas', 'Calzado', 'Blanco', 'Todo el año', 0.531, { detalles: ['Piel'] }], [19, 'Mocasines marrones', 'Calzado', 'Marrón', 'Todo el año', 0.486, { detalles: ['Piel'] }], [20, 'Botines chelsea de ante', 'Calzado', 'Marrón', 'Entretiempo', 0.839, { detalles: ['Ante'] }], [21, 'Zapatos derby negros', 'Calzado', 'Negro', 'Todo el año', 0.558, { detalles: ['Piel'] }],
        [22, 'Mochila negra', 'Bolsos', 'Negro', 'Todo el año', 1.343, { detalles: ['Piel'] }], [23, 'Cinturón de piel marrón', 'Accesorios', 'Marrón', 'Todo el año', 1.047, { detalles: ['Piel'] }], [24, 'Bufanda gris', 'Accesorios', 'Gris', 'Invierno', 1.259, { detalles: ['Punto'] }], [25, 'Camisa negra', 'Arriba', 'Negro', 'Todo el año', 1.161]] };
    Object.assign(T, { ev2_lema: ['Cada día, un look con tu ropa', 'Every day, a look from your clothes'], ev2_empezar: ['Empezar', 'Start'], ev2_pie: ['Gratis durante las pruebas. Sin tarjeta.', 'Free while we are testing. No card needed.'] });
    // la portada: el lema, «Empezar» (lleva a la entrada nueva) y el pie; la de «Muy pronto», tal cual
    const portadaAntesEv2 = portadaPronto;
    portadaPronto = function () {
      portadaAntesEv2();
      const pi = $('p-inicio'), ab = pi?.querySelector('.abajo'); if (!ab || ab.querySelector('.pronto')) return;
      pi.classList.add('ev2-portada'); const l = pi.querySelector('.lema .t'); if (l) l.dataset.t = 'ev2_lema';
      const b = ab.querySelector('[data-ir="alta"]'); if (b) { b.dataset.ir = 'ev2'; b.dataset.t = 'ev2_empezar'; }
      const p = ab.querySelector('.legal'); if (p) p.dataset.t = 'ev2_pie';
      traducir();
    };
    document.querySelectorAll('#p-entrar [data-ir="alta"]').forEach(b => { b.dataset.ir = 'ev2'; }); // «¿Aún no tienes cuenta? Crea tu clóset», también a la nueva
    // la pantalla: la barra y «Atrás» fijos arriba; cada paso se pinta debajo
    const ev2Pant = document.createElement('main'); ev2Pant.className = 'pantalla sin-tabs ev2'; ev2Pant.id = 'p-ev2';
    ev2Pant.innerHTML = `<div class="ev2-cab"><div class="ev2-barra" role="progressbar" aria-valuemin="1" aria-valuemax="${EV2_PASOS}"><i></i></div><button class="ev2-atras" id="ev2-atras"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 5-7 7 7 7"/></svg></button></div><div class="ev2-cuerpo" id="ev2-cuerpo"></div>`;
    $('p-entrar').before(ev2Pant);
    // lo elegido empieza con lo que ya hubiera en el perfil (nunca se rehace lo que eligió): solo se escribe lo que se toca
    const ev2Nuevo = () => { const pf = E.perfil || {}; return { paso: 1, dir: 1, ropa: pf.ropa || '', estilos: [...(pf.estilos || [])], ocs: [...(pf.ocasionesFav || [])], ciudad: pf.ciudad || '', looks: null, tiempo: null, vuelta: 0 }; };
    const ev2Espera = ms => new Promise(r => setTimeout(r, ms));
    const ev2Cab = (h, sub) => `<div class="ev2-arriba"><h1 id="ev2-t" tabindex="-1">${h}</h1>${sub ? `<p class="ev2-sub">${sub}</p>` : ''}</div>`;
    const EV2_OK = '<span class="ev2-ok" aria-hidden="true"></span>'; // lo elegido: en nogal y con la marca de «Crear un look»
    const ev2Marcar = b => b.parentElement.querySelectorAll('button').forEach(x => { const on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-pressed', String(on)); });
    // 1 · ¿Qué ropa llevas? (preguntarRopa, que ahora va antes): avanza sola
    // «Mujer» y «Hombre», con el look Clásico entero sobre blanco; «Las dos», una fila de texto (15/12, tarde: antes, tres tarjetas con la foto recortada)
    const EV2_FOTO_ROPA = { mujer: 'muestra/ev2-est-clasico.webp', hombre: 'muestra/ev2-esth-clasico.webp' };
    const ev2Ropa = () => { const v0 = E.ev2.ropa;
      return ev2Cab(t('¿Qué ropa llevas?', 'What do you wear?'), t('Para proponerte looks a tu medida.', 'So your looks fit you.'))
        + `<div class="ev2-medio ev2-ropa" role="group" aria-labelledby="ev2-t">${[['mujer', t('Mujer', 'Women')], ['hombre', t('Hombre', 'Men')], ['dos', t('Las dos', 'Both')]].map(([v, n]) => `<button class="ev2-tar${v === 'dos' ? ' ev2-dos' : ''}${v0 === v ? ' on' : ''}" data-ev2ropa="${v}" aria-pressed="${v0 === v}">${EV2_FOTO_ROPA[v] ? `<span class="ev2-fotos"><img src="${EV2_FOTO_ROPA[v]}" alt=""></span>` : ''}<b>${n}</b>${EV2_OK}</button>`).join('')}</div>`; };
    // 2 · ¿Con cuáles te identificas? Los 13 estilos de dos en dos, con su foto entera sobre blanco (de hombre con ropa de hombre) y su nombre; hasta tres.
    // La cuenta, en una línea: «Elegidos: 2 de 3» (antes llevaba los nombres y la tira de colores de cada estilo: se veía cargado)
    const ev2CuentaEst = () => { const n = E.ev2.estilos.length; return n ? `${t('Elegidos:', 'Chosen:')} <b>${n} ${t('de', 'of')} ${Math.max(EV2_MAX, n)}</b>` : '&nbsp;'; };
    const ev2Estilo = () => { const el = E.ev2.estilos, es = en() ? 1 : 0, pre = E.ev2.ropa === 'hombre' ? 'ev2-esth-' : 'ev2-est-';
      return ev2Cab(t('¿Con cuáles te identificas?', 'Which ones feel like you?'), t('Elige hasta tres.', 'Pick up to three.'))
        + `<div class="ev2-medio ev2-est" role="group" aria-labelledby="ev2-t">${ESTILOS.map(x => `<button class="ev2-es${el.includes(x.k) ? ' on' : ''}" data-ev2est="${x.k}" aria-pressed="${el.includes(x.k)}"><span class="ev2-foto"><img src="muestra/${pre}${x.k}.webp" alt="" loading="lazy">${EV2_OK}</span><b>${x.n[es]}</b></button>`).join('')}</div>`
        + `<div class="ev2-pie ev2-fijo"><p class="ev2-cuenta" aria-live="polite">${ev2CuentaEst()}</p><button class="boton" data-ev2sig>${t('Seguir', 'Continue')}</button></div>`; };
    // 3 · ¿Para qué te vistes más? (15/12, noche): las seis ocasiones del motor con su icono, de dos en dos, hasta tres; no avanza sola: «Seguir» guarda
    // perfil.ocasionesFav (solo si cambió) y «Más tarde» salta sin guardar nada. «Cómo quieres tus looks» (usoRopa) sigue en Mi estilo, sin tocar
    const EV2_OCS = [['Diario', 'Día a día', 'Everyday', 'sol', 13], ['Oficina', 'Trabajo', 'Work', 'maletin', 10], ['Noche', 'Salir', 'Going out', 'luna', 20],
      ['Evento', 'Eventos y celebraciones', 'Events and celebrations', 'copa', 19], ['Deporte', 'Deporte', 'Sport', 'pesa', 10], ['Viaje', 'Viajes', 'Travel', 'viaje', 12]];
    const EV2_IC = { sol: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/>',
      maletin: '<rect x="3.5" y="8" width="17" height="11" rx="1"/><path d="M9 8V5.5h6V8M3.5 12.5h17M12 11.5v2"/>', luna: '<path d="M18.5 14.6A7.2 7.2 0 0 1 9.4 5.5a7.2 7.2 0 1 0 9.1 9.1Z"/>',
      copa: '<path d="M9 3.5h6l-.4 6.2a2.6 2.6 0 0 1-5.2 0z"/><path d="M12 12.4V20M9 20h6"/>', pesa: '<path d="M3.5 10v4M6.5 7.5v9M17.5 7.5v9M20.5 10v4M6.5 12h11"/>',
      viaje: '<rect x="6.5" y="6.5" width="11" height="13" rx="1.5"/><path d="M10 6.5V4h4v2.5M10 10v6M14 10v6"/><circle cx="9" cy="21" r=".8"/><circle cx="15" cy="21" r=".8"/>' };
    const ev2OcTxt = oc => { const x = EV2_OCS.find(o => o[0] === oc); return x ? t(x[1], x[2]) : ocNombre(oc); };
    // el avatar de muestra (persona inventada con IA, vestida con la ropa del clóset de muestra: equipo/tecnologia/prueba-nb3-0912/; hacer-muestras.py avatar):
    // sus looks puestos, con las prendas de cada uno (números del clóset de muestra). Mujer u hombre según la ropa
    const EV2_AV_LOOKS = { m: [[11, 8, 17, 24, 28], [12, 5, 14, 25, 29], [2, 13, 16, 26], [22, 26, 28], [9, 4, 18, 27], [10, 7, 15, 25, 30]], h: [[9, 5, 15, 21], [11, 7, 13, 18]] };
    const ev2AvK = () => E.ev2?.ropa === 'hombre' ? 'h' : 'm', ev2AvSrcs = () => EV2_AV_LOOKS[ev2AvK()].map((_, i) => `muestra/ev2-av-${ev2AvK()}${i + 1}.webp`);
    // qué look se pone para cada ocasión: el que el motor juzga mejor (Motor.juzgar, con sus estilos, a 12, 20 y 27°, el mejor de los tres), y los demás en orden
    const ev2AvMapa = () => { const s = E.ev2, k = ev2AvK(), clave = k + '|' + s.estilos.join(); if (s.avMapa?.clave === clave) return s.avMapa;
      const lista = ev2Lista(k), por = new Map(lista.map(p => [+p.id.slice(-2), p])), perfil = { ropa: k === 'h' ? 'hombre' : 'mujer', estilos: [...s.estilos] };
      const HUECO = { Abrigo: 'capa', Arriba: 'arriba', Abajo: 'abajo', Vestidos: 'vestido', Calzado: 'calzado', Bolsos: 'bolso', Accesorios: 'accesorio' };
      const nota = (oc, hora, ns) => Math.max(...[12, 20, 27].map(g => { const o = { tiempo: { t: g, sens: g, max: g + 3, min: g - 5, lluvia: 0, lluviaH: null, viento: 8, hum: 50, uv: 4 }, plan: oc, perfil, hora, hoy: hoyISO() };
        for (const n of ns) { const p = por.get(n), h = HUECO[p?.tipo]; if (!h) continue; if (h === 'arriba' && o.arriba) { o.capa = o.capa || o.arriba; o.arriba = p; } else o[h] = p; } // dos de arriba: la primera (el cárdigan), encima
        try { return Motor.juzgar(o)?.nota ?? -9; } catch (e) { return -9; } }));
      const L = EV2_AV_LOOKS[k], M = EV2_OCS.map(([oc, , , , hora]) => L.map(ns => nota(oc, hora, ns))), orden = {}, asig = {};
      EV2_OCS.forEach(([oc], i) => { orden[oc] = L.map((_, j) => j).sort((a, b) => M[i][b] - M[i][a]); asig[oc] = orden[oc][0]; });
      return (s.avMapa = { clave, orden, asig }); };
    const ev2AvTxt = () => E.ev2.avOc ? `${t('Avatar de muestra', 'Sample avatar')} · ${ev2OcTxt(E.ev2.avOc)}` : t('Avatar de muestra', 'Sample avatar');
    const ev2Avatar = () => { const s = E.ev2, m = ev2AvMapa(); if (s.avI == null || s.avK !== ev2AvK()) { s.avK = ev2AvK(); s.avOc = s.ocs[s.ocs.length - 1] || null;
        // sin nada elegido, un look que no sea el de ninguna ocasión (ella: el abrigo camel), para que cada toque se vea; si no lo hay (él tiene dos), el de «Día a día»
        const libre = EV2_AV_LOOKS[s.avK].map((_, j) => j).find(j => !Object.values(m.asig).includes(j)); s.avI = s.avOc ? m.asig[s.avOc] ?? 0 : libre ?? m.asig.Diario ?? 0; }
      return `<div class="ev2-avatar"><span class="ev2-av-caja" role="img" aria-label="${esc(ev2AvTxt())}">${ev2AvSrcs().map((u, i) => `<img src="${u}" alt=""${i === s.avI ? ' class="on"' : ''} decoding="async">`).join('')}</span><span class="ev2-av-t" aria-hidden="true">${esc(ev2AvTxt())}</span></div>`; };
    // al tocar una ocasión: se pone su look; si es el que ya lleva puesto otra ocasión (él tiene dos), el siguiente que mejor le va, para que se vea el cambio
    const ev2AvPoner = oc => { const s = E.ev2, m = ev2AvMapa(); let i = oc ? m.asig[oc] : s.avI; if (oc && oc !== (s.avOc || 'Diario') && i === s.avI) i = m.orden[oc].find(j => j !== s.avI) ?? i;
      s.avOc = oc; s.avI = i; ev2Pant.querySelectorAll('.ev2-av-caja img').forEach((im, j) => im.classList.toggle('on', j === i));
      const c = ev2Pant.querySelector('.ev2-av-caja'); if (c) c.setAttribute('aria-label', ev2AvTxt()); const tx = ev2Pant.querySelector('.ev2-av-t'); if (tx) tx.textContent = ev2AvTxt(); };
    const ev2Ocs = () => { const sel = E.ev2.ocs;
      return ev2Cab(t('¿Para qué te vistes más?', 'What do you dress for most?'), t('Elige hasta tres.', 'Pick up to three.'))
        + ev2Avatar()
        + `<div class="ev2-medio ev2-ocf" role="group" aria-labelledby="ev2-t">${EV2_OCS.map(([oc, , , ic]) => `<button class="ev2-tar${sel.includes(oc) ? ' on' : ''}" data-ev2ocf="${oc}" aria-pressed="${sel.includes(oc)}"><svg class="at-ic" viewBox="0 0 24 24" aria-hidden="true">${EV2_IC[ic]}</svg><b>${ev2OcTxt(oc)}</b>${EV2_OK}</button>`).join('')}</div>`
        + `<div class="ev2-pie ev2-pie-c"><button class="boton" data-ev2sig>${t('Seguir', 'Continue')}</button><button class="at-enlace" data-ev2luego>${t('Más tarde', 'Later')}</button></div>`; };
    // 4 · ¿Dónde vives? (el campo de la ciudad del alta y «Usar mi ubicación»); «Más tarde» no pide nada
    const EV2_PIN = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.2"/></svg>';
    const ev2Ciudad = () => ev2Cab(t('¿Dónde vives?', 'Where do you live?'), t('Para vestirte según el tiempo.', 'So you dress for the weather.'))
      + `<div class="ev2-medio ev2-campos"><label class="ac-campo"><span class="mini-et">${t(...T.ac_ciudad)}</span><input id="ev2-ciudad" autocomplete="address-level2" enterkeyhint="done" value="${esc(E.ev2.ciudad)}"></label>`
      + `<button class="at-enlace ev2-ubic" data-ev2ubic>${EV2_PIN}<span>${t(...T.ac_ubic)}</span></button></div>`
      + `<div class="ev2-pie"><button class="boton" data-ev2sig>${t('Seguir', 'Continue')}</button><button class="at-enlace" data-ev2luego>${t('Más tarde', 'Later')}</button></div>`;
    // 5 · un momento, con el armario dorado de la carga: dura lo que tardan el motor, el tiempo y las fotos (al menos 0,9 s, para que se lea; 6 s como mucho)
    const ev2EsperaHtml = () => `<div class="ev2-espera" role="status">${cargaIco('tc-carga-g')}<h1 id="ev2-t" tabindex="-1">${t('Preparando tus primeros looks', 'Preparing your first looks')}</h1></div>`;
    const EV2_TEMPLADO = { t: 20, sens: 20, max: 23, min: 15, lluvia: 0, lluviaH: null, viento: 8, hum: 50, uv: 4 }; // sin ciudad, un día templado, como «Tu gusto»
    // tres looks del motor con el clóset de demostración, con lo elegido (ropa, estilos y uso): diario, oficina y noche, sin repetir la de arriba ni la de abajo
    const ev2Lista = k => { const dd = n => String(n).padStart(2, '0'); return EV2_DEMO[k].map(([n, nombre, tipo, color, estacion, r, ex]) => ({ id: `ev2${k}${dd(n)}`, nombre, tipo, color, estacion, usos: [], estado: '', ...(ex || {}), r, src: `muestra/ev2-${k}${dd(n)}.webp` })); };
    // 15/12, noche: los looks son de las ocasiones que eligió (hasta tres, en su orden); sin ocasiones, o si el clóset de muestra no da ninguna, diario, oficina y noche
    const ev2Looks = w => {
      const k = E.ev2.ropa === 'hombre' ? 'h' : 'm', lista = ev2Lista(k);
      const por = new Map(lista.map(p => [p.id, p])), perfil = { ropa: E.ev2.ropa || 'mujer', estilos: [...E.ev2.estilos], usoRopa: E.perfil?.usoRopa || '' };
      const tiempos = w ? [w, EV2_TEMPLADO] : [EV2_TEMPLADO], out = [], usadas = new Set(), hoy = hoyISO(), clave = ids => ids.slice().sort().join();
      const grande = id => ['Arriba', 'Abajo', 'Vestidos'].includes(por.get(id)?.tipo);
      const pedir = (oc, hora) => { for (const tiempo of tiempos) { let r; try { r = Motor.looks({ prendas: lista, tiempo, plan: oc, perfil, n: 8, hoy, hora, pro: true, complementos: true }); } catch (e) { continue; }
        const c = r.looks.map(Motor.aPropuesta).filter(x => x.ids.some(id => por.get(id)?.tipo === 'Calzado') && !out.some(o => clave(o.ids) === clave(x.ids)));
        const x = c.find(x => !x.ids.some(id => grande(id) && usadas.has(id))) || c[0]; if (x) return { oc, ids: x.ids }; } return null; };
      const fav = E.ev2.ocs.map(oc => EV2_OCS.find(o => o[0] === oc)).filter(Boolean).map(o => [o[0], o[4]]);
      for (const [oc, hora] of fav) { if (out.length >= 3) break; const x = pedir(oc, hora); if (x) { out.push(x); x.ids.forEach(id => usadas.add(id)); } }
      if (!out.length) for (const [oc, hora] of [['Diario', 13], ['Oficina', 10], ['Noche', 20], ['Diario', 13], ['Diario', 13]]) { if (out.length >= 3) break; const x = pedir(oc, hora); if (x) { out.push(x); x.ids.forEach(id => usadas.add(id)); } }
      // para pintarlos, cada prenda como una muestra: su foto tal cual, a escala por su alto y ancho, y sin ficha que abrir
      return out.map(x => ({ oc: x.oc, ps: x.ids.map(id => por.get(id)).filter(Boolean).map(p => ({ ...p, muestra: 'ev2', caja: [0, 0, 1, 1, p.r, .5] })) }));
    };
    const ev2Preparar = async () => {
      const s = E.ev2, yo = ++s.vuelta, t0 = Date.now();
      const w = s.tiempo ? await Promise.race([Promise.resolve(s.tiempo).catch(() => null), ev2Espera(2500)]) : null;
      let looks = []; try { looks = ev2Looks(w && typeof w.t === 'number' ? w : null); } catch (e) { looks = []; }
      await Promise.race([Promise.all([...new Set(looks.flatMap(l => l.ps.map(p => p.src)))].map(u => cargaImg(u).catch(() => null))), ev2Espera(3000)]);
      const falta = 900 - (Date.now() - t0); if (falta > 0) await ev2Espera(falta);
      if (E.pantalla !== 'ev2' || E.ev2 !== s || s.vuelta !== yo || s.paso !== 5) return; // se fue, volvió atrás o empezó otra espera
      s.looks = looks; s.oc = 0; ev2Ir(6);
    };
    // 6 · Tu estilo: los nombres, la paleta (cuatro colores de sus estilos) y un look grande, entero y sobre blanco, con «Diario · Oficina · Noche» debajo
    // para ver los otros (15/12, tarde: antes, los tres en pequeño en una fila); el pie dice la verdad, en una línea
    const ev2Paleta = sel => { const out = [], add = c => { c = c.toLowerCase(); if (out.length < 4 && !out.includes(c)) out.push(c); };
      if (sel.length === 1) sel[0].c.forEach(add); else { sel.forEach(x => add(x.c[0])); sel.forEach(x => x.c.slice(1).forEach(add)); } return out; };
    const ev2Y = l => l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + t(' y ', ' and ') + l[l.length - 1];
    const ev2Resultado = () => {
      const s = E.ev2, es = en() ? 1 : 0, sel = s.estilos.map(k => ESTILOS.find(x => x.k === k)).filter(Boolean), pal = ev2Paleta(sel), looks = s.looks || [];
      // el look se compone a la medida con que se pinta (at.css, .ev2-look: 236 px de ancho, 5:7) y va en proporción: si el ancho es menor, se encoge sin salirse
      const W = 236, H = Math.round(W * 1.4), Wi = W - 2 * Math.round(W * .1), Hi = H - 2 * Math.round(H * .08), k = Math.min(s.oc || 0, Math.max(0, looks.length - 1));
      const nomOc = (l, i) => ev2OcTxt(l.oc) + (looks.slice(0, i).some(x => x.oc === l.oc) ? ' 2' : '');
      const fig = ps => figura(ps, Wi, Hi).replace(/^<div class="at-look" style="[^"]*">/, '<div class="at-look ev2-fig">')
        .replace(/<div class="at-lz" style="width:([\d.]+)px;height:([\d.]+)px">/, (m, x, y) => `<div class="at-lz" style="width:${(x / Wi * 100).toFixed(2)}%;height:${(y / Hi * 100).toFixed(2)}%">`);
      return ev2Cab(sel.length ? t('Tu estilo', 'Your style') : t('Tus primeros looks', 'Your first looks'), sel.length ? esc(ev2Y(sel.map(x => x.n[es]))) : '')
        + (pal.length ? `<div class="ev2-paleta" role="img" aria-label="${t('Tu paleta', 'Your palette')}">${pal.map(c => `<i style="background:${c}"></i>`).join('')}</div>` : '')
        + (looks.length ? `<div class="ev2-medio ev2-res">${looks.map((l, i) => `<div class="at-bal ev2-look" id="ev2-look-${i}" role="img" aria-label="${esc(nomOc(l, i))}: ${esc(l.ps.map(p => p.nombre.toLowerCase()).join(', '))}"${i === k ? '' : ' hidden'}>${fig(l.ps)}</div>`).join('')}`
          + (looks.length > 1 ? `<div class="ev2-ocs" role="group" aria-label="${t('Ocasión', 'Occasion')}">${looks.map((l, i) => `<button data-ev2oc="${i}" aria-pressed="${i === k}" aria-controls="ev2-look-${i}">${esc(nomOc(l, i))}</button>`).join('')}</div>` : `<p class="ev2-oc1">${esc(nomOc(looks[0], 0))}</p>`)
          + `</div><p class="ev2-nota">${t('Con ropa de ejemplo. Después, con la tuya.', 'Made with sample clothes. Then, with yours.')}</p>` : '')
        + `<div class="ev2-pie"><button class="boton" data-ev2sig>${sel.length ? t('Guardar mi estilo', 'Save my style') : t('Seguir', 'Continue')}</button></div>`;
    };
    // 7 · la cuenta, al final: nombre, correo y contraseña con el ojo para verla; el código de invitación solo si hoy se pide; la edad y el captcha, con sus interruptores
    const ev2Cuenta = () => ev2Cab(t('Guarda tu clóset', 'Save your closet'))
      + `<div class="ev2-medio ev2-campos"><label class="ac-campo"><span class="mini-et">${t(...T.ac_nombre)}</span><input id="ev2-nombre" autocomplete="given-name" value="${esc(E.perfil?.nombre || '')}"></label>`
      + `<label class="ac-campo"><span class="mini-et">${t(...T.ac_correo)}</span><input type="email" id="ev2-correo" autocomplete="email" autocapitalize="off" spellcheck="false"></label>`
      + `<label class="ac-campo"><span class="mini-et">${t(...T.ac_clave)}</span><input type="password" id="ev2-clave" autocomplete="new-password"><small class="ac-pista">${t(...T.ac_clave_pista)}</small></label>`
      + `<label class="ac-campo" id="ev2-inv-c" hidden><span class="mini-et">${t(...T.ac_inv)}</span><input id="ev2-inv" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="24"><small class="ac-pista">${t(...T.ac_inv_pista)}</small></label>`
      + `${ALTA_EDAD ? casillaEdad('ev2-edad') : ''}</div>`
      // 15/12, noche (Gabriela, cambio 12: «indicar en la apertura lo de las fotos en Mis datos para el avatar»; la sección se llama «Tus medidas y fotos», en Yo)
      + `<p class="ev2-avl">${t('Tu avatar, cuando quieras: sube tus fotos en Yo › Tus medidas y fotos.', 'Your avatar, whenever you like: add your photos in Me › Your measurements and photos.')}</p>`
      + `<div class="ev2-pie"><button class="boton" data-ev2crear>${t('Crear mi cuenta', 'Create my account')}</button><p class="ev2-nota">${t('Tu ropa y tu estilo se guardan en tu cuenta.', 'Your clothes and style are saved in your account.')}</p><button class="at-enlace" data-ev2sin>${t('Ahora no', 'Not now')}</button></div>`;
    const ev2CuentaLista = () => { ojos(); const pinta = () => { const c = $('ev2-inv-c'); if (c) c.hidden = !(INV_ON && !LS.get('tc_inv')); }; pinta(); mirarInvitacion().then(pinta).catch(() => 0); };
    // «Crear mi cuenta» (con correo y contraseña) o «Ahora no» (sin cuenta, como dejar el correo vacío en el alta de siempre); la invitación, como en guardarAlta
    const ev2Terminar = async (conCuenta, b) => {
      const nom = $('ev2-nombre').value.trim(), co = $('ev2-correo').value.trim(), cl = $('ev2-clave').value;
      if (conCuenta && !cuenta()) {
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(co)) { $('ev2-correo').focus(); return toast(t(...ERR_CUENTA.correo)); }
        if (cl.length < 8) { $('ev2-clave').focus(); return toast(t(...ERR_CUENTA.clave_corta)); }
        if (ALTA_EDAD && !$('ev2-edad')?.checked) { $('ev2-edad')?.focus(); return toast(t('Marca la casilla para seguir', 'Tick the box to continue')); }
      }
      b.disabled = true;
      try {
        if (INV_ON !== false && !cuenta()) { const cod = ($('ev2-inv').value || LS.get('tc_inv') || '').trim().toUpperCase(), j = await mirarInvitacion(cod || '-');
          if (j?.on && !j.ok) { LS.set('tc_inv', null); $('ev2-inv-c').hidden = false; $('ev2-inv').focus(); return toast(cod ? t(...ERR_CUENTA.invitacion) : t('Escribe tu código de invitación', 'Enter your invitation code')); }
          if (j?.on) LS.set('tc_inv', cod); }
        const pf = E.perfil = E.perfil || {}; Object.assign(pf, { nombre: nom || pf.nombre || '', idioma: idioma(), alta: pf.alta || hoyISO(), planElegido: 'pro', periodo: 'mes' }); await guardar();
        if (conCuenta && !cuenta() && !await abrirCuenta('alta', co, cl, pf.nombre, { edad: !!$('ev2-edad')?.checked })) return; // el aviso ya lo da abrirCuenta: se queda aquí para corregir
        E.ev2 = null; E.propuestas = []; ir('hoy'); if (conCuenta) toast(t('Cuenta creada: tu clóset ya se guarda', 'Account created: your closet is being saved'));
      } finally { b.disabled = false; }
    };
    // pintar un paso: la barra, «Atrás», el paso y el foco en su título
    const EV2_PINTA = [null, ev2Ropa, ev2Estilo, ev2Ocs, ev2Ciudad, ev2EsperaHtml, ev2Resultado, ev2Cuenta];
    const ev2Pintar = () => {
      const s = E.ev2, c = $('ev2-cuerpo'), barra = ev2Pant.querySelector('.ev2-barra');
      barra.setAttribute('aria-valuenow', s.paso); barra.setAttribute('aria-label', t(`Paso ${s.paso} de ${EV2_PASOS}`, `Step ${s.paso} of ${EV2_PASOS}`)); barra.firstElementChild.style.width = `${s.paso / EV2_PASOS * 100}%`;
      $('ev2-atras').setAttribute('aria-label', t('Atrás', 'Back'));
      c.innerHTML = EV2_PINTA[s.paso](); c.classList.remove('ev2-va', 'ev2-vuelve'); void c.offsetWidth; c.classList.add(s.dir < 0 ? 'ev2-vuelve' : 'ev2-va');
      ev2Pant.scrollTop = 0;
      if (s.paso === 5) ev2Preparar(); else if (s.paso === 7) ev2CuentaLista(); else if (s.paso === 2) ev2AvSrcs().forEach(u => cargaImg(u).catch(() => 0));
      c.querySelector('h1')?.focus({ preventScroll: true });
    };
    const ev2Ir = (paso, dir = 1) => { clearTimeout(E.ev2.tPasar); Object.assign(E.ev2, { paso, dir }); ev2Pintar(); };
    const ev2Pasar = paso => { const s = E.ev2; clearTimeout(s.tPasar); s.tPasar = setTimeout(() => { if (E.pantalla === 'ev2' && E.ev2 === s) ev2Ir(paso); }, 160); }; // lo tocado se ve marcado un instante
    const ev2GuardarCiudad = async () => { const s = E.ev2, v = ($('ev2-ciudad')?.value || '').trim(), pf = E.perfil = E.perfil || {};
      if (v && v !== pf.ciudad) { pf.ciudad = v; delete pf.lat; delete pf.lon; pf.lugar = ''; await guardar(); } // la ciudad escrita manda sobre una ubicación de antes
      s.ciudad = v; s.tiempo = v || pf.lat ? cargarTiempo(!!v).catch(() => null) : null; ev2Ir(5); };
    const ev2Ubicar = b => {
      if (!navigator.geolocation) return toast(t('Tu navegador no da la ubicación', 'Your browser gives no location'));
      b.disabled = true;
      navigator.geolocation.getCurrentPosition(async p => { b.disabled = false; const s = E.ev2; if (!s || E.pantalla !== 'ev2' || s.paso !== 4) return;
        E.perfil = Object.assign(E.perfil || {}, { lat: p.coords.latitude, lon: p.coords.longitude, ciudad: '', lugar: '' }); s.ciudad = ''; await guardar(); s.tiempo = cargarTiempo(true).catch(() => null); ev2Ir(5); },
      () => { b.disabled = false; toast(t('Sin permiso de ubicación: escribe la ciudad', 'No location permission: type the city')); }, { timeout: 15000, maximumAge: 600000 });
    };
    // al entrar desde la portada (o desde «¿Aún no tienes cuenta?») se empieza por el paso 1, con lo ya elegido marcado; al salir, la espera no sigue
    const irAntesEv2 = ir;
    ir = function (n, d) {
      const de = E.pantalla;
      if (n === 'ev2' && de !== 'ev2') { if (!E.ev2) E.ev2 = ev2Nuevo(); if (de === 'inicio' || de === 'entrar') Object.assign(E.ev2, { paso: 1, dir: 1 }); }
      if (n !== 'ev2' && E.ev2) { E.ev2.vuelta++; clearTimeout(E.ev2.tPasar); }
      irAntesEv2(n, d);
      if (n === 'ev2') ev2Pintar();
    };
    ev2Pant.addEventListener('click', async e => {
      const b = e.target.closest('button'), s = E.ev2; if (!b || !s) return;
      if (b.id === 'ev2-atras') { s.vuelta++; return s.paso <= 1 ? ir('inicio') : ev2Ir(s.paso === 5 || s.paso === 6 ? 4 : s.paso - 1, -1); } // del resultado se vuelve a la ciudad, sin pasar por la espera
      if (b.dataset.ev2ropa) { s.ropa = b.dataset.ev2ropa; ev2Marcar(b); E.perfil = Object.assign(E.perfil || {}, { ropa: s.ropa, ropaVista: 1 }); try { localStorage.setItem('tc_ropa_vista', '1'); } catch (x) { }
        E.inspG = null; E.propuestas = []; await guardar(); return ev2Pasar(2); }
      if (b.dataset.ev2est) { const k = b.dataset.ev2est, el = s.estilos;
        if (!el.includes(k) && el.length >= EV2_MAX) return toast(t('Como mucho tres. Quita uno para elegir otro.', 'Three at most. Remove one to pick another.'));
        s.estilos = el.includes(k) ? el.filter(x => x !== k) : [...el, k]; const on = s.estilos.includes(k); b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on));
        const c = ev2Pant.querySelector('.ev2-cuenta'); if (c) c.innerHTML = ev2CuentaEst(); return; }
      if (b.dataset.ev2ocf) { const oc = b.dataset.ev2ocf, el = s.ocs;
        if (!el.includes(oc) && el.length >= EV2_MAX) return toast(t('Como mucho tres. Quita uno para elegir otro.', 'Three at most. Remove one to pick another.'));
        s.ocs = el.includes(oc) ? el.filter(x => x !== oc) : [...el, oc]; const on = s.ocs.includes(oc); b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on));
        return ev2AvPoner(on ? oc : s.ocs[s.ocs.length - 1] || null); }
      if (b.dataset.ev2oc != null) { s.oc = +b.dataset.ev2oc; ev2Pant.querySelectorAll('[data-ev2oc]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
        ev2Pant.querySelectorAll('.ev2-look').forEach((l, i) => { l.hidden = i !== s.oc; }); return; }
      if (b.dataset.ev2ubic != null) return ev2Ubicar(b);
      if (b.dataset.ev2luego != null && s.paso === 3) { s.ocs = [...(E.perfil?.ocasionesFav || [])]; s.avI = null; return ev2Ir(4); } // «Más tarde»: sin guardar lo tocado
      if (b.dataset.ev2luego != null) { s.tiempo = E.perfil?.ciudad || E.perfil?.lat ? cargarTiempo().catch(() => null) : null; return ev2Ir(5); }
      if (b.dataset.ev2sig != null) {
        if (s.paso === 2) { const pf = E.perfil = E.perfil || {}; if ((pf.estilos || []).join() !== s.estilos.join()) { pf.estilos = [...s.estilos]; E.propuestas = []; E.generados = []; await guardar(); } return ev2Ir(3); }
        if (s.paso === 3) { const pf = E.perfil = E.perfil || {}; if ((pf.ocasionesFav || []).join() !== s.ocs.join()) { pf.ocasionesFav = [...s.ocs]; E.propuestas = []; await guardar(); } return ev2Ir(4); }
        if (s.paso === 4) return ev2GuardarCiudad();
        if (s.paso === 6) return ev2Ir(7);
      }
      if (b.dataset.ev2crear != null) return ev2Terminar(true, b);
      if (b.dataset.ev2sin != null) return ev2Terminar(false, b);
    });
    // Intro en un campo: la ciudad sigue; en la cuenta, crea
    ev2Pant.addEventListener('keydown', e => { if (e.key !== 'Enter' || !e.target.matches('input:not([type=checkbox])')) return; e.preventDefault(); ev2Pant.querySelector(E.ev2?.paso === 7 ? '[data-ev2crear]' : '[data-ev2sig]')?.click(); });
    window.atPrueba && (window.atPrueba.ev2 = { looks: w => ev2Looks(w), demo: EV2_DEMO, avMapa: () => ev2AvMapa() }); // herramientas/pruebas/probar-entrada-v2.mjs
  }

  /* ---------- GUÍA DE PRIMEROS PASOS (16/12; Gabriela, panel: «sería bueno que cuando abras la app te empiecen a decir cómo usarla, como salen en varias apps, y
     ahí te identifiquen lo de la foto y cosas de configuración. Prepara eso y enséñame una simulación»). APAGADA: GUIA de app.js (GUIA_V1; en local, ?guia=1).
     La primera vez que se llega a Hoy (después del alta o de la entrada nueva, y cuando se ha cerrado «Antes de empezar»), seis pasos como mucho sobre la pantalla
     de verdad, cada uno con un foco y una línea: el look de hoy, cambiar una prenda, Subir, Looks (con el calendario), tus fotos (Yo › Mi silueta) y Ajustes. Un
     paso sin su sitio (sin ropa no hay look) se salta. «Siguiente», «Saltar» y «2 de 6»; Escape cierra. Se apunta en perfil.guia (el día) y se vuelve a ver desde
     Ayuda. Foco atrapado en la burbuja, botones de 44 px y, con «reducir movimiento», sin transiciones. Detalle: equipo/producto/guia-1612/ ---------- */
  if (typeof GUIA !== 'undefined' && GUIA) {
    const GUIA_PASOS = () => [
      { p: 'hoy', sel: '#at-hoy .at-look', h: t('Tu look de hoy', 'Today’s look'), txt: t('Con tu ropa y el tiempo que hace.', 'From your clothes and today’s weather.') },
      { p: 'hoy', sel: '#at-hoy .at-look [data-ficha]', h: t('Cambiar una prenda', 'Swap a garment'), txt: t('Toca una prenda para cambiarla.', 'Tap a garment to swap it.') },
      { p: 'hoy', sel: '#tabs [data-ir="subir"]', h: t('Subir', 'Add'), txt: t('Haz fotos de tu ropa y se ordena sola.', 'Photograph your clothes; they sort themselves.') },
      { p: 'hoy', sel: '#tabs [data-ir="looks"]', h: t('Looks', 'Looks'), txt: t('Tus looks, ideas y el calendario.', 'Your looks, ideas and calendar.') },
      { p: 'yo', sel: '#yo-lista .y3-a', h: t('Tus fotos y tu avatar', 'Your photos and avatar'), txt: t('En Mi silueta, para «Verlo puesto».', 'In My figure, to “See it on me”.') },
      { p: 'yo', sel: '#p-yo .yo-ajustes', h: t('Ajustes', 'Settings'), txt: t('Letra grande, looks en Hoy y tu ciudad.', 'Large text, looks in Today and your city.') }];
    const guiaVisible = sel => { const el = document.querySelector(sel); if (!el) return null; const r = el.getBoundingClientRect(); return r.width > 4 && r.height > 4 ? el : null; };
    const capaAbierta = () => [...document.querySelectorAll('.ay-capa, .pn-capa, dialog[open], #at-ropa, #at-gusto, #at-gu-preg, #at-guia')].some(c => c.style.display !== 'none'); // las capas que se dejan escondidas para volver (atDejarCapa) no cuentan
    let guiaReloj = null;
    const guiaToca = () => { const pf = E.perfil; if (!pf?.alta || E.guiaHecha) return false; return GUIA_URL || (!pf.guia && pf.alta >= GUIA_DESDE); };
    function guiaMirar(intentos = 0) {
      clearTimeout(guiaReloj); if (!guiaToca()) return;
      guiaReloj = setTimeout(() => { if (!guiaToca() || E.pantalla !== 'hoy') return; if (capaAbierta() || !$('at-hoy') && !$('p-hoy').querySelector('.at-vacio')) return intentos < 400 ? guiaMirar(intentos + 1) : null; guiaEmpezar(); }, intentos ? 800 : 1100);
    }
    function guiaEmpezar(forzar) {
      if ($('at-guia')) return; E.guiaHecha = true; const desde = E.pantalla, pasos = GUIA_PASOS(); let i = 0;
      // solo los pasos que tienen su sitio (se mira al llegar a cada pantalla); la cuenta «2 de 6» es de los que quedan de verdad
      const vale = x => x.p !== 'hoy' || !!guiaVisible(x.sel);
      const lista = pasos.filter(vale), total = lista.length;
      const terminar = async () => { $('at-guia')?.remove(); removeEventListener('resize', colocar); document.removeEventListener('scroll', colocar, true); document.removeEventListener('keydown', teclas, true);
        if (!E.perfil.guia || forzar) { E.perfil.guia = hoyISO(); await guardar(); programarNube(); }
        if (E.pantalla !== desde) ir(desde); };
      let el = null;
      const colocar = () => { const g = $('at-guia'); if (!g || !el) return; const r = el.getBoundingClientRect(), pad = 6, vw = innerWidth, vh = innerHeight;
        const f = g.querySelector('.gu-foco'), b = g.querySelector('.gu-burbuja'), fl = g.querySelector('.gu-flecha');
        const x0 = Math.max(4, r.left - pad), y0 = Math.max(4, r.top - pad), x1 = Math.min(vw - 4, r.right + pad), y1 = Math.min(vh - 4, r.bottom + pad);
        Object.assign(f.style, { left: x0 + 'px', top: y0 + 'px', width: (x1 - x0) + 'px', height: (y1 - y0) + 'px' });
        const bw = Math.min(340, vw - 32), cx = (x0 + x1) / 2; b.style.width = bw + 'px'; const bh = b.offsetHeight;
        const abajo = vh - y1 >= bh + 22, arriba = y0 >= bh + 22, left = Math.min(Math.max(16, cx - bw / 2), vw - 16 - bw);
        let top; if (abajo) top = y1 + 14; else if (arriba) top = y0 - 14 - bh; else top = Math.max(16, y1 - bh - 16); // el look grande: la burbuja, dentro y abajo
        b.style.left = left + 'px'; b.style.top = top + 'px';
        fl.hidden = !abajo && !arriba; fl.style.left = Math.min(Math.max(left + 18, cx - 7), left + bw - 32) + 'px'; fl.style.top = (abajo ? top - 7 : top + bh - 7) + 'px'; };
      const teclas = e => { const g = $('at-guia'); if (!g) return;
        if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); return terminar(); }
        if (e.key === 'Tab') { const bs = [...g.querySelectorAll('button')]; const k = bs.indexOf(document.activeElement); e.preventDefault(); e.stopImmediatePropagation(); bs[(k + (e.shiftKey ? -1 : 1) + bs.length) % bs.length]?.focus(); } };
      const pintar = () => {
        const x = lista[i]; if (!x) return terminar();
        const otra = E.pantalla !== x.p; if (otra) { $('at-guia')?.remove(); ir(x.p); } // la burbuja de antes no se queda encima de la pantalla nueva mientras se asienta
        // en otra pantalla se espera a que se asiente (Yo pinta el análisis del clóset un momento después y lo de debajo baja)
        setTimeout(() => requestAnimationFrame(() => { el = guiaVisible(x.sel); if (!el) { lista.splice(i, 1); return pintar(); }
          el.scrollIntoView({ block: 'nearest', inline: 'nearest' });
          $('at-guia')?.remove(); const ult = i === lista.length - 1, g = document.createElement('div'); g.id = 'at-guia'; g.className = 'gu-capa';
          g.setAttribute('role', 'dialog'); g.setAttribute('aria-modal', 'true'); g.setAttribute('aria-labelledby', 'gu-h'); g.setAttribute('aria-describedby', 'gu-txt gu-n');
          g.innerHTML = `<div class="gu-foco" aria-hidden="true"></div><span class="gu-flecha" aria-hidden="true"></span><div class="gu-burbuja"><h2 id="gu-h">${x.h}</h2><p id="gu-txt">${x.txt}</p>
            <div class="gu-pie"><span id="gu-n">${t(`${i + 1} de ${lista.length}`, `${i + 1} of ${lista.length}`)}</span><button type="button" class="gu-saltar" data-gusaltar>${t('Saltar', 'Skip')}</button><button type="button" class="gu-sig" data-gusig>${ult ? t('Listo', 'Done') : t('Siguiente', 'Next')}</button></div></div>`;
          document.body.append(g); colocar(); requestAnimationFrame(colocar); [250, 700, 1400].forEach(ms => setTimeout(colocar, ms)); g.querySelector('[data-gusig]').focus({ preventScroll: true });
          g.onclick = e => { if (e.target.closest('[data-gusaltar]')) return terminar(); if (e.target.closest('[data-gusig]')) { i++; return i >= lista.length ? terminar() : pintar(); } }; }), otra ? 450 : 0);
      };
      addEventListener('resize', colocar); document.addEventListener('scroll', colocar, true); document.addEventListener('keydown', teclas, true);
      if (!total && !pasos.length) return; pintar();
    }
    const pintarHoyGuia = pintarHoy;
    pintarHoy = function () { const r = pintarHoyGuia.apply(this, arguments); guiaMirar(); return r; };
    document.addEventListener('click', e => { if (!e.target.closest('[data-guiaver]')) return; e.preventDefault(); document.querySelectorAll('.pn-capa').forEach(c => c.remove()); E.guiaHecha = false; ir('hoy'); setTimeout(() => guiaEmpezar(true), 600); });
    window.atPrueba && (window.atPrueba.guia = { pasos: GUIA_PASOS, empezar: f => guiaEmpezar(f) });
  }

  /* ---------- repintar cuando llegan las fotos de catálogo ---------- */
  let rt; window.stRepintar = () => { clearTimeout(rt); rt = setTimeout(() => cuandoQuieto(() => {
    const s = E.pantalla; if (s === 'hoy') pintarHoy(); else if (s === 'looks') pintarLooks(); else if (s === 'closet') pintarCloset();
  }), 400); };
})();
