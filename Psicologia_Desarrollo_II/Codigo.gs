/**
 * Tarea de selección de Wason - diseño intergrupo.
 * Sirve la web y guarda las respuestas en la hoja de cálculo.
 * 1) Rellena CONTACTO.  2) Ejecuta "configurar" una vez.  3) Implementa como aplicación web.
 */
const CONTACTO = 'ESCRIBE_AQUI_TU_CORREO';

const HOJA = 'Respuestas';
const RESUMEN = 'Resumen';
const MINUTOS_RESERVA = 30; // un participante sin terminar cuenta para el reparto durante este tiempo
const CONDICIONES = ['abstracta', 'deontica'];
const GRUPOS = ['menor de 11', '11-13', '14-16', '17-19', '20 o más'];
const GENEROS = ['Mujer', 'Hombre', 'Otro', 'Prefiero no decirlo'];
const CABECERA = ['codigo', 'token', 'inicio', 'fin', 'estado', 'edad', 'genero', 'grupo_edad',
  'condicion', 'autorizacion_menor', 'dispositivo', 'sel_p', 'sel_no_p', 'sel_q', 'sel_no_q',
  'seleccion', 'acierto', 'tipo_seleccion', 'seg_seleccion', 'seg_total',
  'just_p', 'just_no_p', 'just_q', 'just_no_q', 'conocia_tarea', 'ayuda_o_interrupciones', 'comentario'];

// Tarjetas en el orden p, no-p, q, no-q (guía de la práctica, apartado 3.2)
const MATERIAL = {
  abstracta: { visibles: ['E', 'D', '4', '7'], ocultas: ['4', '7', 'D', 'E'] },
  deontica: {
    visibles: ['Automóvil', 'Bicicleta', '41 años', '16 años'],
    ocultas: ['32 años', '11 años', 'Bicicleta', 'Automóvil']
  }
};

