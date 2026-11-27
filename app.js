/**
 * ECOMMERCE ENCINAS STONE - Multi-Layer Compositing Configurator Engine
 * Live Production Stripe Payment API Integration (Official WhatsApp: 6624134300)
 */

document.addEventListener('DOMContentLoaded', () => {

  // Official WhatsApp Number for Encinas Stone (Asesor & Pedidos: 6624134300)
  const OFFICIAL_WHATSAPP_NUMBER = '526624134300';

  // Live Stripe Credentials Provided by User
  const STRIPE_PUBLIC_KEY = 'pk_live_51U5r0eJVkBupjVaLqmnifSEsOF8JgE0nkCXsO4htubbP091zoS8d8jZuHJQ7Qye6QxG4EVpCuBmbpzD56NIs6vj400seE5dOGW';

  // Stripe.js (el formulario de pago se crea al llegar al paso 2 del checkout)
  let stripe = null;
  try {
    if (typeof Stripe !== 'undefined') stripe = Stripe(STRIPE_PUBLIC_KEY);
  } catch (err) {
    console.warn('Stripe SDK initialization warning:', err);
  }

  // Reference Canvas Dimensions (Exact Illustrator Screen: 1087.744 x 610.6633)
  const CANVAS_REF = {
    width: 1087.744,
    height: 610.6633
  };

  // Exact Illustrator Coordinates
  const OFFICIAL_LARGO_TRANSFORM = {
    left: ((617.0459 - 482.355 / 2) / CANVAS_REF.width * 100).toFixed(4) + '%',
    top: ((311.1246 - 46.4627 / 2) / CANVAS_REF.height * 100).toFixed(4) + '%',
    width: (482.355 / CANVAS_REF.width * 100).toFixed(4) + '%',
    height: (46.4627 / CANVAS_REF.height * 100).toFixed(4) + '%'
  };

  const OFFICIAL_ANCHO_TRANSFORM = {
    left: ((769.5484 - 178.92 / 2) / CANVAS_REF.width * 100).toFixed(4) + '%',
    top: ((228.4958 - 32.6289 / 2) / CANVAS_REF.height * 100).toFixed(4) + '%',
    width: (178.92 / CANVAS_REF.width * 100).toFixed(4) + '%',
    height: (32.6289 / CANVAS_REF.height * 100).toFixed(4) + '%'
  };

  // Exact Bounding Box Transformations for BASES
  const BASE_TRANSFORMS = {
    AMPLIA: {
      left: ((544.8721 - 396.0659 / 2) / CANVAS_REF.width * 100).toFixed(4) + '%',
      top: ((410.0323 - 250.8131 / 2) / CANVAS_REF.height * 100).toFixed(4) + '%',
      width: (396.0659 / CANVAS_REF.width * 100).toFixed(4) + '%',
      height: (250.8131 / CANVAS_REF.height * 100).toFixed(4) + '%'
    },
    BAJA: {
      left: ((598.9551 - 555.3374 / 2) / CANVAS_REF.width * 100).toFixed(4) + '%',
      top: ((294.8997 - 436.5169 / 2) / CANVAS_REF.height * 100).toFixed(4) + '%',
      width: (555.3374 / CANVAS_REF.width * 100).toFixed(4) + '%',
      height: (436.5169 / CANVAS_REF.height * 100).toFixed(4) + '%'
    },
    PICADA: {
      left: ((669.2397 - 665.8493 / 2) / CANVAS_REF.width * 100).toFixed(4) + '%',
      top: ((422.5134 - 376.2999 / 2) / CANVAS_REF.height * 100).toFixed(4) + '%',
      width: (665.8493 / CANVAS_REF.width * 100).toFixed(4) + '%',
      height: (376.2999 / CANVAS_REF.height * 100).toFixed(4) + '%'
    }
  };

  // Exact Bounding Box Transformations for CUBIERTAS
  const STONE_TRANSFORMS = {
    AMPLIA: {
      left: ((541.7307 - 663.1168 / 2) / CANVAS_REF.width * 100).toFixed(4) + '%',
      top: ((275.2628 - 95.5967 / 2) / CANVAS_REF.height * 100).toFixed(4) + '%',
      width: (663.1168 / CANVAS_REF.width * 100).toFixed(4) + '%',
      height: (95.5967 / CANVAS_REF.height * 100).toFixed(4) + '%'
    },
    BAJA: {
      left: ((547.5552 - 930.0612 / 2) / CANVAS_REF.width * 100).toFixed(4) + '%',
      top: ((58.6449 - 64.1863 / 2) / CANVAS_REF.height * 100).toFixed(4) + '%',
      width: (930.0612 / CANVAS_REF.width * 100).toFixed(4) + '%',
      height: (64.1863 / CANVAS_REF.height * 100).toFixed(4) + '%'
    },
    PICADA: {
      left: ((561.9573 - 1051.573 / 2) / CANVAS_REF.width * 100).toFixed(4) + '%',
      top: Math.max(0, (240.2587 - 480.5174 / 2) / CANVAS_REF.height * 100).toFixed(4) + '%',
      width: (1051.573 / CANVAS_REF.width * 100).toFixed(4) + '%',
      height: (480.5174 / CANVAS_REF.height * 100).toFixed(4) + '%'
    }
  };

  // Dynamic Shadow Overlay Transformations per Angle View
  const SHADOW_TRANSFORMS = {
    AMPLIA: {
      floor: { left: '26%', top: '74%', width: '48%', height: '18%' },
      top: { left: '22%', top: '44%', width: '56%', height: '14%' }
    },
    BAJA: {
      floor: { left: '24%', top: '70%', width: '60%', height: '22%' },
      top: { left: '10%', top: '10%', width: '80%', height: '12%' }
    },
    PICADA: {
      floor: { left: '25%', top: '82%', width: '65%', height: '16%' },
      top: { left: '6%', top: '38%', width: '90%', height: '24%' }
    }
  };

  // View Angle Sequence for Navigation Arrows
  const VIEW_SEQUENCE = ['AMPLIA', 'PICADA', 'BAJA'];

  // Pricing Matrix
  const PRICING_MATRIX = {
    4: {
      sizeName: 'Chica',
      basePrice: 16750,
      dimensions: '130 x 90 cm',
      cubiertas: {
        'MEL BLANCA': 0,
        'MEL NEGRA': 0,
        'DALLAS': 3000,
        'DIAMOND': 3550,
        'SGABRIEL': 3550,
        'CTT LIGHT': 4550
      },
      bases: {
        'POLAR': 0,
        'ROSA': 0,
        'MOCZAN': 0,
        'PAROTA': 3900
      },
      diseno: {
        'LISO': 0,
        'LAMBRIN': 2750
      }
    },
    6: {
      sizeName: 'Mediana',
      basePrice: 20800,
      dimensions: '160 x 100 cm',
      cubiertas: {
        'MEL BLANCA': 0,
        'MEL NEGRA': 0,
        'DALLAS': 4300,
        'DIAMOND': 5250,
        'SGABRIEL': 5250,
        'CTT LIGHT': 7250
      },
      bases: {
        'POLAR': 0,
        'ROSA': 0,
        'MOCZAN': 0,
        'PAROTA': 3150
      },
      diseno: {
        'LISO': 0,
        'LAMBRIN': 4000
      }
    },
    8: {
      sizeName: 'Grande',
      basePrice: 25300,
      dimensions: '230 x 125 cm',
      cubiertas: {
        'MEL BLANCA': 0,
        'MEL NEGRA': 0,
        'DALLAS': 9250,
        'DIAMOND': 11150,
        'SGABRIEL': 11150,
        'CTT LIGHT': 15100
      },
      bases: {
        'POLAR': 0,
        'ROSA': 0,
        'MOCZAN': 0,
        'PAROTA': 4850
      },
      diseno: {
        'LISO': 0,
        'LAMBRIN': 4850
      }
    }
  };

  // Current Initial State
  const state = {
    capacity: 4,
    sizeName: 'Chica',
    baseCode: 'ROSA',
    baseName: 'Melamina Rosa Morada',
    disenoCode: 'LISO',
    disenoName: 'Liso',
    stoneCode: 'MEL BLANCA',
    stoneName: 'Melamina Blanca',
    currentView: 'AMPLIA'
  };

  // DOM Layer Elements
  const layerFondo = document.getElementById('layer-fondo');
  const layerBase = document.getElementById('layer-base');
  const layerStone = document.getElementById('layer-stone');
  const layerDimensionLargo = document.getElementById('layer-dimension-largo');
  const layerDimensionAncho = document.getElementById('layer-dimension-ancho');
  const shadowFloor = document.getElementById('shadow-floor');
  const shadowTop = document.getElementById('shadow-top');

  // DOM Text Elements
  const selectedModelHeading = document.getElementById('selected-model-heading');
  const selectedSummarySubtitle = document.getElementById('selected-summary-subtitle');

  // Tesla Style Subtitle Indicators
  const selectedBaseNameEl = document.getElementById('selected-base-name');
  const selectedBasePriceEl = document.getElementById('selected-base-price');
  const selectedStoneNameEl = document.getElementById('selected-stone-name');
  const selectedStonePriceEl = document.getElementById('selected-stone-price');

  // Side Navigation Arrows
  const btnPrevView = document.getElementById('btn-prev-view');
  const btnNextView = document.getElementById('btn-next-view');

  // Sticky Bottom Bar
  const barConfigTitle = document.getElementById('bar-config-title');
  const barConfigDetails = document.getElementById('bar-config-details');
  const barTotalPrice = document.getElementById('bar-total-price');

  // Modal & Form Elements
  const quoteModal = document.getElementById('quote-modal');
  const successModal = document.getElementById('success-modal');
  const btnOpenQuote = document.getElementById('btn-open-quote');
  const quoteForm = document.getElementById('quote-form');
  const stripeForm = document.getElementById('stripe-payment-form');
  const cardErrors = document.getElementById('card-errors');
  const modalSummaryTitle = document.getElementById('modal-summary-title');
  const modalSummaryPrice = document.getElementById('modal-summary-price');
  const modalSummaryDetails = document.getElementById('modal-summary-details');
  const stripeBtnAmount = document.getElementById('stripe-btn-amount');

  // Format Currency (MXN)
  const formatMoney = (amount) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      maximumFractionDigits: 0
    }).format(amount) + ' MXN';
  };

  // Modo prueba: agregar ?prueba a la URL de la versión de prueba de Vercel cobra $50.
  // En encinasstone.com no se activa, y el servidor de producción lo rechaza.
  const IS_TEST = new URLSearchParams(window.location.search).has('prueba') &&
    !window.location.hostname.endsWith('encinasstone.com');
  const TEST_AMOUNT = 50;

  // Google Analytics 4: datos de la mesa configurada (se ven en los informes como parámetros)
  const gaMesa = () => {
    const total = calculateTotal();
    return {
      currency: 'MXN',
      value: total,
      mesa_tamano: `${state.capacity} personas`,
      mesa_base: state.baseName,
      mesa_diseno: state.disenoName,
      mesa_cubierta: state.stoneName,
      items: [{
        item_id: `MESA-${state.capacity}`,
        item_name: `Mesa ${state.capacity} Personas`,
        item_category: 'Mesas de comedor',
        item_variant: `${state.baseName} ${state.disenoName} / ${state.stoneName}`,
        price: total,
        quantity: 1
      }]
    };
  };
  const gaEvent = (name, params) => {
    if (window.gtag && !IS_TEST) window.gtag('event', name, params);
  };

  // ===== Checkout: formas de pago, código promocional y totales (el servidor recalcula todo) =====
  // apartado: 25% hoy y resto al entregar · contado: total hoy (aplica CONTADO5) · meses: 3 o 6 MSI a precio de lista
  const PORCENTAJE_APARTADO = 0.25;
  const API_PAGOS = '/api/create-payment-intent';
  let promo = null; // { codigo, pct, label } ya validado por el servidor

  const getPayMode = () => {
    const checked = document.querySelector('input[name="pay-mode"]:checked');
    const v = checked ? checked.value : 'apartado';
    return ['apartado', 'contado', 'meses'].includes(v) ? v : 'apartado';
  };
  const setPayMode = (modo) => {
    const r = document.querySelector(`input[name="pay-mode"][value="${modo}"]`);
    if (r) r.checked = true;
  };
  const calculateRealTotal = () => {
    const matrix = PRICING_MATRIX[state.capacity];
    return matrix.basePrice + (matrix.cubiertas[state.stoneCode] || 0) +
      (matrix.bases[state.baseCode] || 0) + (matrix.diseno[state.disenoCode] || 0);
  };
  // Mismo cálculo que el servidor (solo para mostrar)
  const checkoutQuote = (modo = getPayMode()) => {
    const precioLista = calculateRealTotal();
    const pct = promo && modo === 'contado' ? promo.pct : 0;
    const descuento = Math.round(precioLista * pct / 100);
    const total = precioLista - descuento;
    const cobroHoy = modo === 'apartado' ? Math.round(total * PORCENTAJE_APARTADO) : total;
    return { precioLista, descuento, total, cobroHoy, saldo: total - cobroHoy };
  };
  const setText = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  const showEl = (id, visible) => { const el = document.getElementById(id); if (el) el.style.display = visible ? '' : 'none'; };
  const promoMessage = (msg, ok) => {
    const el = document.getElementById('promo-message');
    if (!el) return;
    el.textContent = msg || '';
    el.className = 'promo-message' + (ok ? ' promo-message-ok' : '');
  };

  const updatePayModeUI = () => {
    const modo = getPayMode();
    const lista = calculateRealTotal();
    const apartado = checkoutQuote('apartado');
    const contado = checkoutQuote('contado');
    setText('pay-mode-apartado-amount', formatMoney(IS_TEST ? TEST_AMOUNT : apartado.cobroHoy));
    setText('pay-mode-contado-amount', formatMoney(IS_TEST ? TEST_AMOUNT : contado.cobroHoy));
    setText('pay-mode-meses-amount', formatMoney(Math.round(lista / 6)));
    setText('pay-mode-contado-tag', promo ? `Ahorras ${formatMoney(contado.descuento)}` : '5% menos con CONTADO5');
    setText('pay-mode-saldo', formatMoney(apartado.saldo));
    showEl('pay-mode-note', modo === 'apartado');
    showEl('pay-mode-note-meses', modo === 'meses');
    document.querySelectorAll('.pay-mode-option').forEach(opt => {
      const input = opt.querySelector('input');
      opt.classList.toggle('active', !!(input && input.checked));
    });

    // Código aplicado
    showEl('promo-applied', !!promo);
    document.querySelectorAll('.promo-input-row').forEach(r => { r.style.display = promo ? 'none' : ''; });
    if (promo) setText('promo-applied-text', `${promo.codigo} aplicado · ${promo.label}`);
    document.querySelectorAll('.promo-chip-btn').forEach(b => {
      const activo = promo && promo.codigo === b.getAttribute('data-promo');
      b.textContent = activo ? 'Aplicado' : 'Aplicar';
      b.disabled = !!activo;
    });

    // Resumen
    const q = checkoutQuote(modo);
    setText('tot-lista', formatMoney(q.precioLista));
    showEl('tot-descuento-row', q.descuento > 0);
    if (promo) setText('tot-descuento-label', `Descuento ${promo.codigo}`);
    setText('tot-descuento', '-' + formatMoney(q.descuento));
    setText('tot-hoy-label', modo === 'meses' ? 'Total a meses' : 'Pagas hoy');
    setText('tot-hoy', formatMoney(IS_TEST ? TEST_AMOUNT : q.cobroHoy));
    showEl('tot-saldo-row', modo === 'apartado');
    setText('tot-saldo', formatMoney(q.saldo));
  };

  const cotizarEnServidor = async (codigo, modo) => {
    const res = await fetch(API_PAGOS, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'cotizar', capacity: state.capacity, stoneCode: state.stoneCode,
        baseCode: state.baseCode, disenoCode: state.disenoCode, modoPago: modo, codigo
      })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error((data.error && data.error.message) || 'No se pudo validar el código.');
    return data;
  };

  const renderCodigosDisponibles = (lista) => {
    const cont = document.getElementById('promo-available-list');
    if (!cont || !Array.isArray(lista) || !lista.length) return;
    cont.innerHTML = '';
    lista.forEach(c => {
      const chip = document.createElement('div');
      chip.className = 'promo-chip';
      const txt = document.createElement('div');
      txt.className = 'promo-chip-text';
      const strong = document.createElement('strong'); strong.textContent = c.codigo;
      const small = document.createElement('small'); small.textContent = c.label;
      txt.append(strong, small);
      const btn = document.createElement('button');
      btn.type = 'button'; btn.className = 'promo-chip-btn'; btn.setAttribute('data-promo', c.codigo); btn.textContent = 'Aplicar';
      chip.append(txt, btn);
      cont.appendChild(chip);
    });
    updatePayModeUI();
  };

  const aplicarCodigo = async (codigoRaw) => {
    const codigo = String(codigoRaw || '').trim().toUpperCase().replace(/\s+/g, '');
    if (!codigo) { promoMessage('Escribe un código.'); return; }
    promoMessage('Validando código...');
    try {
      let data = await cotizarEnServidor(codigo, getPayMode());
      let cambioAContado = false;
      if (!data.codigo && data.requiereContado) {
        data = await cotizarEnServidor(codigo, 'contado');
        cambioAContado = !!data.codigo;
      }
      if (!data.codigo) { promo = null; promoMessage(data.avisoCodigo || 'Ese código no es válido.'); updatePayModeUI(); return; }
      promo = { codigo: data.codigo, pct: data.pct, label: (data.codigosDisponibles || []).find(c => c.codigo === data.codigo)?.label || `${data.pct}% de descuento` };
      if (cambioAContado) setPayMode('contado');
      promoMessage(cambioAContado ? 'Listo. Cambiamos tu forma de pago a contado para aplicar el descuento.' : 'Código aplicado.', true);
      gaEvent('select_promotion', { promotion_id: promo.codigo, promotion_name: promo.label });
      updatePayModeUI();
    } catch (err) {
      promoMessage(err.message);
    }
  };

  document.querySelectorAll('input[name="pay-mode"]').forEach(r => r.addEventListener('change', () => {
    if (promo && getPayMode() !== 'contado') {
      promoMessage(`${promo.codigo} aplica solo pagando el total de contado; lo quitamos de tu pedido.`);
      promo = null;
    }
    updatePayModeUI();
  }));
  document.addEventListener('click', (e) => {
    const chip = e.target.closest('.promo-chip-btn');
    if (chip) { e.preventDefault(); aplicarCodigo(chip.getAttribute('data-promo')); }
  });
  const promoApplyBtn = document.getElementById('promo-apply-btn');
  if (promoApplyBtn) promoApplyBtn.addEventListener('click', () => aplicarCodigo(document.getElementById('promo-input').value));
  const promoInput = document.getElementById('promo-input');
  if (promoInput) promoInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); aplicarCodigo(promoInput.value); } });
  const promoRemoveBtn = document.getElementById('promo-remove-btn');
  if (promoRemoveBtn) promoRemoveBtn.addEventListener('click', () => { promo = null; promoMessage(''); updatePayModeUI(); });

  // Fecha estimada de entrega: hoy + 15 días hábiles (lunes a viernes)
  const estimatedDeliveryText = () => {
    const d = new Date();
    let habiles = 0;
    while (habiles < 15) {
      d.setDate(d.getDate() + 1);
      const day = d.getDay();
      if (day !== 0 && day !== 6) habiles++;
    }
    return 'llega aprox. el ' + new Intl.DateTimeFormat('es-MX', { day: 'numeric', month: 'long' }).format(d);
  };

  // Calculate Total Price
  const calculateTotal = () => {
    if (IS_TEST) return TEST_AMOUNT;
    const matrix = PRICING_MATRIX[state.capacity];
    const baseTable = matrix.basePrice;
    const stoneUpsell = matrix.cubiertas[state.stoneCode] || 0;
    const baseUpsell = matrix.bases[state.baseCode] || 0;
    const disenoUpsell = matrix.diseno[state.disenoCode] || 0;

    return baseTable + stoneUpsell + baseUpsell + disenoUpsell;
  };

  // Resolve Asset Paths
  const getRenderPaths = () => {
    const view = state.currentView;
    const fondoPath = `assets/FONDOS/${view} FONDO.webp`;

    let lambrinText = '';
    if (state.disenoCode === 'LAMBRIN') {
      if (view === 'PICADA' && state.baseCode === 'ROSA') {
        lambrinText = ' LAMBIRN';
      } else {
        lambrinText = ' LAMBRIN';
      }
    }
    const basePath = `assets/BASES/${view} ${state.baseCode}${lambrinText}.webp`;
    const stonePath = `assets/CUBIERTAS/${view} ${state.stoneCode}.webp`;
    const dimensionLargoPath = `assets/CUBIERTAS/Largo ${state.capacity} personas.webp`;
    
    const dimensionAnchoPath = state.capacity === 4 
      ? `assets/CUBIERTAS/Ancho 4 personas.webp`
      : `assets/CUBIERTAS/ancho ${state.capacity} personas.webp`;

    return { fondoPath, basePath, stonePath, dimensionLargoPath, dimensionAnchoPath };
  };

  // Switch Camera View Angle
  const switchView = (targetViewCode) => {
    state.currentView = targetViewCode;

    document.querySelectorAll('.view-btn').forEach(btn => {
      if (btn.getAttribute('data-view') === targetViewCode) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    updateUI();
  };

  // Update Layer Transformations, Shadows & Official Dynamic PNG Dimension Assets
  const updateRenderStage = () => {
    const paths = getRenderPaths();
    const view = state.currentView;

    const baseCoords = BASE_TRANSFORMS[view];
    if (baseCoords) {
      layerBase.style.left = baseCoords.left;
      layerBase.style.top = baseCoords.top;
      layerBase.style.width = baseCoords.width;
      layerBase.style.height = baseCoords.height;
    }

    const stoneCoords = STONE_TRANSFORMS[view];
    if (stoneCoords) {
      layerStone.style.left = stoneCoords.left;
      layerStone.style.top = stoneCoords.top;
      layerStone.style.width = stoneCoords.width;
      layerStone.style.height = stoneCoords.height;
    }

    if (view === 'AMPLIA') {
      if (layerDimensionLargo) {
        layerDimensionLargo.style.display = 'block';
        layerDimensionLargo.style.left = OFFICIAL_LARGO_TRANSFORM.left;
        layerDimensionLargo.style.top = OFFICIAL_LARGO_TRANSFORM.top;
        layerDimensionLargo.style.width = OFFICIAL_LARGO_TRANSFORM.width;
        layerDimensionLargo.style.height = OFFICIAL_LARGO_TRANSFORM.height;
      }
      if (layerDimensionAncho) {
        layerDimensionAncho.style.display = 'block';
        layerDimensionAncho.style.left = OFFICIAL_ANCHO_TRANSFORM.left;
        layerDimensionAncho.style.top = OFFICIAL_ANCHO_TRANSFORM.top;
        layerDimensionAncho.style.width = OFFICIAL_ANCHO_TRANSFORM.width;
        layerDimensionAncho.style.height = OFFICIAL_ANCHO_TRANSFORM.height;
      }
    } else {
      if (layerDimensionLargo) layerDimensionLargo.style.display = 'none';
      if (layerDimensionAncho) layerDimensionAncho.style.display = 'none';
    }

    const shadows = SHADOW_TRANSFORMS[view];
    if (shadows && shadowFloor && shadowTop) {
      shadowFloor.style.left = shadows.floor.left;
      shadowFloor.style.top = shadows.floor.top;
      shadowFloor.style.width = shadows.floor.width;
      shadowFloor.style.height = shadows.floor.height;

      shadowTop.style.left = shadows.top.left;
      shadowTop.style.top = shadows.top.top;
      shadowTop.style.width = shadows.top.width;
      shadowTop.style.height = shadows.top.height;
    }

    [layerFondo, layerBase, layerStone, layerDimensionLargo, layerDimensionAncho].forEach(el => {
      if (el) el.style.opacity = '0.3';
    });

    setTimeout(() => {
      layerFondo.src = paths.fondoPath;
      layerBase.src = paths.basePath;
      layerStone.src = paths.stonePath;
      if (layerDimensionLargo) layerDimensionLargo.src = paths.dimensionLargoPath;
      if (layerDimensionAncho) layerDimensionAncho.src = paths.dimensionAnchoPath;

      [layerFondo, layerBase, layerStone, layerDimensionLargo, layerDimensionAncho].forEach(el => {
        if (el) {
          el.onload = () => el.style.opacity = '1';
          if (el.complete) el.style.opacity = '1';
        }
      });
    }, 60);
  };

  // Dynamic Badges & Tesla Header Indicators Update
  const updateTeslaHeaderIndicators = () => {
    const matrix = PRICING_MATRIX[state.capacity];

    if (selectedBaseNameEl) selectedBaseNameEl.textContent = state.baseName;
    if (selectedBasePriceEl) {
      const basePrice = matrix.bases[state.baseCode] || 0;
      selectedBasePriceEl.textContent = basePrice === 0 ? 'Incluido' : `+ ${formatMoney(basePrice)}`;
      selectedBasePriceEl.style.color = basePrice === 0 ? 'var(--text-muted)' : 'var(--color-guinda-encinas)';
    }

    if (selectedStoneNameEl) selectedStoneNameEl.textContent = state.stoneName;
    if (selectedStonePriceEl) {
      const stonePrice = matrix.cubiertas[state.stoneCode] || 0;
      selectedStonePriceEl.textContent = stonePrice === 0 ? 'Incluido' : `+ ${formatMoney(stonePrice)}`;
      selectedStonePriceEl.style.color = stonePrice === 0 ? 'var(--text-muted)' : 'var(--color-guinda-encinas)';
    }

    document.querySelectorAll('#step-diseno .design-card').forEach(card => {
      const code = card.getAttribute('data-diseno-code');
      const badge = card.querySelector('.price-delta-badge');
      if (badge && code) {
        const price = matrix.diseno[code] || 0;
        badge.textContent = price === 0 ? 'Incluido' : `+ ${formatMoney(price)}`;
        badge.className = price === 0 ? 'price-delta-badge badge-included' : 'price-delta-badge material-price-delta';
      }
    });
  };

  // Main UI Refresh
  const updateUI = () => {
    const matrix = PRICING_MATRIX[state.capacity];
    const total = calculateTotal();
    const formattedTotal = formatMoney(total);

    selectedModelHeading.textContent = `Mesa ${state.capacity} Personas`;
    selectedSummarySubtitle.textContent = `${state.baseName} (${state.disenoName}) • Cubierta ${state.stoneName}`;

    barConfigTitle.textContent = `Mesa ${state.capacity} Personas`;
    barConfigDetails.textContent = `${state.baseName} (${state.disenoName}) • Cubierta ${state.stoneName}`;
    barTotalPrice.textContent = formattedTotal;

    if (modalSummaryTitle) modalSummaryTitle.textContent = `Mesa ${state.capacity} Personas (${matrix.dimensions})`;
    if (modalSummaryPrice) modalSummaryPrice.textContent = formattedTotal;
    if (modalSummaryDetails) modalSummaryDetails.textContent = `Base: ${state.baseName} (${state.disenoName}) • Cubierta: ${state.stoneName}`;
    updatePayModeUI();
    const deliveryEl = document.getElementById('modal-delivery-date');
    if (deliveryEl) deliveryEl.textContent = estimatedDeliveryText();

    updateTeslaHeaderIndicators();
    updateRenderStage();
  };

  // Preload Assets
  const preloadLayerAssets = () => {
    ['AMPLIA', 'PICADA', 'BAJA'].forEach(v => {
      const img = new Image();
      img.src = `assets/FONDOS/${v} FONDO.webp`;
    });
  };

  // Event Listeners

  // Step 1: Capacidad / Medidas
  document.querySelectorAll('.capacity-card').forEach(card => {
    card.addEventListener('click', () => {
      document.querySelectorAll('.capacity-card').forEach(c => c.classList.remove('active'));
      card.classList.add('active');
      state.capacity = parseInt(card.getAttribute('data-capacity'));
      state.sizeName = card.getAttribute('data-size-name') || PRICING_MATRIX[state.capacity].sizeName;
      updateUI();
    });
  });

  // Step 2: Material de Base
  document.querySelectorAll('#swatch-row-base .tesla-swatch-item').forEach(card => {
    card.addEventListener('click', () => {
      document.querySelectorAll('#swatch-row-base .tesla-swatch-item').forEach(c => c.classList.remove('active'));
      card.classList.add('active');
      state.baseCode = card.getAttribute('data-base-code');
      state.baseName = card.getAttribute('data-base-name');
      switchView('BAJA');
    });
  });

  // Step 3: Diseño de Base
  document.querySelectorAll('#step-diseno .design-card').forEach(card => {
    card.addEventListener('click', () => {
      document.querySelectorAll('#step-diseno .design-card').forEach(c => c.classList.remove('active'));
      card.classList.add('active');
      state.disenoCode = card.getAttribute('data-diseno-code');
      state.disenoName = card.getAttribute('data-diseno-name');
      switchView('BAJA');
    });
  });

  // Step 4: Cubierta de Piedra Natural / Melamina
  document.querySelectorAll('#swatch-row-stone .tesla-swatch-item').forEach(card => {
    card.addEventListener('click', () => {
      document.querySelectorAll('#swatch-row-stone .tesla-swatch-item').forEach(c => c.classList.remove('active'));
      card.classList.add('active');
      state.stoneCode = card.getAttribute('data-stone-code');
      state.stoneName = card.getAttribute('data-stone-name');
      switchView('PICADA');
    });
  });

  // View Switcher Buttons
  document.querySelectorAll('.view-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const viewCode = btn.getAttribute('data-view');
      switchView(viewCode);
    });
  });

  // Side Navigation Arrows
  if (btnNextView) {
    btnNextView.addEventListener('click', () => {
      const currentIndex = VIEW_SEQUENCE.indexOf(state.currentView);
      const nextIndex = (currentIndex + 1) % VIEW_SEQUENCE.length;
      switchView(VIEW_SEQUENCE[nextIndex]);
    });
  }

  if (btnPrevView) {
    btnPrevView.addEventListener('click', () => {
      const currentIndex = VIEW_SEQUENCE.indexOf(state.currentView);
      const prevIndex = (currentIndex - 1 + VIEW_SEQUENCE.length) % VIEW_SEQUENCE.length;
      switchView(VIEW_SEQUENCE[prevIndex]);
    });
  }

  // Modal Open & Mount Stripe Elements
  if (btnOpenQuote) {
    btnOpenQuote.addEventListener('click', () => {
      updateUI();
      abrirCheckout();
      resetCheckout();
      if (!window.__codigosCargados) {
        window.__codigosCargados = true;
        cotizarEnServidor('', getPayMode()).then(d => renderCodigosDisponibles(d.codigosDisponibles)).catch(() => { window.__codigosCargados = false; });
      }

      gaEvent('begin_checkout', gaMesa());

      // Trigger Meta Pixel InitiateCheckout Event
      if (window.fbq && !IS_TEST) {
        window.fbq('track', 'InitiateCheckout', {
          value: calculateTotal(),
          currency: 'MXN',
          content_name: `Mesa ${state.capacity} Personas`
        });
      }
    });
  }

  // Modal Tabs Switching
  document.querySelectorAll('.payment-tabs .tab-btn').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.payment-tabs .tab-btn').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));

      tab.classList.add('active');
      const targetId = tab.getAttribute('data-tab');
      const targetContent = document.getElementById(targetId);
      if (targetContent) targetContent.classList.add('active');
    });
  });

  // Enlaces para cambiar entre pago en línea y pedido por WhatsApp
  document.querySelectorAll('[data-switch-tab]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
      const target = document.getElementById(link.getAttribute('data-switch-tab'));
      if (target) target.classList.add('active');
    });
  });

  // ===== Checkout de pantalla completa: imagen de la mesa, bloqueo de scroll y botón "atrás" del celular =====
  const checkoutDetails = document.getElementById('checkout-summary-details');
  const copiarImagenMesa = () => {
    const destino = document.getElementById('checkout-stage');
    const origen = document.getElementById('layered-stage');
    if (!destino || !origen) return;
    const copia = origen.cloneNode(true);
    copia.removeAttribute('id');
    copia.querySelectorAll('[id]').forEach(el => el.removeAttribute('id'));
    copia.querySelectorAll('button, .view-controls').forEach(el => el.remove());
    destino.innerHTML = '';
    destino.appendChild(copia);
  };
  const ocultarCheckout = () => {
    quoteModal.classList.remove('active');
    document.body.classList.remove('checkout-open');
  };
  const abrirCheckout = () => {
    copiarImagenMesa();
    setText('checkout-aside-price', formatMoney(calculateTotal()));
    if (checkoutDetails) checkoutDetails.open = window.innerWidth > 900;
    quoteModal.classList.add('active');
    quoteModal.scrollTop = 0;
    document.body.classList.add('checkout-open');
    if (!(history.state && history.state.checkout)) history.pushState({ checkout: true }, '', window.location.href);
  };
  const cerrarCheckout = () => {
    if (history.state && history.state.checkout) history.back(); // dispara popstate y se oculta
    else ocultarCheckout();
  };
  window.addEventListener('popstate', () => { if (quoteModal.classList.contains('active')) ocultarCheckout(); });
  const checkoutBack = document.getElementById('checkout-back');
  if (checkoutBack) checkoutBack.addEventListener('click', cerrarCheckout);

  // Modal Close Handlers
  document.querySelectorAll('.modal-close').forEach(btn => {
    btn.addEventListener('click', () => {
      quoteModal.classList.remove('active');
      if (successModal) successModal.classList.remove('active');
    });
  });

  document.querySelectorAll('.modal-overlay').forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal && modal !== quoteModal) modal.classList.remove('active');
    });
  });

  const btnCloseSuccess = document.getElementById('btn-close-success');
  if (btnCloseSuccess) {
    btnCloseSuccess.addEventListener('click', () => {
      if (successModal) successModal.classList.remove('active');
    });
  }

  // FAQ Accordion Click Handler
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const parentItem = btn.closest('.faq-item');
      const isActive = parentItem.classList.contains('active');

      document.querySelectorAll('.faq-item').forEach(item => item.classList.remove('active'));

      if (!isActive) {
        parentItem.classList.add('active');
      }
    });
  });

  // Mobile Hamburger Menu Toggle
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const mobileClose = document.getElementById('mobile-menu-close');
  const headerNav = document.getElementById('main-header-nav');

  if (mobileToggle && headerNav) {
    mobileToggle.addEventListener('click', () => {
      headerNav.classList.add('mobile-active');
    });
  }

  if (mobileClose && headerNav) {
    mobileClose.addEventListener('click', () => {
      headerNav.classList.remove('mobile-active');
    });
  }

  // Header Asesor Encinas Button
  const openAdvisorBtn = document.getElementById('open-advisor-btn');
  if (openAdvisorBtn) {
    openAdvisorBtn.addEventListener('click', () => {
      const msg = `¡Hola Encinas Stone! Deseo ponerme en contacto con un Asesor Encinas para consultar opciones de personalización de mi mesa de comedor.`;
      if (window.fbq && !IS_TEST) window.fbq('track', 'Contact', { content_name: 'Asesor Encinas - Mesas' });
      gaEvent('contact', { method: 'whatsapp', boton: 'Asesor Encinas - Mesas' });
      window.open(`https://wa.me/${OFFICIAL_WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
    });
  }

  // ===== Pago en dos pasos: 1) datos y forma de pago → el servidor crea el pago · 2) Payment Element (tarjeta, Apple Pay, Google Pay, meses) =====
  let paymentElements = null;
  let paymentElement = null;
  let pagoActual = null; // respuesta del servidor: { client_secret, amount, total, saldo, codigo, modoPago, ... }
  let clienteActual = null;
  const step1Errors = document.getElementById('step1-errors');
  const btnContinue = document.getElementById('btn-continue-pay');
  const btnPay = document.getElementById('btn-pay-stripe');

  const payButtonHTML = () => {
    if (!pagoActual) return '<i class="fa-solid fa-lock"></i> Pagar';
    const label = { apartado: 'Apartar con', contado: 'Pagar', meses: 'Pagar' }[pagoActual.modoPago] || 'Pagar';
    return `<i class="fa-solid fa-lock"></i> <span id="stripe-btn-label">${label}</span> <span id="stripe-btn-amount">${formatMoney(pagoActual.amount)}</span>`;
  };

  const resetCheckout = () => {
    if (paymentElement) { try { paymentElement.destroy(); } catch (e) {} }
    paymentElement = null; paymentElements = null; pagoActual = null;
    showEl('checkout-step-1', true);
    showEl('checkout-step-2', false);
    if (step1Errors) step1Errors.textContent = '';
    if (cardErrors) cardErrors.textContent = '';
    if (btnContinue) { btnContinue.disabled = false; btnContinue.innerHTML = 'Continuar al pago <i class="fa-solid fa-arrow-right"></i>'; }
    updatePayModeUI();
  };

  const btnBack = document.getElementById('btn-back-step1');
  if (btnBack) btnBack.addEventListener('click', (e) => { e.preventDefault(); resetCheckout(); });

  if (stripeForm) {
    stripeForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const val = (id) => { const el = document.getElementById(id); return el ? el.value.trim() : ''; };
      const cliente = {
        name: val('stripe-client-name'), phone: val('stripe-client-phone'), email: val('stripe-client-email'),
        city: val('stripe-client-city') || 'Hermosillo',
        calle: val('addr-calle'), numero: val('addr-numero'), interior: val('addr-interior'),
        colonia: val('addr-colonia'), cp: val('addr-cp').replace(/\D/g, ''), referencias: val('addr-referencias')
      };
      if (!cliente.name || !cliente.phone || !cliente.email) {
        step1Errors.textContent = 'Por favor completa nombre, teléfono y correo.';
        return;
      }
      const faltan = [['calle', 'calle'], ['numero', 'número exterior'], ['colonia', 'colonia'], ['cp', 'código postal']]
        .filter(([k]) => !cliente[k]).map(([, n]) => n);
      if (faltan.length) {
        step1Errors.textContent = `Falta en tu dirección: ${faltan.join(', ')}.`;
        return;
      }
      if (!/^\d{5}$/.test(cliente.cp)) {
        step1Errors.textContent = 'El código postal debe tener 5 números (ej. 83000).';
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cliente.email)) {
        step1Errors.textContent = 'Revisa tu correo electrónico; parece incompleto.';
        return;
      }
      if (!stripe) {
        step1Errors.textContent = 'El sistema de pago no cargó. Recarga la página e intenta de nuevo.';
        return;
      }

      step1Errors.textContent = '';
      btnContinue.disabled = true;
      btnContinue.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Preparando tu pago...';

      try {
        const modoPago = getPayMode();
        const res = await fetch(API_PAGOS, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            capacity: state.capacity, stoneCode: state.stoneCode, baseCode: state.baseCode, disenoCode: state.disenoCode,
            ...cliente, modoPago, codigo: promo && modoPago === 'contado' ? promo.codigo : '', prueba: IS_TEST
          })
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data.client_secret) {
          throw new Error((data.error && data.error.message) || 'No se pudo iniciar el pago.');
        }
        pagoActual = data;
        clienteActual = cliente;

        paymentElements = stripe.elements({
          clientSecret: data.client_secret,
          locale: 'es-419',
          appearance: {
            theme: 'stripe',
            variables: { colorPrimary: '#611232', colorText: '#250016', fontFamily: 'Inter, system-ui, sans-serif', borderRadius: '8px' }
          },
          fonts: [{ cssSrc: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap' }]
        });
        paymentElement = paymentElements.create('payment', {
          layout: 'tabs',
          fields: { billingDetails: { name: 'never', email: 'never', phone: 'never' } }
        });
        paymentElement.mount('#stripe-payment-element');
        paymentElement.on('change', () => { if (cardErrors) cardErrors.textContent = ''; });

        const resumen = {
          apartado: `Apartado de tu mesa: hoy pagas <b>${formatMoney(data.amount)}</b> y <b>${formatMoney(data.saldo)}</b> al recibirla.`,
          contado: `Pago de contado: <b>${formatMoney(data.amount)}</b>${data.descuento ? ` (ya con ${data.codigo}: -${formatMoney(data.descuento)})` : ''}.`,
          meses: `Total <b>${formatMoney(data.amount)}</b>. Escribe tu tarjeta de crédito y elige 3 o 6 meses sin intereses.`
        }[data.modoPago];
        document.getElementById('step2-summary').innerHTML = resumen;
        btnPay.disabled = false;
        btnPay.innerHTML = payButtonHTML();
        showEl('checkout-step-1', false);
        showEl('checkout-step-2', true);
        gaEvent('add_payment_info', { ...gaMesa(), value: data.total, coupon: data.codigo || undefined, payment_type: data.modoPago });
      } catch (err) {
        step1Errors.textContent = err.message || 'No se pudo iniciar el pago.';
      } finally {
        btnContinue.disabled = false;
        btnContinue.innerHTML = 'Continuar al pago <i class="fa-solid fa-arrow-right"></i>';
      }
    });
  }

  const mostrarExito = ({ paymentIntentId, pagadoHoy, totalFinal, saldo, modoPago, codigo, email }) => {
    const orderId = `#ENC-${paymentIntentId.slice(-8).toUpperCase()}`;
    // A Meta y GA se manda el valor total de la mesa (también en apartados) para optimizar por mesas vendidas
    gaEvent('purchase', { ...gaMesa(), value: totalFinal, transaction_id: paymentIntentId, coupon: codigo || undefined, modo_pago: modoPago, pagado_hoy: pagadoHoy });
    if (window.fbq && !IS_TEST) {
      window.fbq('track', 'Purchase', {
        value: totalFinal, currency: 'MXN', content_name: `Mesa ${state.capacity} Personas`, order_id: orderId, modo_pago: modoPago
      }, { eventID: paymentIntentId });
    }
    setText('success-order-id', orderId);
    setText('success-paid-amount', formatMoney(pagadoHoy));
    showEl('success-saldo-row', saldo > 0);
    setText('success-saldo-amount', formatMoney(saldo));
    setText('success-title', modoPago === 'apartado' ? '¡Tu mesa está apartada!' : '¡Pago confirmado!');
    setText('success-subtitle', `Recibimos tu pedido. ${email ? `Te enviamos el comprobante a ${email} y te` : 'Te'} contactaremos para agendar la entrega.`);
    ocultarCheckout();
    if (history.state && history.state.checkout) history.replaceState({}, '', window.location.href);
    if (successModal) successModal.classList.add('active');
  };

  if (btnPay) {
    btnPay.addEventListener('click', async () => {
      if (!stripe || !paymentElements || !pagoActual) return;
      btnPay.disabled = true;
      btnPay.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Procesando pago...';
      if (cardErrors) cardErrors.textContent = '';
      try {
        const result = await stripe.confirmPayment({
          elements: paymentElements,
          confirmParams: {
            return_url: `${window.location.origin}/mesas${IS_TEST ? '?prueba' : ''}`,
            payment_method_data: { billing_details: { name: clienteActual.name, email: clienteActual.email, phone: clienteActual.phone } }
          },
          redirect: 'if_required'
        });
        if (result.error) {
          const msg = (result.error.code === 'processing_error' || result.error.decline_code === 'transaction_not_allowed')
            ? 'Tu banco no aceptó ese plan de meses. Intenta con otro plazo o en una sola exhibición.'
            : result.error.message;
          if (cardErrors) cardErrors.textContent = msg;
          btnPay.disabled = false;
          btnPay.innerHTML = payButtonHTML();
          return;
        }
        const pi = result.paymentIntent;
        if (pi && (pi.status === 'succeeded' || pi.status === 'processing')) {
          mostrarExito({
            paymentIntentId: pi.id, pagadoHoy: pagoActual.amount, totalFinal: IS_TEST ? pagoActual.amount : pagoActual.total,
            saldo: pagoActual.saldo, modoPago: pagoActual.modoPago, codigo: pagoActual.codigo, email: clienteActual.email
          });
          stripeForm.reset();
          promo = null;
          promoMessage('');
          resetCheckout();
      if (!window.__codigosCargados) {
        window.__codigosCargados = true;
        cotizarEnServidor('', getPayMode()).then(d => renderCodigosDisponibles(d.codigosDisponibles)).catch(() => { window.__codigosCargados = false; });
      }
        } else {
          if (cardErrors) cardErrors.textContent = 'El pago requiere verificación adicional del banco. Intenta de nuevo.';
          btnPay.disabled = false;
          btnPay.innerHTML = payButtonHTML();
        }
      } catch (err) {
        console.error('Stripe processing error:', err);
        if (cardErrors) cardErrors.textContent = err.message || 'Ocurrió un error al procesar el pago con el banco.';
        btnPay.disabled = false;
        btnPay.innerHTML = payButtonHTML();
      }
    });
  }

  // Regreso de una verificación del banco (cuando Stripe tuvo que redirigir)
  (async () => {
    const params = new URLSearchParams(window.location.search);
    const secret = params.get('payment_intent_client_secret');
    if (!secret || !stripe) return;
    try {
      const { paymentIntent } = await stripe.retrievePaymentIntent(secret);
      window.history.replaceState({}, '', window.location.pathname + (IS_TEST ? '?prueba' : ''));
      if (paymentIntent && (paymentIntent.status === 'succeeded' || paymentIntent.status === 'processing')) {
        const monto = paymentIntent.amount / 100;
        mostrarExito({ paymentIntentId: paymentIntent.id, pagadoHoy: monto, totalFinal: monto, saldo: 0, modoPago: 'contado', codigo: '', email: '' });
      }
    } catch (e) { console.warn('No se pudo verificar el pago de regreso', e); }
  })();

  // Direct WhatsApp Order Form Submit Handler (Routed to 6624134300)
  if (quoteForm) {
    quoteForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('client-name').value;
      const phone = document.getElementById('client-phone').value;
      const city = document.getElementById('client-city').value;
      const notes = document.getElementById('client-notes').value;

      const text = `¡Hola Encinas Stone! Deseo realizar la siguiente Orden de Compra:\n\n` +
        `👤 Cliente: ${name}\n` +
        `📞 Teléfono: ${phone}\n` +
        `📍 Ciudad: ${city}\n` +
        `${notes ? '📝 Notas: ' + notes + '\n' : ''}\n` +
        `📐 ESPECIFICACIONES DE LA MESA:\n` +
        `• Modelo: Mesa ${state.capacity} Personas (${PRICING_MATRIX[state.capacity].sizeName} - ${PRICING_MATRIX[state.capacity].dimensions})\n` +
        `• Base: ${state.baseName} (${state.disenoName})\n` +
        `• Estructura: Base de acero recubierta\n` +
        `• Cubierta: ${state.stoneName} (20 mm / 40 mm vista)\n` +
        `• Garantía: 2 Años\n` +
        `• Tiempo de Entrega: 15 Días\n` +
        `💰 PRECIO DE COMPRA TOTAL: ${formatMoney(calculateTotal())}\n\n` +
        `¿Me ayudan a confirmar mi pedido?`;

      gaEvent('generate_lead', { ...gaMesa(), lead_source: 'pedido_whatsapp' });

      // Pedido armado por WhatsApp: es la conversión principal fuera del pago con tarjeta
      if (window.fbq && !IS_TEST) {
        window.fbq('track', 'Lead', {
          value: calculateTotal(),
          currency: 'MXN',
          content_name: `Pedido WhatsApp - Mesa ${state.capacity} Personas`
        });
      }
      window.open(`https://wa.me/${OFFICIAL_WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, '_blank');
      cerrarCheckout();
      quoteForm.reset();
    });
  }

  updateUI();
  preloadLayerAssets();
});
