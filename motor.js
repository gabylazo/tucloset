/* TuCloset · motor de looks (Dirección, 31/10/2026). Gabriela: «lo que no podemos permitir es que básicamente hagas looks al azar».
   Un look solo sale si encaja en una fórmula del oficio, se rellena con prendas reales de la usuaria y pasa los vetos; nunca se prueba «todo con todo».
   Especificación, fórmulas y reglas: equipo/moda/investigacion-2026-10/ (ESPEC-MOTOR.md, formulas-looks.json, reglas-looks.json; se copian a motor-datos.js con
   herramientas/motor-datos.py). Sin servidor y sin modelos. Todo entra por parámetro y las prendas no se tocan (la ficha va aparte), para poder probarlo en Node
   contra PRUEBA-CLOSET.md. No hay nada aleatorio: el desempate es una huella del día y del look, así que el mismo día salen las mismas ideas. */
const Motor = (() => {
  let R, F, S = {}, ZV = [], ZV_SUB = [], ZC_SUB = [], VETA_ZAPATO = new Set(), SUBS = new Map();
  const FRIO_CAPA = new Set(['V11', 'V07', 'V08']); // los vetos que se arreglan poniéndose el abrigo encima (clo bajo, brazos al aire con frío)
  const norm = s => (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, ' ').trim();
  const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  // palabra que termina en $ = palabra completa; si no, prefijo de palabra
  const re = w => { const q = norm(w), entera = q.endsWith('$'), t = entera ? q.slice(0, -1) : q; return new RegExp('(^|[^a-z0-9])' + esc(t) + (entera ? '($|[^a-z0-9])' : '')); };
  // ropa de deporte (Gabriela, 06/11: «hay minifaldas que son de deporte»): por el nombre o por el detalle «Deporte» de la subida
  const TOP_ESP = /lencer|peplum|halter|cruzad|volant|babydoll|encaje|saten|seda|vuelo|asimetric|un hombro|abullon/;
  const PELO_RE = /(^|[^a-z0-9])(crochet|ganchillo|pelo|cabeza|cabello)([^a-z0-9]|$)/; // 09/12: pañuelo de pelo (inferir)
  const DEPORTE_RE = /(^|[^a-z0-9])(deporte|deportiv|tenis|padel|running|correr|trail|yoga|pilates|gimnasio|gym|fitness|crossfit|entreno|entrenamiento|futbol|baloncesto|senderismo|trekking|ciclismo|atletismo)/; // 14/11 (clóset de hombre de prueba): «zapatillas de correr» no contaban y el look de deporte salía sin calzado
  // 12/12: el calzado de hacer deporte por su nombre (de correr, de pista, de gimnasio o de montaña). «Tenis» suelto no, que en América son las zapatillas de siempre
  const TECNICA_RE = /(^|[^a-z0-9])(running|trail|correr|padel|de tenis|gimnasio|gym|training|entrenamiento|entreno|baloncesto|basket|futbol|futsal|crossfit|fitness|atletismo|trekking|senderismo|ciclismo)/;
  const A_DEPORTE = { falda_mini: 'falda_deportiva', falda_midi: 'falda_deportiva', falda_plisada: 'falda_deportiva', falda_generica: 'falda_deportiva', camiseta: 'camiseta_tecnica', camiseta_tirantes: 'top_deportivo', top: 'top_deportivo', top_corto: 'top_deportivo', chaqueta: 'chaqueta_deportiva', pantalon_generico: 'jogger' };
  const SUB_EST = { pantalon_de_vestir: 'pantalon_vestir', camiseta_sin_mangas: 'camiseta_tirantes' }; // el vocabulario de la ficha de la estilista (28/10)
  const COLOR_FINO = ['Mostaza', 'Burdeos', 'Terracota', 'Camel', 'Crema', 'Caqui', 'Verde menta', 'Verde salvia', 'Verde oliva', 'Verde botella', 'Azul marino', 'Azul petróleo', 'Azul eléctrico', 'Turquesa', 'Fucsia', 'Coral', 'Chocolate', 'Antracita', 'Nude', 'Melocotón', 'Mantequilla']; // 11/11: más colores (sin Dorado ni Plateado: «bolso con cadena dorada» sigue siendo del color del bolso) // si el nombre lo dice, manda sobre el color general de la app («body mostaza» guardado como Amarillo)
  const VOL = { ajuste: { regular: 1 }, corte: {} };
  // 18/11: abierta o cerrada. CIERRE.cerrada: el papel que hace cerrada cada capa ligera; CIERRE.abierta: el que hace abierta cada prenda de arriba que se abrocha
  // Moda 18/11 (cierre-oversize-1811, C6): la vaquera cerrada es una cazadora de tela gruesa, no una camisa (como camisa entraba en looks de oficina); los chalecos
  // acolchado y de punto no tienen modo; la americana y la chaqueta de un hombre no se cierran sin nada debajo (siguen siendo capa); una camisa abierta, form 3 como mucho
  const CIERRE = { cerrada: { cardigan: 'jersey', sobrecamisa: 'camisa', chaqueta_vaquera: 'sudadera', americana: 'blusa', chaqueta: 'blusa', cazadora_cuero: 'sudadera', bomber: 'sudadera', forro_polar: 'sudadera', chaqueta_tecnica: 'sudadera', chaqueta_deportiva: 'sudadera', chaleco_acolchado: null, chaleco_punto: null, chaleco_traje: null },
    abierta: { camisa: 'sobrecamisa', blusa: 'sobrecamisa', sudadera: 'chaqueta_deportiva' } };
  function cierre(f, p, est, nom, perfil) {
    const ab = !!p.abrocha, sub = f.subtipo;
    f.abrochable = (f.cat === 'capa' && f.rol !== 'abrigo' && !['kimono', 'chaleco_acolchado', 'chaleco_punto'].includes(sub)) || f.rol === 'abrigo' || (f.cat === 'arriba' && (sub === 'camisa' || (ab && ['blusa', 'sudadera'].includes(sub)) || (sub === 'sudadera' && /cremallera|\bzip/.test(nom))));
    if (!f.abrochable) { delete f.cierre; return; }
    const hombre = perfil?.publico === 'masculino' && ['americana', 'chaqueta'].includes(sub); // la app no le ofrece «Cerrada» (at.js); si la tenía de antes, abierta
    f.cierre = hombre ? 'abierta' : est.cierre === 'abierta' || est.cierre === 'cerrada' ? est.cierre : f.cat === 'arriba' || (sub === 'chaleco_traje' && f.rol === 'base') ? 'cerrada' : 'abierta';
    if (f.rol === 'abrigo') return; // un abrigo, cerrado o abierto, es el abrigo
    const m = CIERRE[f.cierre];
    if (f.cierre === 'cerrada' && f.cat === 'capa') {
      if (sub === 'chaleco_traje') { f.rol = 'base'; return; } // como «usoSolo»
      if (!(sub in m) || !m[sub]) return; // un chaleco acolchado o de punto cerrado sigue yendo encima
      f.subtipo_real = sub; f.subtipo = m[sub]; f.cat = 'arriba'; f.rol = 'base';
    } else if (f.cierre === 'abierta' && f.cat === 'arriba' && m[sub]) { f.subtipo_real = sub; f.subtipo = m[sub]; f.cat = 'capa'; f.rol = 'capa_ligera'; if (sub !== 'sudadera') f.form = Math.min(f.form, 3); }
  }
  const CONTRARIOS = [['minimalista', 'eclectico'], ['oldmoney', 'urbano'], ['glam', 'casual']];
  // los zapatos de muestra de la app (prototipo/app/zapatos/): solo salen si la usuaria no ha subido ninguno
  const ZAPS = [['zapatillas-blancas', 'zapatillas', 'Blanco', 'plano'], ['zapatillas-negras', 'zapatillas', 'Negro', 'plano'], ['botines-negros-planos', 'botines', 'Negro', 'plano'], ['botines-negros-plataforma', 'botines', 'Negro', 'bajo'], ['botines-camel-plataforma', 'botines', 'Camel', 'bajo'], ['botines-negros-tacon', 'botines', 'Negro', 'medio'], ['mocasines-negros', 'mocasines', 'Negro', 'plano'], ['bailarinas-negras', 'bailarinas', 'Negro', 'plano'], ['sandalias-negras-planas', 'sandalias_planas', 'Negro', 'plano'], ['sandalias-marrones-planas', 'sandalias_planas', 'Marrón', 'plano'], ['sandalias-beige-plataforma', 'sandalias_planas', 'Beige', 'bajo'], ['sandalias-negras-tacon', 'sandalias_tacon', 'Negro', 'medio']];
  const TACON = { plano: 0, bajo: 1, medio: 2, alto: 3 };
  const BOTAS = ['botines', 'botas_altas']; // 14/12: las que mira SUB_Z2 (la bota de vestir)

  function iniciar(reglas, formulas, siluetas) { COMP = new WeakMap(); // 20/11: reglas nuevas, condiciones compiladas de nuevo
    R = reglas; F = formulas; S = siluetas || {};
    for (const s of R.inferencia.subtipos) { s.re = s.palabras.map(re); s.no = (s.excluir || []).map(re); } // 16/12: un subtipo puede excluir palabras («de dedo» es chancla, salvo con tacón o plataforma)
    for (const m of R.inferencia.modificadores) {
      m.re = m.palabras.map(re); m.no = (m.excluir || []).map(re);
      if (m.volumen != null && VOL[m.campo]) VOL[m.campo][m.valor] = m.volumen;
    }
    const cn = R.inferencia.color.palabras_en_el_nombre;
    for (const c of Object.keys(cn)) cn[c] = cn[c].map(x => typeof x === 'string' ? re(x) : x);
    F.porId = Object.fromEntries(F.formulas.map(f => [f.id, f]));
    VETA_ZAPATO = new Set(R.vetos.lista.filter(v => v.duro && JSON.stringify(v.si).includes('calzado.')).map(v => v.id));
    SUBS = new Map((R.subocasiones?.lista || []).map(x => [x.id, x]));
    // 09/12 (Gabriela, panel: «lo que se hizo con Nochevieja debería hacerse con eventos así del año… según la ubicación»): cada fecha señalada de
    // equipo/moda/fechas-senaladas/fechas.json es una subocasión más («F_<id>»), copia de la de Moda que le va («base»), con su nombre y su ventana;
    // Nochevieja sigue siendo E7. Las ve Hoy solo en su ventana y en su país (o su ciudad); las copias existen siempre, también en el Worker, para los looks
    const GR = R.fechas?.grupos || {}, paises = l => (l || []).flatMap(p => GR[p] || [p]);
    for (const f of R.fechas?.lista || []) {
      const fe = { ...f, paises: paises(f.paises), porPais: f.porPais?.map(q => ({ ...q, paises: paises(q.paises) })), ciudades: (f.ciudades || []).map(norm) };
      if (f.sub) { const s = SUBS.get(f.sub); if (s) s.fecha = fe; continue; }
      const b = SUBS.get(f.base); if (!b) continue;
      const id = 'F_' + f.id, c = { ...b, id, base: b.id, nombre: f.nombre, en: f.en || f.nombre, detectar: (f.detectar || []).map(norm), fecha: fe };
      for (const k of ['form', 'hora', 'calzado_si', 'calzado_no', 'tacon_no', 'bota_vestir']) if (f[k] != null) c[k] = f[k];
      // 14/12: la bota de vestir (SUB_Z2) no se hereda: Nochebuena, San Valentín o Amor y amistad bajan el arreglo del restaurante elegante; solo si fechas.json la pone
      if (f.bota_vestir == null) delete c.bota_vestir;
      delete c.solo_viaje; SUBS.set(id, c);
    }
    const zm =([k, sub, color, tacon]) => {
      const s = R.inferencia.subtipos.find(x => x.id === sub), f = { ...R.inferencia.defecto_atributos, ...s.def, subtipo: sub, cat: 'calzado', conf: {}, tacon, tacon_num: TACON[tacon], estilos: [] };
      if (sub.startsWith('sandalias')) f.abierto = true;
      f.con_tacon = TACON[tacon] >= 2; f.suela_gruesa = /plataforma/.test(k); // 14/12: para SUB_Z2 (los botines de muestra de tacón valen; los planos y los de plataforma, no)
      return { id: 'zm-' + k, muestra: k, _f: conColor(f, color) };
    };
    ZV = ZAPS.map(zm);
    // 15/11: para una gala o una boda de noche sin zapato de vestir en el clóset, el que haría falta (solo con subocasión: sin ella, los de siempre)
    ZV_SUB = [['tacones-negros', 'tacones', 'Negro', 'alto'], ['zapato-cordones-negro', 'zapato_cordones', 'Negro', 'plano']].map(zm);
    // Moda 17/11 (Z8): la estola de muestra, para un vestido sin mangas en un plan bajo techo cuando ninguna capa suya da el nivel (B5: la gala con 18 °C); solo si existe el tipo (P14)
    const est = R.inferencia.subtipos.find(x => x.id === 'estola');
    ZC_SUB = est ? [['estola-negra', 'Negro'], ['estola-crudo', 'Crudo']].map(([k, color]) => ({ id: 'zc-' + k, muestra: k, _f: conColor({ ...R.inferencia.defecto_atributos, ...est.def, subtipo: 'estola', cat: 'capa', conf: {}, estilos: [] }, color) })) : [];
  }
  const grupo = t => t[0] === '@' ? R.grupos[t] || [] : [t];
  // lo que se llama sin apellido («Pantalón negro», «Zapatos», «Chaqueta», «Top») entra donde entra su familia; si no, no saldría en casi ningún look
  const COMODIN = { pantalon_generico: ['pantalon_vestir', 'chino', 'pantalon_fluido'], zapato_cerrado: ['mocasines', 'bailarinas', 'zapato_cordones'], abrigo_generico: ['abrigo_lana', 'gabardina'], chaqueta: ['americana', 'cazadora_cuero', 'bomber', 'sobrecamisa'], top: ['blusa'] };
  const tiposDe = h => { if (h._t) return h._t; const t = [...new Set(h.tipos.flatMap(grupo))]; for (const k in COMODIN) if (!t.includes(k) && COMODIN[k].some(x => t.includes(x))) t.push(k); return h._t = t; };
  function conColor(f, color) {
    const K = R.color.colores[color] || R.color.colores.Estampado;
    return Object.assign(f, { color, color_clase: K.clase, valor: K.valor, calidez: K.calidez, familia: K.familia, valor_num: { claro: 1, medio: 2, oscuro: 3 }[K.valor] });
  }

  /* ---------- 1. la ficha de cada prenda: lo que dice su nombre, y lo que dieron la usuaria o la estilista manda ---------- */
  function inferir(p, perfil = {}) {
    const I = R.inferencia, nom = norm((p.nombre || '') + ' ' + (p.x || '')), est = p.est || {}, buscar = txt => txt && I.subtipos.find(s => s.tiposApp.includes(p.tipo) && s.re.some(r => r.test(txt)) && !(s.no || []).some(r => r.test(txt)));
    // manda el nombre; lo reconocido en la foto (p.x, en inglés) solo afina si el nombre no dice el tipo: «Pantalón negro» + wide leg pants
    let sub = buscar(norm(p.nombre)); if (!sub || (COMODIN[sub.id] && !(sub.id === 'top' && TOP_ESP.test(norm(p.nombre))))) sub = buscar(norm(p.x)) || sub;
    // 06/11: un top de tirantes o una camiseta con volantes, encaje, satén… es un top arreglado, no una camiseta básica (no va a deporte ni cuenta como básico)
    if (sub && ['camiseta_tirantes', 'camiseta'].includes(sub.id) && TOP_ESP.test(norm((p.nombre || '') + ' ' + (p.detalles || []).join(' ')))) sub = I.subtipos.find(s => s.id === 'top') || sub;
    // 19/11: un reloj «con correa de piel» no es un cinturón (la correa casaba con el cinturón y el reloj salía de cinturón en los looks y en Eleva)
    if (sub?.id === 'cinturon' && /\breloj|\bwatch/.test(norm(p.nombre || ''))) sub = null;
    // 09/12 (Gabriela, nota de voz 3897: «los pañuelos triangulares de crochet… son del pelo… el avatar me lo puso en el cuello»): un pañuelo o una bandana con crochet,
    // ganchillo, pelo o cabeza en el nombre es de pelo, aunque el nombre no diga «pañuelo de pelo» («Pañuelo triangular de crochet beige»)
    if (sub?.id === 'panuelo' && PELO_RE.test(norm(p.nombre || ''))) sub = I.subtipos.find(s => s.id === 'panuelo_pelo') || sub;
    let conSub = !!sub;
    const dicho = est.sub && I.subtipos.find(s => s.id === (SUB_EST[est.sub] || est.sub));
    // lo que ella marca en la ficha («Lo llevas: Al cuello · En el pelo») manda también entre pañuelo y pañuelo de pelo
    if (dicho && !(sub && ((sub.id.startsWith(dicho.id) && !(sub.id === 'panuelo_pelo' && dicho.id === 'panuelo')) || (dicho.id === 'camiseta' && sub.id === 'henley')))) { sub = dicho; conSub = true; }
    // 14/11 (Sheila, mensaje 2240: «subí un bikini y no me lo reconoce… debe ponerlo solo como bikini»): la ropa de baño (bikini, bañador) es una pieza con su sitio en
    // el clóset y ninguna fórmula la admite: no entra en los looks de diario. Manda la categoría que ella elija a mano: lo que pone en «Ropa de baño» lo es, se llame
    // como se llame, y un bikini que pasa a otra categoría (lo lleva de top) deja de serlo
    if (p.catM === 'Baño' && sub?.cat !== 'bano') { sub = I.subtipos.find(s => s.id === (/swimsuit/.test(p.x || '') ? 'banador' : 'bikini')) || sub; conSub = true; }
    else if (sub?.cat === 'bano' && p.catM && p.catM !== 'Baño') { sub = null; conSub = false; }
    if (!sub) sub = I.por_defecto_si_nada_coincide[p.tipo] || I.por_defecto_si_nada_coincide.Arriba;
    // 12/12: en el calzado, si la app ya revisó con la foto si es de deporte o de calle (p.zapDep), manda eso y no el nombre: la IA llamaba «deportivas» a todas
    const det = (p.detalles || []).join(' '), dep = typeof p.zapDep === 'boolean' ? p.zapDep : det.includes('Deporte') || DEPORTE_RE.test(norm(p.nombre || ''));
    if (dep && A_DEPORTE[sub.id]) sub = I.subtipos.find(s => s.id === A_DEPORTE[sub.id]) || sub;
    const f = { ...I.defecto_atributos, ...sub.def, subtipo: sub.id, cat: sub.cat, conf: { subtipo: conSub ? 'nombre' : 'defecto' } };
    // 12/12: si la revisión con la foto dice que son de calle (zapDep false), «deportivas» del nombre y el detalle «Deporte» no cuentan (el tejido técnico las volvía deportivas)
    const fijados = new Set(), nomM0 = det ? nom + ' ' + norm(det) : nom, nomM = p.zapDep === false ? nomM0.replace(/(^|[^a-z0-9])(deportiv[oa]s?|deporte)(?![a-z0-9])/g, '$1') : nomM0;
    for (const m of I.modificadores) {
      if (m.solo && !m.solo.includes(f.cat)) continue;
      if (!m.re.some(r => r.test(nomM)) || m.no.some(r => r.test(nomM))) continue;
      const c = m.campo;
      if (c === 'form_mas') { f.form = Math.min(m.max, f.form + m.valor); continue; }
      if (c === 'form_menos') { f.form = Math.max(m.min, f.form - m.valor); continue; }
      if (fijados.has(c)) continue; fijados.add(c);
      f[c] = m.valor; f.conf[c] = 'nombre';
      if (m.volumen != null) f.volumen = m.volumen;
      if (m.clo_mas) f.clo += m.clo_mas; if (m.clo_menos) f.clo -= m.clo_menos;
      if (m.form_min) f.form = Math.max(f.form, m.form_min); if (m.form_max) f.form = Math.min(f.form, m.form_max);
      if (m.tmax_max) f.tmax = Math.min(f.tmax, m.tmax_max);
      if (m.lluvia_mala) f.lluvia_mala = true; if (m.deportiva) f.deportiva = true;
    }
    // 12/11: si el nombre no dice la manga, manda la que la IA vio en la foto (p.manga); antes salía la del tipo de prenda y un top de manga larga contaba como sin mangas
    if (p.manga && f.conf.manga !== 'nombre' && ['arriba', 'capa', 'vestido'].includes(f.cat) && ['larga', 'corta', 'sin_mangas'].includes(p.manga)) { f.manga = p.manga; f.conf.manga = 'foto'; }
    if (dep && ['arriba', 'abajo', 'capa', 'vestido'].includes(f.cat)) { f.deportiva = true; f.uso = 'deporte'; f.form = Math.min(f.form, 1); }
    // 06/11 (Moda, revisión del clóset real): las zapatillas de deporte son deportivas (solo ellas van a Deporte) pero también valen para el día a día, sin «uso: deporte»
    if (dep && f.cat === 'calzado') { f.deportiva = true; f.form = Math.min(f.form, 1); f.tecnica = p.zapDep === true || TECNICA_RE.test(norm(p.nombre || '')); } // 12/12: tecnica = de hacer deporte de verdad
    // lo que hace protagonista a una pieza aunque su color sea neutro (cuenta una vez por pieza en n_focos)
    f.foco = /encaje|transparen|lentejuel|lurex|strass|pedreri|abullon|peplum|asimetric|un hombro|volant/.test(nomM);
    // 07/11 (Gabriela: «un jersey que es por los hombros abiertos con una camisa abajo, no tiene sentido»): escotes que no admiten nada debajo
    f.hombros = /hombros? al aire|hombros? descubierto|hombros? abierto|off.?shoulder|bardot|palabra de honor|sin tirantes|un hombro|asimetric|halter|espalda al aire|espalda abierta|escote barco caido|cut.?out|recortes/.test(nomM) ? 'al_aire' : undefined;
    // 16/11 (Gabriela: «un solo vestido para todos los diferentes tipos de eventos, teniendo yo más»): el arreglo de un vestido no sale solo de su largo.
    // Con estampado de diario (rayas, vichy, cuadros) es de día aunque sea largo; liso en un color de noche, o con encaje, satén, terciopelo o lentejuelas, es de
    // cóctel aunque sea corto. f.dibujo: 'diario' (rayas, vichy…), 'fiesta' (flores, lunares, estampados) o null (liso); f.base: el primer color que dice el nombre
    if (f.cat === 'vestido' && !dep) {
      const diario = /raya|vichy|cuadro|pata de gallo|denim|vaquer|de punto|canale|camiser/.test(nomM), dibujo = diario || /flor|lunar|estampad|marmol|print|animal|leopard|cebra| y blanc| y negr/.test(nomM);
      if (diario) f.form = Math.min(f.form, 2.5);
      else if (/encaje|saten|raso|seda|terciopel|lentejuel|pedreri|metaliz/.test(nomM)) f.form = Math.max(f.form, 3.8);
      else if (!dibujo && /negr|burdeos|granate|electric|marino|esmeralda|botella|roj[oa]|platead|dorad/.test(nomM)) f.form = Math.max(f.form, f.subtipo === 'vestido_largo' ? 4.5 : 3.8);
      f.dibujo = diario ? 'diario' : dibujo ? 'fiesta' : null;
      f.base = (nomM.match(/blanc|crudo|marfil|negr|burdeos|granate|azul|roj|verde|rosa|amarill|naranja|lila|morad|gris|beige|camel|marron|crema|terracota/) || [''])[0];
    }
    // color: el de la app; si es «Estampado» o vacío, el del nombre; vaquero = neutro siempre
    let col = p.color && p.color !== 'Estampado' ? p.color : null;
    if (!col) for (const [c, rs] of Object.entries(I.color.palabras_en_el_nombre)) if (rs.some(r => r.test(nom))) { col = c; break; }
    for (const c of COLOR_FINO) if (I.color.palabras_en_el_nombre[c]?.some(r => r.test(nom))) { col = c; break; }
    conColor(f, col || 'Estampado');
    if (f.color === 'Estampado' && f.estampado === 'liso') f.estampado = 'otro';
    // 13/11 (Moda, equipo/moda/estudio/salidas/ciencia-looks-2026-11-13.md): un vestido corto de manga larga abriga más que uno de tirantes; el motor los trataba
    // igual (mínimo 18 °C) y los de entretiempo no salían nunca en noviembre. Ahora: 4 °C menos de mínimo y +0,08 de clo (estimación de Moda, a calibrar)
    if (f.subtipo === 'vestido_corto' && f.manga === 'larga') { f.tmin -= 4; f.clo += .08; }
    // la estación de la ficha solo recorta el rango de temperatura (nunca lo amplía)
    // Moda 17/11 (Z6): unos botines o unas botas marcados «Entretiempo» quieren decir «no son de verano», no que con menos de 8 °C no valgan (en el clóset de muestra dejaban la noche de invierno sin zapato)
    const e = I.estacion_a_rango[p.estacion], botas = ['botines', 'botas_altas', 'botas_agua', 'botas_montana'].includes(f.subtipo) && p.estacion === 'Entretiempo';
    // 18/12 (Sheila, 4441: «¿por qué no me pone este vestido con botas?»): el clasificador marcaba «Verano» cualquier vestido corto, también los de manga larga,
    // y el recorte de verano (mínimo 20 °C) lo dejaba solo con zapatillas. Un vestido de manga larga que no sea de lino, gasa o crochet no es de verano: no se le sube el mínimo
    const vestLargoVerano = p.estacion === 'Verano' && f.cat === 'vestido' && f.manga === 'larga' && !/lino|gasa|crochet|ganchillo/.test(nomM + ' ' + (f.tejido || ''));
    if (e) { if (!botas && !vestLargoVerano) f.tmin = Math.max(f.tmin, e.tmin); f.tmax = Math.min(f.tmax, e.tmax); }
    // 01/12 (Gabriela, cena a 9 °C: «zapatos donde los pies me cogerían frío»): un zapato con el talón o la punta al aire (destalonado, slingback, mule, peep toe) es de
    // entretiempo templado: desde 13 °C (con la tolerancia de 3 °C, no sale por debajo de 10 °C; los looks de nota 5 de Gabriela a 12 °C se mantienen) 
    if (f.cat === 'calzado' && /destalon|slingback|sling back|sin talon|\bmules?\b|peep.?toe|punta abierta|talon abierto/.test(norm((p.nombre || '') + ' ' + (p.x || '')))) { f.tmin = Math.max(f.tmin ?? 0, 13); }
    f.estacion = p.estacion;
    for (const [k, v] of Object.entries(est)) if (v != null && !['conf', 'sub', 'pal', 'estilos', 'rol'].includes(k)) { f[k] = v; f.conf[k] = 'usuaria'; }
    if (est.rol) f.rol = est.rol;
    if (est.ajuste && f.cat !== 'abajo' && VOL.ajuste[est.ajuste] != null) f.volumen = VOL.ajuste[est.ajuste];
    if (est.corte && VOL.corte[est.corte] != null) f.volumen = VOL.corte[est.corte];
    if (f.cat === 'abajo') f.largo_pierna = f.largo_pierna || I.largo_pierna_por_corte[f.corte] || 'tobillo';
    if (f.tacon) f.tacon_num = TACON[f.tacon];
    if ((f.tejido === 'denim' && f.cat === 'abajo') || f.subtipo === 'chaqueta_vaquera') f.color_clase = 'neutro';
    if (f.subtipo === 'chaleco_traje') f.rol = est.usoSolo || perfil.usoSolo?.has?.(p.id) ? 'base' : 'capa_ligera'; // solo cuenta como prenda de arriba si ella lo lleva solo
    // 18/11 (Sheila, 2755: «si es una prenda abierta sería una capa de una prenda principal, y si es cerrada, solo una prenda principal… la persona la puede ir
    // cambiando»): lo que se abre entero por delante (botones o cremallera: p.abrocha de la clasificación, o su tipo) tiene f.abrochable y f.cierre, que ella
    // cambia en la ficha (est.cierre). Cerrada, una capa ligera pasa a prenda principal con el papel de la de arriba que más se le parece; abierta, una camisa o
    // una sudadera con cremallera pasa a capa. Los abrigos siguen siendo abrigo. Tabla de Moda: CIERRE (equipo/moda/cierre-oversize-1811)
    cierre(f, p, est, nom, perfil);
    // 18/11 (Sheila, 2759: «sugerir una camiseta básica o sin mangas debajo de ciertas camisas, sobre todo a los hombres… una opción de “transparenta”»; Moda, C1):
    // f.transparenta, lo que ella marca en la ficha (detalle «Transparente»); f.fina_clara, una camisa o blusa clara y fina o de lino, que a un hombre se le
    // sugiere con camiseta debajo aunque no la marque (TR03). Siempre true o false: en las reglas, un campo sin valor hace falsa cualquier condición
    f.transparenta = (p.detalles || []).includes('Transparente') || /transparen/.test(norm(p.nombre || ''));
    f.fina_clara = ['camisa', 'blusa'].includes(f.subtipo) && f.valor === 'claro' && (f.grosor === 'fino' || f.tejido === 'lino');
    f.conf_corte = f.conf.corte || 'defecto'; f.conf_tiro = f.conf.tiro || 'defecto';
    f.estilos = est.estilos || [];
    return f;
  }
  const CACHE = new WeakMap();
  function ficha(p, perfil) {
    const sig = [p.nombre, p.tipo, p.color, p.estacion, p.x, JSON.stringify(p.est || 0), (p.detalles || []).join(), p.manga || '', p.abrocha || '', perfil.usoSolo?.has?.(p.id) ? 1 : 0, p.catM || '', perfil.publico === 'masculino' && p.est?.cierre === 'cerrada' ? 'm' : ''].join('|'), c = CACHE.get(p);
    if (c && c.sig === sig) return c.f;
    const f = inferir(p, perfil); CACHE.set(p, { sig, f }); return f;
  }

  /* ---------- 2. el momento: sensación térmica, tramo de abrigo y lluvia ---------- */
  function sensacion(t, v) { if (t <= 10 && v > 4.8) { const k = Math.pow(v, .16); return 13.12 + .6215 * t - 11.37 * k + .3965 * t * k; } return t; } // Environment Canada
  function contexto(tiempo, plan, extra = {}) {
    tiempo = tiempo || { t: 18 };
    const h = extra.hora ?? new Date().getHours(), v = tiempo.viento ?? 0, sens = tiempo.sens ?? sensacion(tiempo.t, v), tmin = tiempo.min ?? tiempo.t, tmax = tiempo.max ?? tiempo.t;
    let t_ref = extra.t_ref ?? (h < 11 ? (sens + tmin + 2) / 2 : sens);
    const Sb = extra.sub ? SUBS.get(extra.sub) : null;
    // 01/12 (Gabriela): desde las 17:00 y no solo desde las 19:00 (un plan de las 18:27 se vuelve de noche)
    if (extra.t_ref == null && (plan === 'Noche' || plan === 'Evento' || Sb) && h >= 17) t_ref = Math.min(sens, tmin + 4);
    if (extra.t_ref == null && Sb?.interior) t_ref = Math.max(t_ref, 18); // gimnasio y yoga: bajo techo (el abrigo para ir es aparte)
    const tr = R.clima.tramos.find(x => t_ref >= x.desde) || R.clima.tramos[R.clima.tramos.length - 1];
    const lluvia = !Sb?.interior && ((tiempo.lluvia ?? 0) >= R.clima.lluvia.umbral_probabilidad || tiempo.lluviaH != null);
    return { t_ref, t_aire: tiempo.t ?? t_ref /* 10/12: la temperatura del aire, la que se apunta con cada cambio (lo quitado se compara con ella) */, t_min: tmin, t_max: tmax, amplitud: tmax - tmin, lluvia, viento: v, humedad: tiempo.hum ?? 50, hora: h, ocasion: plan, evento: extra.evento || null, lugar: extra.lugar || 'normal',
      tramo: tr, clo_min: tr.clo[0], clo_max: tr.clo[1], clo_min_menos_0_4: tr.clo[0] - .4, clo_min_menos_1: tr.clo[0] - 1, clo_max_mas_0_35: tr.clo[1] + .35, clo_ir_volver: Math.max(0, 1.22 - .06 * t_ref), sol: (tiempo.uv ?? 0) >= 6, paraguas: !!extra.paraguas, ...subCtx(Sb),
      // 14/12 (Gabriela, grupo: «la ropa que le pones para una boda en botas»): en este plan, una bota o un botín solo si es de vestir (veto SUB_Z2); lo dice la subocasión
      // o, sin ella, la ocasión (R.ocasiones.Evento). Siempre true o false: en las reglas, un campo sin valor hace falsa cualquier condición
      bota_vestir: Sb ? !!Sb.bota_vestir : !!R.ocasiones?.[plan]?.bota_vestir };
  }
  /* 15/11 (Sheila, grupo, 12/11, 2135: cóctel, boda, gala, concierto de clásica, gimnasio, merienda…): la subocasión que se elige en Hoy o en el calendario.
     Los datos son de Moda (R.subocasiones, 13/11); aquí solo se pasan al contexto para que los lean los vetos SUB_ y los puntos SUB_P de reglas-looks.json.
     El nivel de arreglo de Moda va en su escala: el motor veta a más de un punto por debajo o por encima y puntúa estar dentro (±0,25). Sin subocasión, nada cambia. */
  // 15/11 (Gabriela, 2367): cóctel, bodas, gala y teatro son bajo techo: sus vestidos y sus sandalias de tacón valen aunque fuera refresque (el abrigo, para ir y volver)
  // 16/11 (Gabriela: «no me sugiere vestidos en cenas de gala»): también el restaurante elegante (N2), que es bajo techo
  // 17/11 (Gabriela, 2678: la maleta de La Habana sin tacones ni vestidos el 31/12; Moda, maleta-viaje C1): la cena elegante del viaje (V4) y la fiesta de Nochevieja (E7), también
  const BAJO_TECHO = new Set(['E1', 'E2', 'E3', 'E4', 'N2', 'N4', 'V4', 'E7']);
  function subCtx(Sb) {
    if (!Sb) return { sub: null, bajo_techo: false }; // Moda 17/11 (Z10): sin matiz, el plan es en la calle; si no, «bajo_techo != true» no se cumplía nunca (un campo que no existe da falso) y V08, V11, V13 y V34 dejaban pasar sandalias, tirantes y poco abrigo
    return { sub: Sb.id, sub_base: Sb.base || Sb.id, bajo_techo: BAJO_TECHO.has(Sb.base || Sb.id), sub_form_min: Sb.form[0] - .25, sub_form_max: Sb.form[1] + .25, sub_form_duro_min: Sb.form[0] - 1, sub_form_duro_max: Sb.form[1] + 1,
      sub_calzado_si: Sb.calzado_si, sub_calzado_no: Sb.calzado_no, sub_tacon_no: Sb.tacon_no, sub_capa_si: Sb.capa_si, sub_capa_no: Sb.capa_no, sub_abajo_si: Sb.abajo_si, sub_abajo_no: Sb.abajo_no,
      sub_vestido_si: Sb.vestido_si, sub_bolso: Sb.bolso, sub_bolso_no: Sb.bolso_no, sub_sin_estampado: !!Sb.sin_estampado, sub_capa_lisa: !!Sb.capa_lisa, sub_denim: !!Sb.abajo_si_denim, sub_ocs: Sb.ocs };
  }
  // las subocasiones de una ocasión (para la segunda fila de Hoy y del calendario) y la que nombra el texto de un evento: solo dentro de su ocasión
  // (SUB5 de Moda: sin palabra del calendario ni elección suya, no se adivina) y la palabra más larga gana («concierto clásico» antes que «concierto»)
  // 17/11: la fiesta de Nochevieja (E7, solo_viaje) no sale en la fila de planes: solo en «Tu viaje» y en un plan del calendario que la nombre
  // 09/12 (Gabriela y Sheila: «Nochevieja en Hoy»): la fiesta de Nochevieja (E7) sale también en la fila de planes de Evento y Noche del 20/12 al 01/01; antes, solo en «Tu viaje»
  // 09/12 (Gabriela, panel): generalizado a todas las fechas señaladas (R.fechas, de fechas.json): cada una sale en la fila de su ocasión solo dentro de su
  // ventana («antes» y «despues» en días) y si el país —y, en las fiestas locales, la ciudad— es el de la persona (ponerLugar, desde el tiempo de Hoy);
  // sin ubicación, España. Sin ocasión (para buscar un plan por su id), salen todas: un plan del calendario conserva su nombre fuera de la ventana
  let LUGAR = null;
  const ponerLugar = o => { LUGAR = o && o.pais ? { pais: String(o.pais).toUpperCase(), ciudad: norm(o.ciudad || '') } : null; };
  const lugarDe = o => ({ pais: String(o?.pais || 'ES').toUpperCase(), ciudad: norm(o?.ciudad || '') });
  // primero el de una prueba (__tcLugar); después el de la app en ese momento (lugarFechas de app.js, que lee el tiempo de Hoy); en el Worker, el último puesto o España
  const lugarAhora = () => { if (globalThis.__tcLugar) return lugarDe(globalThis.__tcLugar); try { if (typeof globalThis.lugarFechas === 'function') return lugarDe(globalThis.lugarFechas()); } catch (e) { } return LUGAR || { pais: 'ES', ciudad: '' }; };
  const hoyFechas = () => { const d = globalThis.__tcHoy ? new Date(globalThis.__tcHoy) : new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); };
  function pascua(y) { // Domingo de Pascua (gregoriano, algoritmo anónimo de Meeus/Jones/Butcher)
    const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30,
      i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451), mes = Math.floor((h + l - 7 * m + 114) / 31), dia = ((h + l - 7 * m + 114) % 31) + 1;
    return new Date(y, mes - 1, dia);
  }
  function diaDeFecha(r, y) { // r: { dia: 'MM-DD' } | { nth: [mes, díaSemana 0–6, n (−1 = el último)] } | { pascua: días }
    if (r.dia) { const [m, d] = r.dia.split('-').map(Number); return new Date(y, m - 1, d); }
    if (r.pascua != null) { const p = pascua(y); return new Date(y, p.getMonth(), p.getDate() + r.pascua); }
    if (r.nth) { const [m, dw, n] = r.nth; if (n > 0) { const p = new Date(y, m - 1, 1), off = (dw - p.getDay() + 7) % 7; return new Date(y, m - 1, 1 + off + 7 * (n - 1)); }
      const u = new Date(y, m, 0), off = (u.getDay() - dw + 7) % 7; return new Date(y, m - 1, u.getDate() - off); }
    return null;
  }
  // la regla de la fecha que vale en ese lugar (país y, en las fiestas locales, ciudad), o null
  function reglaDe(fe, lugar) {
    const regla = fe.porPais ? fe.porPais.find(q => q.paises.includes(lugar.pais)) : fe.paises.includes('*') || fe.paises.includes(lugar.pais) ? fe : null;
    if (!regla) return null;
    if (fe.ciudades?.length && !fe.ciudades.some(c => lugar.ciudad && (lugar.ciudad === c || lugar.ciudad.startsWith(c + ' ') || lugar.ciudad.endsWith(' ' + c)))) return null;
    return regla;
  }
  function fechaVale(fe, lugar = lugarAhora(), hoy = hoyFechas()) {
    if (!fe) return false;
    const regla = reglaDe(fe, lugar);
    if (!regla) return false;
    const t = hoy.getTime(), dia = 864e5;
    for (const y of [hoy.getFullYear() - 1, hoy.getFullYear(), hoy.getFullYear() + 1]) { const d = diaDeFecha(regla, y); if (!d) continue;
      const a = new Date(d.getFullYear(), d.getMonth(), d.getDate() - (fe.antes || 0)).getTime(), b = new Date(d.getFullYear(), d.getMonth(), d.getDate() + (fe.despues || 0)).getTime();
      if (t >= a && t <= b) return true; }
    return false;
  }
  const subocasiones = oc => [...SUBS.values()].filter(x => !oc ? true : x.oc === oc && (x.fecha ? fechaVale(x.fecha) : !x.solo_viaje)).map(x => ({ id: x.id, oc: x.oc, nombre: x.nombre, en: x.en }));
  // 09/12 (Gabriela, panel: «como sale el calendario de los móviles… con puntico en la fecha festiva… y que tú elijas añadir ese evento y preparar el outfit»):
  // las fechas señaladas de un año en el lugar de la persona, con su día, para marcarlas en el calendario (sin ventana: se ven todo el año)
  const dosC = n => String(n).padStart(2, '0');
  const fechasDe = (y, lugar) => { const l = lugar ? lugarDe(lugar) : lugarAhora(), r = [];
    for (const x of SUBS.values()) { if (!x.fecha) continue; const regla = reglaDe(x.fecha, l), d = regla && diaDeFecha(regla, y); if (!d) continue;
      r.push({ dia: `${d.getFullYear()}-${dosC(d.getMonth() + 1)}-${dosC(d.getDate())}`, id: x.id, oc: x.oc, nombre: x.nombre, en: x.en || x.nombre, hora: x.hora ?? null }); }
    return r.sort((a, b) => a.dia.localeCompare(b.dia)); };
  // las fechas señaladas que tocan hoy (para las pruebas y para quien quiera saberlo): ids de subocasión
  const fechasHoy = (lugar, hoy) => { const d = hoy ? new Date(hoy) : null; return [...SUBS.values()].filter(x => x.fecha && fechaVale(x.fecha, lugar ? lugarDe(lugar) : undefined, d ? new Date(d.getFullYear(), d.getMonth(), d.getDate()) : undefined)).map(x => x.id); };
  function detectarSub(txt, oc, hora, sinFechas) {
    const t = ' ' + norm(txt).replace(/[^a-z0-9ñ ]/g, ' ') + ' '; let mejor = null, largo = 0;
    // sin ocasión (oc null): en todas, para deducirla del nombre («ópera», «cóctel»)
    // 17/11: E7 (Nochevieja), solo en «Tu viaje» hasta que digan sí a verla en el calendario. 20/11: este comentario iba al final de la línea de abajo y dejaba
    // el «if» dentro del comentario: desde el 17/11 no se reconocía ningún plan por su nombre (ni en el calendario)
    for (const x of SUBS.values()) if ((!oc || x.oc === oc) && (!x.solo_viaje || x.id === 'E7') && !(sinFechas && x.base)) for (const w of x.detectar || []) if (w.length > largo && t.includes(' ' + w + (w.length > 5 ? '' : ' '))) { mejor = x.id; largo = w.length; }
    if (mejor === 'E2' && hora >= 19) mejor = 'E3'; // una boda por la noche
    return mejor;
  }
  // 06/11: lo que la IA leyó de los looks que le encantan (Yo → Mi estilo): estilos con su peso, colores y formalidad media
  function inspoDe(l) {
    if (!Array.isArray(l) || !l.length) return null;
    const estilos = {}, colores = new Set(), fs = [];
    for (const x of l) { (x.estilos || []).forEach((e, i) => { estilos[e] = (estilos[e] || 0) + (i ? .5 : 1); }); (x.colores || []).forEach(c => colores.add(c)); if (x.formalidad) fs.push(x.formalidad); }
    return { estilos, colores, form: fs.length ? fs.reduce((s, x) => s + x, 0) / fs.length : null };
  }
  // 11/11 (Sheila: «un mecanismo con al menos unos 10 primeros outfits sugeridos por ti de me lo pondría o no me lo pondría con la ropa de la usuaria
  // para que detecte si le gusta lo que le propones»): cada respuesta suma o resta a los dos estilos de su fórmula y a la fórmula misma (reglas U14–U17)
  function calibDe(c) {
    if (!c?.r?.length) return null; const est = {}, f = {};
    for (const x of c.r) { const s = x.si ? 1 : -1; (x.e || []).forEach((e, i) => { est[e] = (est[e] || 0) + s * (i ? .5 : 1); }); if (x.f) f[x.f] = (f[x.f] || 0) + s; }
    return { est, f };
  }
  // 02/12: lo que se ha probado con «Verlo puesto» (perfil.probados de app.js: k = ids unidos con «+», con «.a»/«.c» si va abierta o cerrada, «~manera» y «|avatar»)
  const PROB = new WeakMap();
  const probadosDe = xs => { if (!Array.isArray(xs) || !xs.length) return null; if (PROB.has(xs)) return PROB.get(xs);
    const v = xs.filter(x => typeof x?.k === 'string').map(x => ({ ids: x.k.split('|')[0].split('~')[0].split('+').map(s => s.replace(/\.\w$/, '')).filter(Boolean), d: String(x.t || x.u || '').slice(0, 10) || null }));
    PROB.set(xs, v); return v; };
  function perfilMotor(pf = {}, opc = {}) {
    pf = pf || {}; // 12/11: sin perfil todavía (null), como antes de terminar el alta
    const usoSolo = new Set(pf.usoSolo || []); // el chaleco que los looks a mano llevan sin nada encima lo lleva solo
    for (const l of pf.estilista?.looks || []) if (l.arriba && !l.capa) usoSolo.add(l.arriba);
    const dc = pf.diag?.color, ec = dc?.si ? dc : opc.colorEstacion, cint = pf.cintura === '1' || pf.cintura === 'si' ? 'si' : pf.cintura === '0' || pf.cintura === 'no' ? 'no' : undefined;
    const reglas = opc.pro ? (pf.diag?.cuerpo?.puntos || S[pf.tipoCuerpo] || null) : null;
    return { estilos: pf.estilos || [], publico: pf.publico || (pf.ropa === 'hombre' ? 'masculino' : 'todo') /* 03/11: «¿Qué ropa llevas?» */, cintura: cint, tacon: pf.tacon, tacon_num: TACON[pf.tacon], evitarColores: pf.evitarColores || [], usoSolo, gustos: pf.gustos || {}, uso: pf.usoRopa || null, silueta: pf.tipoCuerpo || pf.diag?.cuerpo?.k || null, inspo: inspoDe([...(pf.inspo || []), ...(pf.propios || [])]) /* 12/11: también los looks que ella sube con foto */, calib: calibDe(pf.calib), probados: probadosDe(pf.probados) /* 02/12: «Verlo puesto» */, diag: { estacion: ec ? { si: ec.si, no: ec.no } : undefined, puntos: reglas } };
  }

  /* ---------- 3. condiciones: las de las fórmulas sobre una prenda y las de las reglas sobre el look ---------- */
  // Moda 17/11 (Z9): clo_ir_volver es el aislamiento que aguanta 1 hora andando despacio (ISO 11079, Dlim mínimo; M 115 W/m², viento 1 m/s): 1,22 − 0,06·t.
  // Para ir y volver (oficina, noche, eventos) con abrigo basta con eso; en Diario se sigue pidiendo el tramo, que equivale a unas 2 horas fuera (V11)
  function cumpleCond(cond, f) {
    if (!cond) return true;
    for (const k in cond) {
      const v = cond[k], neg = k[0] === '!', x = f[neg ? k.slice(1) : k];
      const ok = Array.isArray(v) ? v.includes(x) : (v && typeof v === 'object') ? (x != null && (v.min == null || x >= v.min) && (v.max == null || x <= v.max)) : x === v;
      if (neg ? ok : !ok) return false;
    }
    return true;
  }
  const RUTAS = new Map(), ES_RUTA = /^(look|ctx|perfil|arriba|abajo|vestido|capa|calzado|bolso|formula)\./;
  const ruta = p => RUTAS.get(p) || (RUTAS.set(p, p.split('.')), RUTAS.get(p));
  const leer = (p, env) => { let o = env; for (const k of ruta(p)) { if (o == null) return undefined; o = o[k]; } return o; };
  const OP = { '==': (a, b) => a === b, '!=': (a, b) => a !== b, '<': (a, b) => a < b, '<=': (a, b) => a <= b, '>': (a, b) => a > b, '>=': (a, b) => a >= b,
    en: (a, b) => Array.isArray(a) ? a.some(x => (b || []).includes(x)) : (b || []).includes(a), no_en: (a, b) => !OP.en(a, b), contiene: (a, b) => (a || []).includes(b) };
  function una(c, env) {
    if (!Array.isArray(c)) return c.o.some(x => Array.isArray(x) && Array.isArray(x[0]) ? x.every(y => una(y, env)) : una(x, env));
    const a = leer(c[0], env);
    if (c[1] === 'existe') return a != null; if (c[1] === 'no_existe') return a == null;
    if (a === undefined) return false;
    const b = typeof c[2] === 'string' && ES_RUTA.test(c[2]) ? leer(c[2], env) : c[2];
    return OP[c[1]](a, b);
  }
  // 20/11 (Gabriela, panel: «la app está lenta y los botones no están funcionando»; con su clóset de 107 prendas, Diario tardaba 0,3 s en el Mac y más de 1 s en un
  // móvil): las condiciones de las reglas se compilan una vez a funciones (la ruta partida, la operación elegida y las listas fijas de «en» como Set) en vez de
  // interpretarse en cada look. Mismo resultado que una() (comprobado look a look con scratchpad/igual-motor.mjs); una() queda como referencia
  let COMP = new WeakMap();
  const lector = p => { const k = p.split('.'); if (k.length === 2) { const [x, y] = k; return env => { const o = env[x]; return o == null ? undefined : o[y]; }; }
    return env => { let o = env; for (const q of k) { if (o == null) return undefined; o = o[q]; } return o; }; };
  function compilar(c) {
    if (!Array.isArray(c)) { const alts = c.o.map(x => { if (Array.isArray(x) && Array.isArray(x[0])) { const fs = x.map(compilar); return env => fs.every(f => f(env)); } return compilar(x); });
      return env => alts.some(f => f(env)); }
    const get = lector(c[0]), op = c[1];
    if (op === 'existe') return env => get(env) != null; if (op === 'no_existe') return env => get(env) == null;
    const esRuta = typeof c[2] === 'string' && ES_RUTA.test(c[2]), getB = esRuta ? lector(c[2]) : null, b = c[2];
    if (!esRuta && (op === 'en' || op === 'no_en')) { const S = new Set(b || []), neg = op === 'no_en';
      return env => { const a = get(env); if (a === undefined) return false; const r = Array.isArray(a) ? a.some(x => S.has(x)) : S.has(a); return neg ? !r : r; }; }
    const f = OP[op];
    return getB ? env => { const a = get(env); return a === undefined ? false : f(a, getB(env)); } : env => { const a = get(env); return a === undefined ? false : f(a, b); };
  }
  const cumple = (si, env) => { let f = COMP.get(si); if (!f) { const fs = si.map(compilar); f = e => { for (const g of fs) if (!g(e)) return false; return true; }; COMP.set(si, f); } return f(env); };

  /* ---------- 4. los campos del look ---------- */
  // 16/11 (Sheila, 2432: su bikini en los looks de playa): «bano» es el bañador o el bikini que va debajo en las fórmulas de playa (PLA-01 y PLA-02), solo en «Tu viaje»
  const TRAJE_SUB = new Set(['E1', 'E2', 'E3', 'E4', 'E5', 'F_feria']); // 19/12 (Moda, FE-H1): en la Feria de Abril, americana y camisa son lo mínimo // 18/11: los planes en los que un hombre va con americana
  const PIEZAS = ['arriba', 'base_interior', 'abajo', 'vestido', 'capa', 'calzado', 'bolso', 'accesorio', 'bano'];
  const FECHAS = new Map(), msDe = s => { let v = FECHAS.get(s); if (v === undefined) { v = Date.parse(s); FECHAS.set(s, v); } return v; }; // 20/11: Date.parse una vez por fecha
  const diasDesde = (iso, hoy) => Math.round((msDe(hoy) - msDe(iso)) / 864e5);
  function camposLook(l, ctx, pf, hoy) {
    const ps = PIEZAS.map(k => l[k]).filter(Boolean), ropaP = ps.filter(p => !['calzado', 'bolso', 'accesorio'].includes(p._f.cat)), ropa = ropaP.map(p => p._f);
    const prA = l.arriba || l.vestido, A = prA?._f, B = l.abajo?._f, C = l.capa?._f;
    // 18/11 (Moda, TR01–TR03): la camiseta o el top liso debajo de una camisa o una blusa no se ve: no cuenta en el arreglo del look y abriga como una camiseta interior
    // (unos 0,08 clo, ISO 9920); si no, una camisa de lino con su camiseta en la oficina perdía O40 y se salía del rango de clima
    const interior = !!(l.base_interior && l.arriba && ['camisa', 'blusa'].includes(l.arriba._f.subtipo) && BASE_LISA.includes(l.base_interior._f.subtipo));
    const forms = ropa.filter(f => !(interior && f === l.base_interior._f)).map(f => f.form ?? 3), media = forms.reduce((s, x) => s + x, 0) / (forms.length || 1), fmax = Math.max(...forms), fmin = Math.min(...forms);
    const acentos = [...new Set(ropa.filter(f => !['neutro', 'neutro_suave', 'estampado'].includes(f.color_clase)).map(f => f.color))];
    const estamp = ropaP.filter(p => p._f.estampado !== 'liso'), hayConjunto = estamp.length === 2 && (estamp[0]._f.conjunto === estamp[1].id || estamp[1]._f.conjunto === estamp[0].id);
    const clo = .2 + ps.reduce((s, p) => s + (interior && p === l.base_interior ? Math.min(p._f.clo || 0, .08) : p._f.clo || 0), 0), fuera = clo < ctx.clo_min ? ctx.clo_min - clo : clo > ctx.clo_max ? clo - ctx.clo_max : 0;
    const claros = c => R.color.colores[c]?.valor === 'claro';
    const pares = acentos.flatMap((x, i) => acentos.slice(i + 1).map(y => [x, y])), esPar = (lista, a, b) => lista.some(q => (q[0] === a && q[1] === b) || (q[0] === b && q[1] === a));
    const colores = [...new Set(ropa.map(f => f.color))];
    const valores = {}, familias = {}; ropa.forEach(f => { valores[f.valor] = (valores[f.valor] || 0) + 1; familias[f.familia] = (familias[f.familia] || 0) + 1; });
    const dom = (o, ratio) => { const [k, n] = Object.entries(o).sort((a, b) => b[1] - a[1])[0] || []; return n && n >= ropa.length * ratio && (ratio === .5 || n > ropa.length / 2) ? k : ''; };
    const conEstilos = ropa.map(f => f.estilos || []), cuenta = {}; conEstilos.forEach(es => es.forEach(e => { cuenta[e] = (cuenta[e] || 0) + 1; }));
    const estilos = new Set([...(l.formula?.estilos || []), ...ropa.flatMap(f => f.estilos || [])]);
    const contrario = CONTRARIOS.some(([x, y]) => (pf.estilos.includes(x) && !pf.estilos.includes(y) && (l.formula?.estilos || []).includes(y)) || (pf.estilos.includes(y) && !pf.estilos.includes(x) && (l.formula?.estilos || []).includes(x)));
    const texturas = new Set([A, B, C].filter(Boolean).map(f => f.tejido).filter(x => x && x !== 'desconocido'));
    const denim = ropa.filter(f => f.tejido === 'denim');
    let bases = (l.arriba && l.arriba._f.rol === 'base') ? 1 : 0;
    if (l.base_interior && l.base_interior._f.rol === 'base' && !(l.arriba && (R.grupos['@punto'].includes(l.arriba._f.subtipo) || ['cardigan', 'sudadera', 'chaleco_punto', 'chaleco_traje'].includes(l.arriba._f.subtipo)
      || (['camisa', 'blusa'].includes(l.arriba._f.subtipo) && BASE_LISA.includes(l.base_interior._f.subtipo))))) bases++; // Moda 18/11 (C3): la camiseta bajo la camisa que transparenta
    const ids = ropaP.map(p => p.id), parK = []; for (let i = 0; i < ps.length; i++) for (let j = i + 1; j < ps.length; j++) if (!ps[i].muestra && !ps[j].muestra) parK.push([ps[i].id, ps[j].id].sort().join('|'));
    // 14/11 (Gabriela, 2293: «Diario, salen siempre las mismas combinaciones, no veo cosas diferentes»): un look descartado apunta TODAS sus parejas, también
    // las del bolso y el calzado, y con tres descartes la pareja quedaba vetada para siempre: su bolso marrón o la camisa blanca dejaban fuera 1.662 de 1.697 looks.
    // Ahora cuenta lo neto (descartes menos «Me lo pongo»), las parejas con bolso o accesorio no cuentan (el bolso lo pone la app al final), el veto es solo
    // entre dos prendas de ropa con 3 o más, y la rebaja de U08 pide 2 o más (un solo descarte ya aparta ese look exacto, `fuera`).
    const g = pf.gustos, si = parK.filter(k => g.si?.[k]).length, ropaIds = new Set(ropaP.map(p => p.id)), conCompl = new Set(ps.filter(p => ['bolso', 'accesorio'].includes(p._f.cat)).map(p => p.id));
    const neto = k => (g.no?.[k] || 0) - (g.si?.[k] || 0), no = parK.filter(k => neto(k) >= 2 && !k.split('|').some(x => conCompl.has(x))), no3 = no.some(k => neto(k) >= 3 && k.split('|').every(x => ropaIds.has(x)));
    const ids2 = PIEZAS.map(k => l[k]).filter(p => p && !p.muestra).map(p => p.id).sort().join();
    const claves = [prA, l.abajo].filter(Boolean); let dias; for (const p of claves) for (const u of p.p?.usos || []) { const d = diasDesde(u, hoy); if (d >= 0 && (dias == null || d < dias)) dias = d; }
    const usos = ropaP.reduce((s, p) => s + (p.p?.usos?.length || 0), 0) / (ropaP.length || 1);
    let diag = 0;
    if (pf.diag.puntos) for (const r of pf.diag.puntos) {
      const vale = v => Array.isArray(r.valor) ? r.valor.includes(v) : r.valor === 'no_liso' ? v && v !== 'liso' : r.valor === v;
      if (r.donde === 'abajo' && B && vale(B[r.campo])) diag += r.p; else if (r.donde === 'arriba' && A && vale(A[r.campo])) diag += r.p;
      else if (r.donde === 'look' && ((r.campo === 'como' && l.como === 'por_dentro') || (r.campo === 'capa' && C) || (r.campo === 'mismo_color' && A && B && A.color === B.color))) diag += r.p;
    }
    const n_abajos = (l.abajo ? 1 : 0) + (l.vestido && l.abajo ? 1 : 0);
    return { vol_arriba: A?.volumen ?? 1, vol_abajo: B?.volumen ?? 1, form_max: fmax, form_min: fmin, form_dif: fmax - fmin, form_media: media, form_media_menos_1: media - 1, form_media_menos_2: media - 2, form_media_mas_1: media + 1, form_media_mas_2: media + 2,
      n_estampados: hayConjunto ? 1 : estamp.length, conjunto_estampado: hayConjunto, n_acentos: acentos.length, n_colores: colores.length, colores,
      pareja_no: pares.some(([a, b]) => esPar(R.color.pares_no, a, b) && !(claros(a) && claros(b))), pareja_si: pares.some(([a, b]) => esPar(R.color.pares_si, a, b)), pareja_dudosa: pares.some(([a, b]) => esPar(R.color.pares_dudosos, a, b)),
      clo_total: clo, clo_fuera: fuera, clo_en_rango: fuera === 0, capa_manga_larga: !!(C && C.manga !== 'sin_mangas'), capa_cubre_hombros: !!(C && !String(C.subtipo).startsWith('chaleco')), tiene_abrigo: C?.rol === 'abrigo', capa_quitable: !!(C && C.rol !== 'abrigo'),
      n_capas: [l.capa, l.base_interior && l.base_interior._f.rol === 'capa_ligera'].filter(Boolean).length, capa_sin_base: !l.vestido && l.arriba?._f.rol === 'capa_ligera' && !l.base_interior, n_bases_arriba: bases,
      n_deportivas: ropa.filter(f => f.deportiva).length + (l.calzado?._f.deportiva ? 1 : 0), tonal: !!(A && B && A.familia === B.familia), contraste_valor: !!(A && B && ((A.valor === 'claro' && B.valor === 'oscuro') || (A.valor === 'oscuro' && B.valor === 'claro'))),
      cintura_al_aire: !!(A && B && l.como !== 'por_dentro' && ((A.largo === 'crop' && A.subtipo !== 'body' && (B.tiro === 'bajo' || (B.tiro === 'medio' && pf.cintura === 'no') || (B.tiro === 'medio' && pf.cintura == null))) || (A.largo === 'cintura' && B.tiro === 'bajo'))),
      cintura_marcada: !!(A && B && B.tiro === 'alto' && (['crop', 'cintura'].includes(A.largo) || l.como === 'por_dentro')),
      como: l.como || 'suelta', n_abajos, dos_denim_distintos: denim.length >= 2 && new Set(denim.map(f => f.color)).size > 1, usa_color_vetado: ropa.some(f => pf.evitarColores.includes(f.color)),
      pareja_rechazada_3: no3, parejas_gustadas: si, parejas_rechazadas: no.length, es_favorito: (g.fav || []).includes(ids2),
      n_focos: ropa.filter(f => ['acento', 'vivo', 'suave'].includes(f.color_clase) || !['liso', 'rayas_finas'].includes(f.estampado) || ['brillo', 'cuero', 'volantes'].includes(f.tejido) || f.foco).length,
      texturas_distintas: texturas.size, estilos_en_comun: Object.values(cuenta).filter(n => n >= 2).length, estilos_perfil_coinciden: pf.estilos.filter(e => estilos.has(e)).length, estilo_contrario: contrario,
      puntos_diag: Math.max(-.4, Math.min(.4, diag)), dias_desde_ultimo_uso: dias, usos_medios: usos, prenda_nueva_14d: ropaP.some(p => p.p?.creada && diasDesde(p.p.creada, hoy) <= 14),
      hay_estampado_fuerte: ropa.some(f => !['liso', 'rayas_finas'].includes(f.estampado)), acento_fuera_del_estampado: acentos.length > 0 && ropa.some(f => !['liso', 'rayas_finas'].includes(f.estampado)),
      mezcla_negro_marron: colores.includes('Negro') && colores.includes('Marrón'), negro_total: colores.length === 1 && colores[0] === 'Negro', blanco_total: colores.every(c => ['Blanco', 'Crema'].includes(c)),
      hombros_descubiertos: !C && ropa.some(f => ['sin_mangas', 'tirantes'].includes(f.manga)), rodillas_descubiertas: ropa.some(f => ['falda_mini', 'vestido_corto', 'shorts'].includes(f.subtipo)),
      hay_accesorio_util: !!l.accesorio, accesorio_frio: ['bufanda', 'gorro', 'guantes'].includes(l.accesorio?._f.subtipo), valor_dominante: dom(valores, .51), familia_dominante: dom(familias, .5),
      prendas_fuera_de_rango: ps.filter(p => (p._f.tmin != null && ctx.t_ref < p._f.tmin - 3) || (p._f.tmax != null && ctx.t_ref > p._f.tmax + 3)).length,
      arriba_fuera_grados: A?.tmax != null ? Math.max(0, ctx.t_ref - A.tmax) : 0, abajo_fuera_grados: B?.tmax != null ? Math.max(0, ctx.t_ref - B.tmax) : 0,
      n_neutros_pct: ropa.filter(f => ['neutro', 'neutro_suave'].includes(f.color_clase)).length / (ropa.length || 1),
      inspo_estilos: pf.inspo ? (l.formula?.estilos || []).slice(0, 2).filter(e => pf.inspo.estilos[e]).length : 0, inspo_colores_pct: pf.inspo ? colores.filter(c => pf.inspo.colores.has(c)).length / (colores.length || 1) : 0,
      inspo_form_dif: pf.inspo?.form != null ? Math.abs(media - pf.inspo.form) : 0,
      calib_estilos: pf.calib ? (l.formula?.estilos || []).slice(0, 2).reduce((s, e, i) => s + Math.max(-2, Math.min(2, pf.calib.est[e] || 0)) * (i ? .5 : 1), 0) : 0,
      calib_formula: pf.calib && l.formula?.id ? Math.max(-2, Math.min(2, pf.calib.f[l.formula.id] || 0)) : 0, sin_base: !l.base_interior, ids }; // sin_base: Moda 18/11 (C2), TR01–TR03
  }
  function entorno(l, campos, ctx, pf) {
    const e = { look: campos, ctx, perfil: pf, formula: l.formula || {} };
    if (l.arriba || l.vestido) e.arriba = (l.arriba || l.vestido)._f;
    for (const k of ['abajo', 'vestido', 'capa', 'calzado', 'bolso']) if (l[k]) e[k] = l[k]._f;
    return e;
  }
  function vetar(env, soloPareja) {
    const duros = [], blandos = [];
    for (const v of R.vetos.lista) { if (soloPareja && !BARATOS.has(v.id)) continue; if (cumple(v.si, env)) (v.duro ? duros : blandos).push(v); }
    return { duros, blandos, p: blandos.reduce((s, v) => s + (v.p || 0), 0) };
  }
  const BARATOS = new Set(['V39', 'V02', 'V03', 'V04', 'V05', 'V06', 'V08', 'V09', 'V19', 'V21', 'V22', 'V23', 'V24', 'V25', 'V34', 'V37']); // los que solo dependen de la pareja y del momento
  function puntuar(l, campos, env) {
    const suma = {};
    for (const r of R.puntos.reglas) if (cumple(r.si, env)) { const p = typeof r.p === 'string' ? campos[r.p.split('.')[1]] : r.p; suma[r.grupo] = (suma[r.grupo] || 0) + p; }
    for (const h of l.formula?.huecos || []) for (const [k, v] of Object.entries(h.pref || {})) if (l[h.rol] && v.includes(l[h.rol]._f[k])) suma.coherencia = (suma.coherencia || 0) + .05;
    let total = 0; for (const [g, w] of Object.entries(R.puntos.grupos)) total += w * Math.max(-1, Math.min(1, suma[g] || 0));
    return { total, suma };
  }

  /* ---------- 5. rellenar los huecos de una fórmula ---------- */
  const comoDe = (formula, l) => {
    if (formula?.como) return formula.como;
    const A = (l.arriba || l.vestido)?._f, B = l.abajo?._f; if (!A || !B) return 'suelta';
    if (A.subtipo === 'body') return 'por_dentro';
    if (B.tiro === 'alto' && ['cadera', 'largo'].includes(A.largo) && A.ajuste !== 'oversize' && A.grosor !== 'grueso' && A.ajuste !== 'holgado') return 'por_dentro';
    return 'suelta';
  };
  const cands = (h, ents) => { const t = tiposDe(h); return ents.filter(p => t.includes(p._f.subtipo) && cumpleCond(h.cond, p._f)); };
  function puntosCalzado(c, l, ctx, pf, h) {
    const z = c._f, ropa = PIEZAS.map(k => l[k]).filter(p => p && !['calzado', 'bolso'].includes(p._f.cat)).map(p => p._f), B = l.abajo?._f, T = ctx.tramo.calzado || {};
    const media = ropa.reduce((s, f) => s + (f.form ?? 3), 0) / (ropa.length || 1), cols = new Set(ropa.map(f => f.color)), fam = new Set(ropa.map(f => f.familia)), denim = ropa.some(f => f.tejido === 'denim');
    let s = 0;
    if ((T.prohibir || []).includes(z.subtipo)) s -= 2; const iPref = (T.preferir || []).indexOf(z.subtipo); if (iPref >= 0) s += iPref ? .4 : .65;
    s -= Math.abs((z.form ?? 3) - media) * .15;
    if (pf.tacon_num != null && z.tacon_num > pf.tacon_num) s -= .6;
    if (B?.corte === 'acampanado') s += z.tacon === 'plano' ? -1 : .5;
    if (z.color === 'Negro' && ['Negro', 'Gris', 'Azul', 'Antracita', 'Azul marino'].some(x => cols.has(x))) s += .4;
    const V = B || l.vestido?._f; if (V && z.color === V.color) s += .1; if (Math.abs((z.form ?? 3) - media) <= 1) s += .1; // tono sobre tono y mismo registro (Moda, 06/11)
    if (z.color === 'Blanco') { if ((denim || cols.has('Gris') || cols.has('Blanco')) && media < 3) s += .45; if (media >= 3) s -= .3; if (ctx.lluvia) s -= .3; }
    if (['Marrón', 'Camel', 'Chocolate'].includes(z.color)) { if (fam.has('tierra') || denim || cols.has('Azul') || cols.has('Azul marino')) s += .4; if (cols.has('Negro')) s -= .3; }
    if (['Beige', 'Nude'].includes(z.color) && fam.has('tierra')) s += .2;
    if (ctx.t_ref >= 26 && z.abierto) s += .2;
    for (const [k, v] of Object.entries(h?.pref || {})) if (v.includes(z[k])) s += .1;
    return s - (c.p?.usos?.length || 0) * .002;
  }
  const cloMedia = ctx => (ctx.clo_min + ctx.clo_max) / 2;
  const cloPiezas = l => .2 + PIEZAS.map(k => l[k]).filter(Boolean).reduce((s, p) => s + (p._f.clo || 0), 0);
  const cercania = (c, l, ctx) => -Math.abs(cloMedia(ctx) - (cloPiezas(l) + (c._f.clo || 0))) + (ctx.lluvia && c._f.impermeable ? .3 : 0) - (c.p?.usos?.length || 0) * .002;
  // 06/11 (bolsos y cinturones sin ideas): el bolso y el cinturón solo salían si la fórmula los pedía (el clutch de noche); los bolsos de diario y los cinturones
  // no entraban nunca y su ficha no tenía ideas. Ahora, en todo look con calzado (salvo Deporte): el bolso del plan (de día o de noche, R.grupos), con el calzado o neutro
  // y de la formalidad del look; y un cinturón solo donde se ve y suma: pantalón o falda de tiro alto con la prenda por dentro o corta, a juego con el calzado o el bolso
  const NO_CINTURON = new Set(['jogger', 'malla', 'falda_deportiva', 'shorts']);
  let MAXPAR = 12; // 08/11: parejas que se convierten en looks por fórmula; «¿Me lo compro?» mira más (o.parejas) para saber con cuántas prendas combina
  let VIS = null; // 14/11: lo enseñado los 3 días anteriores (looks()), para que el bolso también descanse
  let HOY3 = []; // 03/12: los 3 días anteriores a hoy (looks()), para saber en elegir() qué look se puso hace poco
  let QTX = null; // 10/12: lo quitado de la persona (quitados), para que complemento() baje el bolso concreto que ella quita
  let COMPL = false; // con o.complementos: las ideas de la ficha de un bolso o un cinturón y, desde el 11/11 (Gabriela lo pidió), Hoy, Ideas, el calendario y la semana
  /* 11/11 (Gabriela: «no quiero que lo que te dije que no pone se agregue ahora a la fuerza, sino que tengan sentido los outfits… teniendo en cuenta todos
     los elementos que tienes a tu alcance»). Un complemento entra solo si le aporta algo al look; si ninguno casa, el look va sin él. Se mira todo: la ocasión,
     lo arreglado que es el look, el estilo de su fórmula, los colores de todas las prendas y del zapato, los estampados y lo que ya protagoniza.
     · Color: igual que el zapato (lo clásico) o que otra prenda; neutro si el look tiene neutros; un color que no está en el look solo como único toque de color
       en un look neutro. Nunca dos estampados ni dos toques de color sueltos.
     · Bolso: el de la ocasión (de noche, cartera o de mano), de su mismo nivel de arreglo, y solo si casa.
     · Cinturón: donde se ve y marca la cintura (por dentro, corto, tiro alto o un vestido sin cintura propia) y del color del zapato o del bolso.
     · Bandana o pañuelo: si el estilo del look lo pide (bandana: boho, casual, retro, rock, urbano; pañuelo de seda también francés, clásico, old money).
     · Joyas: de noche, en un evento y en la oficina; de día, con estilos que las llevan; el collar, nunca si el look ya tiene protagonista.
     · Como mucho dos además del bolso. */
  function complemento(tipo, l, ents, ctx) {
    if (ctx.ocasion === 'Deporte' || !l.calzado) return null;
    if (tipo === 'cinturon' && l.silueta === 'ovalo') return null; // 12/11 (estudio de Moda, «Elevar look»): con silueta óvalo el diagnóstico dice «evitar: ceñido en el centro»
    const z = l.calzado._f, ropa = ['arriba', 'base_interior', 'abajo', 'vestido', 'capa'].map(k => l[k]).filter(Boolean).map(p => p._f);
    const media = ropa.reduce((s, f) => s + (f.form ?? 3), 0) / (ropa.length || 1), clave = claveRopa(l) + (l.calzado.id || '');
    const est = (l.estilos || []).slice(0, 2), neutro = f => String(f.color_clase).startsWith('neutro'), todoNeutro = ropa.every(neutro);
    const ya = ['bolso', 'accesorio', 'accesorio2', 'joya'].map(k => l[k]).filter(Boolean).map(p => p._f);
    const nAcc = ['accesorio', 'accesorio2', 'joya'].filter(k => l[k]).length;
    if (tipo !== 'bolso' && nAcc >= 2) return null;
    const armonia = f => {
      if (f.estampado && f.estampado !== 'liso' && [...ropa, ...ya].some(x => x.estampado && x.estampado !== 'liso')) return -1; // dos estampados
      if (f.familia && f.familia === z.familia) return .4;
      if (f.familia && [...ropa, ...ya].some(x => x.familia === f.familia)) return .3;
      if (neutro(f) || /dorad|platead/i.test(f.color || '')) return ropa.some(neutro) || neutro(z) ? .15 : .05;
      return todoNeutro && !ya.some(x => !neutro(x)) ? .1 : -1; // un único toque de color en un look neutro
    };
    const nivel = f => Math.abs((f.form ?? 3) - media);
    // 18/11 (Sheila, 2854: «siempre le propone exactamente el mismo accesorio»; Moda, pareja-1811): el cinturón, el pañuelo y las joyas enseñados los 3 días anteriores
    // descansan como el bolso (−0,05 por vez, hasta −0,15); ordena después del mínimo, no veta (nunca quita el único que vale)
    const elegir = (cs, extra = () => 0, min = .1) => cs.map(p => [armonia(p._f) - nivel(p._f) * .15 + extra(p) + huella(clave + p.id) * .12, p])
      .filter(x => x[0] >= min && nivel(x[1]._f) <= 1.2).map(x => [x[0] - (tipo === 'bolso' ? 0 : Math.min(.15, (VIS?.compl.get(x[1].id) || 0) * .05)), x[1]]).sort((a, b) => b[0] - a[0])[0]?.[1] || null;
    if (tipo === 'bolso') {
      const ok = grupo(ctx.sub_bolso === 'noche' || (ctx.sub_bolso !== 'dia' && ['Noche', 'Evento'].includes(ctx.ocasion)) ? '@bolso_noche' : '@bolso_dia');
      // 15/11 (Gabriela, 2355: «el look de oficina sale como diario, solo con un bolso»): de noche, el bolso de mano o el clutch antes que la bandolera de diario (Moda, R.ocasiones.Noche.preferido)
      const deNoche = ok === grupo('@bolso_noche') ? p => ['clutch', 'bolso_mano'].includes(p._f.subtipo) ? .3 : 0 : () => 0;
      const bq = QTX?.bq?.[grupoOc(ctx.ocasion)]; // 10/12: el bolso concreto que ella quita en este grupo de ocasión, −0,1 por quita, para que salga otro
      return elegir(ents.filter(p => p._f.cat === 'bolso' && ok.includes(p._f.subtipo) && !(p._f.subtipo === 'mochila' && (media >= 3 || ['Oficina', 'Noche', 'Evento'].includes(ctx.ocasion))) /* 18/11: tampoco de noche ni en un evento, aunque el plan sea informal (salía en «cena informal o copas») */), p => deNoche(p) - Math.min(.15, (VIS?.compl.get(p.id) || 0) * .01) - QT.bolsoP * (bq?.get(p.id) || 0));
    }
    if (tipo === 'panuelo') {
      if (ctx.ocasion === 'Evento' || media >= 4 || ropa.some(f => f.foco)) return null;
      return elegir(ents.filter(p => {
        if (p._f.subtipo !== 'panuelo') return false;
        const bandana = /bandana/i.test(p.nombre || ''), van = bandana ? ['boho', 'casual', 'retro', 'rock', 'urbano'] : ['boho', 'casual', 'retro', 'frances', 'clasico', 'oldmoney', 'romantico'];
        return est.some(e => van.includes(e)) && !(bandana && ['Oficina', 'Noche'].includes(ctx.ocasion));
      }), () => 0, .15);
    }
    if (tipo === 'joyas') {
      const arreglado = ['Noche', 'Evento', 'Oficina'].includes(ctx.ocasion), van = ['glam', 'romantico', 'frances', 'oldmoney', 'clasico', 'boho', 'minimalista'];
      if (!arreglado && !est.some(e => van.includes(e))) return null;
      const foco = ropa.some(f => f.foco), cuello = /cuello alto|cisne|halter|volante|lazo|cuello barco/i;
      return elegir(ents.filter(p => p._f.subtipo === 'joyas' && !(/collar|gargantilla/i.test(p.nombre || '') && (foco || [l.arriba, l.vestido].some(q => q && cuello.test(q.nombre || ''))))),
        p => /pendiente|arete/i.test(p.nombre || '') ? .05 : 0);
    }
    // cinturón
    const A = l.arriba?._f, B = l.abajo?._f, V = l.vestido?._f;
    if ((!l.hombre && (l.capa?._f.largo === 'largo' || (l.capa && grupo('@abrigo_frio').includes(l.capa._f.subtipo)))) || est.includes('deportivo')) return null;
    // 18/11 (Sheila, 2842: un probador subió varios cinturones y no le salía ninguno): a un hombre el cinturón va con el pantalón (chino, vaquero, de vestir) aunque
    // la de arriba vaya por fuera, no con lo de deporte ni con sudadera; del color del zapato si es de piel; con zapatillas no hace falta que vaya a juego
    if (l.hombre && !V) { if (!A || !B || B.uso === 'deporte' || ['jogger', 'malla'].includes(B.subtipo) || /sudadera/.test(A.subtipo || '')) return null;
      const juego = p => !!p._f.familia && p._f.familia === z.familia, casual = ['zapatillas', 'nauticos', 'alpargatas'].includes(z.subtipo);
      return elegir(ents.filter(p => p._f.subtipo === 'cinturon' && (juego(p) || casual)), p => juego(p) ? .1 : 0, casual ? .05 : .25); }
    if (V && !A && !B) { if (NO_CINTURON.has(V.subtipo) || /cruzad|envolvente|lazo|fajin|cintur|fruncid|drapead|tubo|ajustad|ceñid|lencer|tirante|camiseta/i.test(l.vestido.nombre || '')) return null; }
    else {
      if (!A || !B || B.uso === 'deporte' || NO_CINTURON.has(B.subtipo) || B.tiro === 'bajo') return null;
      if (!(l.como === 'por_dentro' || A.largo === 'crop' || (B.tiro === 'alto' && A.largo === 'cintura'))) return null;
      if (/jersey|sudadera|cardigan|chaleco|forro|polo/.test(A.subtipo) && A.largo !== 'crop') return null;
    }
    const conZapatoOBolso = p => p._f.familia && (p._f.familia === z.familia || p._f.familia === l.bolso?._f.familia); // la piel, a juego con el zapato o el bolso
    return elegir(ents.filter(p => p._f.subtipo === 'cinturon' && conZapatoOBolso(p)), () => 0, .25);
  }
  // Moda 17/11 (Z8): una capa suya que vale encima de un vestido de fiesta: del nivel del plan, que el plan no descarte y que no sobre con el calor (V10)
  const capaDeVestir = (c, ctx) => !c.muestra && c._f.form >= (ctx.sub_form_min ?? 0) && !(ctx.sub_capa_no || []).includes(c._f.subtipo) && !(ctx.t_ref >= 18 && c._f.clo >= .5);
  // la capa que pide el tramo de temperatura aunque la fórmula no la escriba
  function capaPorClima(l, ents, ctx) {
    const id = ctx.tramo.id, grupos = id === 'T4' ? ['@capa_ligera', '@capa_media'] : id === 'T5' ? ['@capa_media', '@abrigo_frio'] : id === 'T6' || id === 'T7' ? ['@abrigo_frio'] : id === 'T3' ? ['@capa_ligera'] : id === 'T2' && (ctx.t_min < 16 || ctx.amplitud >= 10) ? ['@capa_ligera'] : null;
    if (!grupos || l.capa) return [];
    const t = grupos.flatMap(g => R.grupos[g]); let cs = ents.filter(p => t.includes(p._f.subtipo) && !PIEZAS.some(k => l[k] === p));
    // 16/11 (Gabriela: «un solo vestido para todos los eventos»): bajo techo, a un vestido se le pone su abrigo para ir y volver (gabardina o abrigo, el que el plan
    // admite); una americana o una cazadora no bastan con frío y los vetos de frío tumbaban todos sus vestidos cortos
    if (ctx.bajo_techo && l.vestido) { const ab = cs.filter(p => p._f.rol === 'abrigo' && !(ctx.sub_capa_no || []).includes(p._f.subtipo)); if (ab.length) cs = ab; }
    cs = cs.sort((a, b) => cercania(b, l, ctx) - cercania(a, l, ctx)); // 21/12 (Moda, C3): además de las dos más cercanas, hasta dos capas de otro tipo (bomber, chaqueta, americana)
    { const dos = cs.slice(0, 2), otras = []; for (const c of cs.slice(2)) if (![...dos, ...otras].some(d => d._f.subtipo === c._f.subtipo)) otras.push(c); cs = [...dos, ...otras.slice(0, 2)]; }
    // Moda 17/11 (Z8): un vestido sin mangas bajo techo con 12–20 °C, si ninguna capa suya (de las que van hoy) da el nivel del plan (o el abrigo sobra: V10 desde 18 °C), sale con la estola de muestra y el aviso
    if (ZC_SUB.length && ctx.sub && ctx.bajo_techo && l.vestido && ['sin_mangas', 'tirantes'].includes(l.vestido._f.manga) && ctx.t_ref >= 12 && ctx.t_ref < 20 && !ents.some(c => c._f.cat === 'capa' && capaDeVestir(c, ctx))) cs.push(...ZC_SUB); // como el zapato de muestra: solo si nada suyo vale (ents ya trae solo lo que va hoy)
    return cs.map(c => ({ ...l, capa: c }));
  }
  // 06/11 (Gabriela: «¿cómo va a combinar una camiseta con un short de deporte y las alpargatas?»): la ropa de deporte (detalle «Deporte» o nombre) solo va en fórmulas de deporte
  const soloDeporte = f => f.uso === 'deporte' && ['arriba', 'abajo', 'vestido', 'capa'].includes(f.cat);
  // 06/11 (Gabriela: «¿cómo vas a combinar un short de deporte con un top de verano rosa de volantes?»): al revés también; un look de deporte solo lleva ropa de deporte
  // o básicos lisos de algodón (camiseta, sudadera); nada con volantes, encaje, brillo, transparencias… Abajo, siempre ropa de deporte; la capa, deportiva o de abrigo técnico.
  const ARREGLADO_RE = /volant|encaje|lencer|sat[eé]n|seda|lentejuel|transparen|terciopelo|brillo|peplum|halter|palabra de honor|asim[eé]tric|ganchillo|crochet|cors[eé]|fruncid|drapead|lazo|lunares|flores|cuadros|rayas|abullon|vuelo/;
  const aptoDeporte = p => { const f = p._f; if (f.uso === 'deporte') return true; const n = norm((p.p.nombre || '') + ' ' + (p.p.detalles || []).join(' ') + ' ' + (p.p.notas || ''));
    if (f.cat === 'abajo') return ['jogger', 'malla', 'falda_deportiva'].includes(f.subtipo);
    if (f.cat === 'capa') return ['chaqueta_deportiva', 'chaqueta_tecnica', 'forro_polar', 'sudadera', 'plumifero'].includes(f.subtipo); // 17/11 (Moda): la técnica, el softshell y el cortavientos son ya «chaqueta_tecnica» y siguen valiendo para deporte
    if (f.cat === 'arriba') return ['camiseta_tecnica', 'top_deportivo', 'sudadera'].includes(f.subtipo) || (['camiseta', 'camiseta_tirantes', 'henley'].includes(f.subtipo) && !ARREGLADO_RE.test(n) && f.form <= 3 && f.largo !== 'crop');
    return f.cat === 'calzado' ? !!f.deportiva : f.cat !== 'vestido'; };
  // 06/11 (Gabriela: «las combinaciones de Inspírate en… son siempre las mismas»): las parejas se elegían sin mirar el estilo pedido y todas las referencias recibían
  // las mismas prendas. Afinidad de cada prenda con un estilo, por sus rasgos (de -1 a 1); «Inspírate en» la pasa como o.afin y pesa en parejas, capa, calzado y nota.
  const rasgo = (f, txt, tok) => { const [k, v] = tok.split(':'), en = x => v.split('|').includes(x);
    switch (k) {
      case 'sub': return en(f.subtipo); case 'tejido': return en(f.tejido); case 'corte': return en(f.corte); case 'tiro': return en(f.tiro); case 'txt': return new RegExp(v).test(txt);
      case 'neutro': return String(f.color_clase).startsWith('neutro'); case 'vivo': return ['vivo', 'acento'].includes(f.color_clase); case 'suave': return f.color_clase === 'suave' || f.familia === 'rosa';
      case 'liso': return f.estampado === 'liso'; case 'estampado': return f.estampado !== 'liso'; case 'rayas': return /rayas/.test(f.estampado || ''); case 'flores': case 'lunares': case 'cuadros': return f.estampado === k;
      case 'vaquero': return f.tejido === 'denim' || f.tejido === 'vaquero'; // 17/11: la ficha llama «denim» al tejido vaquero; antes este rasgo no casaba nunca
      case 'cuero': case 'sastre': return f.tejido === k; case 'formal': return f.form >= 4; case 'informal': return f.form <= 2;
      case 'deportiva': return !!f.deportiva || f.uso === 'deporte'; case 'brillo': return /saten|raso|lentejuel|brillo|metaliz|terciopelo|charol|seda/.test(txt);
      case 'encaje': return /encaje/.test(txt); case 'volantes': return /volant/.test(txt); case 'romantico': return /volant|encaje/.test(txt) || f.estampado === 'flores';
      case 'foco': return !!f.foco; case 'volumen': return (f.volumen ?? 0) >= 2 || ['ancho', 'barril', 'oversize'].includes(f.corte); case 'crop': return f.largo === 'crop';
      default: return f.familia === k; // negro, tierra, blanco, gris, rojo, azul, verde, rosa
    } };
  const ESTILO_RASGOS = {
    minimalista: [['neutro', .4], ['liso', .2], ['estampado', -.5], ['foco', -.4], ['vivo', -.3]],
    clasico: [['sastre', .4], ['formal', .3], ['sub:camisa|americana|pantalon_vestir|mocasines|trench|abrigo_lana|jersey_cuello_alto|chaleco_traje|blusa', .3], ['neutro', .2], ['deportiva', -.5], ['crop', -.3]],
    frances: [['rayas', .5], ['vaquero', .3], ['sub:camisa|jersey|trench|bailarinas|mocasines|americana|vestido_midi', .3], ['txt:negro|blanco|marino|crema', .2], ['vivo', -.3], ['deportiva', -.4]],
    casual: [['vaquero', .5], ['tejido:algodon|punto', .2], ['informal', .3], ['sub:camiseta|sudadera|zapatillas|henley', .3], ['formal', -.4], ['brillo', -.3]],
    urbano: [['vaquero', .3], ['cuero', .4], ['sub:zapatillas|sudadera|botas_altas|botines', .4], ['volumen', .3], ['negro', .2], ['romantico', -.3]],
    glam: [['brillo', .6], ['encaje', .3], ['formal', .4], ['sub:sandalias_tacon|tacones|clutch|vestido_largo', .3], ['negro', .2], ['deportiva', -.6], ['vaquero', -.2], ['informal', -.2]],
    boho: [['flores', .5], ['tejido:fluido|ante', .3], ['volantes', .3], ['tierra', .3], ['sub:vestido_largo|falda_larga|alpargatas|sandalias_planas', .4], ['sastre', -.3], ['deportiva', -.4]],
    romantico: [['volantes', .5], ['encaje', .4], ['flores', .3], ['lunares', .3], ['suave', .3], ['sub:blusa|vestido_midi|falda_larga|vestido_corto', .2], ['cuero', -.3], ['deportiva', -.5]],
    rock: [['cuero', .6], ['negro', .3], ['vaquero', .2], ['sub:botas_altas|botines', .3], ['suave', -.3], ['volantes', -.3]],
    oldmoney: [['txt:crema|beige|camel|marino|blanco|marfil|gris', .4], ['tejido:punto|lana|sastre', .3], ['formal', .2], ['sub:camisa|mocasines|jersey|americana|pantalon_vestir|abrigo_lana|trench', .2], ['vivo', -.4], ['deportiva', -.6], ['estampado', -.2], ['crop', -.3]],
    retro: [['lunares', .5], ['cuadros', .4], ['corte:acampanado', .5], ['vivo', .2], ['tiro:alto', .2], ['deportiva', -.3]],
    eclectico: [['estampado', .3], ['vivo', .4], ['foco', .3], ['volumen', .2], ['neutro', -.1]],
    deportivo: [['deportiva', .6], ['sub:sudadera|camiseta|zapatillas|top_deportivo|malla', .3], ['informal', .2], ['formal', -.3], ['brillo', -.3]],
  };
  const sumaRasgos = (f, txt, reglas) => reglas.reduce((s, [tok, n]) => s + (rasgo(f, txt, tok) ? n : 0), 0), tope1 = x => Math.max(-1, Math.min(1, x));
  const afinEstilo = (f, txt, estilos) => estilos.length ? estilos.reduce((s, e) => s + tope1(sumaRasgos(f, txt, ESTILO_RASGOS[e] || []) + ((f.estilos || []).includes(e) ? .5 : 0)), 0) / estilos.length : 0;
  const txtAfin = p => norm([p.nombre, p.color, ...(p.detalles || []), p.notas].join(' '));
  const afin = x => x?._af || 0, AF = { par: .15, capa: .3, zapato: .2, nota: .15 };
  // 06/11 (Gabriela: «siguen habiendo combinaciones espantosas»): la temperatura de cada prenda era solo un descuento de puntos (K15) y salían tops de verano bajo un abrigo
  // de paño o sandalias a 12°. Ahora es fija: lo que está a más de 3° de su rango (el de su estación, o el de su tipo) no entra en el look de hoy.
  // 06/11 (banco de looks de Moda): a primera hora la referencia mira la mínima y una cazadora o un jersey de entretiempo pasaban en un día de 25° (looks 34, 49, 88,
  // 107, 110, 150, 191 y 195, notas 1 y 2); ahora tampoco vale si la máxima del día pasa en más de 6° la de su estación (7° si es una capa, que se quita al mediodía)
  // 16/11 (auditoría de la semana de pruebas): con frío_capas, lo de arriba y lo de abajo valen hasta 9 °C por debajo de su mínimo, porque van debajo del abrigo;
  // y bajo techo (gala, boda, restaurante elegante), el abrigo también, porque es solo para ir y volver (el juez sigue pidiendo abrigo suficiente, V11)
  // Moda 17/11 (Z9): debajo del abrigo, lo de arriba de manga larga no tiene mínimo propio (un jersey de entretiempo bajo un abrigo de lana a −2 °C): lo decide el clo del conjunto (V11)
  const vaHoy = (p, ctx) => { const f = p._f, fr = (ctx.frio_capas && (f.cat === 'arriba' || f.cat === 'abajo')) || (ctx.bajo_techo && f.cat === 'capa') ? 9 : 3; if (ctx.frio_capas && f.cat === 'arriba' && f.manga === 'larga' && !(f.tmax != null && ctx.t_ref > f.tmax + 3)) return true; return !((f.tmin != null && ctx.t_ref < f.tmin - fr) || (f.tmax != null && (ctx.t_ref > f.tmax + 3 || (ctx.t_max ?? ctx.t_ref) > f.tmax + (f.cat === 'capa' ? 7 : 6)))); };
  const BLUSA_NO_DEBAJO = /volant|encaje|transparen|abullon|peplum|campana|acampanad|fruncid|drapead|cruzad|asimetric|lentejuel|brillo|saten|un hombro/;
  // 18/11 (Sheila, 2759; Moda, cierre-oversize-1811, C4): lo que transparenta lleva debajo algo liso de su clóset. Mujer: camiseta, de tirantes, top o body, en la
  // oficina blanco o negro (nunca nude: Corporette); hombre: camiseta, la de tirantes solo en Diario y por dentro (Real Men Real Style; Gentleman's Gazette la
  // desaconseja bajo camisa de vestir). Obligatorio en la oficina (TR01); en lo demás, opcional, y TR02 y TR03 puntúan. A una mujer, de noche o en un evento, no se le
  // pone: la transparencia puede ser el diseño. Sin base en el clóset, el look sale sin ella (o no sale en la oficina) y no se inventa nada (N6)
  const BASE_LISA = ['camiseta', 'camiseta_tirantes', 'top', 'body'];
  function baseTransparencia(par, ents, ctx, pf) {
    const fA = par.arriba?._f; if (!fA || fA.cat !== 'arriba' || ['Viaje', 'Deporte'].includes(ctx.ocasion)) return null;
    const hombre = pf.publico === 'masculino', trans = fA.transparenta, fina = !trans && hombre && fA.fina_clara && ['Oficina', 'Evento', 'Noche'].includes(ctx.ocasion);
    if (!trans && !fina) return null;
    if (trans && !hombre && ['Noche', 'Evento'].includes(ctx.ocasion)) return null;
    const ofi = ctx.ocasion === 'Oficina', tipos = hombre ? ['camiseta', ...(ctx.ocasion === 'Diario' && par.como === 'por_dentro' ? ['camiseta_tirantes'] : [])] : BASE_LISA;
    const pool = ents.filter(p => { const f = p._f; return p !== par.arriba && f.cat === 'arriba' && tipos.includes(f.subtipo) && !f.subtipo_real && f.estampado === 'liso' && f.grosor !== 'grueso' && f.largo !== 'crop'
      && !f.hombros && !f.transparenta && !soloDeporte(f) && !BLUSA_NO_DEBAJO.test(norm(p.p.nombre || '')) && !(f.tmax != null && ctx.t_ref > f.tmax + 3) && !(ofi && !hombre && f.color === 'Nude'); });
    const orden = p => (ofi && !hombre && ['Blanco', 'Negro'].includes(p._f.color) ? 2 : 0) + (['neutro', 'neutro_suave'].includes(p._f.color_clase) ? 1 : 0) + (p._f.color === fA.color ? .5 : 0);
    return { rol: 'base_interior', tipos, opcional: !(trans && ofi), virtual: pool.sort((a, b) => orden(b) - orden(a)).slice(0, 2) };
  }
  // 23/11 (Sheila, 3136: una probadora quiere «dividir su ropa en diaria y en salidas, no suele usar toda la ropa igual»; sí de las dos): «La uso para» de cada
  // prenda, p.uso = lista con 'diario', 'trabajo' y 'salir' (vacía o sin campo = Todo, como hasta ahora). Con algo marcado, la prenda solo entra en los looks de esas
  // ocasiones: diario = Diario, Deporte, Viaje y Playa; trabajo = Oficina; salir = Noche y Evento
  const USO_OC = { Diario: 'diario', Deporte: 'diario', Viaje: 'diario', Playa: 'diario', Oficina: 'trabajo', Noche: 'salir', Evento: 'salir' };
  const usoVale = (p, oc) => { const u = p && Array.isArray(p.uso) ? p.uso : null; if (!u || !u.length || !USO_OC[oc]) return true; return u.includes(USO_OC[oc]); };
  function rellenar(formula, ents, zapatos, ctx, pf, hoy, cacheP) {
    ents = ents.filter(e => usoVale(e.p, ctx.ocasion)); zapatos = zapatos.filter(e => usoVale(e.p, ctx.ocasion)); // 23/11: «La uso para»
    const dep = formula.ocasiones.includes('Deporte');
    // 15/11 (Gabriela, 2367: «en las bodas y las ceremonias, ¿por qué no pones vestido largo? Yo tengo vestido largo»): en un plan de etiqueta (cóctel, boda,
    // gala, teatro) se está bajo techo (unos 20°): su vestido arreglado vale aunque fuera haga frío, con la capa para ir y volver (el tramo de clima la pide)
    const bajoTecho = !!ctx.bajo_techo, dentro = { ...ctx, t_ref: Math.max(ctx.t_ref, 20) };
    // 16/11 (capas): la prenda de debajo va bajo un jersey o un vestido y con abrigo, así que su mínimo de temperatura no cuenta (una blusa es de 14° si va sola);
    // solo que no sea de calor (tmax)
    const paraDebajo = formula.huecos.some(h => h.rol === 'base_interior') ? ents.filter(p => p._f.cat === 'arriba' && !p._f.subtipo_real && !soloDeporte(p._f) && !(p._f.tmax != null && ctx.t_ref > p._f.tmax + 3)
      && !(p._f.tejido === 'lino' && ctx.t_ref < (p._f.tmin ?? 20) - 6)) : []; // 17/11: el lino es de verano: debajo de otras capas, sí en entretiempo, con frío no (clóset de demostración de hombre, 7°)
    const ents0 = ents;
    ents = ents.filter(p => (vaHoy(p, ctx) || (bajoTecho && p._f.cat === 'vestido' && p._f.form >= 3 && vaHoy(p, dentro))) && (dep ? aptoDeporte(p) : !soloDeporte(p._f)));
    // 18/11 (H-01): la americana que va debajo del abrigo no tiene mínimo propio, como lo de arriba con frío (Z9); solo que no sea de calor
    if (formula.huecos.some(h => h.rol === 'arriba' && h.tipos.includes('americana'))) ents = [...ents, ...ents0.filter(p => p._f.subtipo === 'americana' && !ents.includes(p) && !(p._f.tmax != null && ctx.t_ref > p._f.tmax + 3))];
    // bajo techo, también sus sandalias de tacón (sin lluvia), pero solo si no tiene un zapato de vestir cerrado que valga con el frío de hoy (16/11, Gabriela: «con frío,
    // teniendo tacones cerrados, me propone los abiertos»)
    // 14/12 (Gabriela, grupo: «la ropa que le pones para una boda en botas»; sin botas en las bodas, con frío hace falta otro zapato): bajo techo, su zapato de vestir
    // cerrado (tacón, destalonado, de cordones) vale aunque fuera haga frío, como el vestido: el abrigo es para ir y volver (V11). Antes solo entraba si no tenía otro
    // cerrado que valiera con el frío de hoy. Las sandalias de tacón, igual que antes, solo si no tiene ninguno cerrado de vestir, contando la bota o el botín de tacón
    // donde el plan los admite (V13 las deja hasta 5 °C con abrigo)
    const dentroOk = p => bajoTecho && !ctx.lluvia && p._f.form >= 4 && vaHoy(p, dentro);
    const deVestir = p => !p.muestra && !p._f.abierto && !p._f.deportiva && (p._f.form >= 3.5 || (BOTAS.includes(p._f.subtipo) && p._f.con_tacon && !p._f.suela_gruesa)) && !(ctx.sub_calzado_no || []).includes(p._f.subtipo);
    const cerrado = zapatos.some(p => deVestir(p) && (vaHoy(p, ctx) || dentroOk(p)));
    const zHoy = zapatos.filter(p => p.muestra || vaHoy(p, ctx) || (dentroOk(p) && (!p._f.abierto || !cerrado))); if (zHoy.length) zapatos = zHoy;
    if (dep) zapatos = zapatos.filter(p => p.muestra || aptoDeporte(p)); // en Deporte, solo zapatillas de deporte (unas de ante no)
    // 12/12 (Gabriela, en el panel: «le recomiendas en diario zapatillas deportivas, no puede ser, si tiene muchos zapatos, entre ellos unos sport para el diario…
    // ¿por qué… para el diario, que es merienda o cena informal?»): las de hacer deporte (correr, pista, gimnasio) solo van a Deporte y al plan al aire libre (D5);
    // y en los planes con gente (comida, merienda, cena, Noche, Oficina, Evento y la cena del viaje) tampoco las que la IA llamó deportivas sin saber si son de calle.
    // Solo si le queda otro zapato que valga hoy; si no tiene otro, se quedan
    else {
      const sb = ctx.sub_base || ctx.sub, social = ['D2', 'D3', 'D4', 'V4'].includes(sb) || ['Noche', 'Oficina', 'Evento'].includes(ctx.ocasion);
      const fuera = p => !p.muestra && p._f.deportiva && (social || (p._f.tecnica && sb !== 'D5'));
      if (zapatos.some(p => !p.muestra && !fuera(p))) zapatos = zapatos.filter(p => !fuera(p)); // otro suyo, no uno de muestra
    }
    const H = r => formula.huecos.filter(h => h.rol === r), salida = [], parejas = [];
    const [hv] = H('vestido');
    if (hv) for (const v of cands(hv, ents)) parejas.push({ vestido: v, n: AF.par * 2 * afin(v) });
    else {
      const ha = H('arriba')[0], hb = H('abajo')[0]; if (!ha || !hb) return salida;
      for (const a of cands(ha, ents)) for (const b of cands(hb, ents)) {
        if (a === b) continue;
        const k = a.id + '|' + b.id; let par = cacheP.get(k);
        if (!par) { const l = { arriba: a, abajo: b }; l.como = comoDe(null, l); const c = camposLook(l, ctx, pf, hoy), e = entorno(l, c, ctx, pf); par = { v: vetar(e, true).duros.length > 0, n: puntuar(l, c, e).total }; cacheP.set(k, par); }
        if (!par.v) parejas.push({ arriba: a, abajo: b, n: par.n + AF.par * (afin(a) + afin(b)) });
      }
    }
    // 02/12 (variedad): de cada fórmula solo se prueban las 12 parejas que más puntúan solas, así que la ropa que nunca está entre ellas no salía nunca (en algunos
    // clóset, un tercio de lo que vale para ese día). Ahora esas 12 se eligen con el cansancio de lo enseñado los 14 días anteriores (el mismo de descanso(), sin
    // el del look) y, detrás, entran además a la prueba las parejas que ella se ha hecho (propiosDe) y hasta 4 con una prenda que no ha salido en esos 14 días.
    // Solo es lo que se prueba: cada look sigue pasando por los vetos y la nota, y elegir() decide como antes
    const V = pf.vis, P2 = pf.pr, kPar = x => x.vestido ? 'V:' + x.vestido.id : x.arriba.id + '|' + x.abajo.id;
    const cansa = x => V ? (x.vestido ? cansaPrenda(V, x.vestido.id) : cansaPrenda(V, x.arriba.id) + cansaPrenda(V, x.abajo.id)) + cansaPar(V, kPar(x)) : 0;
    parejas.sort((x, y) => (y.n - cansa(y)) - (x.n - cansa(x)));
    const tope = hv ? MAXPAR * 2 : MAXPAR, aProbar = parejas.slice(0, tope);
    if (parejas.length > tope && (V || P2)) { const resto = parejas.slice(tope), suya = x => !!P2?.principales.has(kPar(x)), quieta = x => !!V && (x.vestido ? !V.prendas.has(x.vestido.id) : !V.prendas.has(x.arriba.id) || !V.prendas.has(x.abajo.id));
      aProbar.push(...resto.filter(suya), ...resto.filter(x => !suya(x) && quieta(x)).slice(0, VAR.extra)); }
    for (const par0 of aProbar) { // Moda 17/11 (Z5): con vestidos, la nota de la pareja es solo la afinidad y casi siempre vale 0; con 12 se quedaban fuera siempre los mismos (los últimos subidos)
      const par = { ...par0, formula }; delete par.n; par.como = comoDe(formula, par);
      let looks = [par], faltaHueco = null;
      for (const r of ['capa', 'base_interior', 'bano']) {
        const [hc] = r === 'base_interior' && !H(r).length ? [baseTransparencia(par, ents0, ctx, pf)] : H(r); if (!hc) continue;
        // lo de debajo: una camisa que asoma, o una prenda neutra si de verdad hace frío (una camiseta roja bajo un jersey de rayas no aporta nada)
        // y lo de encima tiene que admitirlo: con mangas, sin hombros al aire y que sea de punto, sudadera o chaleco (07/11, Gabriela: el jersey de hombros abiertos con una camisa debajo «no tiene sentido»)
        const fA = par.arriba?._f, encima = !fA || (!fA.hombros && (String(fA.subtipo).startsWith('chaleco') || !['sin_mangas', 'tirantes'].includes(fA.manga)) && (R.grupos['@punto'].includes(fA.subtipo) || ['cardigan', 'sudadera', 'chaleco_punto', 'chaleco_traje', 'americana'].includes(fA.subtipo))); // 18/11: la americana de arriba (H-01, el traje bajo el abrigo)
        // 16/11 (sí de Gabriela al punto 3; lo pidió Sheila, 2192: looks con capas): además de la camisa, una blusa lisa de manga larga (sin volantes, encaje,
        // transparencias ni mangas de volumen, que no caben bajo un jersey) y un cuello alto que no sea grueso, este solo bajo un cárdigan, un chaleco, un vestido
        // o una americana (dos jerséis o dos cuellos, no)
        const bajoOk = p => { const f = p._f; if (f.subtipo === 'camisa') return true;
          if (f.subtipo === 'blusa') return f.estampado === 'liso' && f.manga === 'larga' && !f.hombros && !BLUSA_NO_DEBAJO.test(norm(p.p.nombre || ''));
          if (f.subtipo === 'jersey_cuello_alto') return f.grosor !== 'grueso' && !(fA && ['jersey', 'jersey_cuello_alto', 'sudadera'].includes(fA.subtipo));
          return false; };
        // con mucho frío, también una prenda neutra lisa que ya valía por sí sola (como antes del 16/11), pero nada con volantes, encaje, transparencias o asimetrías
        // 17/11 (clóset de demostración de hombre): bajo un jersey de cuello alto no va nada con cuello: la camisa no asoma y los dos cuellos se pisan (F19 y CAP-06 piden que asome o un jersey de pico)
        const cuelloArriba = fA?.subtipo === 'jersey_cuello_alto';
        const debajo = p => r !== 'base_interior' || (encima && p._f.largo !== 'crop' && !(cuelloArriba && ['camisa', 'blusa', 'polo'].includes(p._f.subtipo)) && (bajoOk(p) || (ents.includes(p) && !p._f.hombros && !BLUSA_NO_DEBAJO.test(norm(p.p.nombre || ''))
          && ['T5', 'T6', 'T7'].includes(ctx.tramo.id) && ['neutro', 'neutro_suave'].includes(p._f.color_clase))));
        const cs = hc.virtual || cands(hc, r === 'base_interior' ? paraDebajo : ents).filter(p => !PIEZAS.some(k => par[k] === p) && debajo(p)).sort((a, b) => cercania(b, par, ctx) + AF.capa * afin(b) - cercania(a, par, ctx) - AF.capa * afin(a)).slice(0, r === 'bano' ? 4 : 2); // del bañador, hasta 4: decide el color
        if (!cs.length && !hc.opcional) { if (r === 'bano') { looks = []; break; } faltaHueco = { rol: r, h: hc }; continue; } // sin bañador no hay look de playa
        looks = looks.flatMap(l => cs.map(c => ({ ...l, [r]: c })).concat(hc.opcional ? [l] : []));
      }
      looks = looks.flatMap(l => { const con = capaPorClima(l, ents, ctx); if (!con.length && !l.capa && String(ctx.tramo.capa).startsWith('obligatoria')) return [{ ...l, capa_faltante: true }]; return con.concat(con.length && String(ctx.tramo.capa).startsWith('obligatoria') ? [] : [l]); });
      for (const l of looks) {
        const [hz] = H('calzado'); let cs = hz ? cands(hz, zapatos) : []; if (hz?.estricto && !cs.length) continue; // 21/12 (Moda, NI-F5-Z): un hueco de calzado «estricto» no se llena con cualquier zapato suyo
        if (!cs.length && zapatos.length && (!zapatos[0].muestra || ctx.sub)) cs = zapatos; // con zapatos subidos, siempre uno suyo (15/11: con subocasión, también el de muestra que vale para el plan)
        // el tacón que ella dijo, si hay con qué (15/11: en una boda, una gala o un cóctel también sus tacones más altos, detrás de los de su altura, para que no salga siempre el mismo zapato)
        const aguanta = cs.filter(c => pf.tacon_num == null || c._f.tacon_num - (c._f.subtipo === 'alpargatas' ? 1 : 0) <= pf.tacon_num); if (aguanta.length && !bajoTecho) cs = aguanta; // Moda 17/11 (Z4): la cuña de esparto reparte el peso y se anda como un tacón un punto más bajo
        const sube = c => bajoTecho && pf.tacon_num != null && c._f.tacon_num > pf.tacon_num ? .04 * (c._f.tacon_num - pf.tacon_num) : 0;
        cs = cs.map(c => [puntosCalzado(c, l, ctx, pf, hz) + AF.zapato * afin(c) - sube(c), c]).sort((a, b) => b[0] - a[0]).map(x => x[1]);
        const sirven = []; for (const c of cs) { if (sirven.length >= 3) break; const lz = { ...l, calzado: c }; if (!vetar(entorno(lz, camposLook(lz, ctx, pf, hoy), ctx, pf)).duros.some(v => VETA_ZAPATO.has(v.id) && !vetoSuyo(v.id, lz, pf.prV))) sirven.push(c); } // los tres mejores que el par admite (03/12: salvo un veto de estilo que ella se salta con estas prendas)
        // Moda 17/11 (propuesta Z1): con un plan con matiz, si ningún zapato suyo vale para ESTE look (p. ej. sus únicos tacones cerrados son marrones y el vestido es negro de gala), el de muestra que pide el plan, con «Lo ideal para este plan»
        if (!sirven.length && ctx.sub) for (const c of ZV_SUB) { if (pf.publico === 'masculino' && SOLO_MUJER.test(c._f.subtipo)) continue; /* 18/11: a un hombre, nunca «tacones de muestra» */ const lz = { ...l, calzado: c }; if (!(ctx.sub_calzado_no || []).includes(c._f.subtipo) && !vetar(entorno(lz, camposLook(lz, ctx, pf, hoy), ctx, pf)).duros.some(v => VETA_ZAPATO.has(v.id))) { sirven.push(c); break; } }
        cs = sirven.length ? sirven : cs.slice(0, 1);
        for (const c of cs.length ? cs : [null]) {
          const l2 = { ...l }; if (c) l2.calzado = c; if (faltaHueco) l2.hueco_faltante = faltaHueco;
          // 15/11: si la fórmula pide bolso y hay varios que valen, el que elige complemento() (de noche, el de mano antes que la bandolera), no el primero de la lista
          // 18/11 (auditoría de hombre: «abrigo, camisa, pantalón, derby y mochila» en un evento): F89 admite bolsos de día y de noche; la mochila no va de noche, en un
          // evento ni en la oficina, y la riñonera tampoco en un evento ni en la oficina
          const deDia = p => (p._f.subtipo === 'mochila' && ['Noche', 'Evento', 'Oficina'].includes(ctx.ocasion)) || (p._f.subtipo === 'rinonera' && ['Evento', 'Oficina'].includes(ctx.ocasion));
          // 10/12: en el grupo de ocasión en que ella quita el bolso (3 veces seguidas) o el cinturón (2), ya no se ponen solos; vuelven con un «+» (quitados)
          const offQ = pf.qt?.off?.[grupoOc(ctx.ocasion)] || {};
          const [hb] = H('bolso'); if (hb && c && !offQ.bolso) { const bs = cands(hb, ents).filter(p => !deDia(p)), bc = COMPL && bs.length > 1 ? complemento('bolso', { ...l2, estilos: formula.estilos || [] }, ents, ctx) : null, juego = q => (c._f.familia && q._f.familia === c._f.familia ? 2 : 0) + (q._f.color === c._f.color ? 1 : 0) - ((c._f.familia === 'negro' && q._f.familia === 'tierra') || (c._f.familia === 'tierra' && q._f.familia === 'negro') ? 2 : 0), b = bc && bs.includes(bc) ? bc : [...bs].sort((x, y) => juego(y) - juego(x))[0]; if (b) l2.bolso = b; }
          const le = () => ({ ...l2, estilos: formula.estilos || [] });
          if (COMPL && c && !l2.bolso && !offQ.bolso) { const b = complemento('bolso', le(), ents, ctx); if (b) l2.bolso = b; }
          if (COMPL && c && !l2.accesorio && pf.publico !== 'masculino' && !offQ.cinturon) { const a = complemento('cinturon', { ...le(), como: comoDe(formula, l2), silueta: pf.silueta }, ents, ctx); if (a) l2.accesorio = a; }
          // 29/11 (Gabriela, panel: «las bandanas… no me las pongas más, solamente en «Eleva tu look»… lo que son los accesorios siempre ponlos en «Eleva tu look», porque yo todos los días no uso accesorios»):
          // el pañuelo, la bandana y las joyas ya no entran solos en los looks; los propone «Eleva tu look» (at.js, elevar()), que los elige entre lo que tiene
          salida.push(l2);
        }
      }
    }
    return salida;
  }
  const claveRopa = l => ['arriba', 'base_interior', 'abajo', 'vestido', 'capa'].map(k => l[k]?.id).filter(Boolean).sort().join();
  const huella = s => { let h = 7; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return (h % 1000) / 1000; };
  /* 12/11 (Sheila, mensaje 2086: «cómo la usuaria quiere interactuar con su clóset… no repetir prenda… intentar usar toda la ropa nueva… da igual… priorizar repetir
     hasta que estén sucias para no acumular muchas cosas puestas una vez… hazlo una opción y en función de eso creas looks»): Mi estilo → Cómo usas tu ropa (pf.uso).
     Sin elegir, lo de siempre (el grupo «variedad»: lo puesto hace poco baja, lo poco estrenado sube). Variar lo aprieta; estrenar sube lo que nunca te has puesto;
     repetir quita esa variedad y sube lo que llevas esta semana (lo sucio no sale: «Sucia» lo quita del clóset); me da igual quita la variedad y deja solo el estilo */
  const USO_P = .15, ROPA_K = ['arriba', 'base_interior', 'abajo', 'vestido', 'capa'];
  function ajusteUso(l, pts, pf, hoy) {
    const m = pf.uso; if (!['variar', 'estrenar', 'repetir', 'igual'].includes(m)) return { p: 0, ayer: true };
    const variedad = (R.puntos.grupos.variedad || 0) * Math.max(-1, Math.min(1, pts.suma.variedad || 0));
    const ropa = ROPA_K.map(k => l[k]).filter(x => x?.p && !x.muestra), media = f => ropa.length ? ropa.reduce((s, x) => s + f(x.p), 0) / ropa.length : 0;
    const dias = p => { let d = null; for (const u of p.usos || []) { const k = diasDesde(u, hoy); if (k >= 0 && (d == null || k < d)) d = k; } return d; };
    if (m === 'igual') return { p: -variedad, ayer: false };
    if (m === 'repetir') return { p: -variedad + USO_P * media(p => { const d = dias(p); return d == null ? -.3 : d <= 7 ? 1 : d <= 14 ? .4 : -.1; }), ayer: false };
    if (m === 'estrenar') return { p: USO_P * media(p => !(p.usos || []).length ? 1 : p.creada && diasDesde(p.creada, hoy) <= 21 ? .6 : -.2), ayer: true };
    return { p: USO_P * media(p => { const d = dias(p); return d == null ? .6 : d <= 3 ? -1 : d <= 7 ? -.4 : d <= 14 ? .2 : .6; }), ayer: true };
  }
  /* 13/11 (Gabriela, 12/11: «la app debe aprender de primero los looks favoritos, de las piezas que cambia del outfit, y poco a poco va conociendo a la persona»):
     lo aprendido de cada persona se queda en el motor, sin pantalla («no quiero cargar más la app»). Parejas de prendas: las de un favorito suman más que las de
     «Me lo pongo»; al cambiar una prenda del look, la que pone suma con el resto y la que quita resta poco. Gustos por rasgo (color, tipo, estampado) con un peso
     que crece con los datos (datos / (datos + k)) y con tope. Solo ordena looks que ya pasan los vetos: elegir() quita antes los vetados, así que el gusto
     nunca saca algo que la estilista prohíbe. Números de Moda (AP_MODA, equipo/moda/estudio/salidas/ciencia-looks-2026-11-13.md). */
  // Pesos de Moda (13/11), ya en puntos de nota: favorito 0,25 del grupo «perfil» (×0,12 = 0,03) por pareja y como mucho 2 parejas; «Me lo pongo» y la prenda
  // que entra al cambiar, 0,10 (0,012); la que sale, −0,012 como mucho; confianza n/(n+10); rasgos solo con 10 señales o más y a la mitad del peso de una pareja;
  // con el tiempo, nada baja del 60 % (pesoTiempo); tope ±0,072. Un gusto a favor vale 0 si el look es flojo (nota < 0,12) o tiene un veto blando de −0,30 o peor.
  const AP = { fav: .03, favPares: 2, puesto: .012, cambioSi: .012, cambioNo: .012, k: 10, rasgosDesde: 10, tope: .072 };
  // 03/12 (Gabriela: «no quiero que se olvide… que cada vez aprenda más del usuario, que evolucione constantemente, no que involucione»): lo aprendido de ella
  // (cambios de prenda, looks que se hace, guarda y se prueba) ya no se apaga con el tiempo. Lo reciente cuenta algo más (hasta 1/0,6 ≈ 1,7 veces lo antiguo),
  // pero nada baja del 60 % de su peso; antes, la mitad cada 90 días. Lo que se olvida a los 14 días es solo lo que la app le ha enseñado (descanso, visDe).
  const MEMORIA = { piso: .6, mitad: 90 };
  const pesoTiempo = (d, hoy) => d && hoy ? MEMORIA.piso + (1 - MEMORIA.piso) * Math.pow(.5, Math.max(0, diasDesde(d, hoy)) / MEMORIA.mitad) : 1;
  const RASGOS = f => ['color:' + f.color, 'sub:' + f.subtipo, 'est:' + f.estampado];
  /* 10/12 (Gabriela, panel: «esto se debe implementar ya en la app; lo de aprender es algo que te vengo diciendo hace mucho tiempo», que aprenda «de los looks que
     crea, de sus favoritos y de lo que quita»; objetivo del 4/12: que nadie quite ninguna prenda de los looks que enseñamos. Estudio de Producto del 10/12,
     equipo/producto/2026-12-10-aprender-de-cada-persona.md, apartados 3.1–3.4).
     · netoCambios: de los cambios de prenda guardados (g.cam) solo se aprende el resultado. Por día, look de partida (k0 o, en los de antes, el resto ordenado) y hueco,
       del primero que quita al último que pone queda un cambio neto; si vuelve a la original, nada; las del medio son «probadas y devueltas» (solo cuentan, poco, en lo
       quitado); lo repetido el mismo día cuenta una vez y lo marcado con v:1 («Volver al look original») queda fuera. Un tercio de los cambios eran pruebas, no gusto.
     · quitados: lo que quita (con «−» o «Quitar del look»), lo que sale de un cambio (la mitad) y lo probado y devuelto (un cuarto), por prenda, grupo de ocasión
       (diario, trabajo, salir) y temperatura (±4 °C), menos lo que la acepta después en ese contexto («Me lo pongo» de g.ok o un cambio que la pone). Resta 0,10·m/(m+2)
       por prenda, dentro del gusto: pasa por las puertas de gustoTotal (en contra, sin bajar de «pasable»; nada de vetos nuevos). Bolso y cinturón dejan de ponerse
       solos en un grupo de ocasión con 3 y 2 quitas seguidas (un «+» del mismo tipo los vuelve a poner) y el bolso concreto quitado baja en complemento(). */
  const QT = { m: .10, k: 2, dt: 4, sale: .5, prob: .25, cint: 2, bolso: 3, bolsoP: .1 };
  const grupoOc = oc => USO_OC[oc] || null;
  const NETO = new WeakMap(), NETO0 = { netos: [], prob: [] };
  function netoCambios(cam, fOf) {
    if (!Array.isArray(cam) || !cam.length) return NETO0;
    const c0 = NETO.get(cam); if (c0) return c0;
    const grupos = new Map(), hueco = id => { const f = id ? fOf(id) : null; return f ? (f.cat === 'base_interior' ? 'arriba' : f.cat) : null; };
    for (const c of cam) {
      if (!c || c.v || (!c.quita && !c.pone) || c.quita === c.pone) continue;
      const h = hueco(c.quita) || hueco(c.pone) || 'x:' + (c.quita || c.pone), k = c.d + '|' + (c.k0 || [...(c.resto || [])].sort().join()) + '|' + h;
      let g = grupos.get(k); if (!g) grupos.set(k, g = []); g.push(c);
    }
    const netos = [], prob = [], visto = new Set();
    for (const g of grupos.values()) {
      const q0 = g[0].quita || null, ult = g[g.length - 1], pL = ult.pone || null;
      for (let i = 0; i < g.length - 1; i++) { const x = g[i].pone; if (x && x !== pL && x !== q0) prob.push({ id: x, d: g[i].d, oc: g[i].oc, t: g[i].t }); }
      if (q0 === pL) continue; const kk = ult.d + '|' + q0 + '>' + pL; if (visto.has(kk)) continue; visto.add(kk);
      netos.push({ ...ult, quita: q0, pone: pL, resto: (g[0].resto || []).filter(x => x !== q0 && x !== pL), oc: ult.oc ?? g[0].oc, t: ult.t ?? g[0].t, n: g.length });
    }
    const v = { netos, prob }; NETO.set(cam, v); return v;
  }
  const QTC = new WeakMap();
  function quitados(g, nc, fOf, hoy) {
    if (!g) return null; const c0 = QTC.get(nc); if (c0 && c0.ok === g.ok && c0.qa === g.qa && c0.hoy === hoy) return c0.v;
    const por = new Map(), pon = (id, gr, t, w) => { if (!id || !gr || t == null) return; let a = por.get(id); if (!a) por.set(id, a = []); a.push({ g: gr, t, w }); };
    const tipoAuto = id => { const f = id ? fOf(id) : null; return !f ? null : f.cat === 'bolso' ? 'bolso' : f.subtipo === 'cinturon' ? 'cinturon' : null; };
    const auto = {}, bq = {}, deGr = gr => auto[gr] || (auto[gr] = { bolso: 0, cinturon: 0 });
    for (const [k, n] of Object.entries(g.qa || {})) { const [id, gr, tb] = k.split('|'); if (gr && tb !== '' && tb != null) pon(id, gr, 4 * +tb, +n || 0);
      const ta = tipoAuto(id); if (ta && gr) { deGr(gr)[ta] += +n || 0; if (ta === 'bolso') (bq[gr] = bq[gr] || new Map()).set(id, (bq[gr].get(id) || 0) + (+n || 0)); } }
    for (const c of nc.netos) { const gr = grupoOc(c.oc), w = pesoTiempo(c.d, hoy);
      if (c.quita) pon(c.quita, gr, c.t, (c.pone ? QT.sale : 1) * w); if (c.pone) pon(c.pone, gr, c.t, -1);
      if (!gr) continue; const tq = c.quita && !c.pone ? tipoAuto(c.quita) : null, tp = tipoAuto(c.pone);
      if (tq) { deGr(gr)[tq]++; if (tq === 'bolso') (bq[gr] = bq[gr] || new Map()).set(c.quita, (bq[gr].get(c.quita) || 0) + 1); }
      if (tp) { deGr(gr)[tp] = 0; if (tp === 'bolso') bq[gr]?.delete(c.pone); } }
    for (const x of nc.prob) pon(x.id, grupoOc(x.oc), x.t, QT.prob * pesoTiempo(x.d, hoy));
    for (const o of Array.isArray(g.ok) ? g.ok : []) for (const id of o.ids || []) pon(id, grupoOc(o.oc), o.t, -1);
    const off = {}; for (const [gr, a] of Object.entries(auto)) off[gr] = { bolso: a.bolso >= QT.bolso, cinturon: a.cinturon >= QT.cint };
    const v = por.size || Object.keys(off).length ? { por, off, bq, memo: new Map() } : null; QTC.set(nc, { ok: g.ok, qa: g.qa, hoy, v }); return v;
  }
  const PIEZAS_Q = ['arriba', 'base_interior', 'abajo', 'vestido', 'capa', 'calzado', 'bolso', 'accesorio', 'accesorio2'];
  function quitaLook(l, qt, ctx) {
    if (!qt?.por.size) return 0; const gr = grupoOc(ctx.ocasion); if (!gr) return 0; const t = Math.round(ctx.t_aire ?? ctx.t_ref); let s = 0;
    for (const k of PIEZAS_Q) { const x = l[k]; if (!x || x.muestra) continue; const a = qt.por.get(x.id); if (!a) continue;
      const ck = x.id + '|' + gr + '|' + t; let m = qt.memo.get(ck);
      if (m == null) { m = 0; for (const e of a) if (e.g === gr && Math.abs(e.t - t) <= QT.dt) m += e.w; m = Math.max(0, m); qt.memo.set(ck, m); }
      if (m > 0) s += QT.m * m / (m + QT.k); }
    return s;
  }
  // lo aprendido de cada persona, igual en looks() y en juzgar() («Cambiar esta prenda» ordena también por lo que ella suele poner y quitar)
  function aprender(pf, o, ents, hoy, ctx0) {
    const todas = new Map((o.prendas || []).map(p => [p.id, p])), fOf = id => { const p = todas.get(id); return p ? ficha(p, pf) : null; }, g = pf.gustos || {};
    pf.nc = netoCambios(g.cam, fOf);
    pf.ap = aprendido(g, ents, hoy, pf.nc); pf.tp = tiposAprendidos(g, ents, hoy, pf.estilos, pf.probados, pf.nc); // 21/11: lo aprendido por tipo y el estilo de cada persona
    pf.pr = o._pr !== undefined ? o._pr : propiosDe(g, pf.probados, ents, hoy, pf.nc); // 02/12: lo que ella se hace y se prueba (las llamadas de dentro, lo de fuera)
    pf.prV = o._prV !== undefined ? o._prV : vetosSuyos(pf.pr, ctx0, pf, hoy); // 03/12: los vetos de estilo que ella se salta
    pf.qt = quitados(g, pf.nc, fOf, hoy);
    // 10/12: U10 (es_favorito) sin el bolso ni los accesorios (estudio, 3.3.2) se probó y se dejó fuera: en la rejugada con la ropa de Gabriela, un favorito suyo con otro
    // bolso pasaba por delante de la prenda que ella eligió (un cambio resuelto menos, con y sin cortar por fecha). Sigue como antes: el look exacto
  }
  let apCache = { g: null, n: -1, v: null };
  function aprendido(g, ents, hoy, nc) {
    if (!g || (!g.fav?.length && !Object.keys(g.si || {}).length && !g.cam?.length)) return null;
    if (apCache.g === g && apCache.n === ents.length && apCache.hoy === hoy && apCache.nc === nc && apCache.fav === g.fav) return apCache.v;
    const f = new Map(ents.map(x => [x.id, x._f])), par = {}, fav = {}, ras = {}, kp = (a, b) => [a, b].sort().join('|'); let datos = 0;
    const sumaRas = (id, w) => { const x = f.get(id); if (x) for (const r of RASGOS(x)) ras[r] = (ras[r] || 0) + w; };
    for (const k of g.fav || []) { const ids = k.split(',').filter(id => f.has(id)); for (let i = 0; i < ids.length; i++) for (let j = i + 1; j < ids.length; j++) fav[kp(ids[i], ids[j])] = 1; ids.forEach(id => sumaRas(id, 1)); datos += 2; }
    for (const [k, n0] of Object.entries(g.si || {})) { const [a, b] = k.split('|'); if (!f.has(a) || !f.has(b)) continue; par[k] = (par[k] || 0) + AP.puesto; sumaRas(a, .5); sumaRas(b, .5); datos += .5 * Math.min(2, n0); }
    const vistos = {};
    // 10/12: solo los cambios netos (netoCambios); lo quitado sin poner nada resta con cada pieza del resto, como la que sale de un cambio (−0,006, hasta −0,012)
    for (const c of nc ? nc.netos : g.cam || []) { if (!c.pone && f.has(c.quita)) { const w = pesoTiempo(c.d, hoy); for (const r of c.resto || []) { const kq = kp(c.quita, r); par[kq] = Math.max((par[kq] || 0) - AP.cambioNo * w / 2, -AP.cambioNo); } datos += w / 2; continue; }
      if (!f.has(c.pone)) continue; const w = pesoTiempo(c.d, hoy), rep = vistos[c.quita + '>' + c.pone] = (vistos[c.quita + '>' + c.pone] || 0) + 1;
      for (const r of c.resto || []) { const k = kp(c.pone, r); par[k] = Math.min((par[k] || 0) + AP.cambioSi * w * (rep > 1 ? .5 : 1), AP.cambioSi * 1.5 + AP.puesto * 2); if (c.quita) { const kq = kp(c.quita, r); par[kq] = Math.max((par[kq] || 0) - AP.cambioNo * w / 2, -AP.cambioNo); } }
      sumaRas(c.pone, w); if (c.quita) sumaRas(c.quita, -.5 * w); datos += w; }
    const m = Math.max(1, ...Object.values(ras).map(Math.abs)); for (const r in ras) ras[r] /= m;
    const v = { par, fav, ras, conf: datos / (datos + AP.k), datos }; apCache = { g, n: ents.length, hoy, nc, fav: g.fav, v }; return v;
  }
  function gustoLook(l, ap, nota0, veto) {
    const ps = PIEZAS.map(k => l[k]).filter(p => p && !p.muestra); let s = 0, nf = 0;
    for (let i = 0; i < ps.length; i++) for (let j = i + 1; j < ps.length; j++) { const k = [ps[i].id, ps[j].id].sort().join('|'); s += ap.conf * (ap.par[k] || 0); if (ap.fav[k] && nf < AP.favPares) { s += ap.conf * AP.fav; nf++; } }
    if (ap.datos >= AP.rasgosDesde) s += ap.conf * (AP.puesto / 2) * ps.reduce((a, p) => a + RASGOS(p._f).reduce((b, k) => b + (ap.ras[k] || 0), 0) / 3, 0) / (ps.length || 1) * 3;
    if (s > 0 && (nota0 < R.puntos.umbrales.pasable || veto.blandos.some(v => (v.p || 0) <= -.3))) s = 0;
    return Math.max(-AP.tope, s); // 03/12: a favor sin tope aquí; lo satura con suavidad gustoTotal (con el tope de 0,072 la mitad de los looks de las socias daban igual)
  }
  /* 21/11 (Gabriela, panel: «no sólo que las piezas combinan entre sí sino que esa persona se lo pondría… en la maleta para Cuba casi nada me lo hubiese puesto:
     vestidos muy ajustados al cuerpo con zapatillas… me gustan más los vestidos largos con tacones, con sandalias si el clima lo permite, si no, clásico, un pantalón
     con unos tenis»; «debes reforzar mucho más lo que aprende del usuario de la app, busca la forma más eficiente»). Lo de arriba aprende de parejas de prendas
     concretas y no generaliza. Esto aprende por TIPO: la pieza principal (el vestido, con su largo y si es ajustado, o la de abajo) con el calzado, y cada una sola,
     de los looks que guarda, los favoritos, «Me lo pongo», los cambios de prenda, los descartes y las parejas «no». Una sola señal clara ya se nota (cada tipo con su
     confianza, pos − neg sobre pos + neg + k) y lo que aún no ha dicho lo pone el estilo que eligió (tabla TP.prior, de Moda). Además, el estilo del look: lo cerca
     que está cada pieza de cada estilo suyo (ESTILO_RASGOS), con más peso para los estilos que de verdad lleva en sus looks y medido frente a su propio clóset.
     Como el gusto de arriba, solo ordena looks que ya pasan los vetos: lo que vale a favor es 0 si el look es flojo. Números de Moda: equipo/moda/estilo-persona-2111/. */
  // Números de Moda (21/11, equipo/moda/estilo-persona-2111/propuesta.json; criterio de Moda, sin estudio que dé pesos): estiloPersona = 0,07·P (pareja de clases
  // pieza principal × calzado) + 0,03·T (tipo suelto) + 0,03·F (formalidad por ocasión, solo resta) + el estilo de las piezas (ESTILO_RASGOS, 0,05). Cada clave,
  // media bayesiana (C·prior + Σ w·x·d) / (C + Σ w·d), con d = pesoTiempo (nunca menos del 60 %); C 2 en parejas, 4 en tipos y formalidad. Señales (w): look guardado hecho por ella 3,
  // favorito 2, «Me lo pongo» 1, cambio: la que entra 2 y la que sale 1 (repartido 60 % a la pareja, 25 % al tipo), pareja «no» 2 (1 si solo una vez), idea descartada 1;
  // y del clóset, el tipo de calzado que más tiene (≥ 25 % y ≥ 3 pares) +0,5. El prior de cada pareja sale de los estilos que eligió (media; si es negativa, como
  // mucho 0,6 del «no» más claro). El gusto total (lo de arriba más esto) va de −0,16 a +0,10: lo que no se pondría llega más lejos que el bono.
  const TP = { C:{ P: 2, T: 4, F: 4 }, peso: { P: .07, T: .03, F: .03, E: .05 }, tope: [-.16, .10],
    w: { guardado: 3, fav: 2, puesto: 1, entra: 2, sale: 1, no: 2, descarte: 1, closet: 1 }, reparto: { P: .6, T: .25 } };
  const CLASE = { vestido_largo: 'VL', vestido_noche: 'VL', vestido_midi: 'VM', vestido_camisero: 'VM', vestido_punto: 'VM', vestido_corto: 'VC',
    pantalon_vestir: 'PV', pantalon_fluido: 'PV', pantalon_lino: 'PV', pantalon_generico: 'PV', chino: 'PV', vaquero: 'VQ', jogger: 'PC', pantalon_cargo: 'PC', malla: 'PC', falda_deportiva: 'PC',
    falda_larga: 'FL', falda_midi: 'FL', falda_plisada: 'FL', falda_lapiz: 'FL', falda_mini: 'CO', falda_vaquera: 'CO', shorts: 'CO', bermudas: 'CO',
    zapatillas: 'ZA', tacones: 'TA', sandalias_tacon: 'TA', sandalias_planas: 'SP', alpargatas: 'SP', chanclas: 'SP', bailarinas: 'CE', mocasines: 'CE', zapato_cordones: 'CE', zapato_cerrado: 'CE', botines: 'BO', botas_altas: 'BO' };
  const FAMILIA = { oldmoney: 'elegante', clasico: 'elegante', minimalista: 'minimal', frances: 'minimal', casual: 'calle', urbano: 'calle', deportivo: 'calle', boho: 'romantica', romantico: 'romantica', glam: 'glam', rock: 'rock' };
  const PRIOR = { // clase de la pieza principal | clase del calzado → +1 muy suyo, +0,5 suyo, −0,5 desentona, −1 no se lo pondría (lo que no está, 0)
    elegante: { 'VL|TA': .5, 'VL|SP': .5, 'VL|ZA': -1, 'VM|TA': .5, 'VM|CE': .5, 'VM|ZA': -.5, 'VC|TA': .5, 'VC|CE': .5, 'VC|ZA': -.5, 'VA|TA': .5, 'VA|ZA': -1, 'VA|SP': -.5, 'PV|CE': 1, 'PV|TA': .5, 'VQ|CE': .5, 'FL|CE': .5, 'FL|TA': .5, 'FL|ZA': -.5, 'CO|ZA': -.5 },
    minimal: { 'VL|SP': .5, 'VL|CE': .5, 'VL|TA': .5, 'VL|ZA': -.5, 'VM|CE': .5, 'VM|SP': .5, 'VC|CE': .5, 'VC|SP': .5, 'VA|TA': .5, 'VA|SP': .5, 'VA|ZA': -.5, 'PV|CE': 1, 'PV|ZA': .5, 'PV|SP': .5, 'VQ|ZA': .5, 'VQ|CE': .5, 'FL|CE': .5, 'FL|SP': .5, 'CO|SP': .5 },
    calle: { 'VL|SP': .5, 'VM|ZA': .5, 'VM|SP': .5, 'VM|BO': .5, 'VC|ZA': .5, 'VC|SP': .5, 'VC|BO': .5, 'VA|ZA': .5, 'VA|BO': .5, 'PV|ZA': .5, 'PV|CE': .5, 'VQ|ZA': 1, 'VQ|BO': .5, 'VQ|SP': .5, 'PC|ZA': 1, 'FL|ZA': .5, 'FL|SP': .5, 'FL|BO': .5, 'CO|ZA': .5, 'CO|SP': .5 },
    romantica: { 'VL|SP': 1, 'VL|TA': .5, 'VL|BO': .5, 'VL|ZA': -.5, 'VM|SP': 1, 'VM|CE': .5, 'VM|TA': .5, 'VM|BO': .5, 'VM|ZA': -.5, 'VC|SP': .5, 'VC|CE': .5, 'VC|BO': .5, 'VC|ZA': -.5, 'VA|TA': .5, 'VA|SP': -.5, 'VA|ZA': -1, 'PV|SP': .5, 'PV|CE': .5, 'VQ|SP': .5, 'VQ|BO': .5, 'FL|SP': 1, 'FL|BO': .5, 'FL|CE': .5, 'FL|ZA': -.5, 'CO|SP': .5, 'CO|BO': .5 },
    glam: { 'VL|TA': 1, 'VL|ZA': -1, 'VL|SP': -.5, 'VL|CE': -.5, 'VM|TA': 1, 'VM|ZA': -1, 'VM|SP': -.5, 'VC|TA': 1, 'VC|ZA': -1, 'VC|SP': -.5, 'VA|TA': 1, 'VA|ZA': -1, 'VA|SP': -.5, 'VA|CE': -.5, 'PV|TA': 1, 'PV|ZA': -1, 'FL|TA': 1, 'FL|ZA': -1, 'VQ|TA': .5, 'VQ|ZA': -1, 'CO|TA': .5, 'CO|ZA': -1 },
    rock: { 'VL|BO': 1, 'VL|TA': .5, 'VM|BO': 1, 'VM|ZA': .5, 'VC|BO': 1, 'VC|ZA': .5, 'VA|BO': 1, 'VA|ZA': .5, 'VA|TA': .5, 'PV|BO': .5, 'PV|CE': .5, 'VQ|BO': 1, 'VQ|ZA': .5, 'PC|ZA': .5, 'PC|BO': .5, 'FL|BO': 1, 'CO|BO': 1, 'CO|ZA': .5 } };
  const PRIOR_PROPIO = { oldmoney: { 'VM|ZA': -1, 'VC|ZA': -1, 'PV|ZA': -.5 }, deportivo: { 'VL|TA': -.5, 'VM|TA': -.5, 'VA|TA': -.5, 'PV|TA': -.5, 'FL|TA': -.5 }, urbano: { 'VA|ZA': 1, 'VQ|BO': 1, 'PC|ZA': 1 },
    boho: { 'VL|BO': 1, 'VM|BO': 1, 'FL|BO': 1 }, romantico: { 'VM|CE': 1, 'VC|CE': 1, 'VL|TA': 1 } };
  const claseDe = x => { const f = x?._f; if (!f) return null;
    if (f.cat === 'vestido') return f.volumen === 0 || ['ajustado', 'ceñido'].includes(f.ajuste) || /ajustad|ceñid|cenid|tubo|bodycon|lapiz|sirena|entallad|canale/.test(norm(x.p?.nombre || '')) ? 'VA' : CLASE[f.subtipo] || 'VC';
    if (f.cat === 'calzado') return f.subtipo === 'sandalias_planas' && /cuña|cuna/.test(norm(x.p?.nombre || '')) ? 'TA' : CLASE[f.subtipo] || null;
    return f.cat === 'abajo' ? CLASE[f.subtipo] || null : null; };
  const clavesTipo = xs => { const pz = xs.find(x => ['vestido', 'abajo'].includes(x?._f?.cat)), zz = xs.find(x => x?._f?.cat === 'calzado'), m = claseDe(pz), z = claseDe(zz);
    return { P: m && z ? m + '|' + z : null, Tm: pz ? 'sub:' + pz._f.subtipo : null, Tz: zz ? 'sub:' + zz._f.subtipo : null }; };
  const formLook = xs => { const r = xs.filter(x => ['arriba', 'abajo', 'vestido', 'capa'].includes(x._f.cat) && x._f.form); return r.length ? r.reduce((a, x) => a + x._f.form, 0) / r.length : null; };
  const afEst = (x, e) => { const c = x._ae || (x._ae = {}); return c[e] ?? (c[e] = tope1(sumaRasgos(x._f, txtAfin(x.p || {}), ESTILO_RASGOS[e] || []) + ((x._f.estilos || []).includes(e) ? .5 : 0))); };
  function priorPar(k, estilos) {
    if (!estilos.length) return 0; const vs = estilos.map(e => PRIOR_PROPIO[e]?.[k] ?? PRIOR[FAMILIA[e]]?.[k] ?? 0), media = vs.reduce((a, b) => a + b, 0) / vs.length;
    return media < 0 ? Math.min(media, .6 * Math.min(...vs)) : media; }
  let tpCache = { g: null, n: -1, hoy: '', e: '', p: null, v: null };
  function tiposAprendidos(g, ents, hoy, estilos, probados, nc) {
    estilos = estilos || []; g = g || {}; const ek = estilos.join();
    if (tpCache.g === g && tpCache.n === ents.length && tpCache.hoy === hoy && tpCache.e === ek && tpCache.p === probados && tpCache.nc === nc && tpCache.fav === g.fav && tpCache.guar === g.guar) return tpCache.v;
    const X = new Map(ents.map(x => [x.id, x])), sw = {}, swx = {}, W = TP.w, suyos = [], form = {};
    const add = (k, w, x) => { if (!k || !w) return; sw[k] = (sw[k] || 0) + w; swx[k] = (swx[k] || 0) + w * x; };
    const dec = d => pesoTiempo(d, hoy); // 03/12: sin olvido (antes, la mitad cada 90 días)
    const look = (ids, w, x, oc) => { const xs = ids.map(i => X.get(i)).filter(Boolean); if (xs.length < 2 || !w) return; const c = clavesTipo(xs); add(c.P, w, x); add(c.Tm, w, x); add(c.Tz, w, x);
      if (x > 0) { suyos.push(xs); const fl = formLook(xs); if (oc && fl != null) { const q = form[oc] = form[oc] || { w: 0, s: 0 }; q.w += w; q.s += w * fl; } } };
    // 10/12 (estudio de Producto, 3.3): un favorito guardado cuenta una vez, como favorito (2, con la fecha y la ocasión de su look guardado), por debajo de un look
    // hecho por ella (3); antes contaba dos veces (como favorito y como look guardado, 5). El bucle de g.fav queda para los favoritos que no están guardados
    const favS = new Set((g.fav || []).map(k => String(k).split(',').sort().join())), enGuar = new Set();
    for (const c of g.guar || []) { const ids = String(c.k || '').split(','), ks = [...ids].sort().join(); enGuar.add(ks); look(ids, (c.a ? 0 : (favS.has(ks) && !c.m ? W.fav : W.guardado) * dec(c.d)) + W.puesto * Math.min(3, c.u || 0), 1, c.o); }
    for (const k of g.fav || []) if (!enGuar.has(String(k).split(',').sort().join())) look(String(k).split(','), W.fav, 1);
    for (const x of probados || []) look(x.ids || [], W.puesto * dec(x.d), 1); // 02/12: lo que se prueba con «Verlo puesto», como un «Me lo pongo»
    for (const k of g.fuera || []) { const xs = k.split(',').map(i => X.get(i)).filter(Boolean); if (xs.length < 2) continue; const c = clavesTipo(xs); add(c.P, W.descarte, -1); add(c.Tm, W.descarte / 2, -1); add(c.Tz, W.descarte / 2, -1); }
    for (const [k, n] of Object.entries(g.si || {})) { const xs = k.split('|').map(i => X.get(i)); if (xs.some(x => !x)) continue; add(clavesTipo(xs).P, W.puesto * Math.min(2, n), 1); }
    for (const [k, n] of Object.entries(g.no || {})) { const xs = k.split('|').map(i => X.get(i)); if (xs.some(x => !x)) continue; add(clavesTipo(xs).P, n >= 2 ? W.no : W.no / 2, -1); }
    const rep = {};
    for (const c of nc ? nc.netos : g.cam || []) { const pone = X.get(c.pone), quita = X.get(c.quita), resto = (c.resto || []).map(i => X.get(i)).filter(Boolean);
      // 10/12: la formalidad de lo que queda tras el cambio, en su ocasión (antes solo la de los looks guardados); y lo quitado, en contra en su tipo (W.sale/2)
      if (c.oc && (pone || quita)) { const fl = formLook(pone ? [pone, ...resto] : resto); if (fl != null) { const q = form[c.oc] = form[c.oc] || { w: 0, s: 0 }, w = W.puesto * dec(c.d); q.w += w; q.s += w * fl; } }
      if (!pone) { if (quita) add('sub:' + quita._f.subtipo, W.sale / 2 * dec(c.d), -1); continue; }
      const r = rep[c.quita + '>' + c.pone] = (rep[c.quita + '>' + c.pone] || 0) + 1, d = dec(c.d) * (r > 1 ? .5 : 1), P = TP.reparto.P, T = TP.reparto.T;
      const conResto = x => x ? clavesTipo([x, ...resto.filter(y => y._f.cat !== x._f.cat && !(['vestido', 'abajo'].includes(y._f.cat) && ['vestido', 'abajo'].includes(x._f.cat)))]) : {};
      const cp = conResto(pone), cq = quita && quita._f.cat === pone._f.cat ? conResto(quita) : {}, pz = pone._f.cat === 'calzado';
      add(cp.P, W.entra * P * d, 1); add(pz ? cp.Tz : cp.Tm, W.entra * T * d, 1); add(cq.P, W.sale * P * d, -1); add(pz ? cq.Tz : cq.Tm, W.sale * T * d, -1); }
    // del clóset, sin preguntar: el tipo de calzado que más tiene
    const zs = ents.filter(x => x._f.cat === 'calzado' && !x._f.deportiva), cz = {}; zs.forEach(x => { cz[x._f.subtipo] = (cz[x._f.subtipo] || 0) + 1; });
    for (const [st, n] of Object.entries(cz)) if (n >= 3 && n >= zs.length * .25) add('sub:' + st, W.closet, .5);
    const ropa = ents.filter(x => ['arriba', 'abajo', 'vestido', 'capa'].includes(x._f.cat) && x._f.form), formBase = ropa.length ? ropa.reduce((a, x) => a + x._f.form, 0) / ropa.length : null;
    // el estilo que de verdad lleva: cuánto se parecen sus looks a cada estilo que eligió (sin looks suyos, todos igual); la base es su clóset entero
    let pi = null, base = 0; const ee = estilos.filter(e => ESTILO_RASGOS[e]);
    if (ee.length) { const A = ee.map(e => suyos.length ? suyos.reduce((s, xs) => s + xs.reduce((a, x) => a + afEst(x, e), 0) / xs.length, 0) / suyos.length : 0), mx = Math.max(...A), ex = A.map(a => Math.exp(3 * (a - mx))), se = ex.reduce((a, b) => a + b, 0);
      pi = Object.fromEntries(ee.map((e, i) => [e, ex[i] / se])); const r = ents.filter(x => ['arriba', 'abajo', 'vestido', 'calzado', 'capa'].includes(x._f.cat));
      base = r.length ? r.reduce((s, x) => s + ee.reduce((a, e) => a + pi[e] * afEst(x, e), 0), 0) / r.length : 0; }
    const v = { sw, swx, form, formBase, estilos, pi, base }; tpCache = { g, n: ents.length, hoy, e: ek, p: probados, nc, fav: g.fav, guar: g.guar, v }; return v;
  }
  // 21/11: el arreglo que pide el plan, el del matiz si lo hay y, si no, el de la ocasión (Oficina desde 2,75, como O40; Noche desde 3; Evento desde 3,5; Diario y lo demás,
  // sin suelo, para que lo deportivo de quien lo lleva no cuente como flojo). Lo que cada persona suele llevar cuenta dentro de ese margen: con la ropa de diario que guarda,
  // la comida formal y la oficina no se vuelven de diario (libro de fallos, A5 y B3). Un look por debajo (flojo) solo sale si no hay ni la mitad de la lista sin él (elegir)
  const rangoForm = ctx => ctx.sub_form_min != null ? [ctx.sub_form_min, ctx.sub_form_max]
    : (o => [o?.form_media_min ?? (ctx.ocasion === 'Oficina' ? 2.75 : 0), o?.form_media?.[1] ?? 5])(R.ocasiones?.[ctx.ocasion]);
  const flojoPlan = (l, c, ctx, lim) => (c.form_media ?? 3) < lim[0] - 1e-9 || (ctx.sub_form_duro_min != null && PIEZAS.some(k => l[k] && !l[k].muestra && l[k]._f && (l[k]._f.form ?? 3) < ctx.sub_form_duro_min));
  function personal(l, tp, nota0, veto, oc, lim = [0, 5]) {
    const xs = PIEZAS.map(k => l[k]).filter(p => p && !p.muestra && p._f); if (!xs.length) return { P: 0, T: 0, F: 0, E: 0, total: 0 };
    const c = clavesTipo(xs), pref = (k, C, pr) => k ? (C * pr + (tp.swx[k] || 0)) / (C + (tp.sw[k] || 0)) : 0;
    const P = c.P ? pref(c.P, TP.C.P, priorPar(c.P, tp.estilos)) : 0, T = ((c.Tm ? pref(c.Tm, TP.C.T, 0) : 0) + (c.Tz ? pref(c.Tz, TP.C.T, 0) : 0)) / 2;
    let F = 0; const q = tp.form[oc], fl = formLook(xs); if (fl != null && (q || tp.formBase != null)) { const fp = Math.max(lim[0], Math.min(lim[1], ((q?.s || 0) + TP.C.F * (tp.formBase ?? fl)) / ((q?.w || 0) + TP.C.F))); F = -Math.min(1, Math.abs(fl - fp) / 2); }
    let E = 0; if (tp.pi) { const r = Object.entries(tp.pi).reduce((s, [e, w]) => s + w * xs.reduce((a, x) => a + afEst(x, e), 0) / xs.length, 0); E = Math.max(-1, Math.min(1, (r - tp.base) * 3)); }
    return { P, T, F, E, total: TP.peso.P * P + TP.peso.T * T + TP.peso.F * F + TP.peso.E * E };
  }
  // el gusto total (pareja exacta + lo de cada persona), con las puertas de Moda: a favor, entero desde «bueno», a medias entre «pasable» y «bueno» y nada por debajo
  // o con un veto blando de −0,30 o peor; en contra, sin puerta, pero sin bajar de «pasable» a un look que ya lo era
  function gustoTotal(gusto, per, nota0, veto, flojo) {
    let s = gusto + (per?.total || 0); const U = R.puntos.umbrales;
    // un look por debajo del arreglo que pide el plan ni sube por lo que le gusta ni pasa por delante de uno del plan que le gusta menos: la mitad del tope en contra
    if (flojo && per) return Math.max(TP.tope[0], Math.min(s, 0) + TP.tope[0] / 2);
    if (s > 0) s *= nota0 < U.pasable || veto.blandos.some(v => (v.p || 0) <= -.3) ? 0 : nota0 < U.bueno ? .5 : 1;
    // 03/12 (segunda vuelta: «quita la saturación del gusto aprendido… que distinga, con un escalado»): a favor ya no es un tope plano de +0,10 (lo alcanzaban más de la
    // mitad de los candidatos de las dos socias, y entonces daba igual lo que le gustara) sino una curva que nunca llega a +0,10, s/√(1+(s/0,10)²): con poco gusto es
    // como antes (cada señal pesa lo mismo que decía Moda) y, con mucho, sigue distinguiendo. Con lo que miden sus clóset (mediana 0,13–0,16, p90 0,19–0,24 sin tope),
    // la mediana queda en unas 0,08, el 10 % de arriba en 0,09 y lo máximo en 0,097: lo que más le gusta sigue delante. En contra, como antes (hasta −0,16)
    s = s > 0 ? s / Math.sqrt(1 + (s / TP.tope[1]) ** 2) : Math.max(TP.tope[0], s); if (s < 0 && nota0 >= U.pasable) s = Math.max(s, U.pasable - nota0);
    return s;
  }
  /* 13/11 (Moda, ciencia-looks, punto b: «la variedad solo desempata»): una prenda que lleva tiempo sin salir sube un poco (7–13 días +0,01, 14–27 +0,02, 28 o más,
     o 14 días en el clóset sin estrenar, +0,03; a la mitad con 5–9 usos y nada con 10 o más; +0,01 si otra prenda también lleva 14 días; tope +0,04), solo en looks
     buenos (nota ≥ 0,30) y sin prendas fuera de rango. Y lo que se repite en los 10 últimos días puestos baja (arriba, abajo y vestido: 3 → −0,01, 4 → −0,02,
     5 o más → −0,04; calzado, capa y bolso: 4 → −0,01 … 7 o más → −0,04), solo si hay otra pieza de ese hueco para elegir. Neto, de −0,06 a +0,04. */
  const ROT_ROPA = [0, 0, 0, -.01, -.02, -.04], ROT_COMPL = [0, 0, 0, 0, -.01, -.02, -.03, -.04];
  function variedadModa(l, c, pf, hoy, nota0) {
    const ult = pf.ult10, alt = pf.alt || {}; let bono = 0, otro = 0, rot = 0;
    for (const k of ['arriba', 'abajo', 'vestido', 'capa']) { const x = l[k]; if (!x?.p || x.muestra) continue; const us = x.p.usos || [];
      let d = null; for (const u of us) { const q = diasDesde(u, hoy); if (q >= 0 && (d == null || q < d)) d = q; }
      const nuevo = d == null && (!x.p.creada || diasDesde(x.p.creada, hoy) >= 14), b = (nuevo || d >= 28 ? .03 : d >= 14 ? .02 : d >= 7 ? .01 : 0) * (us.length >= 10 ? 0 : us.length >= 5 ? .5 : 1);
      if (b > bono) { if (bono >= .02) otro = 1; bono = b; } else if (b >= .02) otro = 1; }
    bono = nota0 >= .3 && !c.prendas_fuera_de_rango ? Math.min(.04, bono + (otro ? .01 : 0)) : 0;
    if (ult?.size) for (const k of PIEZAS) { const x = l[k]; if (!x?.p || x.muestra) continue; const n = (x.p.usos || []).filter(u => ult.has(u)).length, compl = ['calzado', 'capa', 'bolso'].includes(k);
      if ((alt[x._f.cat] || 0) < 2) continue; rot += (compl ? ROT_COMPL : ROT_ROPA)[Math.min(n, compl ? 7 : 5)]; }
    return Math.max(-.06, Math.min(.04, bono + Math.max(-.06, rot)));
  }
  /* 14/11 (Gabriela, 2293: «Diario, salen siempre las mismas combinaciones, no veo cosas diferentes»): la app recuerda los looks que enseñó los 3 días anteriores
     (perfil.vistos, lo apunta at.js) y los deja descansar: enseñado ayer −0,10, hace 2 días −0,07, hace 3 −0,04 (un favorito, la mitad); y cada prenda de
     arriba, de abajo o capa que salió en esos días baja 0,008 por vez, hasta −0,04; el calzado, 0,004 por vez hasta −0,02, y el bolso descansa en complemento()
     (si salió en todos los looks, otro que también va con el look le toma el relevo). Lo de hoy no cuenta, para que la lista del día no cambie al abrirla otra vez.
     No es azar: solo cambia el orden entre looks que ya pasan los vetos, y un look bueno con descanso sigue por encima de uno flojo. */
  /* 02/12 (Gabriela: «recomienda pasado un tiempo lo mismo, varía muy poco, y se ha detectado en varios perfiles»; medido con herramientas/pruebas/medir-variedad-28d.mjs,
     informe en equipo/producto/2026-12-02-variedad-motor.md): con la memoria de 3 días el primer look de Hoy volvía cada 4 días (de 4 a 10 looks distintos en primer
     puesto en 28 días) y del día 5 en adelante salía otra vez casi todo lo de los días 1 a 4. Ahora la memoria es de 14 días y se va olvidando (la mitad cada 4 días):
     el look enseñado ayer −0,12, hace 5 días −0,06, hace 10 −0,025 (un 25 % más por cada otro día que salió, hasta el 50 %; un favorito, la mitad); cada prenda de
     arriba, de abajo o vestido cansa 0,006 por vez que salió (con el olvido), hasta −0,025 por prenda (la capa, la mitad: el abrigo se repite a diario) y −0,05 entre
     todas; la misma pareja de arriba y abajo (o el mismo vestido) con otra capa o con otro zapato también cansa, 0,02 por vez hasta −0,04; el calzado, como antes (0,004 por vez en los 3 días de antes, hasta −0,02).
     Entre todo, como mucho −0,15 (VAR.margen): un look que está más de 0,15 por debajo del mejor nunca le pasa por delante por variedad, así que solo se elige entre los
     que de verdad están cerca en calidad, y los vetos, los umbrales y lo flojo siguen mandando (elegir). Lo de hoy no cuenta, para que la lista no cambie al abrirla otra vez */
  const VAR = { dias: 14, media: 4, look: .12, repe: .25, prenda: .008, prendaMax: .05, prendas: .08, par: .04, parMax: .1, primero: 2, zapato: .004, zapatoMax: .02, margen: .18, tope: .3, enNota: .16, duro: 3, extra: 4 };
  const olvidoVis = d => Math.pow(.5, (d - 1) / VAR.media);
  const topsDe = l => ['arriba', 'base_interior', 'vestido'].map(k => l[k]).filter(p => p && !p.muestra).map(p => p.id); // las prendas de arriba que se ven (con la de debajo) o el vestido
  const parDe = l => l.vestido && !l.vestido.muestra ? 'V:' + l.vestido.id : l.arriba && l.abajo && !l.arriba.muestra && !l.abajo.muestra ? l.arriba.id + '|' + l.abajo.id : null;
  // lo enseñado (perfil.vistos) de los 14 días anteriores a hoy: looks (a qué distancia y cuántos días), prendas, parejas y complementos, con el olvido
  function visDe(vistos, hoy, ents) {
    const cat = new Map(ents.map(x => [x.id, x._f.cat])); let v = null;
    for (const x of vistos || []) { const d = diasDesde(x.d, hoy); if (!(d >= 1 && d <= VAR.dias)) continue; const w = olvidoVis(d);
      v = v || { looks: new Map(), prendas: new Map(), compl: new Map(), pares: new Map(), primeros: new Map(), primTop: new Map(), primCapa: new Map() };
      if (x.k?.[0]) v.primeros.set(x.k[0], [...(v.primeros.get(x.k[0]) || []), d]); // 03/12: el primero de cada día (el de Hoy), para la regla del primer puesto de elegir()
      if (x.k?.[0]) { const ids = x.k[0].split(','), t = x.p?.t || ids.filter(i => ['arriba', 'vestido'].includes(cat.get(i))), c = x.p ? x.p.c : ids.find(i => cat.get(i) === 'capa'); // 03/12 (tercera vuelta): sus piezas que se ven
        for (const id of t) v.primTop.set(id, [...(v.primTop.get(id) || []), d]); if (c) v.primCapa.set(c, [...(v.primCapa.get(c) || []), d]); }
      (x.k || []).forEach((k, i) => { const y = v.looks.get(k), wp = i ? 1 : VAR.primero; v.looks.set(k, { d: Math.min(y?.d ?? 99, d), n: (y?.n || 0) + wp }); // el primero del día (el que se ve en Hoy) cuenta doble
        const ids = k.split(','), ve = ids.find(i => cat.get(i) === 'vestido'), ab = ids.find(i => cat.get(i) === 'abajo');
        for (const id of ids) v.prendas.set(id, (v.prendas.get(id) || 0) + w);
        for (const p of ve ? ['V:' + ve] : ab ? ids.filter(i => cat.get(i) === 'arriba').map(a => a + '|' + ab) : []) v.pares.set(p, (v.pares.get(p) || 0) + w * wp); });
      for (const id of x.c || []) v.compl.set(id, (v.compl.get(id) || 0) + 1); } // los complementos solo se guardan 3 días: cuentan por vez, como antes (bolso y accesorios en complemento())
    return v;
  }
  const cansaPrenda = (v, id) => v ? Math.min(VAR.prendaMax, VAR.prenda * (v.prendas.get(id) || 0)) : 0;
  const cansaPar = (v, k) => v && k ? Math.min(VAR.parMax, VAR.par * (v.pares.get(k) || 0)) : 0;
  function descanso(l, pf, fav) {
    const v = pf.vis; if (!v) return 0;
    const y = v.looks.get(claveRopa(l)), s = y ? VAR.look * olvidoVis(y.d) * (1 + VAR.repe * Math.min(2, y.n - 1)) : 0; let pz = 0; // y.n: días que salió (el primero de Hoy, doble)
    for (const k of ['arriba', 'vestido', 'abajo', 'capa']) { const x = l[k]; if (x && !x.muestra) pz += (k === 'capa' ? .5 : 1) * cansaPrenda(v, x.id); }
    const z = l.calzado && !l.calzado.muestra ? Math.min(VAR.zapatoMax, VAR.zapato * (v.compl.get(l.calzado.id) || 0)) : 0;
    return Math.min(VAR.tope, (fav ? s / 2 : s) + Math.min(VAR.prendas, pz) + cansaPar(v, parDe(l)) + z);
  }
  /* Lo que la app apunta de lo enseñado (antes en at.js, apuntarVistos, que guardaba 4 días): hoy y los 14 días de antes. Hoy, como mucho 30 looks (los 8 primeros, que son
     los de Hoy, siempre) y 60 complementos; de hace más de 3 días solo los 12 primeros looks y sin complementos, para que el perfil no pese (unos 6 KB más que antes) */
  function recortarVistos(vs, hoy) {
    return (vs || []).filter(x => x.d <= hoy && diasDesde(x.d, hoy) <= VAR.dias).slice(-(VAR.dias + 1)).map(x => { const d = diasDesde(x.d, hoy);
      const r = d > VAR.duro ? { d: x.d, k: (x.k || []).slice(0, 12), c: [] } : { d: x.d, k: (x.k || []).length > 30 ? [...x.k.slice(0, 8), ...x.k.slice(-22)] : x.k || [], c: (x.c || []).slice(-60) };
      if (x.p) r.p = x.p; return r; }); // 03/12: p, las prendas que se ven del primero del día (arriba y capa), para la rotación por pieza de elegir()
  }
  function apuntarVistos(pf, ls, hoy) {
    if (!pf || !ls?.length) return false;
    const v = recortarVistos(pf.vistos, hoy); let h = v.find(x => x.d === hoy), nuevo = false; if (!h) { h = { d: hoy, k: [], c: [] }; v.push(h); }
    if (!h.k.length && !h.p) { const l = ls[0]; h.p = { t: topsDe(l), c: l.capa && !l.capa.muestra ? l.capa.id : '' }; } // el primero de hoy: sus prendas de arriba (o el vestido) y su capa
    for (const l of ls) { const k = claveRopa(l); if (!k || h.k.includes(k)) continue; h.k.push(k); nuevo = true; for (const x of [l.calzado, l.bolso, l.accesorio, l.accesorio2, l.joya]) if (x && !x.muestra) h.c.push(x.id); } // 18/11: también los complementos, para que descansen (Moda, A4)
    if (!nuevo) return false; pf.vistos = recortarVistos(v, hoy); return true;
  }
  /* 02/12 (Gabriela: «cada vez más estoy usando la app para probarme cosas mías más que ponerme los looks que me recomienda»): lo que ella se hace a mano («Crear un look»,
     un look recreado de una foto o una propuesta a la que cambia prendas), los cambios de prenda en Hoy y lo que se prueba con «Verlo puesto» son la señal más clara de su
     gusto, y hasta ahora pesaban como cualquier «Me lo pongo» (y «Verlo puesto», nada). Cada pareja de piezas (ropa y calzado) de lo suyo suma aparte de lo aprendido:
     hecho a mano 3, cambio de prenda 1,5, «Verlo puesto» 1 (con pesoTiempo, nunca menos del 60 %); 0,012 por punto y pareja, como mucho 2 puntos por pareja y +0,06 por look. Con las
     puertas de Moda: nada si el look es flojo, por debajo de «pasable» o con un veto blando de −0,30 o peor, y a la mitad entre «pasable» y «bueno». Sus parejas de
     arriba y abajo (o su vestido) entran además siempre a la prueba en rellenar(), aunque no estén entre las 12 que más puntúan solas */
  // 03/12, segunda vuelta (Dirección, por Gabriela: «lo que ella se pone y se hace tiene que salir… que salgan looks NUEVOS parecidos a los suyos, no solo copias»):
  // además de las parejas exactas, cada look se compara con lo que ella se ha hecho (parecidoSuyo: misma prenda, mismo tipo y color, misma familia de prenda, por hueco:
  // arriba, abajo o vestido, capa y calzado, y la misma estructura) y, si se parece, suma (parec, hasta +0,06) y lo aprendido de ella compensa la mitad de lo que el motor
  // le quita en color, perfil y proporción frente a un look bien puntuado (ref 0,30; comp, hasta +0,06), porque son combinaciones que ella elige una y otra vez.
  // Entre todo, como mucho +0,14, con las mismas puertas de Moda (nada si es flojo, por debajo de «pasable» o con un veto blando de −0,30 o peor; la mitad por debajo de «bueno»)
  // 11/12 (Gabriela, panel: «tiene que aprender de los looks que yo creo y digo me lo pongo, o lo añado a favoritos… lo que más quiero es que aprenda y que me
  // recomiende cosas interesantes, porque es que no lo está haciendo»). Con su ropa, en 7 días de Hoy, lo suyo pasaba del 23 % al 39 % de la lista en Diario, pero el
  // primero que ve no cambiaba (3 días de 7 con lo aprendido, 4 sin él) y en Noche no se notaba nada (herramientas/pruebas/medir-variedad-28d.mjs con SIN_APRENDER=1).
  // Lo parecido a lo suyo pasa de +0,06 a +0,10 y el total de lo suyo, de +0,14 a +0,20, con las mismas puertas de Moda; y el primero de Hoy es uno suyo o parecido
  // (suyo ≥ PR.p1) cuando lo hay en la banda de calidad y cumple las mismas normas de variedad (ver elegir())
  const PR = { mano: 3, puesto: 2, cambio: 1.5, probado: 1, calz: .10, calzN: 6, calzRef: .4, calzMin: -.04, calzMax: .05, par: .012, parMax: 2, tope: .20, parTope: .06, cats: ['arriba', 'abajo', 'vestido', 'capa'],
    wc: { mano: 1, puesto: .9, cambio: .85, probado: .7 }, desde: .45, hasta: .85, parec: .10, comp: .5, compTope: .06, ref: .30, max: 90, vetoP: -.12, p1: .05 };
  const HUECO_P = { arriba: .3, abajo: .3, vestido: .6, capa: .2, calzado: .2 };
  let prCache = { g: null, p: null, n: -1, hoy: '', v: null };
  function propiosDe(g, probados, ents, hoy, nc) {
    g = g || {}; if (prCache.g === g && prCache.p === probados && prCache.n === ents.length && prCache.hoy === hoy && prCache.nc === nc && prCache.guar === g.guar) return prCache.v;
    const X = new Map(ents.map(x => [x.id, x])), pares = new Map(), principales = new Set(), cons = [], calz = new Map(); let n = 0;
    const add = (ids, w, d, tipo, oc) => { const todas = [...new Set(ids)].map(i => X.get(i)).filter(Boolean), xs = todas.filter(x => PR.cats.includes(x._f.cat)); if (xs.length < 2) return; n++;
      // 20/12 (Gabriela, panel: «para diario, una cosa sencilla, me recomienda unas botas… es la experiencia y el trabajo de conocer al usuario»): el tipo de calzado
      // que lleva en lo suyo, por ocasión (Diario, Oficina, Noche, Evento); lo creado a mano, lo que se pone y lo que cambia (no lo solo probado)
      { const z = todas.find(x => x._f.cat === 'calzado'), og0 = ['Diario', 'Oficina', 'Noche', 'Evento'].includes(oc) ? oc : null; if (z && og0 && tipo !== 'probado') { const q = calz.get(og0) || { n: 0, por: new Map() }; q.n++; q.por.set(z._f.subtipo, (q.por.get(z._f.subtipo) || 0) + 1); calz.set(og0, q); } }
      const olv = pesoTiempo(d, hoy), ww = w * olv; // 03/12: sin olvido (antes, la mitad cada 90 días)
      for (let i = 0; i < xs.length; i++) for (let j = i + 1; j < xs.length; j++) { const k = [xs[i].id, xs[j].id].sort().join('|'); pares.set(k, (pares.get(k) || 0) + ww); }
      const ve = xs.find(x => x._f.cat === 'vestido'), ab = xs.find(x => x._f.cat === 'abajo');
      if (ve) principales.add('V:' + ve.id); else if (ab) for (const a of xs.filter(x => x._f.cat === 'arriba')) principales.add(a.id + '|' + ab.id);
      // para parecidoSuyo: lo suyo por huecos (dos de arriba: las dos cuentan en el hueco de arriba)
      const h = { arriba: todas.filter(x => x._f.cat === 'arriba'), abajo: ab || null, vestido: ve || null, capa: todas.find(x => x._f.cat === 'capa') || null, calzado: todas.find(x => x._f.cat === 'calzado') || null };
      cons.push({ h, w: PR.wc[tipo] * olv, est: estDe(h), ids: todas, og: grupoOc(oc) }); }; // 10/12: con su grupo de ocasión (aún sin usar: ver parecidoSuyo)
    // 20/12 (Gabriela, panel: «tenéis que aprender sobre todo de los conjuntos que uno crea… o los que modifico, y al final es lo que me pongo»): lo que se pone
    // («Me lo pongo», c.u) cuenta como suyo aunque el look lo propusiera la app; lo creado a mano sigue pesando más
    for (const c of g.guar || []) if (c.m || c.u) add(String(c.k || '').split(','), c.m ? PR.mano : PR.puesto, c.d, c.m ? 'mano' : 'puesto', c.o);
    // 10/12: los cambios netos (netoCambios); lo que queda tras quitar una prenda también es suyo
    for (const c of nc ? nc.netos : g.cam || []) if (c.pone || c.quita) add([...(c.resto || []), ...(c.pone ? [c.pone] : [])], PR.cambio, c.d, 'cambio', c.oc);
    for (const x of probados || []) add(x.ids || [], PR.probado, x.d, 'probado');
    cons.sort((a, b) => b.w - a.w); cons.length = Math.min(cons.length, PR.max);
    const v = n ? { pares, principales, n, cons, calz, memo: new Map(), memoL: new Map() } : null; prCache = { g, p: probados, n: ents.length, hoy, nc, guar: g.guar, v }; return v;
  }
  const estDe = h => [h.capa && 'capa', h.arriba?.length && 'arriba', h.abajo && 'abajo', h.vestido && 'vestido'].filter(Boolean).join('+');
  const igualPieza = (a, b) => { if (!a || !b) return 0; if (a.id === b.id) return 1; const fa = a._f, fb = b._f, col = fa.color && fa.color === fb.color;
    return fa.subtipo === fb.subtipo ? (col ? .8 : .5) : famDe(fa.subtipo) === famDe(fb.subtipo) ? (col ? .55 : .3) : col ? .15 : 0; };
  // de 0 a 1: lo que se parece el look a lo más parecido que ella se ha hecho (por el peso de lo suyo: a mano 1, cambio 0,85, «Verlo puesto» 0,7, con el olvido)
  // 10/12: la ocasión de cada plantilla (estudio de Producto, 3.4.1: ×1 si coincide, ×0,5 si no, ×0,8 sin ocasión) se probó y se dejó fuera: en la simulación de 28 días
  // bajaba lo suyo en las listas (−4 %) y la rejugada aún no enseña ninguna mejora. Las plantillas llevan su grupo de ocasión (og) para cuando haya datos
  function parecidoSuyo(l, pr) {
    if (!pr?.cons?.length) return 0;
    const kl = ['arriba', 'base_interior', 'abajo', 'vestido', 'capa', 'calzado'].map(k => l[k] && !l[k].muestra ? l[k].id : '').join(','); // lo mismo con otro bolso no se vuelve a calcular
    if (pr.memoL.has(kl)) return pr.memoL.get(kl); if (pr.memoL.size > 20000) pr.memoL.clear();
    const ig = (a, b) => { if (!a || !b) return 0; const k = a.id + '>' + b.id; let x = pr.memo.get(k); if (x == null) { x = igualPieza(a, b); pr.memo.set(k, x); } return x; };
    const hl = { arriba: ['arriba', 'base_interior'].map(k => l[k]).filter(p => p && !p.muestra), abajo: l.abajo && !l.abajo.muestra ? l.abajo : null, vestido: l.vestido && !l.vestido.muestra ? l.vestido : null,
      capa: l.capa && !l.capa.muestra ? l.capa : null, calzado: l.calzado && !l.calzado.muestra ? l.calzado : null }, est = estDe(hl); let best = 0;
    for (const c of pr.cons) { if (c.w <= best) break; let s = 0, w = 0; // van de más a menos peso: ya no puede salir uno más parecido
      for (const k of ['arriba', 'abajo', 'vestido', 'capa', 'calzado']) { const ch = c.h[k]; if (!ch || (Array.isArray(ch) && !ch.length)) continue; w += HUECO_P[k];
        s += HUECO_P[k] * (k === 'arriba' ? Math.max(0, ...ch.map(a => Math.max(0, ...hl.arriba.map(b => ig(a, b))))) : ig(ch, hl[k])); }
      const v = w ? s / w * (c.est === est ? 1 : .85) * c.w : 0; if (v > best) best = v; }
    pr.memoL.set(kl, best); return best;
  }
  function calzSuyo(l, pr, oc) { const z = l.calzado, q = z && !z.muestra ? pr?.calz?.get(oc) : null; return q && q.n >= PR.calzN ? Math.max(PR.calzMin, Math.min(PR.calzMax, PR.calz * ((q.por.get(z._f.subtipo) || 0) / q.n - PR.calzRef))) : 0; }
  function propioLook(l, pr, nota0, veto, flojo, pts, oc) {
    if (!pr || flojo || veto.duros.some(v => !FRIO_CAPA.has(v.id))) return 0; const U = R.puntos.umbrales; if (nota0 < U.pasable || veto.blandos.some(v => (v.p || 0) <= -.3)) return 0;
    const ps = PIEZAS.map(k => l[k]).filter(p => p && !p.muestra && PR.cats.includes(p._f.cat)); let s = 0;
    for (let i = 0; i < ps.length; i++) for (let j = i + 1; j < ps.length; j++) s += PR.par * Math.min(PR.parMax, pr.pares.get([ps[i].id, ps[j].id].sort().join('|')) || 0) * (ps[i]._f.cat === 'capa' || ps[j]._f.cat === 'capa' ? .5 : 1);
    const par = parecidoSuyo(l, pr), f = Math.max(0, Math.min(1, (par - PR.desde) / (PR.hasta - PR.desde)));
    let comp = 0; if (f && pts) { const G = R.puntos.grupos, g3 = ['color', 'perfil', 'proporcion'].reduce((a, k) => a + (G[k] || 0) * Math.max(-1, Math.min(1, pts.suma[k] || 0)), 0); comp = Math.min(PR.compTope, PR.comp * f * Math.max(0, PR.ref - g3)); }
    // el calzado que lleva en lo suyo en esta ocasión (con 6 looks suyos o más): de −0,04 a +0,05, fuera de las puertas de «bueno» para que también ordene lo pasable
    return Math.min(PR.tope, Math.min(PR.parTope, s) + PR.parec * f + comp) * (nota0 < U.bueno ? .5 : 1) + calzSuyo(l, pr, oc);
  }
  /* 03/12 (Dirección, por Gabriela; anotado para Moda): un veto de estilo que ella se salta en lo suyo se suaviza solo para ella y solo con
     esas prendas o ese par de tipos: pasa a veto blando de −0,12. Con las mismas prendas basta un look suyo (es literalmente lo suyo); con otras prendas del mismo par de tipos, dos. Solo los de estilo que dependen del look entero (V17 bajo acampanado sin altura, V18 bota alta con pantalón
     ancho, V46 dos piezas protagonistas en la oficina); los de clima, ocasión, seguridad, lo que ella pidió evitar y lo que descarta la pareja sola no se tocan nunca */
  const SUAVIZABLES = { V17: ['abajo', 'calzado'], V18: ['abajo', 'calzado'], V46: ['arriba', 'abajo', 'capa'] };
  function vetosSuyos(pr, ctx, pf, hoy) {
    if (!pr?.cons?.length) return null; const kc = ctx.ocasion + '|' + (ctx.sub || ''); pr.vetos = pr.vetos || {}; if (kc in pr.vetos) return pr.vetos[kc]; const por = {};
    for (const c of pr.cons) { const l = { arriba: c.h.arriba[0], base_interior: c.h.arriba[1], abajo: c.h.abajo, vestido: c.h.vestido, capa: c.h.capa, calzado: c.h.calzado };
      for (const k in l) if (!l[k]) delete l[k]; if (!l.arriba && !l.vestido) continue;
      const v = vetar(entorno(l, camposLook(l, ctx, pf, hoy), ctx, pf));
      for (const d of v.duros) { const cats = SUAVIZABLES[d.id]; if (!cats || !cats.every(k => l[k])) continue; const q = por[d.id] = por[d.id] || { n: 0, ids: [], subs: new Map() };
        q.n++; q.ids.push(cats.map(k => l[k].id).join('|')); const sk = cats.map(k => l[k]._f.subtipo).join('|'); q.subs.set(sk, (q.subs.get(sk) || 0) + 1); } }
    return (pr.vetos[kc] = Object.keys(por).length ? por : null);
  }
  const vetoSuyo = (id, l, prV) => { const q = prV?.[id]; if (!q) return false; const cats = SUAVIZABLES[id]; if (!cats.every(k => l[k] && !l[k].muestra)) return false;
    return q.ids.includes(cats.map(k => l[k].id).join('|')) || (q.subs.get(cats.map(k => l[k]._f.subtipo).join('|')) || 0) >= 2; };
  /* 16/11 (Gabriela: «un solo vestido para todos los diferentes tipos de eventos, teniendo yo más»): qué vestido pide cada plan, con el protocolo de invitada
     habitual en España (convención de estilismo; Moda lo contrasta con fuentes en su estudio): cóctel, corto o midi y liso; boda de día, corto o midi, con color
     o estampado de fiesta, nunca blanco y mejor no negro; boda de noche y gala, largo y liso; ceremonia o funeral, hombros cubiertos y colores sobrios;
     graduación o fiesta de día, corto o midi; restaurante elegante y teatro, mejor corto o midi que de gala. Puntos de nota (la de un look va de 0 a 1) */
  const ETIQ = {
    E1: { corto: .1, midi: .1, largo: -.14, diario: -.25, fiesta: -.04, liso: .04, blanco: -.04 },
    E2: { corto: .08, midi: .1, largo: -.04, diario: -.2, fiesta: .04, blanco: -.6, negro: -.12 },
    E3: { largo: .14, midi: .02, corto: -.1, diario: -.3, fiesta: -.08, liso: .05, blanco: -.6 },
    E4: { largo: .16, midi: -.04, corto: -.14, diario: -.3, fiesta: -.1, liso: .06 },
    E5: { midi: .04, diario: -.05, fiesta: -.04, hombros: -.15, vivo: -.1 },
    E6: { corto: .06, midi: .08, largo: -.04, diario: -.04, fiesta: .04 },
    N2: { corto: .05, midi: .06, largo: -.02, diario: -.12, liso: .03 },
    N4: { corto: .05, midi: .06, largo: -.02, diario: -.12, liso: .03 },
    // 17/11 (Moda, maleta-viaje C2): Nochevieja, vestido de cualquier largo con una ventaja mínima del largo y el midi; la cena elegante del viaje, como el restaurante elegante
    E7: { largo: .08, midi: .08, corto: .06, diario: -.3, fiesta: .06 },
    V4: { corto: .05, midi: .06, largo: -.02, diario: -.12, liso: .03 }
  };
  function etiqueta(l, ctx) {
    const v = l.vestido, E = ctx.sub && ETIQ[ctx.sub_base || ctx.sub]; if (!v || v.muestra || !E) return 0;
    const f = v._f, lg = f.subtipo === 'vestido_largo' ? 'largo' : f.subtipo === 'vestido_midi' ? 'midi' : 'corto', col = norm(f.color);
    let s = (E[lg] || 0) + (E[f.dibujo || 'liso'] || 0);
    if (/^(blanc|crudo|marfil)/.test(f.base || '') || ['blanco', 'crudo', 'marfil'].includes(col)) s += E.blanco || 0;
    else if (f.base === 'negr' || col === 'negro') s += E.negro || 0;
    if (f.hombros || ['tirantes', 'sin_mangas'].includes(f.manga)) s += E.hombros || 0;
    if (['vivo', 'acento'].includes(f.color_clase)) s += E.vivo || 0;
    return s;
  }
  const CORB_SUB = new Set(['O1', 'N2', 'N4', 'V4']), CORB_NO = /jersey|cardigan|chaleco_punto|polo|camiseta|sudadera/;
  const corbataVale = (l, ctx) => { const st = ['capa', 'arriba', 'base_interior'].map(k => l[k]).filter(Boolean).map(p => p._f.subtipo || '');
    return (ctx.ocasion === 'Evento' || CORB_SUB.has(ctx.sub_base || ctx.sub)) && st.includes('camisa') && st.includes('americana') && !st.some(x => CORB_NO.test(x)); };
  function evaluar(l, ctx, pf, hoy) {
    const c = camposLook(l, ctx, pf, hoy), e = entorno(l, c, ctx, pf), veto = vetar(e), pts = puntuar(l, c, e), uso = ajusteUso(l, pts, pf, hoy);
    if (ctx.h_americana && !l.vestido && ![l.capa, l.arriba].some(p => p && !p.muestra && p._f.subtipo === 'americana')) veto.duros = [...veto.duros, { id: 'H01', porque: 'a un cóctel, una boda, una gala o una ceremonia, con americana' }];
    // 19/11 (Gabriela, con la ropa de un hombre: «añade solo las corbatas cuando sea el look, no con un jersey y cosas así raras»; «a los looks diarios no se anda con corbata»):
    // la corbata, solo con camisa y americana, sin jersey, polo ni camiseta, y en un evento, una reunión importante, un restaurante elegante, el teatro o la cena elegante del viaje
    if (['accesorio', 'accesorio2'].some(k => l[k]?._f.subtipo === 'corbata') && !corbataVale(l, ctx)) veto.duros = [...veto.duros, { id: 'VC01', porque: 'la corbata, solo con camisa y americana y en un plan que la pide' }];
    // 03/12: el veto de estilo que ella se salta a menudo con estas prendas o este par de tipos, para ella es blando (vetosSuyos)
    if (pf.prV && veto.duros.length) { const sv = veto.duros.filter(v => vetoSuyo(v.id, l, pf.prV));
      if (sv.length) { veto.duros = veto.duros.filter(v => !sv.includes(v)); veto.blandos = [...veto.blandos, ...sv.map(v => ({ ...v, duro: false, p: PR.vetoP, suave: true }))]; veto.p += PR.vetoP * sv.length; } }
    // un look puesto ayer no es la primera idea: el peso del grupo «variedad» solo no lo baja lo bastante
    const ayer = uso.ayer && (c.dias_desde_ultimo_uso === 1 || c.dias_desde_ultimo_uso === 0) ? (c.es_favorito ? .05 : .15) : 0;
    const nota0 = pts.total + veto.p / 2, gusto = (pf.ap ? gustoLook(l, pf.ap, nota0, veto) : 0) - (pf.qt ? quitaLook(l, pf.qt, ctx) : 0) /* 10/12: lo que ella quita en este contexto */, lim = rangoForm(ctx), flojo = flojoPlan(l, c, ctx, lim), per = pf.tp ? personal(l, pf.tp, nota0, veto, ctx.ocasion, lim) : null, gt = gustoTotal(gusto, per, nota0, veto, flojo), vm = pf.uso ? 0 : variedadModa(l, c, pf, hoy, nota0); // con «Cómo usas tu ropa» elegido, manda ajusteUso
    // 02/12: en la nota, el descanso hasta −0,16 como antes (la leen también «Con una prenda», «Inspírate en…», En pareja…); lo que pasa de ahí (cansa) solo lo usa elegir()
    const descT = descanso(l, pf, c.es_favorito), desc = Math.min(VAR.enNota, descT), suyo = pf.pr ? propioLook(l, pf.pr, nota0, veto, flojo, pts, ctx.ocasion) : 0; // y lo que ella se hace y se prueba
    return { ...l, ctx, campos: c, veto, pts, gusto, personal: per, gustoT: gt, nota0, flojo, variedad: vm, descanso: desc, cansa: descT - desc, suyo, cz: pf.pr ? calzSuyo(l, pf.pr, ctx.ocasion) : 0, etiqueta: etiqueta(l, ctx), nota: pts.total + uso.p + gt + suyo + vm + veto.p / 2 - ayer - desc + etiqueta(l, ctx) + huella(hoy + claveRopa(l)) * .04 + AF.nota * (PIEZAS.reduce((s, k) => s + afin(l[k]), 0) / Math.max(1, PIEZAS.filter(k => l[k]).length)), casi: !!((l.hueco_faltante || (l.capa_faltante && ['T4', 'T5', 'T6', 'T7'].includes(ctx.tramo.id))) && veto.duros.every(v => FRIO_CAPA.has(v.id))) }; // Moda 17/11 (Z3): un «casi» solo se salta los vetos que arregla el abrigo que falta; antes se los saltaba todos (en un evento a 2 °C salía el plumífero con zapatillas de deporte)
  }
  // 02/12: la calidad de un look sin el descanso de lo enseñado (lo que decide si es «bueno») y, cuando hay algo enseñado los días de antes, la banda de calidad:
  // solo los looks que no son flojos, son «buenos» por sí mismos (nota0, sin gusto ni variedad, si hay alguno así) y están a menos de VAR.margen del mejor de esos
  // pueden adelantarse a otros por el descanso; los de fuera van siempre detrás y no entran en las dos primeras vueltas. Así la variedad solo elige entre looks que
  // de verdad están cerca en calidad y nunca sube uno flojo o pasable por encima de uno bueno (antes el descanso tenía un tope por look y, con todo lo bueno en el
  // tope, volvían siempre los mismos). Fuera de la banda, lo flojo al final. Sin nada enseñado, todo cuenta como dentro y el orden es el de siempre
  const calidad = l => l.nota + (l.descanso || 0);
  function elegir(cs, n, excluir) {
    const ok0 = cs.filter(l => !l.veto.duros.length && !l.casi && !excluir.has(claveLook(l))), conBanda = !!VIS, U0 = R.puntos.umbrales;
    const base = ok0.filter(l => !l.flojo), hayBuenos = base.some(l => l.nota0 >= U0.bueno), cand = l => !l.flojo && (!hayBuenos || l.nota0 >= U0.bueno);
    const qMax = ok0.filter(cand).reduce((m, l) => Math.max(m, calidad(l)), -Infinity), enBanda = l => !conBanda || (cand(l) && calidad(l) >= qMax - VAR.margen);
    const clave = l => (l.orden ?? l.nota) - (l.cansa || 0), ok = ok0.sort((a, b) => (enBanda(b) - enBanda(a)) || (conBanda && (!!a.flojo - !!b.flojo)) || (clave(b) - clave(a))), sel = [], usoA = new Map(), usoB = new Map(), usoF = new Map(), usoZ = new Map(), usoC = new Map(), vistos = new Set(), gemelos = new Set();
    // 17/11 (Gabriela, 2618: «¿por qué en todas las ocasiones salen con la misma ropa?»): primero una vuelta con looks buenos en la que ninguna prenda de ropa sale en más de
    // 3 de 8 looks y ningún zapato en más de la mitad (si hay otro bueno), sin lo enseñado los 3 días anteriores (VAR.duro; lo de 4 a 14 días, solo con el descanso); después, como antes, para llenar la lista.
    // Lo repetido, si hace falta, queda al final
    const bueno = R.puntos.umbrales.bueno, usoR = new Map(), rMax = Math.max(2, Math.ceil(n * 3 / 8)), ropaDe = l => ['arriba', 'base_interior', 'abajo', 'vestido', 'capa'].map(k => l[k]).filter(p => p && !p.muestra).map(p => p.id);
    const distintos = k => new Set(ok.filter(l => calidad(l) >= bueno && l[k] && !l[k].muestra).map(l => l[k].id)).size, zMax = distintos('calzado') > 1 ? Math.max(3, Math.ceil(n / 2)) : n, boMax = distintos('bolso') > 1 ? rMax : n, usoBo = new Map();
    // 15/11 (Gabriela, 2367): una fórmula da como mucho 2 looks; en una boda de noche o una gala, la del vestido largo da hasta 2 de cada 3 (Moda: «la mujer, vestido largo»)
    // 16/11: en la playa casi todo sale de una sola fórmula (vestido playero sobre el bañador), así que ahí no hay tope por fórmula
    // 20/12 (Gabriela, panel: «en restaurante elegante, todo vestidos, y algunos cortos»): en un plan de Noche con menos de 12 °C, los vestidos son como mucho la mitad
    // de la lista y solo uno corto, si hay otra cosa buena (pantalón o falda); en la última vuelta, la de llenar, ya no hay tope
    const vFrio = l => !!l.vestido && l.ctx?.ocasion === 'Noche' && l.ctx.t_ref < 12, vMax = Math.max(2, Math.ceil(n / 2)); let nVest = 0, nCorto = 0;
    const fMax = l => l.ctx?.ocasion === 'Playa' ? n : l.vestido && (l.ctx?.sub_vestido_si || []).includes(l.vestido._f.subtipo) ? Math.max(2, Math.ceil(n * 2 / 3)) : 2;
    // tres pasadas: 1) todo distinto; 2) se puede repetir zapato, chaqueta o la de abajo, pero no la prenda de arriba ni el vestido (15/11, Gabriela, 2367: «tienes que ser
    // más variada»; la gala repetía el vestido beige teniendo seis largos); 3) si aún faltan, también la de arriba
    // 02/12: con la banda, las dos vueltas con topes van primero solo con los looks de la banda y después con todos (como antes), y luego las de llenar; así lo bueno que
    // no salió los días de antes entra antes que repetir lo de ayer. Sin nada enseñado (sin banda), las vueltas 1–2 y 3–4 son iguales y queda como siempre
    const VUELTAS = conBanda ? [[1, 1, 1], [2, 1, 1], [1, 1, 0], [2, 1, 0], [1, 0, 0], [2, 0, 0], [3, 0, 0]] : [[1, 1, 0], [2, 1, 0], [1, 0, 0], [2, 0, 0], [3, 0, 0]];
    for (const [fase, ct, soloBanda] of VUELTAS) for (const l of ok) { // la vuelta con topes, solo con las fases 1 y 2 (la 3, que repite la de arriba, gastaba los cupos de abajo y de fórmula)
      const conTope = !!ct, tope = fase < 3 ? 1 : 2, estricto = fase === 1;
      if (sel.length >= n) break; if (l.nota < R.puntos.umbrales.mostrar_minimo && sel.length) continue; // (con la banda el orden ya no va siempre de más a menos nota: se salta en vez de cortar)
      if (l.flojo && sel.length >= Math.ceil(n / 2)) continue; // 21/11: por debajo del arreglo del plan, solo para completar media lista (rangoForm)
      if (conTope && ((soloBanda && !enBanda(l)) || calidad(l) < bueno || (VIS?.looks.get(claveRopa(l))?.d ?? 99) <= VAR.duro || ropaDe(l).some(id => (usoR.get(id) || 0) >= rMax) || (l.calzado && (usoZ.get(l.calzado.id) || 0) >= zMax) || (l.bolso && (usoBo.get(l.bolso.id) || 0) >= boMax))) continue;
      if (fase < 3 && vFrio(l) && (nVest >= vMax || (l.vestido._f.subtipo === 'vestido_corto' && nCorto >= 1))) continue;
      const a = (l.arriba || l.vestido).id, b = l.abajo?.id, k = claveRopa(l), fA = (l.arriba || l.vestido)._f, fB = l.abajo?._f, gem = [fB?.color, fB?.corte, fA.color, fA.estampado, fA.manga].join('|');
      if (estricto && gemelos.has(gem)) continue; // una de abajo y una de arriba que se ven casi iguales: solo si no hay otra cosa
      if (vistos.has(k) || (usoA.get(a) || 0) >= tope || (b && estricto && (usoB.get(b) || 0) >= 2) || (b && (usoB.get(b) || 0) >= Math.max(3, Math.ceil(n / 2))) || (usoF.get(l.formula.id) || 0) >= fMax(l) * (fase === 3 ? 2 : 1) /* 20/12 (Gabriela: «solo me da dos opciones»): con frío a veces solo vale una fórmula; en la vuelta de llenar da hasta el doble, con otra prenda de arriba */ || (estricto && l.calzado && (usoZ.get(l.calzado.id) || 0) >= Math.max(2, Math.ceil(n / 3))) || (estricto && l.capa && (usoC.get(l.capa.id) || 0) >= Math.max(2, Math.ceil(n / 3)))) continue; // ningún zapato ni ninguna chaqueta en más de un tercio, si hay otro (la capa, 14/11)
      vistos.add(k); gemelos.add(gem); sel.push(l); if (vFrio(l)) { nVest++; if (l.vestido._f.subtipo === 'vestido_corto') nCorto++; } for (const id of ropaDe(l)) usoR.set(id, (usoR.get(id) || 0) + 1); if (l.bolso) usoBo.set(l.bolso.id, (usoBo.get(l.bolso.id) || 0) + 1); usoA.set(a, (usoA.get(a) || 0) + 1); if (b) usoB.set(b, (usoB.get(b) || 0) + 1); usoF.set(l.formula.id, (usoF.get(l.formula.id) || 0) + 1); if (l.calzado) usoZ.set(l.calzado.id, (usoZ.get(l.calzado.id) || 0) + 1); if (l.capa) usoC.set(l.capa.id, (usoC.get(l.capa.id) || 0) + 1);
    }
    // 02/12: el primero (el que se ve en Hoy) siempre de la banda si hay alguno: si todo lo de la banda salió los 3 días de antes, antes uno de ellos que uno pasable nuevo.
    // 03/12 (segunda vuelta: en Noche, en invierno, el mismo look 14 noches seguidas): y nunca el primero de ayer ni uno que ya fue primero 2 veces en los 6 días de antes,
    // si hay otro válido que no sea flojo: primero de la banda; si no, uno «pasable» digno (nota0 de 0,21 o más) y, si tampoco, uno pasable. Un pasable digno antes que repetir
    // (y tampoco uno que se puso en los 3 días de antes: Hoy lo quita, proponer() de at.js, y entonces se vería el segundo, que puede ser el de ayer)
    const puesto3 = l => { const ps = ['arriba', 'base_interior', 'abajo', 'vestido', 'capa', 'calzado'].map(k => l[k]).filter(p => p && !p.muestra); return ps.length > 1 && HOY3.some(d => ps.every(p => (p.p?.usos || []).includes(d))); };
    if (conBanda && sel.length) { const pr = VIS?.primeros, libre = l => { const ds = pr?.get(claveRopa(l)) || []; return !ds.includes(1) && ds.filter(d => d <= 6).length < 2 && !puesto3(l); };
      const vale0 = l => !l.flojo && l.nota0 >= R.puntos.umbrales.pasable, digno = l => l.nota0 >= (R.puntos.umbrales.pasable + R.puntos.umbrales.bueno) / 2;
      const noAyer = l => !(pr?.get(claveRopa(l)) || []).includes(1) && !puesto3(l); // si ya no queda ninguno libre en la semana, al menos que no sea el de ayer
      // 03/12, tercera vuelta (Dirección: «el primer look sigue llevando casi siempre la misma prenda de arriba… cambiar solo el vaquero o las zapatillas no se percibe como un
      // look distinto»): dentro de la banda, la prenda de arriba (o el vestido) del primero no repite el primero de ayer y sale como mucho 2 de cada 7 días, y la capa como mucho
      // 3 de cada 7, si hay otro de la banda que lo cumpla. Si no lo hay (la noche con su ropa), manda la calidad, como antes
      const P1 = VIS, dsP = (m, id) => m?.get(id) || [];
      const topOk = l => topsDe(l).every(id => { const ds = dsP(P1?.primTop, id); return !ds.includes(1) && ds.filter(d => d <= 6).length < 2; });
      const capaOk = l => !l.capa || l.capa.muestra || dsP(P1?.primCapa, l.capa.id).filter(d => d <= 6).length < 3;
      const suyoP1 = l => (l.suyo || 0) >= PR.p1; // 11/12: primero, lo suyo o parecido (solo con lo aprendido de ella; sin datos, suyo es 0 y no cambia nada)
      const prefs = [l => enBanda(l) && libre(l) && topOk(l) && capaOk(l) && suyoP1(l) && l.cz > 0, l => enBanda(l) && libre(l) && topOk(l) && capaOk(l) && suyoP1(l) && !(l.cz < 0), l => enBanda(l) && libre(l) && topOk(l) && capaOk(l) && suyoP1(l), l => enBanda(l) && libre(l) && topOk(l) && capaOk(l), l => enBanda(l) && libre(l) && topOk(l), l => enBanda(l) && libre(l), l => vale0(l) && digno(l) && libre(l), l => vale0(l) && libre(l), l => enBanda(l) && noAyer(l), l => vale0(l) && noAyer(l), l => vale0(l) && !(pr?.get(claveRopa(l)) || []).includes(1), enBanda];
      const rango = l => prefs.findIndex(f => f(l)), r0 = rango(sel[0]);
      for (let k = 0; k < prefs.length && (r0 < 0 || k < r0); k++) { const i = sel.findIndex(prefs[k]); if (i > 0) { sel.unshift(...sel.splice(i, 1)); break; }
        const m = ok.find(l => prefs[k](l) && !sel.some(x => claveRopa(x) === claveRopa(l))); if (m) { sel.unshift(m); const t = (m.arriba || m.vestido)?.id, j = sel.map(x => (x.arriba || x.vestido)?.id).lastIndexOf(t); // (por su calidad: el descanso o lo puesto ayer no lo dejan fuera aquí)
          if (j > 0 && sel.filter(x => (x.arriba || x.vestido)?.id === t).length > 2) sel.splice(j, 1); else if (sel.length > n) sel.pop(); break; } } } // 03/12: y la misma prenda de arriba, como mucho en 2 de la lista
    // sin dos seguidos con la misma prenda de arriba
    const out = [], resto = [...sel];
    while (resto.length) { const pre = out[out.length - 1], i = resto.findIndex(l => !pre || (l.arriba || l.vestido).id !== (pre.arriba || pre.vestido).id); out.push(...resto.splice(i < 0 ? 0 : i, 1)); }
    return out;
  }
  // en qué ocasiones cabe una prenda (para el filtro del clóset): una fórmula de esa ocasión la admite en un hueco y la prenda no baja del nivel de la ocasión
  const ocasionesDe = p => ocasionesDe0(p).filter(o => usoVale(p, o)); // 23/11: «La uso para»
  const ocasionesDe0 = p => { const f0 = ficha(p, {}), e = [{ id: p.id, p, _f: f0 }];
    if (f0.cat === 'bolso') return [...(grupo('@bolso_dia').includes(f0.subtipo) ? ['Diario', 'Oficina', 'Viaje'] : []), ...(grupo('@bolso_noche').includes(f0.subtipo) ? ['Noche', 'Evento'] : [])]; // 06/11: complementos
    if (f0.subtipo === 'cinturon') return ['Diario', 'Oficina', 'Noche', 'Evento'];
    return [...new Set(F.formulas.filter(f => !f.solo_publico && (!soloDeporte(f0) || f.ocasiones.includes('Deporte')) && f.huecos.some(h => cands(h, e).length)).flatMap(f => f.ocasiones))].filter(o => o !== 'Playa' && !(f0.form < (R.ocasiones[o]?.form_media_min ?? 0) - .5)); };
  const claveLook = l => PIEZAS.map(k => l[k]).filter(p => p && !p.muestra).map(p => p.id).sort().join();

  /* ---------- 6. fórmulas posibles, qué falta y la llamada de la app ---------- */
  const OC_TODOS = ctx => ctx.hora >= 19 ? ['Noche', 'Diario', 'Viaje', 'Oficina'] : ['Diario', 'Viaje', 'Oficina'];
  function formulasPosibles(ctx, pf, plan, margen = 1) {
    const ocs = ctx.sub_ocs || (plan === 'Todos' ? OC_TODOS(ctx) : [plan]); // 15/11: una subocasión también mira fórmulas de la ocasión vecina (la cena con amigos, las de noche)
    const tf = f => ctx.bajo_techo && f.huecos.some(h => h.rol === 'vestido') ? Math.max(ctx.t_ref, 20) : ctx.t_ref; // 15/11: bajo techo (boda, gala), las fórmulas de vestido también con frío fuera
    return F.formulas.filter(f => f.ocasiones.some(o => ocs.includes(o)) && tf(f) >= f.tmin - margen && ctx.t_ref <= f.tmax + margen && (!ctx.lluvia || f.lluvia) && (!f.requiere_estilo || pf.estilos.some(e => f.requiere_estilo.includes(e))) && !(pf.publico === 'masculino' && f.publico === 'femenino') && !(f.solo_publico && f.solo_publico !== pf.publico)); // 15/12 (cambio 16): «solo_publico», solo para ese perfil (H-05 y H-06, solo con ropa de hombre: ningún look de mujer cambia)
  }
  const NOMBRES = { chaqueta_tecnica: 'chaqueta técnica', mocasines: 'mocasines', botines: 'botines', zapatillas: 'zapatillas', sandalias_planas: 'sandalias planas', sandalias_tacon: 'sandalias de tacón', bailarinas: 'bailarinas', tacones: 'tacones', zapato_cordones: 'zapatos de cordones', botas_altas: 'botas altas', botas_agua: 'botas de agua', botas_montana: 'botas de montaña', alpargatas: 'alpargatas', abrigo_lana: 'abrigo de lana', plumifero: 'plumífero', pantalon_vestir: 'pantalón de vestir', pantalon_fluido: 'pantalón fluido', pantalon_lino: 'pantalón de lino', cardigan: 'cárdigan', jersey_cuello_alto: 'jersey de cuello alto', vestido_midi: 'vestido midi', falda_midi: 'falda midi', mono: 'mono (enterizo)' }; // 15/11: «el mono, ¿qué es?» (Gabriela, 2368)
  const nombreTipo = x => { const id = String(x).replace(/[\^$]/g, ''); return String(NOMBRES[id] || R.inferencia.subtipos.find(s => s.id === id)?.palabras?.[0] || id.replace(/_/g, ' ')).replace(/[\^$\\]/g, ''); }; // 14/11: sin «mono$» (las palabras del lector son patrones)
  const SOLO_MUJER = /^(falda|vestido|blusa|body$|top|malla$|mono$|kimono$|bailarinas$|sandalias_tacon$|tacones$|clutch$|bolso_mano$)/;
  function faltas(ctx, plan, ents, zapatosPropios, pf, todosZ) { // 14/12: todosZ, todo su calzado (para «ya lo tiene»); zapatosPropios, sin las botas que el plan no admite
    const ps = formulasPosibles(ctx, pf, plan, 1), cuenta = {};
    // 15/11 (Gabriela, 2372: «puse Diario, merienda o café, y me ponen unos tacones y cosas que me recomiendas para un cóctel o una oficina»): lo que falta es de ese plan.
    // Fuera los tipos que se salen de su nivel de arreglo (el del plan concreto o el de la ocasión, con medio punto de margen) y los zapatos o tacones que el plan descarta
    const oc = R.ocasiones[plan], rango = ctx.sub ? [ctx.sub_form_min, ctx.sub_form_max] : oc?.form_media ? [oc.form_media[0] - .25, oc.form_media[1] + .25] : null;
    const delPlan = t => { const id = String(t).replace(/[\^$]/g, ''), d = R.inferencia.subtipos.find(s => s.id === id)?.def || {};
      return !(rango && d.form != null && (d.form < rango[0] - .5 || d.form > rango[1] + .5)) && !(ctx.sub_calzado_no || []).includes(id) && !(d.tacon && (ctx.sub_tacon_no || []).includes(d.tacon))
        && !(id === 'zapato_cordones' && plan === 'Evento' && pf.publico !== 'masculino'); }; // a una mujer, para un cóctel, una boda o una gala, no se le aconsejan zapatos de cordones (Moda: son los del traje de hombre)
    for (const f of ps) {
      const sin = f.huecos.filter(h => !h.opcional && !cands(h, h.rol === 'calzado' ? zapatosPropios : ents).length);
      if (sin.length !== 1) continue;
      const h = sin[0], abrigo = h.rol === 'capa' && tiposDe(h).some(t => R.grupos['@abrigo_frio'].includes(t)), g = abrigo ? 'abrigo' : h.rol === 'base_interior' ? 'arriba' : h.rol;
      const tiene = new Set((h.rol === 'calzado' ? todosZ || zapatosPropios : ents).map(p => p._f.subtipo)); // 17/11 (Gabriela: «me recomienda jersey, si yo tengo un montón de jersey»): si ya tiene ese tipo y solo le falla el ajuste o el color, no le falta
      const ts = (pf.publico === 'masculino' ? tiposDe(h).filter(t => !SOLO_MUJER.test(t)) : tiposDe(h)).filter(delPlan).filter(t => !tiene.has(String(t).replace(/[\^$]/g, ''))); if (!ts.length) continue; // 14/11: con ropa de hombre no se le dice que le falta una falda ni una malla
      const c = cuenta[g] = cuenta[g] || { n: 0, tipos: {}, todos: new Set() }; c.n++; const t0 = g === 'calzado' && pf.publico !== 'masculino' && (plan === 'Evento' || (ctx.sub_calzado_si || []).includes('tacones')) && ts.includes('tacones') ? 'tacones' : ts[0]; c.tipos[t0] = (c.tipos[t0] || 0) + 1; for (const t of ts) c.todos.add(t); // 15/11: a una mujer, para un evento, tacones antes que zapatos de cordones
    }
    // Moda 17/11 (propuesta Z2): con frío no basta con tener «una capa»: tiene que abrigar lo que pide el tramo (de T5 abajo, un abrigo de frío) y poder ir a ese plan
    // (el plumífero no va a la oficina, a la noche ni a un evento: V43). Con solo un plumífero, para la oficina le falta un abrigo de lana, no un pantalón
    const arreglado = ['Oficina', 'Noche', 'Evento'].includes(plan), abriga = p => p._f.cat === 'capa' && p._f.subtipo !== 'chaleco_traje' && (plan === 'Deporte' || ctx.tramo.id === 'T4' || (R.grupos['@abrigo_frio'].includes(p._f.subtipo) && !(arreglado && p._f.subtipo === 'plumifero')));
    if (String(ctx.tramo.capa).startsWith('obligatoria') && !ents.some(abriga)) {
      const t0 = ctx.tramo.id === 'T4' ? 'gabardina' : ctx.tramo.id === 'T5' || arreglado ? 'abrigo_lana' : 'plumifero', g = ctx.tramo.id === 'T4' ? 'capa' : 'abrigo', c = cuenta[g] = cuenta[g] || { n: 0, tipos: {} };
      c.n += 50; c.tipos[t0] = (c.tipos[t0] || 0) + 50;
    }
    // Moda 17/11 (Z8): con vestidos sin mangas y un plan bajo techo de 12–20 °C, si ninguna capa suya vale para ese plan, le falta una estola o un chal de fiesta
    if (ZC_SUB.length && ctx.sub && ctx.bajo_techo && ctx.t_ref >= 12 && ctx.t_ref < 20 && ents.some(p => p._f.cat === 'vestido' && ['sin_mangas', 'tirantes'].includes(p._f.manga) && p._f.form >= (ctx.sub_form_min ?? 0) - .5) && !ents.some(p => p._f.cat === 'capa' && capaDeVestir(p, ctx))) {
      const c = cuenta.capa = cuenta.capa || { n: 0, tipos: {} }; c.n += 20; c.tipos.estola = (c.tipos.estola || 0) + 20; }
    const orden = R.faltas.prioridad;
    if (!Object.keys(cuenta).length && !cands({ tipos: ['@pantalon', '@falda'] }, ents.filter(p => p._f.tmax >= ctx.t_ref && p._f.tmin <= ctx.t_ref)).length) { const c = cuenta.abajo = { n: 1, tipos: {} }; c.tipos[ctx.sub_abajo_si?.[0] || (plan === 'Deporte' ? 'malla' : ctx.t_ref >= 24 ? 'pantalon_lino' : 'pantalon_vestir')] = 1; } // 15/11: para el gimnasio, mallas // sin ninguna prenda de abajo para este tiempo
    return Object.entries(cuenta).sort((a, b) => b[1].n - a[1].n || orden.indexOf(a[0]) - orden.indexOf(b[0])).slice(0, 3).map(([g, c]) => {
      const pref = g === 'calzado' && !c.tipos.tacones && (ctx.tramo.calzado?.preferir || []).find(t => c.todos?.has(t)); // el zapato que nombra el aviso es el del tiempo que hace (salvo los tacones de un evento)
      const t0 = pref || Object.entries(c.tipos).sort((a, b) => b[1] - a[1])[0][0];
      const fr = plan === 'Deporte' && g === 'abajo' ? 'Para hacer deporte te falta una prenda de abajo ({tipo}).' : g === 'vestido' && /^mono/.test(t0) ? 'Un {tipo} te daría varias ideas más.' : R.faltas.frases[g]; // 14/11: ni «más ligera o más arreglada (jogger)» ni «un vestido (mono)»
      return { grupo: g, tipo: String(t0).replace(/[\^$]/g, ''), n: c.n, frase: fr.replace('{tipo}', nombreTipo(t0)) };
    });
  }
  // 18/11 (Sheila, 2827: descartaba un look y volvía): lo descartado se compara sin bolso ni accesorios. El cinturón y las joyas se ponen después de elegir,
  // así que la clave guardada (con ellos) no casaba con la del motor; y la misma ropa con otro bolso tampoco es un look nuevo
  const exclSet = o => { const compl = new Set((o.prendas || []).filter(p => ['bolso', 'accesorio'].includes(ficha(p, {}).cat)).map(p => p.id)), sinC = k => k.split(',').filter(id => !compl.has(id)).join(), ex = new Set((o.excluir || []).map(sinC)); return { has: k => ex.has(sinC(k)) }; };
  /* Entrada: { prendas, tiempo, plan, perfil, n, hoy, hora, excluir, pro, colorEstacion }. Salida: { looks, casi, falta, ctx }. */
  const NOCHE_SUBE = new Set(['V4', 'E7']);
  function looks(o) {
    const Sb = o.sub && SUBS.get(o.sub), sb = Sb && (!o.plan || o.plan === 'Todos' || o.plan === Sb.oc) ? Sb : null; // 15/11: la subocasión manda su ocasión; si no es de la ocasión pedida, no cuenta
    const t0 = Date.now(), hoy = o.hoy || new Date().toISOString().slice(0, 10), plan = sb ? sb.oc : o.plan || 'Todos', n = o.n || 6, pf = perfilMotor(o.perfil, o), excluir = exclSet(o);
    const ctx0 = contexto(o.tiempo, plan, { hora: o.hora ?? sb?.hora, t_ref: o.t_ref, evento: o.evento || sb?.evento, lugar: o.lugar || sb?.lugar, sub: sb?.id });
    const ents = (o.prendas || []).filter(p => !p.noMeGusta && usoVale(p, plan)).map(p => ({ id: p.id, p, _f: ficha(p, pf) })); // 23/11: «La uso para»
    // 18/11 (auditoría de hombre): a un hombre, en un cóctel, una boda, una gala o una ceremonia, si tiene americana, va con ella (salía «abrigo, camisa y pantalón»
    // para una gala); con frío, el abrigo encima (fórmula H-01). Sin americana en su clóset no se le quita ningún look
    if (!o.sinAmericana && pf.publico === 'masculino' && sb && TRAJE_SUB.has(sb.id) && ents.some(x => x._f.subtipo === 'americana')) ctx0.h_americana = 1; // si con ella no sale ningún look (calor), se repite sin pedirla (al final)
    // 17/11 (Gabriela, 2678 y 2688: «si conocieras mi estilo de verdad»; Moda, maleta-viaje C3): de noche (la cena del viaje y Nochevieja) el tacón que marcó en el alta sube
    // hasta el más alto del que tiene al menos dos pares: dos son una costumbre (Moda lo pedía de un punto; con «bajo» marcado y tres pares de sandalias de tacón alto,
    // como Gabriela, un punto no llegaba a ninguno). De día manda lo que marcó; quien marcó «plano» no sube
    // 17/12 (Moda, K1): también en Noche y Evento con cualquier plan o sin matiz, no solo en V4 y E7; N3 (discoteca) sigue sin tacón alto por su tacon_no
    const subeTac = sb ? NOCHE_SUBE.has(sb.id) || ['Noche', 'Evento'].includes(sb.oc) : ['Noche', 'Evento'].includes(plan);
    if (subeTac && pf.tacon_num >= 1 && pf.tacon_num < 3) { const altos = ents.filter(x => ['tacones', 'sandalias_tacon'].includes(x._f.subtipo)).map(x => x._f.tacon_num);
      for (let k = 3; k > pf.tacon_num; k--) if (altos.filter(v => v === k).length >= 2) { pf.tacon_num = k; pf.tacon = ['plano', 'bajo', 'medio', 'alto'][k]; break; } }
    // 16/11: en la playa (solo «Tu viaje»), sin los complementos de ciudad (cinturón, pañuelo, joyas, bolso)
    COMPL = !!o.complementos && plan !== 'Playa'; MAXPAR = o.parejas || 12; aprender(pf, o, ents, hoy, ctx0); QTX = pf.qt; // lo aprendido de la persona (10/12: con netoCambios y quitados)
    pf.vis = visDe(o.perfil?.vistos, hoy, ents); // 02/12: los 14 días anteriores a hoy, con olvido (antes, los 3)
    VIS = pf.vis; HOY3 = [1, 2, 3].map(k => new Date(msDe(hoy) - k * 864e5).toISOString().slice(0, 10));
    { const fechas = [...new Set(ents.flatMap(x => x.p.usos || []).filter(u => u <= hoy))].sort().slice(-10); pf.ult10 = new Set(fechas); pf.alt = {}; // los 10 últimos días con algo puesto; cuántas piezas hay de cada clase
      for (const x of ents) if (!(x._f.tmin != null && ctx0.t_ref < x._f.tmin - 3) && !(x._f.tmax != null && ctx0.t_ref > x._f.tmax + 3) && !x._f.deportiva) pf.alt[x._f.cat] = (pf.alt[x._f.cat] || 0) + 1; }
    if (o.afin) for (const x of ents) x._af = typeof o.afin === 'function' ? o.afin(x._f, txtAfin(x.p)) : afinEstilo(x._f, txtAfin(x.p), o.afin);
    else if (pf.inspo) { // 06/11: sin «Inspírate en», los looks que le encantan tiran (a menos de la mitad de fuerza) de los estilos que más se repiten en ellos y de sus colores
      const top = Object.entries(pf.inspo.estilos).sort((a, b) => b[1] - a[1]).slice(0, 2).map(x => x[0]);
      for (const x of ents) x._af = .5 * afinEstilo(x._f, txtAfin(x.p), top) + (pf.inspo.colores.has(x._f.color) ? .15 : 0);
    }
    let ropa = ents.filter(p => p.p.tipo !== 'Calzado'); const propios = ents.filter(p => p.p.tipo === 'Calzado');
    // 15/11: con subocasión, lo que Moda descarta para ese plan ni se prueba (si no, las dos capas o los tres zapatos «más cercanos» podían ser justo los vetados)
    const vale = x => !sb || !(x._f.cat === 'capa' && (sb.capa_no || []).includes(x._f.subtipo)) && !(x._f.cat === 'abajo' && ((sb.abajo_no || []).includes(x._f.subtipo) || (sb.abajo_si && !sb.abajo_si.includes(x._f.subtipo))))
      && !(x._f.cat === 'calzado' && ((sb.calzado_no || []).includes(x._f.subtipo) || (sb.tacon_no || []).includes(x._f.tacon)));
    if (sb) ropa = ropa.filter(vale);
    // 14/12 (Gabriela, grupo: «la ropa que le pones para una boda en botas»): la bota o el botín que el plan no admite (SUB_Z2: plano o de suela gruesa en el cóctel, el
    // restaurante elegante, el teatro, la ceremonia, Nochevieja o Evento sin plan) tampoco se prueba, con o sin subocasión; la regla es la de Moda, no una copia
    const Z2 = R.vetos.lista.find(v => v.id === 'SUB_Z2'), botaNo = x => !!Z2 && x._f.cat === 'calzado' && cumple(Z2.si, { ctx: ctx0, perfil: pf, calzado: x._f });
    // y lo que falta (faltas) no cuenta esas botas como un zapato que ya vale: con unos botines planos y nada más, en un evento le falta un zapato de tacón
    const propiosF = propios.filter(x => !(BOTAS.includes(x._f.subtipo) && (botaNo(x) || (sb?.calzado_no || []).includes(x._f.subtipo))));
    const susZ = propios.filter(x => vale(x) && !botaNo(x)); let zapatos = susZ.length ? susZ : sb ? [...ZV, ...ZV_SUB].filter(x => vale(x) && !botaNo(x)) : propios.length ? propios : ZV;
    // 16/11 (looks de playa de «Tu viaje»): solo sandalias planas, chanclas o alpargatas; las suyas y, si no tiene, las de muestra (unas zapatillas no van a la playa)
    if (plan === 'Playa') { const pz = p => ['sandalias_planas', 'chanclas', 'alpargatas'].includes(p._f.subtipo) && !(p._f.tacon_num >= 2), suyas = propios.filter(pz); zapatos = suyas.length ? suyas : ZV.filter(pz); }
    // 16/11 (Gabriela: «¿cómo para diario me propones un pantalón, tacones, gabardina y camisa?»): Diario sin matiz va sin tacones; el tacón es de Cena con amigos o de una comida formal
    // Moda 17/11 (Z4): las alpargatas de cuña son de día (esparto, cuña cómoda): no cuentan como tacón en Diario
    if (plan === 'Diario' && !sb) { const pl = p => p._f.subtipo === 'alpargatas' || (!['tacones', 'sandalias_tacon'].includes(p._f.subtipo) && !(p._f.tacon_num >= 2)), suyos = zapatos.filter(pl); zapatos = suyos.length ? suyos : ZV.filter(pl); }
    if (pf.publico === 'masculino') zapatos = zapatos.filter(x => !x.muestra || !SOLO_MUJER.test(x._f.subtipo)); // 18/11 (Sheila, sobre un probador): a un hombre, ningún zapato de muestra de mujer (salían «tacones de muestra» en un cóctel)
    if (ents.length > 150) { // clóset enorme: se forman parejas con lo menos puesto últimamente
      const reciente = x => (x.p.usos || []).reduce((m, u) => u > m ? u : m, ''), poco = (tipo, n) => ropa.filter(x => x.p.tipo === tipo).sort((a, b) => reciente(a).localeCompare(reciente(b))).slice(0, n);
      // 02/12: y, además, lo de arriba y de abajo que sale en lo que ella se hace y se prueba (propiosDe), como mucho 20: con 229 prendas, lo que llevaba en sus looks
      // (lo más puesto) se quedaba siempre fuera de la prueba y no salía nunca en Hoy
      // (solo prendas de arriba y de abajo, no las capas guardadas como «Arriba», y que lleguen al arreglo del plan con medio punto de margen, para no llenar la oficina o la noche de looks flojos)
      const ya = new Set([...poco('Arriba', 40), ...poco('Abajo', 25)]), suyas = new Set(pf.pr ? [...pf.pr.pares.keys()].flatMap(k => k.split('|')) : []), fMin = rangoForm(ctx0)[0] - .5;
      ropa = [...ya, ...ropa.filter(x => ['Arriba', 'Abajo'].includes(x.p.tipo) && ['arriba', 'abajo'].includes(x._f.cat) && (x._f.form ?? 3) >= fMin && !ya.has(x) && suyas.has(x.id)).slice(0, 20), ...ropa.filter(x => !['Arriba', 'Abajo'].includes(x.p.tipo))];
    }
    let cs = [], res = [];
    for (const margen of [1, 3, 6]) {
      const cacheP = new Map(); cs = []; if (margen === 6) BARATOS.delete('V39');
      for (const f of formulasPosibles(ctx0, pf, plan, margen)) {
        const ocs = plan === 'Todos' ? OC_TODOS(ctx0).filter(x => f.ocasiones.includes(x)) : [plan], ctx = plan === 'Todos' ? { ...ctx0, ocasion: ocs[0] } : ctx0;
        const resta = plan === 'Todos' && ocs[0] !== 'Diario' && ocs[0] !== 'Noche' ? .1 : 0; // sin plan, antes lo de diario
        for (const l of rellenar(f, ropa, zapatos, ctx, pf, hoy, cacheP)) { const e = evaluar(l, ctx, pf, hoy); e.nota -= resta; cs.push(e); }
      }
      if (sb) propioDelPlan(cs, sb, ctx0, o, plan, pf, hoy);
      res = elegir(cs, n, excluir);
      if (margen === 6) { BARATOS.add('V39'); if (!res.length) res = elegir(cs.filter(l => l.campos.arriba_fuera_grados <= 4 && l.veto.duros.every(v => v.id === 'V39')).map(l => ({ ...l, veto: { ...l.veto, duros: [] } })), Math.min(n, 3), excluir); }
      if (res.length >= Math.min(3, n) || (margen === 3 && res.length)) break;
    }
    // 16/11 (auditoría de la semana de pruebas): con la sensación por debajo de unos 5 °C no salía ningún look, en ningún plan, porque lo de entretiempo (mínimo 8 °C)
    // se quedaba fuera aunque fuera debajo del abrigo. Si no sale nada con frío, se prueba otra vez con lo de arriba y lo de abajo debajo del abrigo: el juez
    // sigue pidiendo el abrigo que haga falta (V11) y sigue vetando lo de verano y lo sin mangas (V34, V08)
    if (!res.length && ctx0.t_ref < 8) {
      const ctxF = { ...ctx0, frio_capas: true }, cacheP = new Map(); cs = [];
      for (const f of formulasPosibles(ctxF, pf, plan, 6)) {
        const ocs = plan === 'Todos' ? OC_TODOS(ctxF).filter(x => f.ocasiones.includes(x)) : [plan], ctx = plan === 'Todos' ? { ...ctxF, ocasion: ocs[0] } : ctxF;
        const resta = plan === 'Todos' && ocs[0] !== 'Diario' && ocs[0] !== 'Noche' ? .1 : 0;
        for (const l of rellenar(f, ropa, zapatos, ctx, pf, hoy, cacheP)) { const e = evaluar(l, ctx, pf, hoy); e.nota -= resta; cs.push(e); }
      }
      if (sb) propioDelPlan(cs, sb, ctx0, o, plan, pf, hoy);
      res = elegir(cs, n, excluir);
    }
    // 15/11: si con la subocasión no queda nada (una gala sin nada de gala en el clóset), lo más cercano que tenga, avisando (subCorto) en vez de dejarla sin ideas
    let subCorto = false;
    if (sb && !res.length) { res = elegir(cs.filter(l => l.veto.duros.length && l.veto.duros.every(v => v.id === 'SUB_F1' || v.id === 'SUB_F2')).map(l => ({ ...l, veto: { ...l.veto, duros: [] }, nota: l.nota + .15 * l.campos.form_media })), Math.min(n, 3), excluir); subCorto = res.length > 0; } // lo más arreglado primero
    // 15/11 (Gabriela, 2367: «en las bodas y las ceremonias, ¿por qué no pones vestido largo? Me pones cosas siempre de traje»): en una boda o una gala, si tiene
    // un vestido que vale, el primer look es con vestido (Moda, ocasiones.Evento: «de noche, largo o corto elegante»; de día, midi o corto; en un cóctel, el de cóctel),
    // y así el cóctel y la boda no empiezan por el mismo traje de pantalón que la oficina
    if (sb && ['E1', 'E2', 'E3', 'E4'].includes(sb.id) && res.length) {
      const quiere = quiereVestido(sb.id);
      const i = res.findIndex(quiere), mejor = i < 0 ? elegir(cs.filter(quiere), 1, excluir)[0] : null;
      if (i > 0) res.unshift(...res.splice(i, 1)); else if (mejor) { res.unshift(mejor); if (res.length > n) res.pop(); }
    }
    if (COMPL && res.length > 2) res = rotarBolsos(res, ents, n, pf, hoy);
    // 17/11 (probadora, 2653: subió una prenda y no le salió en ningún look): lo subido hace 2 días o menos, sin ponérselo ni haberlo visto en un look,
    // sale en alguna idea si tiene un look pasable: en el segundo puesto (el primero no cambia), como mucho dos prendas nuevas por lista. Como el motor solo
    // prueba las mejores parejas, la prenda se fija (sola en su categoría, como «¿Con qué combino esto?» de la app); solo con 5 nuevas o menos (no un clóset recién subido)
    if (res.length >= 3 && !o._sinNuevas) {
      const en = new Set(res.flatMap(l => PIEZAS.map(k => l[k]?.id))), pas = R.puntos.umbrales.pasable; let pon = 0;
      const nuevas = ents.filter(x => !['bolso', 'accesorio', 'joyas'].includes(x._f.cat) && x.p.creada && diasDesde(x.p.creada, hoy) <= 2 && !(x.p.usos || []).length && !VIS?.prendas.has(x.id));
      if (nuevas.length <= 5) for (const x of nuevas) { if (pon >= 2) break; if (en.has(x.id)) continue;
        const r2 = looks({ ...o, prendas: ents.filter(e => e.id === x.id || e._f.cat !== x._f.cat).map(e => e.p), n: 4, _sinNuevas: true, _pr: pf.pr, _prV: pf.prV });
        const m = r2.looks.find(l => l.nota >= pas && PIEZAS.some(k => l[k]?.id === x.id) && !excluir.has(claveLook(l)) && !res.some(r => claveRopa(r) === claveRopa(l)));
        if (!m) continue; res.splice(1 + pon, 0, m); if (res.length > n) res.pop(); pon++; for (const k of PIEZAS) if (m[k]) en.add(m[k].id); }
      VIS = pf.vis; COMPL = !!o.complementos && plan !== 'Playa'; // la llamada de dentro los cambia
    }
    // 18/11 (Sheila, 2842): a un hombre, el cinturón se ponía después de elegir los looks. 18/11, 14:32 (Sheila, 2900: «en caso de los hombres, una pestaña de agregar
    // accesorio… la IA recomienda un cinturón y se le agrega al outfit»): ya no se pone solo; lo propone «Eleva tu look» y se añade con «Añadir al look»
    const casi = res.length ? [] : elegir(cs.filter(l => l.casi).map(l => ({ ...l, veto: { ...l.veto, duros: [] }, casi: false, faltaCapa: true })), Math.min(n, 4), excluir);
    if (ctx0.h_americana && !res.length) return looks({ ...o, sinAmericana: true });
    // 18/11 (Sheila, 2848: a un probador, con zapatillas y sin zapatos de vestir, no le salía ningún look de noche): la noche sin matiz es la más exigente (sin vaquero
    // con zapatillas, nada que sea de deporte); si da menos de 3 looks, se completa con los de «Cena informal o copas» (N1), que es el plan de noche más corriente
    // 02/12: cuentan los looks que no son flojos (con el descanso de 14 días, uno flojo podía tapar esta ayuda), y los flojos van detrás de los de N1
    if (plan === 'Noche' && !sb && res.filter(l => !l.flojo).length < 3 && !o._n1) { const r1 = looks({ ...o, sub: 'N1', _n1: true, _pr: pf.pr }), mas = r1.looks.filter(l => l.calzado && !l.calzado.muestra && !(l.abajo?._f.tejido === 'denim' && l.calzado._f.subtipo === 'zapatillas') && !res.some(r => !r.flojo && claveRopa(r) === claveRopa(l))); // solo con zapato suyo y sin vaquero con zapatillas (V48 de Moda para la noche sin matiz)
      if (mas.length) return { ...r1, looks: [...res.filter(l => !l.flojo), ...mas, ...res.filter(l => l.flojo && !mas.some(m => claveRopa(m) === claveRopa(l)))].slice(0, n), sub: null, casi: [], falta: faltas(ctx0, plan, ropa, propiosF, pf, propios), ctx: ctx0 }; }
    return { looks: res, casi, falta: faltas(ctx0, plan, ropa, propiosF, pf, propios), ctx: ctx0, sub: sb ? { id: sb.id, nombre: sb.nombre, en: sb.en, oc: sb.oc } : null, subCorto, ms: Date.now() - t0, candidatos: cs.length, todos: o.depurar ? cs : undefined };
  }
  /* 17/11 (Gabriela, 2618: «¿qué función tiene entonces poner ocasiones diferentes?»): con un plan concreto, los mejores looks se ordenan también por lo que
     ese plan los prefiere frente a los otros planes de su ocasión y a la ocasión sin plan (su nota aquí menos la mejor de las otras, ±0,3, a la mitad).
     Solo entre los looks buenos, así que nunca sube uno flojo; con las mismas temperatura y hora, para medir solo el matiz de cada plan.
     Y el primero: por turnos (la ocasión sin plan y después sus planes, en el orden de Moda), cada plan toma su mejor look que no sea el primero de un plan
     anterior, si tiene otro bueno a menos de 0,2 de su mejor; así dos planes de la misma ocasión no empiezan con la misma ropa. Un look con una pieza de muestra
     («Lo ideal para este plan») no sube nunca por esto y solo es el primero si no hay otro. */
  const quiereVestido = id => ['E1', 'E2'].includes(id) ? l => !!l.vestido : ['E3', 'E4'].includes(id) ? l => ['vestido_largo', 'vestido_noche'].includes(l.vestido?._f.subtipo) : null;
  function propioDelPlan(cs, sb, ctx0, o, plan, pf, hoy) {
    const bueno = R.puntos.umbrales.bueno, subs = [...SUBS.values()].filter(x => x.oc === sb.oc && !x.base), otros = [null, ...subs.filter(x => x.id !== sb.id)];
    const ctxs = otros.map(S => contexto(o.tiempo, plan, { hora: ctx0.hora, t_ref: ctx0.t_ref, evento: S?.evento, lugar: S?.lugar, sub: S?.id }));
    const top = cs.filter(l => !l.veto.duros.length && !l.casi && l.nota >= bueno).sort((a, b) => b.nota - a.nota).slice(0, 40); if (!top.length) return;
    const notas = top.map(l => new Map([[sb.id, l.nota], ...otros.map((S, i) => { const e = evaluar(l, ctxs[i], pf, hoy); return [S?.id || '-', e.veto.duros.length ? -Infinity : e.nota]; })]));
    const muestra = l => PIEZAS.some(k => l[k]?.muestra), ordenEn = (id, i) => { const m = notas[i], x = m.get(id); if (!(x >= bueno)) return -Infinity; if (id === '-') return x; // sin plan, el motor ordena solo por la nota
      let y = -Infinity; for (const [k, v] of m) if (k !== id && v > y) y = v; const d = .5 * Math.max(-.3, Math.min(.3, x - y)); return x + (muestra(top[i]) ? Math.min(0, d) : d); };
    top.forEach((l, i) => { let y = -Infinity; for (const [k, v] of notas[i]) if (k !== sb.id && v > y) y = v; l.propio = l.nota - y; l.orden = ordenEn(sb.id, i); });
    const tomados = new Set();
    for (const S of [null, ...subs]) {
      const id = S?.id || '-', q = quiereVestido(S?.id); let c = top.map((l, i) => [ordenEn(id, i), l, notas[i].get(id)]).filter(x => x[0] > -Infinity).sort((a, b) => b[0] - a[0]);
      if (q && c.some(x => q(x[1]))) c = c.filter(x => q(x[1])); if (!c.length) continue;
      const min = Math.max(bueno, Math.max(...c.map(x => x[2])) - .2), libre = x => !tomados.has(claveRopa(x[1])) && x[2] >= min;
      const elegido = c.find(x => libre(x) && !muestra(x[1])) || c.find(x => !muestra(x[1]) && x[2] >= min) || c.find(libre) || c[0]; tomados.add(claveRopa(elegido[1]));
      if (id === sb.id) { elegido[1].orden = Math.max(...top.map(l => l.orden)) + 1; break; }
    }
  }
  // 17/11 (Gabriela, 2618): el mismo bolso en 6 o 7 de 8 looks; si otro bolso vale para el look y la nota no baja de «bueno» (ni más de 0,1), rota
  function rotarBolsos(res, ents, n, pf, hoy) {
    const bueno = R.puntos.umbrales.bueno, bMax = Math.max(2, Math.ceil(n * 3 / 8)), uso = new Map();
    return res.map(l => {
      const id = l.bolso?.id; if (!id || l.bolso.muestra) return l;
      if ((uso.get(id) || 0) >= bMax) {
        const libres = ents.filter(p => p._f.cat !== 'bolso' || ((uso.get(p.id) || 0) < bMax && p.id !== id && usoVale(p.p, l.ctx?.ocasion))), nb = complemento('bolso', { ...l, bolso: null, estilos: l.formula?.estilos || [] }, libres, l.ctx);
        if (nb) { const e = evaluar({ ...l, bolso: nb }, l.ctx, pf, hoy);
          if (!e.veto.duros.length && e.nota >= Math.min(l.nota, Math.max(bueno, l.nota - .1))) { uso.set(nb.id, (uso.get(nb.id) || 0) + 1); return { ...e, orden: l.orden, propio: l.propio }; } }
      }
      uso.set(id, (uso.get(id) || 0) + 1); return l;
    });
  }
  /* 17/11 (Sheila, 2599: una probadora eligió en «Con una prenda» su chaqueta técnica y salió «Con tu ropa aún no sale un look con esta prenda»): qué pieza lo
     completaría. Entre las fórmulas de sus ocasiones en las que cabe esa prenda, con el tiempo de su temporada, la que menos le falta (una o dos piezas); de cada
     hueco que falta, el primer tipo que no tiene (si ya tiene ese tipo y no le vale por el color o el corte, no se le dice que le falta). Devuelve los subtipos.
     Si alguna fórmula ya está completa con su ropa, lo que falla no es una pieza (es el tiempo o una combinación vetada) y no se sugiere nada. */
  function faltaCon(o) {
    const pf = perfilMotor(o.perfil, o), x = { id: o.prenda.id, p: o.prenda, _f: ficha(o.prenda, pf) }, f = x._f;
    const ents = (o.prendas || []).filter(q => q.id !== x.id && !q.noMeGusta).map(q => ({ id: q.id, p: q, _f: ficha(q, pf) })), zap = ents.filter(e => e.p.tipo === 'Calzado'), ropa = ents.filter(e => e.p.tipo !== 'Calzado');
    const tiene = new Set(ents.map(e => e._f.subtipo)), t = Math.round((Math.max(f.tmin ?? 5, 5) + Math.min(f.tmax ?? 28, 28)) / 2), mejor = new Map(); let completa = false;
    for (const plan of ocasionesDe(o.prenda)) {
      const ctx = contexto({ t, max: t + 3, min: t - 6 }, plan, { hora: plan === 'Noche' ? 20 : 13 });
      for (const fo of formulasPosibles(ctx, pf, plan, 3)) {
        const hx = fo.huecos.find(h => cands(h, [x]).length); if (!hx) continue;
        const sin = fo.huecos.filter(h => h !== hx && !h.opcional && h.rol !== 'bolso' && !cands(h, h.rol === 'calzado' ? zap : ropa).length); if (!sin.length) completa = true; if (!sin.length || sin.length > 2) continue;
        const ts = sin.map(h => (pf.publico === 'masculino' ? tiposDe(h).filter(y => !SOLO_MUJER.test(y)) : tiposDe(h)).map(y => String(y).replace(/[\^$]/g, '')).find(y => !tiene.has(y)));
        if (ts.some(y => !y)) continue; const k = ts.join('+'), m = mejor.get(k) || { ts, n: 0, falta: ts.length }; m.n++; mejor.set(k, m);
      }
    }
    return completa ? [] : [...mejor.values()].sort((a, b) => a.falta - b.falta || b.n - a.n)[0]?.ts || [];
  }
  // una combinación concreta (la prueba de los prohibidos y los looks guardados): vetos y nota, sin fórmula
  function juzgar(o) {
    const pf = perfilMotor(o.perfil, o), ctx = contexto(o.tiempo, o.plan || 'Diario', { hora: o.hora ?? 12, t_ref: o.t_ref, evento: o.evento, lugar: o.lugar }), l = { formula: o.formula || null }, hoy = o.hoy || new Date().toISOString().slice(0, 10);
    for (const k of PIEZAS) if (o[k]) l[k] = o[k]._f ? o[k] : { id: o[k].id, p: o[k], _f: ficha(o[k], pf) };
    l.como = o.como || comoDe(o.formula, l);
    // 10/12 (estudio de Producto, 2): con o.prendas (su clóset), el juez cuenta también lo aprendido de ella; así en «Cambiar esta prenda» la que suele poner sale antes
    // y la que quita, después. Sin o.prendas, como antes (la prueba de los prohibidos y los looks guardados)
    if (Array.isArray(o.prendas)) { const plan = o.plan || 'Diario', ents = o.prendas.filter(p => !p.noMeGusta && usoVale(p, plan)).map(p => ({ id: p.id, p, _f: ficha(p, pf) })); aprender(pf, o, ents, hoy, ctx); QTX = pf.qt; }
    return evaluar(l, ctx, pf, hoy);
  }
  /* ---------- 13/11 RECREAR UN LOOK (Sheila, mensaje 2139: «subir una captura de un look que le gusta en otra persona y que la app le haga uno del mismo estilo
     con su ropa»). De lo que la IA leyó en la foto (cada prenda en texto, con su color y su estampado) salen, para cada prenda, las del clóset más parecidas
     (misma categoría; subtipo, color cercano, estampado, largo, tacón y tejido). Las combinaciones van de más a menos parecidas por el juez: vale la primera
     sin vetos y, si a la más parecida solo la frena el tiempo de hoy, se dice. Lo que la foto no enseña y hace falta (lo de abajo, el calzado) lo pone el
     juez con tu ropa. Hasta 4 versiones que cambian algo que se ve (lo de arriba, lo de abajo, el vestido o la capa) ---------- */
  const RC_TIPO = [['Calzado', /zapat|bota|botin|sandal|mocas|deportiv|tenis|bailarin|salon|tacon|alpargat|zueco|chancl|mule|sneaker|loafer|stiletto/], ['Bolsos', /bolso|cartera|mochila|clutch|bandolera|rinonera|shopper|bolsa/],
    ['Accesorios', /cintur|gafas|collar|pendient|panuelo|bufanda|gorr|sombrer|reloj|pulsera|bandana|diadema|boina|foulard/], ['Vestidos', /vestido|\bmono\b|pichi|jumpsuit/],
    ['Abrigo', /abrigo|chaqueta|cazadora|blazer|americana|gabardina|trench|parka|plumifero|plumas|chaqueton|sobrecamisa|bomber|cardigan|rebeca/], ['Abajo', /pantal|vaquer|jean|falda|short|bermuda|legging|malla|jogger|cargo|culotte|palazzo/],
    ['Arriba', /camis|blusa|jersey|sudadera|top|camiseta|polo|chaleco|body|sueter|hoodie|punto|corse|bustier|crop|tank/]];
  const RC_TIEMPO = new Set(['V07', 'V08', 'V09', 'V10', 'V11', 'V12', 'V13', 'V14', 'V15', 'V16', 'V25', 'V34', 'V35', 'V40']), RC_FRIO = new Set(['V07', 'V08', 'V11', 'V13', 'V25']);
  const RC_HUECOS = ['capa', 'arriba', 'base_interior', 'abajo', 'vestido', 'calzado', 'bolso', 'accesorio'], RC_VISTA = ['capa', 'arriba', 'abajo', 'vestido'];
  // familias de prenda: una camiseta blanca se parece más a otra de color claro que a una blusa; una falda, a otra falda antes que a un pantalón del mismo color
  const RC_FAM = [['basico', /^(camiseta|top|body|polo|tirantes|crop)/], ['camisa', /^(camisa|blusa)/], ['punto', /^(jersey|sudadera|cardigan|rebeca|sueter|chaleco_punto)/], ['falda', /^falda/], ['short', /^(short|bermuda)/],
    ['pantalon', /^(pantalon|vaquero|jogger|cargo|chino|culotte|palazzo|legging|malla)/], ['abrigo', /^(abrigo|gabardina|trench|parka|plumifero|chaqueton)/], ['capa', /^(americana|blazer|chaqueta|cazadora|sobrecamisa|bomber|chaleco)/],
    ['bota', /^(bota|botin)/], ['zapatilla', /^(zapatilla|deportiva|sneaker)/], ['tacon', /^(tacon|salon|sandalias_tacon|stiletto|cuna)/], ['plano', /^(mocasin|bailarina|alpargata|sandalias_planas|merceditas|oxford|zueco)/]];
  const famDe = s => (RC_FAM.find(([, r]) => r.test(s || '')) || [String(s || '').split('_')[0]])[0];
  const labDe = h => { if (!/^#?[0-9a-f]{6}$/i.test(h || '')) return null; const n = parseInt(h.replace('#', ''), 16), f = v => { v /= 255; return v > .04045 ? ((v + .055) / 1.055) ** 2.4 : v / 12.92; };
    const [r, g, b] = [n >> 16 & 255, n >> 8 & 255, n & 255].map(f), k = v => v > .008856 ? Math.cbrt(v) : 7.787 * v + 16 / 116, x = k((r * .4124 + g * .3576 + b * .1805) / .95047), y = k(r * .2126 + g * .7152 + b * .0722), z = k((r * .0193 + g * .1192 + b * .9505) / 1.08883);
    return [116 * y - 16, 500 * (x - y), 200 * (y - z)]; };
  function recrear(o) {
    const pf = perfilMotor(o.perfil, o), hex = o.hex || {}, lec = o.lectura || {}, plan = ['Diario', 'Oficina', 'Noche', 'Deporte', 'Evento', 'Viaje'].includes(lec.ocasion) ? lec.ocasion : 'Diario';
    const ents = (o.prendas || []).map(p => ({ id: p.id, p, _f: ficha(p, pf) })), lab = c => labDe(hex[c]), dist = (a, b) => { const x = lab(a), y = lab(b); return x && y ? Math.hypot(x[0] - y[0], x[1] - y[1], x[2] - y[2]) : 60; };
    // 1. cada prenda de la foto, a su hueco (la primera de cada uno: en una foto con dos personas, la segunda sobra; una segunda de arriba va debajo)
    const huecos = {}, faltan = [];
    (lec.prendas || []).forEach((x, i) => {
      const tp = (RC_TIPO.find(([, r]) => r.test(norm(x.tipo))) || [])[0]; if (!tp) return; // medias, calcetines…: no son prendas del clóset
      const est = x.estampado && !['liso', 'otro'].includes(x.estampado) ? x.estampado : '', fq = ficha({ id: '__foto' + i, nombre: x.tipo + (est ? ' de ' + est : ''), tipo: tp, color: x.color || '' }, pf);
      let h = fq.cat === 'joya' ? null : fq.cat; if (!RC_HUECOS.includes(h)) return;
      if (h === 'arriba' && huecos.arriba && !huecos.base_interior) h = 'base_interior';
      if (huecos[h] || (h === 'vestido' && (huecos.arriba || huecos.abajo)) || (['arriba', 'abajo', 'base_interior'].includes(h) && huecos.vestido)) return;
      huecos[h] = { x, fq };
    });
    if (!huecos.arriba && !huecos.abajo && !huecos.vestido) return { versiones: [], faltan, pocas: true };
    // 2. lo más parecido de tu clóset para cada una
    const parecido = (x, fq, e) => {
      const fc = e._f, mismo = !!fq.subtipo && fq.subtipo === fc.subtipo, fam = mismo || famDe(fq.subtipo) === famDe(fc.subtipo), vaq = fq.tejido === 'denim' && fc.tejido === 'denim' && /azul/i.test(x.color || '') && /azul/i.test(fc.color || ''), d = vaq ? 5 : x.color ? dist(x.color, fc.color) : 30; // un vaquero azul y uno azul oscuro son el mismo vaquero
      const ex = x.estampado || 'liso', ec = String(fc.estampado || 'liso').replace('rayas_finas', 'rayas');
      let s = (fam ? 2.5 : 0) + (mismo ? 1.5 : 0) + 4.5 * Math.max(0, 1 - d / 45) - .4 * Math.abs((fq.form ?? 2) - (fc.form ?? 2));
      if (ex !== 'otro') s += ex === ec ? (ex === 'liso' ? .5 : 1.5) : ex === 'liso' ? -1.5 : -.5;
      if (fq.cat === 'abajo' && fq.largo_pierna && fc.largo_pierna) s += fq.largo_pierna === fc.largo_pierna ? 1 : 0;
      if (fq.cat === 'calzado') s += 1 - .8 * Math.abs((fq.tacon_num ?? 0) - (fc.tacon_num ?? 0));
      if (fq.conf?.tejido && fq.tejido === fc.tejido) s += .5;
      return { e, s, fam, nivel: fam && d < 15 ? 'igual' : fam || d < 15 ? 'parecido' : 'distinto' };
    };
    const cats = h => h === 'base_interior' ? 'arriba' : h, listas = {}, hora = o.hora ?? (plan === 'Noche' || plan === 'Evento' ? 20 : 12), tref = contexto(o.tiempo, plan, { hora }).t_ref;
    const apta = e => e._f.tmin == null || (tref >= e._f.tmin - 2 && tref <= (e._f.tmax ?? 99) + 2);
    let bolsoTuyo = false;
    for (const [h, { x, fq }] of Object.entries(huecos)) {
      const l = ents.filter(e => e._f.cat === cats(h)).map(e => parecido(x, fq, e)).sort((a, b) => b.s - a.s);
      const vale = h === 'accesorio' ? l.filter(c => c.fam) : ['bolso', 'base_interior'].includes(h) ? l.filter(c => c.nivel !== 'distinto') : l; // un complemento que no se parece no se pone (una gorra no es un cinturón)
      // 19/11 (Gabriela, en el vídeo de «Recrea un look»: «¿por qué pones el bolso abajo? O pon uno que tenga y combine, como el negro que hay en el armario»): sin un bolso
      // parecido, va el tuyo que mejor combina con el look (lo elige el juez más abajo) y en «Te faltaría» sale como «Lo más cercano», con su foto
      if (!vale.length && h === 'bolso' && l.length) { bolsoTuyo = true; continue; }
      if (!vale.length) { faltan.push({ ...x, hueco: h }); if (h === 'vestido') delete huecos.vestido; continue; }
      // las 4 más parecidas y las 2 siguientes que valen para el tiempo de hoy (unos shorts en noviembre: tus vaqueros)
      const n = h === 'bolso' || h === 'accesorio' ? 2 : 4, top = vale.slice(0, n);
      listas[h] = [...top, ...vale.slice(n).filter(c => apta(c.e)).slice(0, 2)];
    }
    // 3. lo que hace falta y la foto no enseña (o no tienes): lo elige el juez entre tu ropa, con lo más parecido de lo demás
    const base = () => Object.fromEntries(Object.entries(listas).map(([h, l]) => [h, l[0].e.p]));
    const juez = ps => { const q = { perfil: o.perfil, tiempo: o.tiempo, plan, hora, hoy: o.hoy, ...ps };
      if (q.capa && !q.arriba && !q.vestido) { q.arriba = q.capa; delete q.capa; } return juzgar(q); };
    const rellenar = h => { const l = ents.filter(e => e._f.cat === h).map(e => { const j = juez({ ...base(), [h]: e.p }); return { e, s: 0, nivel: 'tuya', j: (j.veto.duros.length ? -100 : 0) + j.nota }; }).sort((a, b) => b.j - a.j); if (l.length) listas[h] = l.slice(0, 3); };
    if (!listas.vestido) { if (!listas.arriba) rellenar('arriba'); if (!listas.abajo) rellenar('abajo'); }
    if (!listas.calzado) rellenar('calzado');
    if (bolsoTuyo) { const d0 = juez(base()).veto.duros.length, l = ents.filter(e => e._f.cat === 'bolso').map(e => { const j = juez({ ...base(), bolso: e.p }); return { e, s: 0, nivel: 'distinto', j: (j.veto.duros.length > d0 ? -100 : 0) + j.nota }; }).filter(c => c.j > -50).sort((a, b) => b.j - a.j); if (l.length) listas.bolso = l.slice(0, 2); }
    // 4. las combinaciones, de más a menos parecidas, por el juez
    const hs = RC_HUECOS.filter(h => listas[h]); let combos = [[]];
    if (o.depurar) for (const h of hs) o.depurar.push(h + ': ' + listas[h].map(c => `${c.e.p.nombre} ${c.s.toFixed(1)}${apta(c.e) ? '' : '*'}`).join(' · '));
    for (const h of hs) combos = combos.flatMap(c => listas[h].map((x, i) => [...c, i]));
    const total = c => c.reduce((s, i, k) => s + listas[hs[k]][i].s - i * .01, 0);
    combos = combos.map(c => ({ c, t: total(c) })).sort((a, b) => b.t - a.t).slice(0, o.max || 300);
    const versiones = [], deTiempo = [], vistas = new Set(); let primera = null;
    for (const { c } of combos) {
      if (versiones.length >= 4) break;
      const ps = Object.fromEntries(c.map((i, k) => [hs[k], listas[hs[k]][i].e.p])), clave = RC_VISTA.map(h => ps[h]?.id || '').join();
      if (vistas.has(clave)) continue;
      const j = juez(ps), duros = j.veto.duros.map(v => v.id), capa = !ps.capa && duros.length && duros.every(v => v === 'V11'), tiempo = duros.length && duros.every(v => RC_TIEMPO.has(v));
      if (primera == null) primera = duros.length ? (tiempo ? 'tiempo' : 'no') : 'si';
      if (o.depurar && o.depurar.length < 12) o.depurar.push(hs.map(h => ps[h].nombre).join(' + ') + ' → ' + (duros.join(',') || 'ok'));
      if (duros.length && !capa && !tiempo) continue;
      const v = { ...aPropuesta(j), ocasion: plan, faltaCapa: !!capa, detalle: c.map((i, k) => ({ hueco: hs[k], foto: huecos[hs[k]]?.x || null, id: listas[hs[k]][i].e.id, nivel: listas[hs[k]][i].nivel, fam: !!listas[hs[k]][i].fam })) };
      if (duros.length && !capa) { if (deTiempo.length < 2) deTiempo.push({ ...v, aviso: duros.some(x => RC_FRIO.has(x)) ? 'frio' : duros.includes('V14') ? 'lluvia' : duros.includes('V34') ? 'estacion' : 'calor' }); continue; }
      vistas.add(clave); versiones.push({ ...v, adaptado: !versiones.length && primera === 'tiempo' });
    }
    // 16/11 (Gabriela: «puse un outfit para recrearlo que tenía unos tacones negros y me ha propuesto unas sandalias marrones bajas teniendo yo varios modelos de tacones»):
    // si a la más parecida solo la frena el tiempo de hoy, sale primero (con su aviso, para guardarla) y detrás la adaptada a hoy
    const fiel = primera === 'tiempo' && versiones.length && deTiempo.length ? [deTiempo[0]] : [];
    return { versiones: versiones.length ? [...fiel, ...versiones].slice(0, 4) : deTiempo, faltan, ocasion: plan };
  }
  const capaQueFalta = l => { const tr = l.ctx.tramo; if (String(tr.capa).startsWith('obligatoria')) return tr.id === 'T4' ? 'chaqueta' : 'abrigo'; return l.hueco_faltante ? nombreTipo(tiposDe(l.hueco_faltante.h)[0]) : 'abrigo'; };
  // sub: con una ocasión con matiz, el de muestra sale aunque tenga zapatos, porque ninguno suyo vale para ese plan (15/11: la gala salía con sus zapatillas)
  const zapatoDe = l => { const c = l.calzado; if (!c || !c.muestra) return null; const f = c._f; return { muestra: c.muestra, tipo: f.subtipo, color: f.color.toLowerCase(), tacon: f.tacon, ...(l.ctx.sub ? { sub: l.ctx.sub } : {}) }; };
  // la propuesta tal y como la pinta la app: los ids de las prendas reales, el zapato de muestra si hace falta y cómo se lleva la de arriba
  /* ---------- «TU VIAJE» (17/11; Gabriela, 2678: la maleta de La Habana, del 26/12 al 01/01, «no hay ni un solo par de tacones ni vestidos largos… es 31 de diciembre»;
     2686: «para un viaje tienes que contar todo… no tienen que decirte que son porque se sobreentiende»; Moda, estudio/2026-11-17-maleta-viaje.md). Antes estaba en at.js
     (hacerViaje y lookDeViaje): cada día era «Diario», la noche solo salía marcándola y siempre la última, y ganaba el look que menos prendas nuevas metía, así que
     repetía zapatillas y bolso. Ahora, en un viaje de ocio:
     - cada día lleva su plan: trayecto (V1) el primero y el último; en medio, turismo a pie (V2), en la playa con 25° o más dos de playa y uno de V2, y en el campo dos de
       naturaleza (V3) y uno de V2. De trabajo, como antes: Oficina;
     - las fechas señaladas se cuentan solas (Nochebuena, cena elegante V4; Nochevieja, fiesta E7), salvo el último día, que se viaja;
     - las noches con look propio (las señaladas dentro), según el lugar y los días: ciudad min(4, ⌈(N−1)/3⌉), playa min(3, ⌈(N−1)/4⌉), campo 1 desde 4 días y 2 desde 8;
       las libres, si está marcada «Una noche de salir», en los días que más se alejan de las otras noches;
     - entre los 14 mejores del motor gana el que menos cuesta: (mejor nota − su nota)/K, con K = 0,03 de día, 0,01 en una noche y 0,001 en una noche señalada (ahí gana
       el mejor look), +1 por prenda nueva en la maleta, +2,2·n por repetir la parte de arriba y +1,5 si un zapato o un bolso de día ya llegó a su tope de usos,
       T = máx(2, mín(⌈N/2⌉, 5)); el calzado de playa o de campo, como antes. Las señaladas se eligen primero y, si su clóset tiene vestido y zapato del plan, los llevan.
     Lo que sale de Moda (tabla de noches, K, T, los pesos) es su criterio, no fuente, y se calibra con el banco y las pruebas de viajes. ---------- */
  const SENALADAS = [{ md: '12-24', nombre: 'Nochebuena', en: 'Christmas Eve', sub: 'V4' }, { md: '12-31', nombre: 'Nochevieja', en: 'New Year’s Eve', sub: 'E7' }];
  const CALZ_VIAJE = {
    playa: f => f.tacon_num >= 2 || /^bota|^botines/.test(f.subtipo) ? 1.5 : f.abierto || ['sandalias_planas', 'chanclas', 'alpargatas'].includes(f.subtipo) ? -1.5 : f.subtipo === 'zapatillas' ? -.5 : 0,
    campo: f => f.tacon_num >= 2 ? 2 : ['zapatillas', 'botas_montana', 'botines', 'botas_agua', 'botas_altas'].includes(f.subtipo) ? -1.5 : f.abierto || ['bailarinas', 'sandalias_planas', 'chanclas'].includes(f.subtipo) ? 1 : 0 };
  /* ---------- 20/11 LA MALETA DE VERDAD (Gabriela, panel: «que funcione como una maleta de verdad, que le cuentes los planes o el itinerario y recomiende outfit;
     para diario, por ejemplo, en el día y en la noche te digo que vamos a cenar, luego vamos a x sitio»). Lo que escribe de cada día, en trozos («cena», «luego vamos
     a bailar») y cada trozo en un plan concreto de Moda: primero las palabras de Moda (detectar) para bodas, galas, deporte y trabajo; después unas del viaje, de día
     y de noche. Lo que no se entiende queda sin plan y la app se lo pregunta a la IA del servidor (/api/plan). Un trozo de noche escrito en el día («cena») pasa a la
     noche. itinerario() reparte un texto pegado por días («Día 2», «martes», «5/12», «5 de diciembre») y franjas («por la noche») ---------- */
  const PV_CORTE = /\s*(?:[,;\n.]+|\s\+\s|\by luego\b|\bluego\b|\by despu[eé]s\b|\bdespu[eé]s\b|\bm[aá]s tarde\b|\by\b|\be\b|\bthen\b|\band\b|\bafter that\b)\s*/i;
  const PV_N = [['E7', /nochevieja|fin de ano|new year/], ['N3', /discoteca|bailar|baile|fiesta|salsa|\bclub\b|party|dancing|clubbing/], ['N4', /teatro|opera|clasic|ballet|auditorio|sinfonic|zarzuela|musical\b|theatre|theater/],
    ['N5', /concierto|festival|\brock\b|\bpop\b|concert|\bgig\b/], ['N2', /elegante|restaurante|aniversario|michelin|fine dining|romantic/], ['N1', /copas|\bcopa\b|tapas|tapeo|\bbar\b|bares|cerveza|vino|informal|amig|drinks|\bpub\b/],
    ['V4', /cena|cenar|dinner|cenamos/]];
  const PV_D = [['Playa', /playa|piscina|\bcalas?\b|beach|\bpool\b|banar|snorkel/], ['V1', /vuelo|avion|aeropuerto|\btren\b|flight|airport|\btrain\b|llegada|llegamos|aterriza|\bida\b|vuelta a casa/],
    ['S4', /senderismo|trekking|hiking|montana|escalada/], ['V3', /naturaleza|\bcampo\b|\bruta\b|bosque|\blago\b|cascada|nature|\brio\b/], ['D5', /excursion|parque|picnic|aire libre|\bbarco\b|\bpark\b|zoo|acuario/],
    ['D4', /comida familiar|comida formal|familia|suegros|cumple|bautizo/], ['V2', /museo|visita|visitar|turismo|monumento|catedral|casco|centro|ciudad|free tour|\btour\b|mercado|castillo|palacio|sightseeing|museum|explorar|conocer|recorrer|comer|comida|almuerzo|almorzar|lunch|galeria|exposicion|barrio/],
    ['D1', /compras|tiendas|shopping|recados|paseo|pasear|\bwalk\b|mercadillo/], ['D3', /\bcafe\b|merienda|brunch|coffee|desayuno/]];
  const PV_MARCA = /^\s*(?:(?:el\s+)?(?:lunes|martes|mi[eé]rcoles|jueves|viernes|s[aá]bado|domingo|monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b[\s,]*)?(?:(?:d[ií]a|day)\s*\d{1,2}\b|\d{1,2}\s*[\/.-]\s*\d{1,2}\b|\d{1,2}\s*(?:de\s+)?(?:ene|feb|mar|abr|may|jun|jul|ago|sep|oct|nov|dic|jan|apr|aug|dec)[a-záéíóú]*\b)?\s*[:.\-–)]?\s*/i;
  const limpiaTrozo = s => { let x = String(s || '').trim(), y; do { y = x; x = x.replace(/^(?:y|luego|despu[eé]s|vamos a|iremos a|nos vamos a|vamos al|ir a|ir al|irnos a|queremos|quiero|a la|al|a|el|la|los|las|un|una|por la (?:mañana|tarde|noche)|de (?:día|noche))\s+/i, '').replace(/^[:\-–·]\s*/, '').trim(); } while (x !== y);
    return x.charAt(0).toUpperCase() + x.slice(1, 60); };
  // 20/11 (Gabriela, panel: «para por la noche te pongo a comer quesadillas en un restaurante, me pones un vestido con unos tenis»): de noche, un plan de día («comer»,
  // «museo», «paseo») es la cena del viaje (V4: tacón, sandalia de tacón, botín, mocasín o bailarina); el viaje (V1), el deporte, la noche y los eventos se quedan
  const nocheSub = s => !s || /^[NES]/.test(s) || s === 'V1' || s === 'V4' ? s : 'V4';
  function trozoPlan(txt, noche) {
    const n = ' ' + norm(txt).replace(/[^a-z0-9ñ ]/g, ' ') + ' ', d = detectarSub(txt, null, noche ? 21 : 12, true), de = L => (L.find(([, r]) => r.test(n)) || [])[0] || null;
    if (d && /^[EOS]/.test(d)) return { sub: d, noche: noche || ['E1', 'E3', 'E4', 'E7'].includes(d) };
    if (noche) { const x = de(PV_N) || de(PV_D.filter(([k]) => k !== 'Playa')) || (d === 'D2' ? 'N1' : d); return { sub: nocheSub(x), noche: true }; }
    const x = de(PV_D); if (x) return { sub: x, noche: false };
    const y = de(PV_N); if (y) return { sub: y, noche: true }; // «cena» escrita en el día: es de noche
    return { sub: d || null, noche: !!d && /^N/.test(d) };
  }
  // los trozos de lo que escribió para un día (f: 'd' o 'n'), con su plan o sin él
  const planesDeTexto = (txt, noche) => String(txt || '').split(PV_CORTE).map(limpiaTrozo).filter(x => x.length > 1).map(x => { const r = trozoPlan(x, noche); return { txt: x, sub: r.sub, f: r.noche ? 'n' : 'd' }; });
  const MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'], MESES_EN = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
  const SEMANA = [['domingo', 'sunday'], ['lunes', 'monday'], ['martes', 'tuesday'], ['miercoles', 'wednesday'], ['jueves', 'thursday'], ['viernes', 'friday'], ['sabado', 'saturday']];
  function itinerario(txt, N, desde) {
    const ms = d => Date.parse(d + 'T12:00:00Z'), y0 = +desde.slice(0, 4), out = []; let i = 0, marcas = 0;
    const deFecha = (dd, mm) => { for (const y of [y0, y0 + 1]) { const k = Math.round((Date.UTC(y, mm - 1, dd, 12) - ms(desde)) / 864e5); if (k >= 0 && k < N) return k; } return null; };
    for (const lin of String(txt || '').split(/\n+/)) {
      const n = norm(lin); let k = null, m;
      if ((m = n.match(/\b(?:dia|day)\s*(\d{1,2})\b/))) k = +m[1] - 1;
      else if ((m = n.match(/\b(\d{1,2})\s*[\/.-]\s*(\d{1,2})\b/))) k = deFecha(+m[1], +m[2]);
      else if ((m = n.match(/\b(\d{1,2})\s*(?:de\s+)?([a-z]{3})[a-z]*\b/)) && (MESES.includes(m[2]) || MESES_EN.includes(m[2]))) k = deFecha(+m[1], (MESES.includes(m[2]) ? MESES.indexOf(m[2]) : MESES_EN.indexOf(m[2])) + 1);
      else { const w = SEMANA.findIndex(ws => ws.some(x => new RegExp('\\b' + x + '\\b').test(n))); if (w >= 0) for (let j = 0; j < N; j++) if (new Date(ms(desde) + j * 864e5).getUTCDay() === w) { k = j; break; } }
      if (k != null && k >= 0 && k < N) { i = k; marcas++; }
      // la franja: «por la noche: …» vale para lo que sigue en la línea; «por la mañana» o «por la tarde» la devuelve al día
      let f = null; const cuerpo = lin.replace(PV_MARCA, '');
      for (const tz of cuerpo.split(/(\bpor la (?:mañana|manana|tarde|noche)\b|\bde noche\b|\bat night\b|\bin the (?:morning|afternoon|evening)\b|\bnoche\s*:)/i)) {
        const tn = norm(tz); if (!tn) continue;
        if (/^(por la noche|de noche|at night|in the evening|noche\s*:)$/.test(tn)) { f = 'n'; continue; } if (/^(por la (manana|tarde)|in the (morning|afternoon))$/.test(tn)) { f = 'd'; continue; }
        for (const p of planesDeTexto(tz, f === 'n')) if (!/^(?:dia|day)\s*\d+$/i.test(norm(p.txt)) && !SEMANA.some(ws => ws.includes(norm(p.txt)))) out.push({ i, ...p });
      }
    }
    return { partes: out, marcas };
  }
  const diaMas = (d, n) => { const x = new Date(d + 'T12:00:00Z'); x.setUTCDate(x.getUTCDate() + n); return x.toISOString().slice(0, 10); };
  // 06/12 (Gabriela, panel: «en los hombres puedes preguntar si quieren llevar camisas, sudaderas, camisetas y polos… las preguntas no son iguales para un perfil de hombre
  // o de mujer»): lo que marca en «¿Qué llevas para arriba?» (o.arriba) deja en la maleta solo esas partes de arriba (y, en mujer, vestidos solo si los marca). Si con eso no
  // queda ninguna, no se filtra. Las capas (cárdigan, chaleco) y lo de deporte no cuentan
  const GR_ARR = { camisetas: /^(camiseta(?!_tirantes)|henley)/, camisas: /^(camisa|blusa)/, polos: /^polo/, sudaderas: /^sudadera/, jerseis: /^jersey/, tops: /^(top(?!_deportivo)|body|camiseta_tirantes)/ };
  function conArriba(o) {
    const sel = (o.arriba || []).filter(k => GR_ARR[k] || k === 'vestidos'); if (!sel.length) return o;
    const H = o.perfil?.ropa === 'hombre', grA = H ? { ...GR_ARR, camisetas: /^(camiseta|henley)/ } : GR_ARR;
    const es = p => { const f = ficha(p, {}); return p.tipo === 'Vestidos' ? 'vestido' : p.tipo === 'Arriba' && f.cat !== 'capa' && f.subtipo !== 'top_deportivo' ? f.subtipo || '' : null; };
    const vale = p => { const s = es(p); if (s == null) return true; if (s === 'vestido') return H || sel.includes('vestidos'); return sel.some(k => grA[k] && grA[k].test(s)); };
    const ps = (o.prendas || []).filter(vale);
    return ps.some(p => p.tipo === 'Arriba' && es(p) != null) ? { ...o, prendas: ps } : o;
  }
  function planViaje(o) {
    o = conArriba(o);
    const N = o.dias.length, ocio = o.motivo !== 'Oficina', lugar = o.lugar || 'ciudad', fecha = i => diaMas(o.desde, i), extras = o.extras || [];
    const altas = (o.prendas || []).map(p => String(p.creada || '').slice(0, 10)).filter(Boolean).sort(), ALTA_MEDIA = altas[Math.floor(altas.length / 2)] || '9999';
    const byId = new Map((o.prendas || []).map(p => [p.id, p])), T = N <= 4 || (o.maleta?.Calzado && o.maleta.Calzado <= 2) ? N : Math.max(2, Math.min(Math.ceil(N / 2), 5)), usos = new Map(), usosDia = new Map(), hechos = new Set(), plan = [];
    // 21/11: la ropa de cada día sin bolso ni accesorios; de día y de noche del mismo día, no la misma ropa con otro bolso (con lo aprendido de cada persona, el look que más le
    // gusta salía dos veces el mismo día)
    const ropaDia = new Map(), nuc = x => x.ids.filter(id => !['Bolsos', 'Accesorios'].includes(byId.get(id)?.tipo)).sort().join();
    // 06/12 (Gabriela, panel: «si te pongo que quiero un pantalón y un par de zapatos, intenta cambiar la parte de arriba, pero no me pongas lo mismo de noche… las personas
    // se bañan y se cambian de ropa»): la parte de arriba (o el vestido) de cada día, para que la noche no la repita, y en todo el viaje, primero las que aún no han salido
    const arribaDia = new Map(), tops = ids => ids.filter(id => { const p = byId.get(id); return p && (p.tipo === 'Vestidos' || (p.tipo === 'Arriba' && ficha(p, {}).cat !== 'capa')); });
    // 18/11 (Gabriela, panel: «que le puedas decir si vas a salir de fiesta qué día, si vas a cenar y ese tipo de planes y lo tenga en cuenta»): los planes con su día
    // (o.planes = [{ i, sub }]): los de noche (N*, E1, E3, E4, V4) son una noche fija ese día; los de día (D*, E2, E6, V3, «Playa») cambian el plan de ese día
    const SUBN = /^(N\d|E[134]|V4)$/, nomSub = id => { const x = SUBS.get(id); return x ? { nombre: x.nombre, en: x.en || x.nombre } : {}; };
    const ocSub = id => id === 'Playa' ? 'Playa' : /^N/.test(id) ? 'Noche' : /^E/.test(id) ? 'Evento' : /^D/.test(id) ? 'Diario' : /^S/.test(id) ? 'Deporte' : /^O/.test(id) ? 'Oficina' : 'Viaje';
    // 20/11 (la maleta de verdad): cada plan con su franja (f: 'd' de día, 'n' de noche; los de antes, por su plan) y su orden. En cada franja, un look para todo lo que
    // cuenta, el del plan más arreglado («cena y luego a bailar», con la ropa de la cena), y la playa y el deporte, cada uno con el suyo, en su orden y a su hora
    // 04/12 (Gabriela, 3723, la maleta de Benidorm): lo que se escribe como «Casa», «hotel» o «descansar» no lleva look (salía como cena elegante o turismo)
    const CASA = /^(?:en\s+(?:el\s+|la\s+)?)?(?:casa|hotel|apartamento|piso|airbnb|habitacion)\b|^(?:descans|relax|quedarnos|quedarme|dormir|siesta|nada\b|libre\b|sin plan)/, casa = new Set();
    (o.planes || []).forEach(x => { if (x && x.txt && CASA.test(norm(x.txt).trim())) casa.add(x.i + (x.f === 'n' ? 'n' : 'd')); });
    const suyos = (o.planes || []).filter(x => x && x.sub && x.i >= 0 && x.i < N && !(x.txt && CASA.test(norm(x.txt).trim()))).map((x, k) => { const f = x.f === 'n' || x.f === 'd' ? x.f : SUBN.test(x.sub) ? 'n' : 'd';
      return { ...x, f, sub: f === 'n' ? nocheSub(x.sub) : x.sub, k: x.k ?? k }; }); // de noche, lo que la IA del servidor dé de día, también a la cena del viaje
    const formDe = s => SUBS.get(s)?.form?.[0] ?? 2, clase = s => s === 'Playa' ? 'playa' : /^S/.test(s) ? 'deporte' : 'resto';
    const grupos = (i, f) => { const g = [];
      for (const x of suyos.filter(x => x.i === i && x.f === f).sort((a, b) => a.k - b.k)) { const c = clase(x.sub), y = c === 'resto' ? g.find(z => z.c === c) : g.at(-1)?.c === c ? g.at(-1) : null;
        if (y) { y.txts.push(x.txt); if (formDe(x.sub) > formDe(y.sub)) y.sub = x.sub; } else g.push({ c, sub: x.sub, txts: [x.txt] }); }
      return g.map(y => ({ sub: y.sub, txt: y.txts.filter(Boolean).join(' · ').slice(0, 80) || null })); };
    const qDe = (s, noche) => { if (s === 'Playa') return { plan: 'Playa', oc: 'Playa' }; const oc = ocSub(s);
      return noche ? { plan: oc === 'Viaje' ? 'Viaje' : oc, sub: s, oc: oc === 'Viaje' ? 'Noche' : oc, ...nomSub(s) } : { plan: oc, sub: s, oc: oc === 'Viaje' ? o.motivo : oc, ...nomSub(s) }; };
    const HORAS_D = [[12], [11, 16], [10, 13, 16], [10, 12, 15, 17]], HORAS_N = [[21], [20, 23], [20, 22, 23]];
    const deDia = (i, w) => !ocio ? { plan: o.motivo, oc: o.motivo } : N === 1 ? { plan: 'Viaje', sub: 'V2', oc: o.motivo } : i === 0 || i === N - 1 ? { plan: 'Viaje', sub: 'V1', oc: o.motivo }
      : lugar === 'playa' && w.max >= 25 ? ((i - 1) % 3 < 2 ? { plan: 'Playa', oc: 'Playa' } : { plan: 'Viaje', sub: 'V2', oc: o.motivo })
      : lugar === 'campo' ? { plan: 'Viaje', sub: (i - 1) % 3 < 2 ? 'V3' : 'V2', oc: o.motivo } : { plan: 'Viaje', sub: 'V2', oc: o.motivo };
    // las noches: las señaladas en su fecha; el evento que se marca sin fecha señalada, el penúltimo día; las libres, lejos de las demás
    const noches = [];
    for (let i = 0; i < N; i++) { const g = grupos(i, 'n').slice(0, 3), hs = HORAS_N[g.length - 1]; g.forEach((x, j) => noches.push({ i, ...qDe(x.sub, true), ...(x.txt ? { txt: x.txt } : {}), hora: hs?.[j] ?? 21, K: .01, suyo: 1 })); }
    for (let i = 0; i < N - 1; i++) { const s = SENALADAS.find(x => x.md === fecha(i).slice(5)); if (s && !noches.some(y => y.i === i)) noches.push({ i, plan: s.sub === 'E7' ? 'Evento' : 'Viaje', sub: s.sub, oc: s.sub === 'E7' ? 'Evento' : 'Noche', nombre: s.nombre, en: s.en, K: .001, senal: 1 }); }
    const sen = noches.filter(x => x.senal).length;
    if (extras.includes('Evento') && !sen && !suyos.length) noches.push({ i: Math.max(0, N - 2), plan: 'Evento', oc: 'Evento', K: .01 });
    const tot = N <= 2 ? 0 : lugar === 'playa' ? Math.min(3, Math.ceil((N - 1) / 4)) : lugar === 'campo' ? (N >= 8 ? 2 : N >= 4 ? 1 : 0) : Math.min(4, Math.ceil((N - 1) / 3));
    let libres = !extras.includes('Noche') ? 0 : ocio ? Math.max(0, tot - noches.length) : 0;
    if (extras.includes('Noche') && !libres && !noches.length && (o.nocheMano || !ocio)) libres = 1; // si ella la marca a mano (o es de trabajo, como antes), al menos una
    // 04/12 (cuestionario): «¿cuántas salidas?» manda; se reparten lejos unas de otras y nunca la noche del último día, que se vuelve
    const conNoches = Number.isInteger(o.noches); if (conNoches) libres = Math.max(0, Math.min(o.noches, N - 1) - noches.length);
    const huecos = conNoches ? Array.from({ length: Math.max(1, N - 1) }, (_, k) => k) : N >= 3 ? Array.from({ length: N - 2 }, (_, k) => k + 1) : Array.from({ length: N }, (_, k) => k);
    for (let k = 0; k < libres; k++) {
      const ds = huecos.filter(i => !noches.some(x => x.i === i)); if (!ds.length) break;
      const lejos = i => noches.length ? Math.min(...noches.map(x => Math.abs(x.i - i))) : (!ocio ? i : 0); // de trabajo, como antes: la última noche
      const i = ds.reduce((a, b) => lejos(b) > lejos(a) ? b : a);
      noches.push(ocio ? { i, plan: 'Viaje', sub: 'V4', oc: 'Noche', K: .01 } : { i, plan: 'Noche', oc: 'Noche', K: .01 });
    }
    const calz = l => { const k = CALZ_VIAJE[lugar], z = l.calzado; return k && z?._f ? k(z._f) : 0; };
    const elegir = (i, q, hora) => {
      // de día, el zapato y el bolso que ya llegaron a su tope no se prueban (el motor enseña cada look con su mejor zapato, y si no, saldría siempre el mismo); si sin ellos
      // no sale nada, vuelven: no es un veto
      // 04/12 (Gabriela, 3723: «que me recomiende llevar 3 pares de zapatos, 3 pantalones… debe ser económico»): una maleta corta lleva un abrigo, dos pares, dos de abajo,
      // un vestido y un bolso; cada pieza nueva por encima cuesta caro (también de noche), y solo entra si el look mejora de verdad
      const enMaleta = {}; for (const id of usos.keys()) { const t = byId.get(id)?.tipo; if (t) enMaleta[t] = (enMaleta[t] || 0) + 1; }
      // lo que cuesta, en nota (de día 0,36 son 12 puntos y de noche 36); en una noche señalada, como de día, para que su ropa de fiesta entre
      // 04/12 (Gabriela, notas de voz 3731–3734: «genera un cuestionario… cuántos tipos de zapatos quieres, cuántas noches vas a salir, cuántos jeans»): lo que contesta
      // (o.maleta: Calzado, Abajo, Abrigo) es su tope y pasarse cuesta el triple
      const MAL = o.maleta || {}, LIM = { Abrigo: MAL.Abrigo || (N <= 4 ? 1 : 2), Calzado: MAL.Calzado || (N <= 4 ? 2 : 3), Abajo: MAL.Abajo || (N <= 3 ? 2 : N <= 6 ? 3 : 4), Vestidos: N <= 3 ? 1 : 2, Bolsos: N <= 6 ? 2 : 3 }, CARO = { Abrigo: .36, Calzado: .24, Abajo: .3, Vestidos: .15, Bolsos: .18 };
      // de día, si hay noches, un par menos: el otro es el de la noche
      // (05/12) igual con lo de abajo: de día, uno menos, para que las cenas no salgan con los vaqueros del día
      const limDe = t => (t === 'Calzado' || t === 'Abajo') && hora < 19 && noches.length ? Math.max(1, LIM[t] - 1) : LIM[t];
      // 05/12 (Gabriela, panel: «cuando digo 2 pantalones o falda es para abajo 2 cosas nada más máximo… dije dos abrigos, me pone una americana, una chaqueta y una
      // gabardina… abrigo incluye todo»): lo que contesta es un tope de verdad; en «abrigos» cuenta todo lo que va encima (abrigo, chaqueta, americana, cárdigan)
      const grupoMal = p => !p ? null : p.tipo === 'Abrigo' || (p.tipo === 'Arriba' && ficha(p, {}).cat === 'capa') ? 'Abrigo' : p.tipo;
      const enGrupo = {}; for (const id of usos.keys()) { const g = grupoMal(byId.get(id)); if (g) enGrupo[g] = (enGrupo[g] || 0) + 1; }
      const cabe = c => Object.entries(MAL).every(([g, n]) => (enGrupo[g] || 0) + c.x.ids.filter(id => !usos.has(id) && grupoMal(byId.get(id)) === g).length <= n);
      const nuevaCuesta = t => limDe(t) != null && (enMaleta[t] || 0) >= limDe(t) ? CARO[t] * (MAL[t] ? 3 : 1) / (q.senal ? .03 : K) * ((enMaleta[t] || 0) - limDe(t) + 1) : 0;
      // 05/12 (Gabriela, panel: «una americana… tiene muchísimos más abrigos que abriguen más… no va a salir a un evento… es ocio»): en un viaje de ocio, primero sin
      // americanas, salvo en una noche señalada o un evento; si sin ellas no sale nada con un zapato suyo, con ellas
      // 06/12: primero, sin las partes de arriba (ni vestidos) que ya han salido en el viaje; si así no sale un look con un zapato suyo, con todas (la noche nunca repite la del día)
      if (!q.topNuevo) { const ya = new Set([...usos.keys()].filter(id => tops([id]).length));
        if (ya.size) { const m = elegir(i, { ...q, topNuevo: 1, prendas: (q.prendas || o.prendas).filter(p => !ya.has(p.id)) }, hora); if (m && m.l.calzado && !m.l.calzado.muestra) return m; } }
      if (ocio && !q.senal && !q.sinAm && q.plan !== 'Evento' && !/^E/.test(q.sub || '') && (q.prendas || o.prendas).some(p => ficha(p, {}).subtipo === 'americana')) {
        const m = elegir(i, { ...q, sinAm: 1, prendas: (q.prendas || o.prendas).filter(p => ficha(p, {}).subtipo !== 'americana') }, hora);
        if (m && m.l.calzado && !m.l.calzado.muestra) return m; }
      // 04/12 (Gabriela, 3723): con frío (de noche, la mínima; de día, la media, 15° o menos), primero sin vestidos ni faldas, salvo en una noche señalada
      const w0 = o.dias[i], tR = hora >= 19 ? w0.min + 1 : (w0.t ?? Math.round((2 * w0.max + w0.min) / 3));
      if (!q.senal && !q.conFrio && tR <= 15 && q.plan !== 'Playa' && !/^S/.test(q.sub || '')) {
        const m = elegir(i, { ...q, conFrio: 1, prendas: (q.prendas || o.prendas).filter(p => p.tipo !== 'Vestidos' && !/^falda/.test(ficha(p, {}).subtipo || '')) }, hora);
        if (m && m.l.calzado && !m.l.calzado.muestra && tR >= (m.l.calzado._f?.tmin ?? -99)) return m; }
      // primero, con lo que ya va en la maleta en los tipos que llegaron a su tope; si con eso no sale nada (por el tiempo o por el plan), con todo
      const topes = q.senal || q.conMaleta ? [] : Object.keys(LIM).filter(t => (enMaleta[t] || 0) >= limDe(t));
      if (topes.length) { const m = elegir(i, { ...q, conMaleta: 1, prendas: (q.prendas || o.prendas).filter(p => !topes.includes(p.tipo) || usos.has(p.id)) }, hora); if (m && m.l.calzado && !m.l.calzado.muestra) return m; }
      const lleno = id => { const p = byId.get(id); return p && ['Calzado', 'Bolsos'].includes(p.tipo) && (usosDia.get(id) || 0) >= T; };
      const sin = hora < 19 && [...usosDia.keys()].some(lleno) ? (o.prendas || []).filter(p => !lleno(p.id)) : null;
      if (sin && !q.conTodo) { const m = elegir(i, { ...q, conTodo: 1, prendas: sin }, hora); if (m) return m; }
      const w = o.dias[i], r = looks({ prendas: q.prendas || o.prendas, tiempo: w, plan: q.plan, perfil: o.perfil, n: 14, hoy: fecha(i), hora, pro: o.pro, colorEstacion: o.colorEstacion, complementos: true, ...(q.sub ? { sub: q.sub } : {}) });
      let ls = (r.looks.length ? r.looks : r.casi).map(l => ({ l, x: aPropuesta(l) })).filter(({ x }) => x.ids.length && !hechos.has(x.ids.slice().sort().join()));
      // las noches, con un zapato suyo de los que pide el plan (la cena del viaje: sandalia de tacón, tacón, botín, mocasín o bailarina) si alguno de los 14 lo lleva; las señaladas,
      // además, con vestido si lo hay (Nochevieja: vestido y tacón o sandalia de tacón). Si su clóset no los tiene, sale lo de siempre y, en Nochevieja, «lo ideal» de muestra
      // 04/12 (Gabriela, 3723: «es ilógico que me recomiende vestidos con el frío que hay… en función de la temperatura»): el frío de esa franja (de noche, la mínima;
      // de día, la media): si sale otra cosa, ni vestido ni falda por debajo de 16° (salvo en una noche señalada) ni un zapato por debajo de su mínima
      const tRef = hora >= 19 ? w.min + 1 : (w.t ?? Math.round((2 * w.max + w.min) / 3));
      if (q.plan !== 'Playa' && !/^S/.test(q.sub || '')) {
        const pierna = ({ l }) => !q.senal && tRef <= 15 && (!!l.vestido || /^falda/.test(l.abajo?._f?.subtipo || '')), pie = ({ l }) => !!l.calzado?._f && tRef < (l.calzado._f.tmin ?? -99);
        if (ls.some(c => !pie(c))) ls = ls.filter(c => !pie(c)); if (ls.some(c => !pierna(c))) ls = ls.filter(c => !pierna(c)); } // primero los pies: un vestido largo con botas abriga más que un destalonado
      // y con un zapato suyo, que es el que va en la maleta (si alguno de los 14 lo lleva): sin él, el look salía sin calzado
      { const suyo = ({ l }) => !!l.calzado && !l.calzado.muestra; if (ls.some(suyo)) ls = ls.filter(suyo); }
      const Sb = q.sub && (q.senal || hora >= 19) && SUBS.get(q.sub);
      if (Sb) { const zap = ({ l }) => l.calzado && !l.calzado.muestra && (Sb.calzado_si || []).includes(l.calzado._f.subtipo), ves = ({ l }) => l.vestido && !l.vestido.muestra && (Sb.vestido_si || []).includes(l.vestido._f.subtipo);
        let si = q.senal ? ls.filter(c => zap(c) && ves(c)) : []; if (!si.length) si = ls.filter(zap); if (si.length) ls = si; }
      // 20/11 (Gabriela: «me pones combinaciones muy feas… un vestido bonito con unas zapatillas»): de noche, ni vestido ni falda con zapatillas si sale otra cosa
      if (hora >= 19 && !/^S/.test(q.sub || '')) { const feo = ({ l }) => l.calzado?._f?.subtipo === 'zapatillas' && (!!l.vestido || /^falda/.test(l.abajo?._f?.subtipo || '')); if (ls.some(c => !feo(c))) ls = ls.filter(c => !feo(c)); }
      const yaHoy = ropaDia.get(i); if (yaHoy && ls.some(c => !yaHoy.has(nuc(c.x)))) ls = ls.filter(c => !yaHoy.has(nuc(c.x)));
      if (Object.keys(MAL).length) ls = ls.filter(cabe); // el tope que contestó no se pasa nunca: sin ningún look que quepa, ese rato se queda sin look
      { const hoy = arribaDia.get(i), deHoy = c => !!hoy && tops(c.x.ids).some(id => hoy.has(id)), estrena = c => tops(c.x.ids).length > 0 && tops(c.x.ids).every(id => !usos.has(id));
        if (ls.some(c => !deHoy(c))) ls = ls.filter(c => !deHoy(c)); if (ls.some(estrena)) ls = ls.filter(estrena); }
      if (!ls.length) return null;
      const K = q.K || .03, max = Math.max(...ls.map(({ l }) => l.nota ?? 0)), noche = hora >= 19;
      let mejor = null, min = 1e9;
      // 05/12 (Gabriela, panel, la maleta de Pablo: «tiene que jugar también con las últimas cosas que se añaden… se quieren estrenar»; «le puse dos pares y en todo
      // el viaje solamente lleva unas botas… va a caminar por la ciudad»; «una americana… tiene muchísimos más abrigos que abriguen más… es ocio»), en nota:
      // estrenar lo último que se subió (−0,05 cada prenda, hasta 3), zapato para andar en los planes de día (zapatillas −0,2; tacón +0,2;
      // de vestir +0,12), de noche sin zapatillas (+0,1), en un viaje de ocio la americana no es el abrigo (+0,2, salvo noche señalada o evento) y el abrigo nuevo
      // que no abriga para la mínima del viaje (+0,1)
      const Kef = q.senal ? .03 : K, dia = hora < 19, andar = dia && q.plan !== 'Playa' && !/^[SOE]/.test(q.sub || ''), tMinViaje = Math.min(...o.dias.map(w => w.min));
      // «lo último que se añade»: lo subido en los 21 días de antes del viaje y después del grueso del clóset (la mediana de las fechas de alta), sin estrenar
      const estrena = p => p && !(p.usos?.length) && p.creada && String(p.creada).slice(0, 10) > ALTA_MEDIA && Date.parse(o.desde) - Date.parse(p.creada) <= 21 * 864e5;
      const extraViaje = c => { let x = 0, n = 0; for (const id of c.x.ids) { const p = byId.get(id); if (estrena(p) && n < 3) { n++; x -= .05; } if (p?.tipo === 'Abrigo' && !usos.has(id) && (ficha(p, {}).tmin ?? 0) > tMinViaje + 2) x += .1; }
        const z = c.l.calzado && !c.l.calzado.muestra ? c.l.calzado._f : null;
        if (z && andar) x += z.subtipo === 'zapatillas' ? -.2 : (z.tacon_num || 0) >= 2 ? .2 : (z.form ?? 2) >= 3 ? .12 : 0; else if (z && !dia && !/^S/.test(q.sub || '') && z.subtipo === 'zapatillas') x += .1;
        if (ocio && !q.senal && q.plan !== 'Evento' && !/^E/.test(q.sub || '') && c.x.ids.some(id => ficha(byId.get(id) || {}, {}).subtipo === 'americana')) x += .2;
        return x / Kef; };
      for (const c of ls) {
        let s = (max - (c.l.nota ?? 0)) / K + calz(c.l) + extraViaje(c);
        for (const id of c.x.ids) { const p = byId.get(id); if (!p) continue; const n = usos.get(id) || 0;
          if (!n) s += 1 + nuevaCuesta(p.tipo); else if (p.tipo === 'Arriba' && ficha(p, {}).cat !== 'capa') s += 2.2 * n;
          if (!noche && ['Calzado', 'Bolsos'].includes(p.tipo) && (usosDia.get(id) || 0) >= T) s += 1.5 * ((usosDia.get(id) || 0) - T + 1); } // cada uso de más, más caro
        if (s < min) { min = s; mejor = c; } }
      return mejor;
    };
    // si el plan no da ningún look (sin bañador para la playa, nada de fiesta), el de siempre: turismo a pie, el día de diario o la noche de salir
    const reserva = q => q.plan === 'Playa' ? { ...q, plan: 'Viaje', sub: 'V2', oc: o.motivo } : q.sub && (q.sub === 'E7' || q.plan === 'Evento') ? { ...q, plan: 'Evento', sub: null, senal: 0 }
      : q.sub === 'V4' || (q.sub && q.plan === 'Noche') ? { ...q, plan: 'Noche', sub: null, senal: 0 } : q.sub ? { ...q, plan: ocio ? 'Diario' : o.motivo, sub: null }
      : q.plan === 'Evento' ? { ...q, plan: 'Noche' } : null; // 18/11: antes, un evento sin sub volvía a sí mismo y, sin ningún look, no salía del bucle
    const poner = (i, q, hora) => {
      let m = elegir(i, q, hora); for (let r = reserva(q); !m && r; r = reserva(r)) m = elegir(i, r, hora);
      if (!m) return; const w = o.dias[i], noche = hora >= 19;
      m.x.ids.forEach(id => { usos.set(id, (usos.get(id) || 0) + 1); if (!noche) usosDia.set(id, (usosDia.get(id) || 0) + 1); }); hechos.add(m.x.ids.slice().sort().join()); (ropaDia.get(i) || ropaDia.set(i, new Set()).get(i)).add(nuc(m.x)); tops(m.x.ids).forEach(id => (arribaDia.get(i) || arribaDia.set(i, new Set()).get(i)).add(id));
      plan.push({ fecha: fecha(i), oc: q.oc, sub: q.sub || null, ...(q.nombre ? { nombre: q.nombre, en: q.en } : {}), ...(q.txt ? { txt: q.txt } : {}), hora, ids: m.x.ids, zspec: m.x.zspec, como: m.x.como, w: { max: w.max, min: w.min, lluvia: w.lluvia, clave: w.clave } });
    };
    // 05/12 (Gabriela, panel: «que se pudiese volver a hacer uno de los outfits de un día… reintentar, recrear el outfit para ver si me gusta más otra opción»): con
    // o.solo = { i, hora, sub, oc, senal }, solo ese rato, con el resto del viaje (o.previos) ya en la maleta y sin repetir lo que no le gustó (o.excluir, claves de ids)
    if (o.solo) { const { i, hora, sub, oc, senal } = o.solo;
      for (const d of o.previos || []) { if (d.fecha === fecha(i) && d.hora === hora) continue; const k = (d.ids || []).slice().sort().join(); (d.ids || []).forEach(id => { usos.set(id, (usos.get(id) || 0) + 1); if (d.hora < 19) usosDia.set(id, (usosDia.get(id) || 0) + 1); });
        hechos.add(k); const j = (o.dias || []).findIndex((_, x) => fecha(x) === d.fecha); if (j >= 0) { (ropaDia.get(j) || ropaDia.set(j, new Set()).get(j)).add(nuc({ ids: d.ids || [] })); tops(d.ids || []).forEach(id => (arribaDia.get(j) || arribaDia.set(j, new Set()).get(j)).add(id)); } }
      for (const k of o.excluir || []) hechos.add(k);
      const q = hora >= 19 ? (senal ? { plan: sub === 'E7' ? 'Evento' : 'Viaje', sub, oc, senal: 1, K: .001 } : { ...qDe(sub || 'V4', true), K: .01 }) : sub && sub !== 'V1' && sub !== 'V2' ? qDe(sub, false) : deDia(i, o.dias[i]);
      poner(i, q, hora); return { plan, T }; }
    // primero las señaladas (su ropa de fiesta entra antes de que el ahorro de la maleta la deje fuera), después los días y al final las demás noches
    noches.filter(q => q.senal).forEach(q => poner(q.i, q, 21));
    o.dias.forEach((w, i) => { const g = grupos(i, 'd').slice(0, 4); if (!g.length) return casa.has(i + 'd') ? null : poner(i, deDia(i, w), 12);
      g.forEach((x, j) => poner(i, { ...qDe(x.sub, false), ...(x.txt ? { txt: x.txt } : {}) }, HORAS_D[g.length - 1][j])); });
    noches.filter(q => !q.senal).forEach(q => poner(q.i, q, q.hora || 21));
    plan.sort((a, b) => a.fecha.localeCompare(b.fecha) || a.hora - b.hora);
    return { plan, T };
  }
  function aPropuesta(l) {
    const ps = ['capa', 'arriba', 'base_interior', 'abajo', 'vestido', 'bano', 'calzado', 'bolso', 'accesorio', 'accesorio2', 'joya'].map(k => l[k]).filter(p => p && !p.muestra);
    return { ids: ps.map(p => p.id), ocasion: l.ctx.ocasion, formula: l.formula?.id, estilos: l.formula?.estilos || [], fmedia: l.campos?.form_media, nombre: l.formula?.nombre, porque: l.formula?.porque, como: l.campos.como === 'por_dentro' ? 'por dentro' : l.campos.como, zspec: zapatoDe(l), faltaCapa: !!l.faltaCapa || !!l.capa?.muestra, capaFalta: l.capa?.muestra ? 'un chal o una estola' : l.faltaCapa ? capaQueFalta(l) : null, nota: l.nota }; // Z8: la estola de muestra no se pinta; se avisa
  }
  /* 08/11 (Gabriela: «uno escanea piezas en tiendas y que la app le diga un porcentaje de utilidad, es decir, si tendría muchas combinaciones en su clóset»):
     la prenda que aún no tienes se prueba con tu ropa en su temporada (dos temperaturas si vale para mucho tiempo) y en todas las ocasiones en que puede salir;
     de su categoría solo entra ella, así que todos los looks la llevan. Utilidad: de tus prendas que se llevarían con ella en esa temporada (lo de abajo para
     una de arriba, lo de arriba para una de abajo, calzado y abrigo para un vestido…), cuántas salen con ella en algún look bueno. Además, lo que ya tienes igual. */
  const CON_TIPO = { Arriba: ['Abajo'], Abajo: ['Arriba'], Vestidos: ['Calzado', 'Abrigo'], Abrigo: ['Arriba', 'Abajo', 'Vestidos'], Calzado: ['Arriba', 'Abajo', 'Vestidos'], Bolsos: ['Arriba', 'Abajo', 'Vestidos'], Accesorios: ['Arriba', 'Abajo', 'Vestidos'] };
  function utilidad(o) {
    const p = o.prenda, f = ficha(p, {}), lo = Math.max(f.tmin ?? 5, 0), hi = Math.min(f.tmax ?? 28, 32), min = R.puntos.umbrales.pasable;
    const temps = hi - lo >= 12 ? [lo + 4, hi - 4] : [Math.round((lo + hi) / 2)], tiempos = temps.map(t => ({ t, max: t + 3, min: t - 6 }));
    const resto = (o.prendas || []).filter(x => x.id !== p.id && !x.noMeGusta), dep = soloDeporte(f), ent = { p, _f: f };
    if (f.cat === 'bano') return { bano: true, pct: null, con: [], posibles: 0, nLooks: 0, ocasiones: [], temps, looks: [], tipos: [], parecidas: resto.filter(x => { const g = ficha(x, {}); return g.subtipo === f.subtipo && g.color === f.color; }).map(x => x.id) };
    const ocs = dep ? ['Deporte'] : ['Diario', 'Oficina', 'Noche', 'Evento', 'Viaje', ...(aptoDeporte(ent) ? ['Deporte'] : [])];
    const pool = [p, ...resto.filter(x => ficha(x, {}).cat !== f.cat)], vistos = new Map(), socios = new Set(), enOc = new Set();
    for (const tiempo of tiempos) for (const plan of ocs) {
      const r = looks({ prendas: pool, tiempo, plan, perfil: { ...(o.perfil || {}), usoRopa: null }, n: 8, hoy: o.hoy, hora: plan === 'Noche' ? 20 : 12, excluir: o.excluir, pro: true, colorEstacion: o.colorEstacion, depurar: true, complementos: ['bolso', 'accesorio'].includes(f.cat), parejas: o.parejas || 40 });
      for (const l of r.todos || []) {
        if (l.veto.duros.length || l.casi || l.nota < min) continue;
        const ps = PIEZAS.map(k => l[k]).filter(x => x && !x.muestra); if (!ps.some(x => x.id === p.id)) continue;
        if (plan === 'Deporte' && !ps.some(x => soloDeporte(x._f) || x._f.deportiva)) continue;
        ps.forEach(x => x.id !== p.id && socios.add(x.id)); enOc.add(plan);
        const k = claveLook(l), y = vistos.get(k); if (!y || y.nota < l.nota) vistos.set(k, l);
      }
    }
    const ctxs = tiempos.map(w => contexto(w, 'Diario', { hora: 12 }));
    const posibles = resto.filter(x => (CON_TIPO[p.tipo] || []).includes(x.tipo)).filter(x => { const e = { p: x, _f: ficha(x, {}) }; return (dep ? aptoDeporte(e) : !soloDeporte(e._f)) && ctxs.some(c => vaHoy(e, c)); });
    const conEl = posibles.filter(x => socios.has(x.id));
    // los mejores: uno de cada ocasión por turnos (Deporte, al final), sin repetir la pareja principal (la de abajo para una de arriba…) hasta haber probado todas
    const todos = [...vistos.values()].sort((a, b) => b.nota - a.nota), lista = [], usadas = new Set(), N = o.n || 6, clave = l => PIEZAS.map(k => l[k]).filter(x => x && !x.muestra && x.id !== p.id && (CON_TIPO[p.tipo] || []).includes(x.p.tipo)).map(x => x.id).sort().join();
    const porOc = ocs.map(oc => todos.filter(l => l.ctx.ocasion === oc));
    for (let vuelta = 0; lista.length < N && vuelta < 12; vuelta++) for (const ls of porOc) { if (lista.length >= N) break; const l = ls.find(l => !lista.includes(l) && !usadas.has(clave(l))); if (l) { usadas.add(clave(l)); lista.push(l); } }
    for (const l of todos) { if (lista.length >= N) break; if (!lista.includes(l)) lista.push(l); }
    // lo que ya tienes igual: mismo tipo, color y manga (una camiseta roja de manga corta no es la de manga larga abullonada)
    const parecidas = resto.filter(x => { const g = ficha(x, {}); return g.subtipo === f.subtipo && g.color === f.color && (g.manga || '') === (f.manga || '') && !!g.foco === !!f.foco; }).map(x => x.id);
    // 23/11 (Gabriela, por Coordinación: «el jersey pone 100 % utilidad y tiene uno parecido? eso no tiene sentido»): con algo parecido, lo que cuenta es lo que
    // aporta de nuevo. La parecida (las dos primeras) se prueba igual con tu ropa; `aporta` = de tus prendas que irían con ella, las que van con la nueva y con
    // ninguna parecida; `nNuevos` = los looks cuyas otras prendas no salen ya con una parecida. Sin parecidas, null (como antes)
    const pareja = CON_TIPO[p.tipo] || [], otras = (l, sin) => PIEZAS.map(k => l[k]).filter(x => x && !x.muestra && x.id !== sin && (!pareja.length || pareja.includes(x.p.tipo))).map(x => x.id).sort().join();   // la combinación que cuenta: con qué prendas va (lo de abajo para una de arriba…), no el bolso ni los zapatos
    let aporta = null, nNuevos = null, claves = null;
    if (o.claves) claves = [...vistos.values()].map(l => otras(l, p.id));
    if (parecidas.length && !o.sinPar) {
      const yaCon = new Set(), yaK = new Set();
      for (const id of parecidas.slice(0, 2)) { const q = resto.find(x => x.id === id), v = utilidad({ ...o, prenda: q, prendas: resto, sinPar: true, claves: true }); v.con.forEach(x => yaCon.add(x)); v.claves.forEach(k => yaK.add(k)); }
      aporta = posibles.length ? Math.round(100 * conEl.filter(x => !yaCon.has(x.id)).length / posibles.length) : 0;
      nNuevos = [...vistos.values()].filter(l => !yaK.has(otras(l, p.id))).length;
    }
    return { pct: posibles.length ? Math.round(100 * conEl.length / posibles.length) : null, con: conEl.map(x => x.id), posibles: posibles.length, nLooks: vistos.size,
      ocasiones: ocs.filter(x => enOc.has(x)), temps, looks: lista.map(aPropuesta), parecidas, tipos: CON_TIPO[p.tipo] || [], aporta, nNuevos, claves };
  }
  // 16/12 (Gabriela: «si en invierno propone vestidos, que recomiende térmicas»): las medias no son prendas del clóset (recrear las deja fuera), así que el look no
  // las lleva; con un vestido o una falda y frío, la app lo dice en una línea debajo del look. Con el tramo «frío» o más (t_ref por debajo de 11 °C: T5, T6 y T7),
  // 'termicas'; por debajo de 14 °C, 'tupidas' (T4 pide «falda con medias gruesas»). Nada con ropa de hombre, en la playa, en deporte ni bajo techo (cóctel, bodas,
  // gala, teatro, restaurante elegante: el abrigo es para ir y volver, V11). Solo lee: no cambia ningún look
  function medias(o) {
    const pf = perfilMotor(o.perfil, o), plan = o.plan || 'Diario'; if (pf.publico === 'masculino' || ['Playa', 'Deporte'].includes(plan)) return null;
    const fs = (o.prendas || []).filter(Boolean).map(p => ficha(p, pf));
    if (!fs.some(f => (f.cat === 'vestido' && f.subtipo !== 'mono') || (f.cat === 'abajo' && String(f.subtipo).startsWith('falda') && f.subtipo !== 'falda_deportiva'))) return null;
    let ctx; try { ctx = contexto(o.tiempo, plan, { hora: o.hora, sub: o.sub }); } catch (e) { return null; }
    if (o.sub && SUBS.get(o.sub)?.interior) return null;
    // 20/12 (Gabriela, panel: «hoy noche 8 grados, restaurante elegante, y me pone un vestido corto con unos tacones y no me dicen nada, ni medias ni nada»): bajo techo
    // (restaurante elegante, teatro, cóctel, boda, gala), con menos de 12 °C y un vestido o una falda que no sean largos, la nota de medias sale también (Moda, MED-N2)
    if (ctx.bajo_techo) { // 21/12 (Moda, MED-N2c; Marie Claire, 08/12/2026): finas con tejido fluido y zapato de salón o sandalia; tupidas con terciopelo, punto, lana, manga larga o botas
      const pieza = fs.find(f => ['vestido_corto', 'vestido_midi', 'falda_mini', 'falda_midi', 'falda_lapiz'].includes(f.subtipo));
      if (!(ctx.t_ref < 12 && pieza)) return null;
      const z = fs.find(f => f.cat === 'calzado');
      return ['terciopelo', 'punto', 'lana'].includes(pieza.tejido) || pieza.manga === 'larga' || ['botines', 'botas_altas'].includes(z?.subtipo) ? 'tupidas' : 'finas';
    }
    return ctx.t_ref < 11 ? 'termicas' : ctx.t_ref < 14 ? 'tupidas' : null;
  }
  return { iniciar, medias, netoCambios: (cam, prendas) => { const m = new Map((prendas || []).map(p => [p.id, p])); return netoCambios(cam, id => m.has(id) ? ficha(m.get(id), {}) : null); }, subocasiones, fechasHoy, fechasDe, ponerLugar, detectarSub, inferir, planViaje, planesDeTexto, itinerario, afinEstilo, rasgo, txtAfin, ficha: p => ficha(p, {}), ocasionesDe, usoVale, vaHoy, aptoDeporte, soloDeporte, contexto, perfilMotor, looks, juzgar, recrear, aPropuesta, faltas, faltaCon, nombreTipo, claveLook, claveRopa, utilidad, apuntarVistos, recortarVistos, get R() { return R; }, get F() { return F; } };
})();
if (typeof module !== 'undefined') module.exports = Motor;
else if (typeof MOTOR_DATOS !== 'undefined') Motor.iniciar(MOTOR_DATOS.R, MOTOR_DATOS.F, MOTOR_DATOS.S);