function doGet() {
  const plantilla = HtmlService.createTemplateFromFile('Index');
  plantilla.contacto = CONTACTO;
  return plantilla.evaluate()
    .setTitle('Estudio de razonamiento')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

function configurar() {
  const libro = SpreadsheetApp.getActiveSpreadsheet();
  PropertiesService.getScriptProperties().setProperty('LIBRO', libro.getId());
  let hoja = libro.getSheetByName(HOJA);
  if (!hoja) hoja = libro.insertSheet(HOJA);
  if (hoja.getLastRow() === 0) {
    hoja.appendRow(CABECERA);
    hoja.setFrozenRows(1);
  }
  if (!libro.getSheetByName(RESUMEN)) libro.insertSheet(RESUMEN);
}

function iniciar(datos) {
  const edad = Number(datos && datos.edad);
  if (!Number.isInteger(edad) || edad < 6 || edad > 99) throw new Error('Edad no válida');
  if (GENEROS.indexOf(datos.genero) === -1) throw new Error('Género no válido');
  if (datos.consentimiento !== true) throw new Error('Falta el consentimiento');
  if (edad < 18 && datos.autorizacion !== true) throw new Error('Falta la autorización familiar');

  return conBloqueo_(function () {
    const hoja = hoja_();
    const grupo = grupoEdad_(edad);
    const condicion = asignar_(hoja, grupo);
    const token = Utilities.getUuid();
    const codigo = 'P-' + Utilities.getUuid().slice(0, 6).toUpperCase();
    const fila = {
      codigo: codigo, token: token, inicio: new Date(), estado: 'iniciado', edad: edad,
      genero: datos.genero, grupo_edad: grupo, condicion: condicion,
      autorizacion_menor: edad < 18 ? 'sí' : 'no aplica',
      dispositivo: datos.dispositivo === 'móvil' ? 'móvil' : 'ordenador/tableta'
    };
    hoja.appendRow(CABECERA.map(function (c) { return c in fila ? fila[c] : ''; }));
    return { token: token, codigo: codigo, condicion: condicion, visibles: MATERIAL[condicion].visibles };
  });
}

function enviar(datos) {
  const sel = datos && datos.seleccion;
  if (!Array.isArray(sel) || sel.length !== 4 || sel.indexOf(true) === -1) throw new Error('Selección no válida');
  const just = datos.justificaciones;
  if (!Array.isArray(just) || just.length !== 4) throw new Error('Faltan explicaciones');

  return conBloqueo_(function () {
    const hoja = hoja_();
    const valores = hoja.getDataRange().getValues();
    const i = valores.findIndex(function (f, n) { return n > 0 && f[col_('token')] === datos.token; });
    if (i < 0) throw new Error('Participación no encontrada');
    const fila = valores[i];
    const condicion = fila[col_('condicion')];
    // La primera respuesta queda bloqueada: un segundo envío no la cambia.
    if (fila[col_('estado')] === 'iniciado') {
      const marcas = sel.map(function (s) { return s === true ? 1 : 0; });
      const poner = function (c, v) { fila[col_(c)] = v; };
      ['sel_p', 'sel_no_p', 'sel_q', 'sel_no_q'].forEach(function (c, k) { poner(c, marcas[k]); });
      ['just_p', 'just_no_p', 'just_q', 'just_no_q'].forEach(function (c, k) { poner(c, limpiar_(just[k])); });
      poner('seleccion', MATERIAL[condicion].visibles.filter(function (_, k) { return marcas[k]; }).join(' + '));
      poner('acierto', marcas.join('') === '1001' ? 1 : 0);
      poner('tipo_seleccion', tipo_(marcas.join('')));
      poner('seg_seleccion', segundos_(datos.segSeleccion));
      poner('seg_total', segundos_(datos.segTotal));
      poner('conocia_tarea', datos.conocia === 'sí' ? 'sí' : 'no');
      poner('ayuda_o_interrupciones', datos.ayuda === 'sí' ? 'sí' : 'no');
      poner('comentario', limpiar_(datos.comentario));
      poner('fin', new Date());
      poner('estado', 'completado');
      hoja.getRange(i + 1, 1, 1, CABECERA.length).setValues([fila]);
      actualizarResumen_(valores);
    }
    return { ocultas: MATERIAL[condicion].ocultas, acierto: fila[col_('acierto')] === 1 };
  });
}

function conBloqueo_(fn) {
  const bloqueo = LockService.getScriptLock();
  bloqueo.waitLock(20000);
  try {
    const resultado = fn();
    SpreadsheetApp.flush();
    return resultado;
  } finally {
    bloqueo.releaseLock();
  }
}

function libro_() {
  const id = PropertiesService.getScriptProperties().getProperty('LIBRO');
  if (!id) throw new Error('Ejecuta antes la función configurar');
  return SpreadsheetApp.openById(id);
}

function hoja_() { return libro_().getSheetByName(HOJA); }

function col_(nombre) { return CABECERA.indexOf(nombre); }

function grupoEdad_(edad) {
  if (edad < 11) return GRUPOS[0];
  if (edad <= 13) return GRUPOS[1];
  if (edad <= 16) return GRUPOS[2];
  if (edad <= 19) return GRUPOS[3];
  return GRUPOS[4];
}

// Asigna la condición con menos participantes dentro del grupo de edad; en empate, al azar.
function asignar_(hoja, grupo) {
  const limite = Date.now() - MINUTOS_RESERVA * 60000;
  const n = { abstracta: 0, deontica: 0 };
  hoja.getDataRange().getValues().slice(1).forEach(function (f) {
    if (f[col_('grupo_edad')] !== grupo) return;
    if (f[col_('estado')] === 'completado' || new Date(f[col_('inicio')]).getTime() > limite) {
      n[f[col_('condicion')]]++;
    }
  });
  if (n.abstracta === n.deontica) return CONDICIONES[Math.random() < 0.5 ? 0 : 1];
  return n.abstracta < n.deontica ? 'abstracta' : 'deontica';
}

function tipo_(m) {
  const tipos = {
    '1001': 'correcta (p y no-q)', '1010': 'p y q', '1000': 'solo p',
    '1111': 'todas', '1011': 'p, q y no-q'
  };
  return tipos[m] || 'otra';
}

function segundos_(v) {
  const n = Number(v);
  return n >= 0 && n < 86400 ? Math.round(n) : '';
}

// Recorta el texto y evita que se interprete como fórmula en la hoja.
function limpiar_(texto) {
  const t = String(texto || '').trim().slice(0, 500);
  return /^[=+\-@]/.test(t) ? "'" + t : t;
}

function actualizarResumen_(valores) {
  const completos = valores.slice(1).filter(function (f) { return f[col_('estado')] === 'completado'; });
  const filas = [['grupo_edad', 'condicion', 'n', 'aciertos', '% aciertos',
    'n válidos', 'aciertos válidos', '% aciertos válidos']];
  GRUPOS.concat(['TOTAL']).forEach(function (g) {
    CONDICIONES.forEach(function (c) {
      const casos = completos.filter(function (f) {
        return (g === 'TOTAL' || f[col_('grupo_edad')] === g) && f[col_('condicion')] === c;
      });
      const validos = casos.filter(function (f) {
        return f[col_('conocia_tarea')] === 'no' && f[col_('ayuda_o_interrupciones')] === 'no';
      });
      const cuenta = function (l) { return l.filter(function (f) { return Number(f[col_('acierto')]) === 1; }).length; };
      const pct = function (a, n) { return n ? Math.round(1000 * a / n) / 10 : ''; };
      filas.push([g, c, casos.length, cuenta(casos), pct(cuenta(casos), casos.length),
        validos.length, cuenta(validos), pct(cuenta(validos), validos.length)]);
    });
  });
  const resumen = libro_().getSheetByName(RESUMEN);
  resumen.clearContents();
  resumen.getRange(1, 1, filas.length, filas[0].length).setValues(filas);
}
