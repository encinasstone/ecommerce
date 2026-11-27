/**
 * Vercel Serverless Function: Stripe PaymentIntent API Endpoint
 * Path: /api/create-payment-intent
 *
 * El precio se calcula AQUÍ, en el servidor, con la tabla oficial.
 * El navegador solo envía la configuración elegida; nunca el monto.
 */

// Debe coincidir con PRICING_MATRIX de app.js (precios de lista en MXN, ya incluyen la opción de meses)
const PRICING_MATRIX = {
  4: {
    basePrice: 16750,
    dimensions: '130 x 90 cm',
    cubiertas: { 'MEL BLANCA': 0, 'MEL NEGRA': 0, 'DALLAS': 3000, 'DIAMOND': 3550, 'SGABRIEL': 3550, 'CTT LIGHT': 4550 },
    bases: { 'POLAR': 0, 'ROSA': 0, 'MOCZAN': 0, 'PAROTA': 3900 },
    diseno: { 'LISO': 0, 'LAMBRIN': 2750 }
  },
  6: {
    basePrice: 20800,
    dimensions: '160 x 100 cm',
    cubiertas: { 'MEL BLANCA': 0, 'MEL NEGRA': 0, 'DALLAS': 4300, 'DIAMOND': 5250, 'SGABRIEL': 5250, 'CTT LIGHT': 7250 },
    bases: { 'POLAR': 0, 'ROSA': 0, 'MOCZAN': 0, 'PAROTA': 3150 },
    diseno: { 'LISO': 0, 'LAMBRIN': 4000 }
  },
  8: {
    basePrice: 25300,
    dimensions: '230 x 125 cm',
    cubiertas: { 'MEL BLANCA': 0, 'MEL NEGRA': 0, 'DALLAS': 9250, 'DIAMOND': 11150, 'SGABRIEL': 11150, 'CTT LIGHT': 15100 },
    bases: { 'POLAR': 0, 'ROSA': 0, 'MOCZAN': 0, 'PAROTA': 4850 },
    diseno: { 'LISO': 0, 'LAMBRIN': 4850 }
  }
};

// Códigos promocionales. publico: se muestra en "Tus códigos disponibles".
// soloContado: solo aplica al pago total de contado (no al apartado ni a meses; el pago de contado se crea con meses bloqueados).
const PROMO_CODES = {
  CONTADO5: { pct: 5, soloContado: true, publico: true, label: '5% de descuento pagando el total de contado' }
};

const NOMBRES = {
  cubiertas: { 'MEL BLANCA': 'Melamina Blanca', 'MEL NEGRA': 'Melamina Negra', 'DALLAS': 'Dallas', 'DIAMOND': 'Diamond', 'SGABRIEL': 'San Gabriel', 'CTT LIGHT': 'CTT Light' },
  bases: { 'POLAR': 'Polar', 'ROSA': 'Rosa Morada', 'MOCZAN': 'Moczan', 'PAROTA': 'Parota' },
  diseno: { 'LISO': 'Liso', 'LAMBRIN': 'Lambrín' }
};

// Apartado: porcentaje del total que se cobra hoy; el resto se liquida al entregar
const PORCENTAJE_APARTADO = 0.25;
const MODOS = ['apartado', 'contado', 'meses'];

const codigosPublicos = () => Object.keys(PROMO_CODES)
  .filter(c => PROMO_CODES[c].publico)
  .map(c => ({ codigo: c, pct: PROMO_CODES[c].pct, soloContado: PROMO_CODES[c].soloContado, label: PROMO_CODES[c].label }));

// Calcula precio de lista, descuento, cobro de hoy y saldo. Es la única fuente de verdad del precio.
const cotizar = (matrix, stoneCode, baseCode, disenoCode, modoPago, codigoRaw) => {
  const precioLista = matrix.basePrice + matrix.cubiertas[stoneCode] + matrix.bases[baseCode] + matrix.diseno[disenoCode];
  const codigo = clean(codigoRaw, 30).toUpperCase().replace(/\s+/g, '');
  let promo = null;
  let avisoCodigo = '';
  let requiereContado = false;
  if (codigo) {
    const p = PROMO_CODES[codigo];
    if (!p) avisoCodigo = 'Ese código no existe o ya no está vigente.';
    else if (p.soloContado && modoPago !== 'contado') { avisoCodigo = 'Este código aplica solo pagando el total de contado.'; requiereContado = true; }
    else promo = { codigo, pct: p.pct, label: p.label };
  }
  const descuento = promo ? Math.round(precioLista * promo.pct / 100) : 0;
  const total = precioLista - descuento;
  const cobroHoy = modoPago === 'apartado' ? Math.round(total * PORCENTAJE_APARTADO) : total;
  return { precioLista, codigo: promo ? promo.codigo : '', pct: promo ? promo.pct : 0, descuento, total, cobroHoy, saldo: total - cobroHoy, avisoCodigo, requiereContado };
};

const ALLOWED_ORIGINS = [
  'https://encinasstone.com',
  'https://www.encinasstone.com'
];

const clean = (v, max = 200) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const has = (obj, key) => Object.prototype.hasOwnProperty.call(obj, key);

// Acepta el dominio oficial y también la misma URL donde está publicada la página
// (así funcionan las versiones de prueba de Vercel), pero no otros sitios.
const isAllowedOrigin = (origin, req) => {
  if (!origin) return true;
  if (ALLOWED_ORIGINS.includes(origin)) return true;
  const host = req.headers['x-forwarded-host'] || req.headers.host;
  try { return new URL(origin).host === host; } catch (e) { return false; }
};

export default async function handler(req, res) {
  const origin = req.headers.origin;
  const originOk = isAllowedOrigin(origin, req);
  if (origin && originOk) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
  }
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: { message: 'Método no permitido' } });
  }

  if (!originOk) {
    return res.status(403).json({ error: { message: 'Origen no permitido' } });
  }

  const stripeSecretKey = process.env.STRIPE_SECRET_KEY;
  if (!stripeSecretKey) {
    console.error('Falta STRIPE_SECRET_KEY en las variables de entorno');
    return res.status(500).json({ error: { message: 'Pago no disponible por el momento.' } });
  }

  try {
    const body = req.body || {};
    const capacity = parseInt(body.capacity, 10);
    const stoneCode = clean(body.stoneCode, 30);
    const baseCode = clean(body.baseCode, 30);
    const disenoCode = clean(body.disenoCode, 30);

    const matrix = PRICING_MATRIX[capacity];
    if (!matrix || !has(matrix.cubiertas, stoneCode) || !has(matrix.bases, baseCode) || !has(matrix.diseno, disenoCode)) {
      return res.status(400).json({ error: { message: 'Configuración de mesa no válida.' } });
    }

    const modoPago = MODOS.includes(body.modoPago) ? body.modoPago : 'apartado';
    const cot = cotizar(matrix, stoneCode, baseCode, disenoCode, modoPago, body.codigo);

    // Solo cotizar (para mostrar descuentos en el checkout); no crea ningún cobro
    if (body.action === 'cotizar') {
      return res.status(200).json({ ...cot, modoPago, codigosDisponibles: codigosPublicos() });
    }
    if (cot.avisoCodigo) {
      return res.status(400).json({ error: { message: cot.avisoCodigo } });
    }

    const name = clean(body.name, 100);
    const phone = clean(body.phone, 30);
    const city = clean(body.city, 60);
    // Dirección por partes (calle, número, colonia, C.P.); se arma también en una sola línea
    const dir = {
      calle: clean(body.calle, 120), numero: clean(body.numero, 20), interior: clean(body.interior, 30),
      colonia: clean(body.colonia, 80), cp: clean(body.cp, 10).replace(/\D/g, ''), referencias: clean(body.referencias, 200)
    };
    if (!dir.calle || !dir.numero || !dir.colonia || !/^\d{5}$/.test(dir.cp)) {
      return res.status(400).json({ error: { message: 'Revisa tu dirección: calle, número, colonia y código postal de 5 números.' } });
    }
    const address = `${dir.calle} ${dir.numero}${dir.interior ? ' Int. ' + dir.interior : ''}, Col. ${dir.colonia}, C.P. ${dir.cp}`;
    const email = clean(body.email, 120).toLowerCase();
    if (!name || !phone || !city || !address || !email) {
      return res.status(400).json({ error: { message: 'Faltan datos de contacto o de entrega.' } });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ error: { message: 'El correo electrónico no es válido.' } });
    }

    let cobroMXN = cot.cobroHoy;
    const esPrueba = body.prueba === true;
    if (esPrueba) {
      // Solo en versiones de prueba de Vercel; en producción se rechaza
      if (process.env.VERCEL_ENV !== 'preview') {
        return res.status(400).json({ error: { message: 'Modo de prueba no disponible.' } });
      }
      cobroMXN = 50;
    }
    const amount = cobroMXN * 100; // Stripe usa centavos
    const conMeses = modoPago === 'meses' && !esPrueba;

    const modelo = `Mesa ${capacity} Personas (${matrix.dimensions})`;
    const params = new URLSearchParams();
    params.append('amount', String(amount));
    params.append('currency', 'mxn');
    params.append('payment_method_types[]', 'card'); // incluye Apple Pay y Google Pay
    // Meses sin intereses solo en la opción "a meses"; en contado y apartado quedan bloqueados
    params.append('payment_method_options[card][installments][enabled]', conMeses ? 'true' : 'false');
    params.append('receipt_email', email); // Stripe le manda su comprobante al cliente
    params.append('description', `${esPrueba ? '[PRUEBA] ' : ''}${{ apartado: 'Apartado 25%', contado: 'Pago de contado', meses: 'Pago a meses' }[modoPago]}${cot.codigo ? ' ' + cot.codigo : ''} Encinas Stone: ${modelo} (${name})`);
    const metadata = {
      cliente: name,
      telefono: phone,
      correo: email,
      ciudad: city,
      direccion: address,
      calle: dir.calle,
      numero_exterior: dir.numero,
      numero_interior: dir.interior || '-',
      colonia: dir.colonia,
      codigo_postal: dir.cp,
      referencias: dir.referencias || '-',
      modelo,
      acabado_base: NOMBRES.bases[baseCode],
      diseno_base: NOMBRES.diseno[disenoCode],
      cubierta: `${NOMBRES.cubiertas[stoneCode]} (20 mm / 40 mm vista)`,
      modo_pago: modoPago,
      precio_lista_mxn: String(cot.precioLista),
      codigo_promo: cot.codigo || 'ninguno',
      descuento_mxn: String(cot.descuento),
      total_mxn: String(cot.total),
      pagado_mxn: String(cobroMXN),
      saldo_pendiente_mxn: String(esPrueba ? 0 : cot.saldo),
      prueba: esPrueba ? 'si' : 'no'
    };
    Object.keys(metadata).forEach(k => params.append(`metadata[${k}]`, metadata[k]));

    const stripeRes = await fetch('https://api.stripe.com/v1/payment_intents', {
      method: 'POST',
      headers: {
        'Authorization': 'Bearer ' + stripeSecretKey,
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: params
    });

    const data = await stripeRes.json();
    if (!stripeRes.ok || !data.client_secret) {
      console.error('Stripe error:', data && data.error);
      return res.status(502).json({ error: { message: 'No se pudo iniciar el pago con Stripe.' } });
    }

    // Solo se regresa lo que el navegador necesita
    return res.status(200).json({ client_secret: data.client_secret, amount: cobroMXN, total: cot.total, precioLista: cot.precioLista, descuento: cot.descuento, codigo: cot.codigo, saldo: esPrueba ? 0 : cot.saldo, modoPago });
  } catch (err) {
    console.error('Vercel Stripe function error:', err);
    return res.status(500).json({ error: { message: 'Error al procesar la solicitud de pago.' } });
  }
}
