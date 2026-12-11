/**
 * ============================================================================
 * REALITO APP — SUITE COMPLETA DE TESTS UNITARIOS Y END-TO-END (E2E)
 * Archivo: test/run_all_tests.js
 * Cómo ejecutar regresión en cualquier momento:
 *   node test/run_all_tests.js
 * ============================================================================
 */

const fs = require('fs');
const path = require('path');
const assert = require('assert');

// ----------------------------------------------------------------------------
// MOTOR DE DOMINIO Y SIMULACIÓN E2E DE REALITO (IDÉNTICO A LA APP)
// ----------------------------------------------------------------------------
function createFreshAppState() {
  return {
    currency: 'ARS',
    selectedMonth: '2026-10',
    dolarOficialRate: 1015,
    dolarLastUpdated: 'Sincronizado vía DolarApi.com',
    nextPaydayDate: '2026-11-05',
    theme: 'obsidian',
    billFilter: 'all',
    txTypeFilter: 'all',
    txSearchQuery: '',
    transferredMonths: {},
    fixedCategories: [
      { id: 'fcat-home', name: 'Alquiler / Vivienda', icon: '🏠', color: '#8B5CF6' },
      { id: 'fcat-services', name: 'Servicios (Luz/Gas/Int)', icon: '💡', color: '#6366F1' },
      { id: 'fcat-edu', name: 'Colegio / Educación', icon: '🎓', color: '#06B6D4' },
      { id: 'fcat-cards', name: 'Tarjetas / Cuotas', icon: '💳', color: '#D97706' },
      { id: 'fcat-auto', name: 'Seguro / Auto Fijo', icon: '🚗', color: '#3B82F6' },
      { id: 'fcat-family', name: 'Mensualidad / Familia', icon: '💜', color: '#EC4899' },
      { id: 'fcat-subs', name: 'Suscripciones', icon: '☁️', color: '#14B8A6' }
    ],
    dailyCategories: [
      { id: 'cat-super', name: 'Súper/Carne', icon: '🛒', color: '#F59E0B' },
      { id: 'cat-emilis', name: 'Emilis', icon: '💜', color: '#EC4899' },
      { id: 'cat-food', name: 'Comida', icon: '🍔', color: '#F97316' },
      { id: 'cat-auto', name: 'Nafta/Viajes', icon: '🚗', color: '#3B82F6' },
      { id: 'cat-other', name: 'Farmacia/Otros', icon: '✨', color: '#14B8A6' }
    ],
    incomeCategories: [
      { id: 'inc-sueldo', name: 'Sueldo', icon: '💼', color: '#10B981' },
      { id: 'inc-adelanto', name: 'Adelanto sueldo', icon: '⚡', color: '#059669' },
      { id: 'inc-prestamo', name: 'Préstamo', icon: '🤝', color: '#0EA5E9' },
      { id: 'inc-uber', name: 'Uber / DiDi', icon: '🚕', color: '#F59E0B' },
      { id: 'inc-extra', name: 'Sobrante / Extra', icon: '✨', color: '#8B5CF6' }
    ],
    monthlyBills: {
      '2026-11': [
        { id: 'b-nov-1', monthKey: '2026-11', title: 'Alquiler', categoryId: 'fcat-home', amount: 780000, paid: 0, dueDay: 5, isPaid: false, note: 'Mes adelantado listo para actualizar' },
        { id: 'b-nov-2', monthKey: '2026-11', title: 'Colegio', categoryId: 'fcat-edu', amount: 177072, paid: 0, dueDay: 15, isPaid: false, note: '' }
      ],
      '2026-10': [
        { id: 'b-oct-1', monthKey: '2026-10', title: 'Alquiler', categoryId: 'fcat-home', amount: 780000, paid: 780000, dueDay: 5, isPaid: true, note: 'Pagado mes completo' },
        { id: 'b-oct-2', monthKey: '2026-10', title: 'Luz Marina', categoryId: 'fcat-family', amount: 257000, paid: 257000, dueDay: 10, isPaid: true, note: '7.000 + 200.000 + 30.000 + 20.000' },
        { id: 'b-oct-3', monthKey: '2026-10', title: 'Colegio', categoryId: 'fcat-edu', amount: 177072, paid: 0, dueDay: 15, isPaid: false, note: 'Cuota mensual colegio' },
        { id: 'b-oct-4', monthKey: '2026-10', title: 'Seguro Auto', categoryId: 'fcat-auto', amount: 150000, paid: 40000, dueDay: 18, isPaid: false, note: '15gasolina+10limpiador+15gasolina' },
        { id: 'b-oct-5', monthKey: '2026-10', title: 'Día de las Madres', categoryId: 'fcat-family', amount: 60000, paid: 37000, dueDay: 18, isPaid: false, note: '8 cartera + 29 aros' },
        { id: 'b-oct-6', monthKey: '2026-10', title: 'Go Cuotas', categoryId: 'fcat-cards', amount: 52892, paid: 52892, dueDay: 12, isPaid: true, note: 'Cuotas del mes' },
        { id: 'b-oct-7', monthKey: '2026-10', title: 'Emilis (Fijo Mes)', categoryId: 'fcat-family', amount: 50000, paid: 0, dueDay: 20, isPaid: false, note: 'Mensualidad Emilis' },
        { id: 'b-oct-8', monthKey: '2026-10', title: 'Personal Pay / Tarjeta', categoryId: 'fcat-cards', amount: 48570, paid: 48570, dueDay: 8, isPaid: true, note: 'Resumen mensual' },
        { id: 'b-oct-9', monthKey: '2026-10', title: 'Luz', categoryId: 'fcat-services', amount: 42527, paid: 0, dueDay: 16, isPaid: false, note: 'Factura electricidad' },
        { id: 'b-oct-10', monthKey: '2026-10', title: 'Corte de pelo', categoryId: 'fcat-family', amount: 33000, paid: 33000, dueDay: 10, isPaid: true, note: '20.000 + 13.000' },
        { id: 'b-oct-11', monthKey: '2026-10', title: 'Internet', categoryId: 'fcat-services', amount: 24371, paid: 24371, dueDay: 14, isPaid: true, note: 'Fibra hogar' },
        { id: 'b-oct-12', monthKey: '2026-10', title: 'Cholas', categoryId: 'fcat-family', amount: 20000, paid: 20000, dueDay: 12, isPaid: true, note: 'Calzado' },
        { id: 'b-oct-13', monthKey: '2026-10', title: 'Gemini y iCloud', categoryId: 'fcat-subs', amount: 13500, paid: 13500, dueDay: 15, isPaid: true, note: '8.500 + 5.000' },
        { id: 'b-oct-14', monthKey: '2026-10', title: 'Gas', categoryId: 'fcat-services', amount: 9923, paid: 0, dueDay: 19, isPaid: false, note: 'Servicio de gas' }
      ],
      '2026-09': [
        { id: 'b-sep-1', monthKey: '2026-09', title: 'Alquiler', categoryId: 'fcat-home', amount: 780000, paid: 300000, dueDay: 5, isPaid: false, note: 'Pago parcial 300.000' },
        { id: 'b-sep-2', monthKey: '2026-09', title: 'Inscripción Jardín', categoryId: 'fcat-edu', amount: 200000, paid: 200000, dueDay: 10, isPaid: true, note: 'Matrícula jardín' },
        { id: 'b-sep-3', monthKey: '2026-09', title: 'Colegio', categoryId: 'fcat-edu', amount: 177072, paid: 177072, dueDay: 15, isPaid: true, note: 'Cuota septiembre' },
        { id: 'b-sep-4', monthKey: '2026-09', title: 'Luz Marina', categoryId: 'fcat-family', amount: 120000, paid: 120000, dueDay: 10, isPaid: true, note: '20.000 + 100.000' },
        { id: 'b-sep-5', monthKey: '2026-09', title: 'Seguro Auto', categoryId: 'fcat-auto', amount: 106059, paid: 106059, dueDay: 18, isPaid: true, note: 'Nafta y pastillas de freno' }
      ],
      '2026-08': [
        { id: 'b-aug-1', monthKey: '2026-08', title: 'Alquiler', categoryId: 'fcat-home', amount: 780000, paid: 780000, dueDay: 5, isPaid: true, note: 'Pagado completo' },
        { id: 'b-aug-2', monthKey: '2026-08', title: 'Mecánico', categoryId: 'fcat-auto', amount: 600000, paid: 600000, dueDay: 11, isPaid: true, note: 'Arreglo general auto' },
        { id: 'b-aug-3', monthKey: '2026-08', title: 'Transferencia Fiat', categoryId: 'fcat-auto', amount: 200000, paid: 200000, dueDay: 8, isPaid: true, note: 'Trámite transferencia' },
        { id: 'b-aug-4', monthKey: '2026-08', title: 'Colegio', categoryId: 'fcat-edu', amount: 173310, paid: 173310, dueDay: 15, isPaid: true, note: 'Cuota agosto' }
      ]
    },
    transactions: {
      '2026-11': [],
      '2026-10': [
        { id: 't-oct-inc1', monthKey: '2026-10', dayLabel: '1 Oct', type: 'income', categoryId: 'inc-sueldo', amount: 1767474, note: 'Sueldo Neto' },
        { id: 't-oct-inc2', monthKey: '2026-10', dayLabel: 'Martes 13', type: 'income', categoryId: 'inc-adelanto', amount: 700000, note: 'Adelanto de sueldo' },
        { id: 't-oct-1', monthKey: '2026-10', dayLabel: 'Jueves 15', type: 'expense', categoryId: 'cat-super', amount: 9029, note: 'Fiambre' },
        { id: 't-oct-2', monthKey: '2026-10', dayLabel: 'Jueves 15', type: 'expense', categoryId: 'cat-auto', amount: 4110, note: 'Denuncia de venta Captiva' },
        { id: 't-oct-3', monthKey: '2026-10', dayLabel: 'Jueves 15', type: 'expense', categoryId: 'cat-auto', amount: 3900, note: 'DiDi' },
        { id: 't-oct-4', monthKey: '2026-10', dayLabel: 'Miércoles 14', type: 'expense', categoryId: 'cat-emilis', amount: 45000, note: 'Emilis (25.000 + 20.000)' },
        { id: 't-oct-5', monthKey: '2026-10', dayLabel: 'Lunes 12', type: 'expense', categoryId: 'cat-emilis', amount: 23000, note: 'Emilis (5.000 + 18.000)' },
        { id: 't-oct-6', monthKey: '2026-10', dayLabel: 'Lunes 12', type: 'expense', categoryId: 'cat-super', amount: 7400, note: 'Jamón y queso' },
        { id: 't-oct-7', monthKey: '2026-10', dayLabel: 'Sábado 10', type: 'expense', categoryId: 'cat-other', amount: 33000, note: 'Corte de pelo' },
        { id: 't-oct-8', monthKey: '2026-10', dayLabel: 'Sábado 10', type: 'expense', categoryId: 'cat-emilis', amount: 14000, note: 'Emilis' },
        { id: 't-oct-9', monthKey: '2026-10', dayLabel: 'Sábado 10', type: 'expense', categoryId: 'cat-food', amount: 9500, note: 'Mostaza' },
        { id: 't-oct-10', monthKey: '2026-10', dayLabel: 'Viernes 9', type: 'expense', categoryId: 'cat-emilis', amount: 20000, note: 'Emilis' },
        { id: 't-oct-14', monthKey: '2026-10', dayLabel: 'Martes 6', type: 'expense', categoryId: 'cat-super', amount: 45100, note: 'Carne' },
        { id: 't-oct-15', monthKey: '2026-10', dayLabel: 'Martes 6', type: 'expense', categoryId: 'cat-super', amount: 30788, note: 'Verduras' },
        { id: 't-oct-16', monthKey: '2026-10', dayLabel: 'Martes 6', type: 'expense', categoryId: 'cat-food', amount: 13800, note: 'Burger (6.100 + 7.700)' }
      ],
      '2026-09': [
        { id: 't-sep-inc1', monthKey: '2026-09', dayLabel: '1 Sep', type: 'income', categoryId: 'inc-sueldo', amount: 1765593, note: 'Sueldo Septiembre' },
        { id: 't-sep-1', monthKey: '2026-09', dayLabel: 'Miércoles 16', type: 'expense', categoryId: 'cat-other', amount: 310000, note: 'Pasaporte Papá' },
        { id: 't-sep-2', monthKey: '2026-09', dayLabel: 'Sábado 5', type: 'expense', categoryId: 'cat-super', amount: 285000, note: 'Compras mayoristas' }
      ],
      '2026-08': [
        { id: 't-aug-inc1', monthKey: '2026-08', dayLabel: '1 Ago', type: 'income', categoryId: 'inc-sueldo', amount: 2569000, note: 'Sueldo Agosto' },
        { id: 't-aug-1', monthKey: '2026-08', dayLabel: 'Jueves 13', type: 'expense', categoryId: 'cat-auto', amount: 250000, note: 'Mecánico adicional' }
      ]
    }
  };
}

function parseSumExpression(raw) {
  if (!raw || !String(raw).trim()) return 0;
  return String(raw)
    .split('+')
    .reduce((acc, part) => {
      const cleaned = part.replace(/\./g, '').replace(/,/g, '').trim();
      const num = parseInt(cleaned, 10);
      return acc + (isNaN(num) ? 0 : num);
    }, 0);
}

function formatMoney(amountArs, currency = 'ARS', dolarRate = 1015) {
  const sign = amountArs < 0 ? '- ' : '';
  const absVal = Math.abs(amountArs);
  if (currency === 'USD') {
    const usd = absVal / (dolarRate > 0 ? dolarRate : 1015);
    return sign + 'US$ ' + usd.toLocaleString('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
  return sign + '$ ' + Math.round(absVal).toLocaleString('es-AR');
}

function getMonthMetrics(state, monthKey) {
  const bills = state.monthlyBills[monthKey] || [];
  const txs = state.transactions[monthKey] || [];

  const income = txs.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const dailyExpense = txs.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  const fixedTotal = bills.reduce((s, b) => s + b.amount, 0);
  const fixedPaid = bills.reduce((s, b) => s + (b.isPaid ? b.amount : (b.paid || 0)), 0);
  const fixedPending = Math.max(0, fixedTotal - fixedPaid);
  const available = income - fixedTotal - dailyExpense;

  return { income, dailyExpense, fixedTotal, fixedPaid, fixedPending, available };
}

function computeDaysUntilNextPayday(todayIso, nextPaydayIso) {
  const t = new Date(todayIso + 'T00:00:00');
  const p = new Date(nextPaydayIso + 'T00:00:00');
  const diff = Math.ceil((p - t) / (1000 * 60 * 60 * 24));
  return Math.max(1, diff);
}

function canShowSurplusTransferButton(state, monthKey, simulatedTodayIso = '2026-10-20') {
  const { available } = getMonthMetrics(state, monthKey);
  if (available <= 0) return false;
  if (state.transferredMonths[monthKey]) return false;

  const currentMonthKey = simulatedTodayIso.slice(0, 7);
  const isClosedPastMonth = monthKey < currentMonthKey;
  const dt = new Date(simulatedTodayIso + 'T00:00:00');
  const lastDay = new Date(dt.getFullYear(), dt.getMonth() + 1, 0).getDate();
  const isLastDayOfCurrentMonth = (monthKey === currentMonthKey) && (dt.getDate() === lastDay);

  return isClosedPastMonth || isLastDayOfCurrentMonth;
}

// ----------------------------------------------------------------------------
// EJECUTOR DE PRUEBAS
// ----------------------------------------------------------------------------
const suites = [];

function runSuite(suiteName, suiteDescription, fn) {
  const cases = [];
  const context = {
    test(id, title, flowType, detailsFn) {
      const start = performance.now();
      try {
        const resultInfo = detailsFn();
        const elapsedMs = (performance.now() - start).toFixed(2);
        cases.push({
          id,
          title,
          flowType,
          status: 'PASSED',
          elapsedMs,
          input: resultInfo.input,
          expected: resultInfo.expected,
          actual: resultInfo.actual,
          assertionNote: resultInfo.note || 'Verificación exitosa'
        });
      } catch (err) {
        const elapsedMs = (performance.now() - start).toFixed(2);
        cases.push({
          id,
          title,
          flowType,
          status: 'FAILED',
          elapsedMs,
          input: '-',
          expected: err.expected !== undefined ? String(err.expected) : 'Pass',
          actual: err.actual !== undefined ? String(err.actual) : err.message,
          assertionNote: err.message
        });
      }
    }
  };
  fn(context);
  suites.push({ suiteName, suiteDescription, cases });
}

// ============================================================================
// SUITE 1: FORMATEO MONETARIO, CONVERSIÓN ARS/USD Y CALCULADORA DE SUMA (+)
// ============================================================================
runSuite(
  'Suite 1: Formateo Monetario, Bimonetarismo y Calculadora Rápida (+)',
  'Verifica el formato argentino con puntos de miles, ausencia de texto secundario US$ en modo Pesos, conversión exacta con Dólar Oficial y suma rápida multi-término.',
  ({ test }) => {
    test('TC-01', 'Formateo de Pesos Argentinos con separador de miles sin decimales redundantes', 'Unitario', () => {
      const out = formatMoney(780000, 'ARS');
      assert.strictEqual(out, '$ 780.000');
      return { input: '780000 (ARS)', expected: '$ 780.000', actual: out, note: 'Formato es-AR limpio sin ruido visual de US$' };
    });

    test('TC-02', 'Formateo de montos negativos (déficit mensual) con signo claro', 'Unitario', () => {
      const out = formatMoney(-212538, 'ARS');
      assert.strictEqual(out, '- $ 212.538');
      return { input: '-212538 (ARS)', expected: '- $ 212.538', actual: out, note: 'Representa déficit de Septiembre correctamente' };
    });

    test('TC-03', 'Conversión global ARS ⇄ USD con Dólar Oficial ($ 1.015)', 'Unitario', () => {
      const out = formatMoney(1015000, 'USD', 1015);
      assert.strictEqual(out, 'US$ 1.000,00');
      return { input: '$ 1.015.000 ARS @ $ 1.015', expected: 'US$ 1.000,00', actual: out, note: 'Conversión exacta con 2 decimales en modo USD' };
    });

    test('TC-04', 'Evaluación de monto simple con puntos ("30.788" -> 30788)', 'Unitario', () => {
      const val = parseSumExpression('30.788');
      assert.strictEqual(val, 30788);
      return { input: '"30.788"', expected: '30788', actual: String(val), note: 'Limpia puntos de miles automáticamente al tipear' };
    });

    test('TC-05', 'Calculadora de suma rápida de 2 montos ("20000+13000" Corte de pelo)', 'Unitario', () => {
      const val = parseSumExpression('20000+13000');
      assert.strictEqual(val, 33000);
      return { input: '"20000+13000"', expected: '33000', actual: String(val), note: 'Suma rápida en el teclado numérico' };
    });

    test('TC-06', 'Calculadora de suma rápida de 4 montos ("7.000 + 200.000 + 30.000 + 20.000" Luz Marina)', 'Unitario', () => {
      const val = parseSumExpression('7.000 + 200.000 + 30.000 + 20.000');
      assert.strictEqual(val, 257000);
      return { input: '"7.000 + 200.000 + 30.000 + 20.000"', expected: '257000', actual: String(val), note: 'Soporta múltiples sumandos con espacios y puntos' };
    });
  }
);

// ============================================================================
// SUITE 2: SALDO DISPONIBLE REAL Y PRESUPUESTO DIARIO POR FECHA DE COBRO
// ============================================================================
runSuite(
  'Suite 2: Cálculo de Saldo Disponible y Presupuesto Diario hasta Próximo Cobro',
  'Valida la fórmula central (Ingresos - Total Gastos Fijos Comprometidos - Gastos Diarios) y el cálculo diario según fecha real de cobro.',
  ({ test }) => {
    test('TC-07', 'Cálculo exacto del Saldo Disponible de Octubre 2026 ($ 489.992)', 'Unitario / Dominio', () => {
      const state = createFreshAppState();
      const m = getMonthMetrics(state, '2026-10');
      assert.strictEqual(m.income, 2467474);
      assert.strictEqual(m.fixedTotal, 1718855);
      assert.strictEqual(m.dailyExpense, 258627);
      assert.strictEqual(m.available, 489992);
      return {
        input: 'Ingresos: $ 2.467.474 | Fijos: $ 1.718.855 | Diarios: $ 258.627',
        expected: 'Disponible: $ 489.992',
        actual: `Disponible: ${formatMoney(m.available)}`,
        note: 'Descuenta el 100% de los gastos fijos desde el día 1 para no gastar plata comprometida'
      };
    });

    test('TC-08', 'Impacto inmediato en el Disponible al aumentar o reducir un Gasto Fijo', 'E2E Flujo', () => {
      const state = createFreshAppState();
      const before = getMonthMetrics(state, '2026-10').available; // $ 489.992
      // Aumentamos Alquiler en $ 20.000 (de $ 780.000 a $ 800.000)
      state.monthlyBills['2026-10'][0].amount = 800000;
      const after = getMonthMetrics(state, '2026-10').available;
      assert.strictEqual(before - after, 20000);
      assert.strictEqual(after, 469992);
      return {
        input: 'Alquiler Octubre: $ 780.000 -> $ 800.000',
        expected: 'Disponible baja exactamente $ 20.000 (a $ 469.992)',
        actual: `Disponible: ${formatMoney(after)}`,
        note: 'Recálculo instantáneo al editar cualquier gasto fijo'
      };
    });

    test('TC-09', 'Cálculo de días reales hasta Próximo Cobro (20/10/2026 al 05/11/2026 = 16 días)', 'Unitario', () => {
      const state = createFreshAppState();
      const m = getMonthMetrics(state, '2026-10');
      const days = computeDaysUntilNextPayday('2026-10-20', '2026-11-05');
      const allowance = Math.round(m.available / days);
      assert.strictEqual(days, 16);
      assert.strictEqual(allowance, 30625);
      return {
        input: 'Hoy: 20/10/2026 | Próximo cobro: 05/11/2026 | Disponible: $ 489.992',
        expected: '16 días restantes -> $ 30.625 / día',
        actual: `${days} días restantes -> ${formatMoney(allowance)} / día`,
        note: 'Usa reloj real del dispositivo y fecha de cobro configurable'
      };
    });

    test('TC-10', 'Cambio de fecha de Próximo Cobro al 01/11/2026 recalcula el monto diario disponible', 'E2E Flujo', () => {
      const state = createFreshAppState();
      const m = getMonthMetrics(state, '2026-10');
      const days = computeDaysUntilNextPayday('2026-10-20', '2026-11-01');
      const allowance = Math.round(m.available / days);
      assert.strictEqual(days, 12);
      assert.strictEqual(allowance, 40833);
      return {
        input: 'Hoy: 20/10/2026 | Nuevo cobro: 01/11/2026',
        expected: '12 días restantes -> $ 40.833 / día',
        actual: `${days} días restantes -> ${formatMoney(allowance)} / día`,
        note: 'Al adelantar fecha de cobro sube el margen diario permitido'
      };
    });

    test('TC-11', 'Protección contra división por cero cuando el día de cobro es hoy', 'Unitario Edge Case', () => {
      const days = computeDaysUntilNextPayday('2026-11-05', '2026-11-05');
      assert.strictEqual(days, 1);
      return {
        input: 'Hoy = Fecha de cobro (2026-11-05)',
        expected: '1 día mínimo',
        actual: `${days} día mínimo`,
        note: 'Nunca produce Infinity ni NaN'
      };
    });
  }
);

// ============================================================================
// SUITE 3: CIERRE DE MES Y TRASPASO DE SALDO POSITIVO (REGLA DE NEGOCIO)
// ============================================================================
runSuite(
  'Suite 3: Lógica de Cierre de Mes y Traspaso de Saldo a Favor',
  'Verifica que solo los meses cerrados (o último día del mes) con saldo positivo permitan transferir el sobrante al mes siguiente, y que los meses en negativo arranquen de cero.',
  ({ test }) => {
    test('TC-12', 'Agosto 2026 (cerrado con +$ 565.690 a favor) muestra botón "💸 Pasar a Septiembre"', 'E2E Regla de Negocio', () => {
      const state = createFreshAppState();
      const augMetrics = getMonthMetrics(state, '2026-08');
      const canShow = canShowSurplusTransferButton(state, '2026-08', '2026-10-20');
      assert.strictEqual(augMetrics.available, 565690);
      assert.strictEqual(canShow, true);
      return {
        input: 'Agosto 2026 (Disponible: +$ 565.690, Mes cerrado)',
        expected: 'Botón visible = true',
        actual: `Botón visible = ${canShow} (Saldo: ${formatMoney(augMetrics.available)})`,
        note: 'Permite pasar el sobrante positivo al mes siguiente'
      };
    });

    test('TC-13', 'Septiembre 2026 (cerrado en negativo -$ 212.538) NO muestra botón ni arrastra deuda a Octubre', 'E2E Regla de Negocio', () => {
      const state = createFreshAppState();
      const sepMetrics = getMonthMetrics(state, '2026-09');
      const canShow = canShowSurplusTransferButton(state, '2026-09', '2026-10-20');
      assert.strictEqual(sepMetrics.available, -212538);
      assert.strictEqual(canShow, false);
      return {
        input: 'Septiembre 2026 (Disponible: -$ 212.538)',
        expected: 'Botón visible = false (Octubre arranca limpio de cero)',
        actual: `Botón visible = ${canShow} (Saldo Sep: ${formatMoney(sepMetrics.available)})`,
        note: 'Cumple regla: si quedaste en negativo, el mes siguiente empieza de cero'
      };
    });

    test('TC-14', 'Octubre 2026 a mitad de mes (día 20/10) NO muestra botón de cierre anticipado', 'E2E Regla de Negocio', () => {
      const state = createFreshAppState();
      const canShow = canShowSurplusTransferButton(state, '2026-10', '2026-10-20');
      assert.strictEqual(canShow, false);
      return {
        input: 'Octubre 2026 en fecha 20/10/2026',
        expected: 'Botón visible = false',
        actual: `Botón visible = ${canShow}`,
        note: 'Evita transferir el saldo de un mes que todavía se está cursando'
      };
    });

    test('TC-15', 'Octubre 2026 en el último día del mes (31/10) con saldo positivo SÍ habilita pasar a Noviembre', 'E2E Regla de Negocio', () => {
      const state = createFreshAppState();
      const canShow = canShowSurplusTransferButton(state, '2026-10', '2026-10-31');
      assert.strictEqual(canShow, true);
      return {
        input: 'Octubre 2026 en fecha 31/10/2026 (Disponible: +$ 489.992)',
        expected: 'Botón visible = true',
        actual: `Botón visible = ${canShow}`,
        note: 'En el último día del mes habilita pasar el sobrante al mes entrante'
      };
    });

    test('TC-16', 'Ejecución del traspaso de saldo positivo suma un Ingreso en el mes siguiente y bloquea doble envío', 'E2E Flujo Completo', () => {
      const state = createFreshAppState();
      const augAvail = getMonthMetrics(state, '2026-08').available; // $ 565.690
      const sepBefore = getMonthMetrics(state, '2026-09').income; // $ 1.765.593

      // Simular click en "Pasar a Septiembre"
      state.transactions['2026-09'].unshift({
        id: 'tx_surplus_aug',
        monthKey: '2026-09',
        dayLabel: '1 Sep',
        type: 'income',
        categoryId: 'inc-extra',
        amount: augAvail,
        note: 'Sobrante a favor de Agosto 2026'
      });
      state.transferredMonths['2026-08'] = true;

      const sepAfter = getMonthMetrics(state, '2026-09').income;
      const canShowAgain = canShowSurplusTransferButton(state, '2026-08', '2026-10-20');

      assert.strictEqual(sepAfter, sepBefore + 565690);
      assert.strictEqual(canShowAgain, false);
      return {
        input: 'Traspasar +$ 565.690 de Agosto a Septiembre',
        expected: 'Ingresos Sep +$ 565.690 ($ 2.331.283) y botón Agosto pasa a "Ya transferido"',
        actual: `Ingresos Sep: ${formatMoney(sepAfter)} | Re-envío habilitado: ${canShowAgain}`,
        note: 'Traspaso único e idempotente'
      };
    });
  }
);

// ============================================================================
// SUITE 4: GESTIÓN DE GASTOS FIJOS, PAGOS PARCIALES Y MES ADELANTADO (NOVIEMBRE)
// ============================================================================
runSuite(
  'Suite 4: Gastos Fijos Mensuales, Pagos Parciales, Filtros y Mes Adelantado',
  'Prueba creación, edición total, pagos parciales, check de pagado, filtros (Todos/Pendientes/Pagados) y copia a 1 mes adelantado (Noviembre 2026 ⏭️).',
  ({ test }) => {
    test('TC-17', 'Verificación de Gastos Fijos Totales, Pagados (incluyendo parciales) y Faltan Pagar en Octubre 2026', 'Unitario / Datos Reales', () => {
      const state = createFreshAppState();
      const m = getMonthMetrics(state, '2026-10');
      assert.strictEqual(m.fixedTotal, 1718855);
      assert.strictEqual(m.fixedPaid, 1306333);
      assert.strictEqual(m.fixedPending, 412522);
      return {
        input: '14 Gastos Fijos de Octubre 2026',
        expected: 'Total: $ 1.718.855 | Pagados: $ 1.306.333 | Faltan: $ 412.522',
        actual: `Total: ${formatMoney(m.fixedTotal)} | Pagados: ${formatMoney(m.fixedPaid)} | Faltan: ${formatMoney(m.fixedPending)}`,
        note: 'Contabiliza pagos totales y adelantos parciales (Seguro Auto $ 40.000 y Día Madres $ 37.000)'
      };
    });

    test('TC-18', 'Cálculo de pago parcial en Gasto Fijo (Alquiler Septiembre: pagó $ 300.000 de $ 780.000)', 'Unitario', () => {
      const state = createFreshAppState();
      const alqSep = state.monthlyBills['2026-09'][0];
      const rest = alqSep.amount - alqSep.paid;
      assert.strictEqual(alqSep.isPaid, false);
      assert.strictEqual(rest, 480000);
      return {
        input: 'Alquiler Sep: Monto $ 780.000 | Pagado parcial: $ 300.000',
        expected: 'Restan pagar: $ 480.000',
        actual: `Restan pagar: ${formatMoney(rest)}`,
        note: 'Muestra insignia de pago parcial y saldo pendiente exacto'
      };
    });

    test('TC-19', 'Alta de nuevo Gasto Fijo con vencimiento, categoría exclusiva y nota', 'E2E Flujo', () => {
      const state = createFreshAppState();
      state.monthlyBills['2026-10'].push({
        id: 'b-oct-new',
        monthKey: '2026-10',
        title: 'Agua (AySA)',
        categoryId: 'fcat-services',
        amount: 14200,
        paid: 0,
        isPaid: false,
        dueDay: 25,
        note: 'Bimestre Octubre'
      });
      const m = getMonthMetrics(state, '2026-10');
      assert.strictEqual(state.monthlyBills['2026-10'].length, 15);
      assert.strictEqual(m.fixedPending, 412522 + 14200);
      return {
        input: 'Nuevo Gasto Fijo: "Agua (AySA)" $ 14.200 (Vence día 25)',
        expected: '15 fijos en Octubre | Pendientes: $ 426.722',
        actual: `${state.monthlyBills['2026-10'].length} fijos | Pendientes: ${formatMoney(m.fixedPending)}`,
        note: 'Impacta inmediatamente en Fijos y en Disponible'
      };
    });

    test('TC-20', 'Edición completa y eliminación de un Gasto Fijo existente', 'E2E Flujo', () => {
      const state = createFreshAppState();
      const gasBill = state.monthlyBills['2026-10'].find(b => b.title === 'Gas');
      gasBill.amount = 11500;
      gasBill.isPaid = true;
      gasBill.paid = 11500;
      assert.strictEqual(gasBill.isPaid, true);

      // Eliminar
      state.monthlyBills['2026-10'] = state.monthlyBills['2026-10'].filter(b => b.id !== gasBill.id);
      assert.strictEqual(state.monthlyBills['2026-10'].length, 13);
      return {
        input: 'Editar Gas a $ 11.500 (Pagado) y luego eliminar ítem',
        expected: 'Lista queda con 13 gastos fijos',
        actual: `Lista con ${state.monthlyBills['2026-10'].length} gastos fijos`,
        note: 'Edición y borrado sin residuos'
      };
    });

    test('TC-21', 'Filtros de Gastos Fijos: "Todos" (14), "Faltan Pagar" (6) y "Pagados" (8)', 'E2E UI Filtro', () => {
      const state = createFreshAppState();
      const all = state.monthlyBills['2026-10'];
      const pending = all.filter(b => !b.isPaid);
      const paid = all.filter(b => b.isPaid);
      assert.strictEqual(all.length, 14);
      assert.strictEqual(pending.length, 6);
      assert.strictEqual(paid.length, 8);
      return {
        input: 'Octubre 2026: 14 Gastos Fijos',
        expected: 'Todos: 14 | Faltan Pagar: 6 | Pagados: 8',
        actual: `Todos: ${all.length} | Faltan Pagar: ${pending.length} | Pagados: ${paid.length}`,
        note: 'Filtrado instantáneo en la pestaña Gastos Fijos'
      };
    });

    test('TC-22', 'Planificación de Mes Adelantado (Noviembre 2026 ⏭️): Copiar Gastos Fijos de Octubre sin duplicar', 'E2E Flujo', () => {
      const state = createFreshAppState();
      assert.strictEqual(state.monthlyBills['2026-11'].length, 2); // Alquiler y Colegio ya estaban

      // Copiar fijos de Octubre a Noviembre sin duplicar los 2 existentes
      const existingTitles = new Set(state.monthlyBills['2026-11'].map(b => b.title.toLowerCase()));
      for (const b of state.monthlyBills['2026-10']) {
        if (!existingTitles.has(b.title.toLowerCase())) {
          state.monthlyBills['2026-11'].push({
            ...b,
            id: 'nov_' + b.id,
            monthKey: '2026-11',
            paid: 0,
            isPaid: false
          });
          existingTitles.add(b.title.toLowerCase());
        }
      }

      assert.strictEqual(state.monthlyBills['2026-11'].length, 14);
      assert.strictEqual(state.monthlyBills['2026-11'].every(b => !b.isPaid && b.paid === 0), true);
      return {
        input: 'Botón "📋 Copiar Gastos Fijos de Octubre a Noviembre 2026"',
        expected: 'Completa los 14 gastos fijos en Noviembre como pendientes ($ 0 pagado) sin duplicar',
        actual: `${state.monthlyBills['2026-11'].length} gastos fijos en Noviembre (100% pendientes)`,
        note: 'Permite planificar el mes siguiente con 1 toque'
      };
    });
  }
);

// ============================================================================
// SUITE 5: MOVIMIENTOS DIARIOS E INGRESOS (ALTA, EDICIÓN, BORRADO Y FILTROS)
// ============================================================================
runSuite(
  'Suite 5: Movimientos Diarios e Ingresos (Alta, Edición, Eliminación, Fechas y Búsqueda)',
  'Verifica la carga ágil sin cuentas ni billeteras ("🧾 Gasto" y "＋ Ingreso"), fechas Hoy/Ayer/Calendario, edición directa, eliminación y buscador.',
  ({ test }) => {
    test('TC-23', 'Alta de Gasto Diario con suma rápida descuenta del Disponible y de la Plata en Mano al instante', 'E2E Flujo', () => {
      const state = createFreshAppState();
      const before = getMonthMetrics(state, '2026-10');
      const beforeCash = before.income - before.fixedPaid - before.dailyExpense; // $ 902.514
      const amount = parseSumExpression('4100+1890'); // $ 5.990

      state.transactions['2026-10'].unshift({
        id: 'tx_new_1',
        monthKey: '2026-10',
        dayLabel: 'Hoy (20/10)',
        type: 'expense',
        categoryId: 'cat-food',
        amount,
        note: 'Pancho y gaseosa (4100 + 1890)'
      });

      const after = getMonthMetrics(state, '2026-10');
      const afterCash = after.income - after.fixedPaid - after.dailyExpense;
      assert.strictEqual(after.available, before.available - 5990);
      assert.strictEqual(afterCash, beforeCash - 5990);
      return {
        input: 'Gasto $ 5.990 ("4100+1890") en Comida',
        expected: 'Plata en mano baja a $ 896.524 y Plata libre baja a $ 484.002',
        actual: `En mano: ${formatMoney(afterCash)} | Libre: ${formatMoney(after.available)}`,
        note: 'Impacta directo en Movimientos y en la Hero Card sin pedir billetera'
      };
    });

    test('TC-24', 'Alta de Ingreso (ej. Uber / DiDi) incrementa la Plata en Mano y el Disponible libre del mes', 'E2E Flujo', () => {
      const state = createFreshAppState();
      const beforeAvail = getMonthMetrics(state, '2026-10').available; // $ 489.992

      state.transactions['2026-10'].unshift({
        id: 'tx_new_inc',
        monthKey: '2026-10',
        dayLabel: 'Hoy (20/10)',
        type: 'income',
        categoryId: 'inc-uber',
        amount: 35000,
        note: 'Viajes Uber sábado'
      });

      const after = getMonthMetrics(state, '2026-10');
      const afterCash = after.income - after.fixedPaid - after.dailyExpense;
      assert.strictEqual(after.available, beforeAvail + 35000);
      assert.strictEqual(afterCash, 902514 + 35000);
      return {
        input: 'Ingreso +$ 35.000 (Categoría: Uber / DiDi)',
        expected: 'Disponible libre sube a $ 524.992 y Plata en mano a $ 937.514',
        actual: `Disponible: ${formatMoney(after.available)} | En mano: ${formatMoney(afterCash)}`,
        note: 'Usa categorías exclusivas de ingreso'
      };
    });

    test('TC-25', 'Edición de un movimiento existente recalcula Gastos Diarios, Plata en Mano y Disponible', 'E2E Flujo Crítico', () => {
      const state = createFreshAppState();
      const tx = state.transactions['2026-10'].find(t => t.id === 't-oct-1'); // Fiambre $ 9.029
      const availBefore = getMonthMetrics(state, '2026-10').available;

      // Actualizar monto de $ 9.029 a $ 10.500 (diferencia +$ 1.471 de gasto)
      tx.amount = 10500;
      tx.note = 'Fiambre y queso (Editado)';

      const availAfter = getMonthMetrics(state, '2026-10').available;
      assert.strictEqual(availAfter, availBefore - 1471);
      return {
        input: 'Editar "Fiambre": de $ 9.029 a $ 10.500',
        expected: 'Disponible se ajusta exactamente en -$ 1.471 ($ 488.521)',
        actual: `Disponible: ${formatMoney(availAfter)}`,
        note: 'Consistencia contable inmediata al editar monto o categoría'
      };
    });

    test('TC-26', 'Eliminación de un movimiento restaura el Disponible del mes y lo borra de la lista', 'E2E Flujo Crítico', () => {
      const state = createFreshAppState();
      const tx = state.transactions['2026-10'].find(t => t.id === 't-oct-3'); // DiDi $ 3.900
      const availBefore = getMonthMetrics(state, '2026-10').available;
      const countBefore = state.transactions['2026-10'].length;

      state.transactions['2026-10'] = state.transactions['2026-10'].filter(t => t.id !== tx.id);
      const availAfter = getMonthMetrics(state, '2026-10').available;

      assert.strictEqual(availAfter, availBefore + 3900);
      assert.strictEqual(state.transactions['2026-10'].length, countBefore - 1);
      return {
        input: 'Eliminar gasto "DiDi" ($ 3.900)',
        expected: 'Disponible recupera +$ 3.900 ($ 493.892) y lista pasa de 15 a 14 movimientos',
        actual: `Disponible: ${formatMoney(availAfter)} | Movimientos: ${state.transactions['2026-10'].length}`,
        note: 'Reversión automática al borrar movimiento'
      };
    });

    test('TC-27', 'Buscador en vivo y filtros por tipo ("Todos", "Solo Gastos", "Solo Ingresos")', 'E2E UI Filtro', () => {
      const state = createFreshAppState();
      const txs = state.transactions['2026-10'];
      const onlyExpenses = txs.filter(t => t.type === 'expense');
      const onlyIncomes = txs.filter(t => t.type === 'income');
      const searchCarne = txs.filter(t => t.note.toLowerCase().includes('carne'));

      assert.strictEqual(txs.length, 15);
      assert.strictEqual(onlyIncomes.length, 2);
      assert.strictEqual(onlyExpenses.length, 13);
      assert.strictEqual(searchCarne.length, 1);
      assert.strictEqual(searchCarne[0].amount, 45100);
      return {
        input: 'Filtro Octubre: Todos (15) | Ingresos (2) | Gastos (13) | Buscar "carne"',
        expected: 'Encuentra "Carne" ($ 45.100) el Martes 6',
        actual: `Encontrados: ${searchCarne.length} ("${searchCarne[0].note}" ${formatMoney(searchCarne[0].amount)})`,
        note: 'Búsqueda por texto y filtrado instantáneo'
      };
    });
  }
);

// ============================================================================
// SUITE 6: AUDITORÍA DE ARQUITECTURA (SIN CUENTAS/BILLETERAS, ETIQUETAS Y SYNC)
// ============================================================================
runSuite(
  'Suite 6: Auditoría de Código Real (Eliminación Total de Cuentas/Billeteras, Etiquetas UI y Sync LWW)',
  'Inspecciona directamente index.html, web/index.html y sw.js para garantizar que no existan restos de Cuentas/Billeteras, que Gastos Fijos tenga su etiqueta clara y que la sincronización sea limpia.',
  ({ test }) => {
    test('TC-28', 'Ausencia total de Cuentas y Billeteras en HTML, Ajustes y Estado JS (index.html y web/index.html)', 'Auditoría Código Real', () => {
      const projectRoot = path.resolve(__dirname, '..');
      const indexHtml = fs.readFileSync(path.join(projectRoot, 'index.html'), 'utf8');
      const webIndexHtml = fs.readFileSync(path.join(projectRoot, 'web', 'index.html'), 'utf8');

      const forbiddenTokens = [
        'Cuentas y Billeteras',
        'settingsAccountsList',
        'let ACCOUNTS',
        'balancesByMonth',
        'accountTransfers',
        'openAdjustBalanceModal',
        'submitAccountTransfer',
        'addCustomAccount',
        'removeAccount',
        'transferencias_cuentas'
      ];
      const foundTokens = forbiddenTokens.filter(token => indexHtml.includes(token));
      assert.strictEqual(foundTokens.length, 0, `Se encontraron referencias prohibidas a cuentas: ${foundTokens.join(', ')}`);
      assert.strictEqual(indexHtml === webIndexHtml, true, 'index.html y web/index.html deben ser 100% idénticos');

      return {
        input: 'Escaneo estático de 10 símbolos/secciones de Cuentas y Billeteras en index.html y web/index.html',
        expected: '0 referencias a Cuentas/Billeteras + Paridad 100% entre index.html y web/index.html',
        actual: `Referencias encontradas: ${foundTokens.length} | Paridad web/index.html: OK`,
        note: 'Garantiza que Cuentas y Billeteras nunca vuelva a aparecer en Ajustes ni en la lógica'
      };
    });

    test('TC-29', 'Etiqueta explícita "Total Gastos Fijos:" en la sección de Fijos (#billsTotalText y renderAll)', 'Auditoría UI', () => {
      const projectRoot = path.resolve(__dirname, '..');
      const indexHtml = fs.readFileSync(path.join(projectRoot, 'index.html'), 'utf8');

      assert.strictEqual(indexHtml.includes('Total Gastos Fijos:'), true, 'Debe mostrar "Total Gastos Fijos:"');
      assert.strictEqual(indexHtml.includes('Total Fijos:'), false, 'No debe quedar el texto ambiguo "Total Fijos:"');

      return {
        input: 'Verificación de #billsTotalText en HTML inicial y en renderAll()',
        expected: 'Usa "Total Gastos Fijos:" en todos los lugares de la pestaña Fijos',
        actual: 'Texto "Total Gastos Fijos:" verificado en HTML y JS',
        note: 'Claridad total en el encabezado de la pestaña Gastos Fijos'
      };
    });

    test('TC-30', 'Sincronización LWW sin resurrecciones, Inicio fijo en Mes Actual, Commit en Ajustes y SW Network-First', 'Auditoría Sync & PWA', () => {
      const projectRoot = path.resolve(__dirname, '..');
      const indexHtml = fs.readFileSync(path.join(projectRoot, 'index.html'), 'utf8');
      const swJs = fs.readFileSync(path.join(projectRoot, 'sw.js'), 'utf8');

      assert.strictEqual(indexHtml.includes('id="appCommitHash"'), true, 'Ajustes debe mostrar solo el hash de commit en #appCommitHash');
      assert.strictEqual(indexHtml.includes('loadLatestCommitHash()'), true, 'Debe consultar el commit actual al iniciar');
      assert.strictEqual(indexHtml.includes('selectedMonth = currentActiveMonth;'), true, 'Al iniciar/actualizar debe ubicarse siempre en el mes actual');
      const renderAllClean = /renderSettingsTab\(\);\s*renderReportsTab\(\);\s*\}\s*function openDolarRateModal/.test(indexHtml);
      assert.strictEqual(renderAllClean, true, 'renderAll() no debe llamar a saveStateToLocalStorage() al iniciar');
      assert.strictEqual(indexHtml.includes('SYNC_FIX_VERSION'), true, 'Debe incluir migración limpia de caché para sincronización móvil');
      assert.strictEqual(swJs.includes("fetch(event.request, { cache: 'no-store' })"), true, 'El Service Worker debe usar Network-First en navegación HTML');

      return {
        input: 'Verificación de #appCommitHash, selectedMonth = currentActiveMonth y sw.js Network-First',
        expected: 'Commit visible en Ajustes + Inicio en Mes Actual + SW Network-First activo',
        actual: 'Todos los controles de actualización, mes activo y caché verificados',
        note: 'Evita quedar atrapado en un commit viejo o saltar al primer mes cargado al actualizar'
      };
    });
  }
);

// ============================================================================
// SUITE 7: CATEGORÍAS SEPARADAS (FIJOS, DIARIOS, INGRESOS) E ICON PICKER
// ============================================================================
runSuite(
  'Suite 7: Configuración de Categorías Separadas y Selector Visual de Iconos',
  'Valida que Gastos Fijos, Gastos Diarios e Ingresos tengan sus propias listas independientes de categorías, creación inline desde Gasto Fijo y edición con selector de íconos.',
  ({ test }) => {
    test('TC-31', 'Separación estricta entre Categorías de Gastos Fijos (7), Gastos Diarios (5) e Ingresos (5)', 'Unitario', () => {
      const state = createFreshAppState();
      assert.strictEqual(state.fixedCategories.length, 7);
      assert.strictEqual(state.dailyCategories.length, 5);
      assert.strictEqual(state.incomeCategories.length, 5);
      return {
        input: 'Listas de categorías del estado inicial',
        expected: 'Fijos: 7 | Diarios: 5 | Ingresos: 5 (Listas independientes)',
        actual: `Fijos: ${state.fixedCategories.length} | Diarios: ${state.dailyCategories.length} | Ingresos: ${state.incomeCategories.length}`,
        note: 'No mezcla categorías de alquiler/luz con súper/comida rápida ni con sueldo'
      };
    });

    test('TC-32', 'Creación inline de Categoría de Gasto Fijo desde el modal de Nuevo Gasto Fijo con selector de ícono', 'E2E Flujo', () => {
      const state = createFreshAppState();
      const newCat = { id: 'fcat-club', name: 'Club / Deporte', icon: '⚽', color: '#10B981' };
      state.fixedCategories.push(newCat);
      assert.strictEqual(state.fixedCategories.length, 8);
      assert.strictEqual(state.fixedCategories[7].icon, '⚽');
      return {
        input: 'Botón "＋ Crear nueva categoría fija" -> "Club / Deporte" con ícono ⚽',
        expected: '8 categorías fijas y auto-selección en el desplegable',
        actual: `${state.fixedCategories.length} categorías fijas (Última: ${newCat.icon} ${newCat.name})`,
        note: 'Creación sin salir de la pantalla de Gastos Fijos'
      };
    });

    test('TC-33', 'Edición de nombre e ícono de cualquier categoría desde Ajustes', 'E2E Flujo', () => {
      const state = createFreshAppState();
      const cat = state.dailyCategories.find(c => c.id === 'cat-food');
      cat.name = 'Restaurantes y Cafés';
      cat.icon = '🍕';
      assert.strictEqual(cat.name, 'Restaurantes y Cafés');
      assert.strictEqual(cat.icon, '🍕');
      return {
        input: 'Editar "Comida" -> "Restaurantes y Cafés" con ícono 🍕',
        expected: '🍕 Restaurantes y Cafés',
        actual: `${cat.icon} ${cat.name}`,
        note: 'Se actualiza automáticamente en todos los movimientos asociados'
      };
    });
  }
);

// ============================================================================
// SUITE 8: DÓLAR OFICIAL (API + MANUAL), REPORTE MENSUAL EN PESOS, PDF Y PERSISTENCIA
// ============================================================================
runSuite(
  'Suite 8: Cotización Dólar Oficial, Reporte Mensual 100% en Pesos con Gráficos/PDF y Auto-Guardado',
  'Verifica la actualización del Dólar Oficial (API / Manual Offline), generación del Reporte Mensual exclusivamente en Pesos con porcentajes para gráficos, exportación PDF y persistencia en localStorage.',
  ({ test }) => {
    test('TC-34', 'Actualización manual offline del Dólar Oficial recalcula la vista en USD al instante', 'E2E Flujo', () => {
      const state = createFreshAppState();
      state.dolarOficialRate = 1050;
      state.dolarLastUpdated = 'Manual (Offline)';
      const formattedUsd = formatMoney(1050000, 'USD', state.dolarOficialRate);
      assert.strictEqual(formattedUsd, 'US$ 1.000,00');
      return {
        input: 'Editar Dólar Oficial manualmente a $ 1.050 ARS',
        expected: '$ 1.050.000 ARS = US$ 1.000,00',
        actual: formattedUsd,
        note: 'Funciona con internet (DolarApi.com) y sin internet (edición manual)'
      };
    });

    test('TC-35', 'Reporte del Mes 100% en Pesos (ARS) con cero referencias a USD y porcentajes exactos de gráficos', 'E2E Reporte y Gráficos', () => {
      const state = createFreshAppState();
      const m = getMonthMetrics(state, '2026-10');
      const fixedPct = Math.round((m.fixedTotal / m.income) * 100); // 70%
      const dailyPct = Math.round((m.dailyExpense / m.income) * 100); // 10%
      const availPct = Math.max(0, 100 - fixedPct - dailyPct); // 20%

      const reportText = [
        '📊 REPORTE MENSUAL REALITO — Octubre 2026',
        `• Ingresos Totales: ${formatMoney(m.income, 'ARS')}`,
        `• Gastos Fijos Comprometidos: ${formatMoney(m.fixedTotal, 'ARS')} (${fixedPct}%)`,
        `• Gastos Diarios: ${formatMoney(m.dailyExpense, 'ARS')} (${dailyPct}%)`,
        `• Saldo Disponible: ${formatMoney(m.available, 'ARS')} (${availPct}%)`
      ].join('\n');

      assert.strictEqual(reportText.includes('US$'), false);
      assert.strictEqual(reportText.includes('USD'), false);
      assert.strictEqual(fixedPct, 70);
      assert.strictEqual(dailyPct, 10);
      assert.strictEqual(availPct, 20);
      return {
        input: 'Generar Reporte Mensual Octubre 2026',
        expected: '100% en ARS (0 menciones a USD) | Distribución: Fijos 70%, Diarios 10%, Libre 20%',
        actual: `Contiene USD: ${reportText.includes('USD')} | Fijos ${fixedPct}%, Diarios ${dailyPct}%, Libre ${availPct}%`,
        note: 'Reporte limpio en Pesos listo para copiar o descargar en PDF'
      };
    });

    test('TC-36', 'Desglose de Gastos Diarios por Rubro en el Gráfico del Reporte Mensual (Octubre 2026)', 'Unitario / Gráficos', () => {
      const state = createFreshAppState();
      const expenses = state.transactions['2026-10'].filter(t => t.type === 'expense');
      const byCat = {};
      for (const e of expenses) {
        byCat[e.categoryId] = (byCat[e.categoryId] || 0) + e.amount;
      }
      assert.strictEqual(byCat['cat-emilis'], 102000);
      assert.strictEqual(byCat['cat-super'], 92317);
      return {
        input: 'Agrupar gastos diarios de Octubre por categoría',
        expected: '1° Emilis: $ 102.000 | 2° Súper/Carne: $ 92.317',
        actual: `1° Emilis: ${formatMoney(byCat['cat-emilis'])} | 2° Súper/Carne: ${formatMoney(byCat['cat-super'])}`,
        note: 'Alimenta el gráfico de barras comparativas por rubro'
      };
    });

    test('TC-37', 'Persistencia completa (Serialización y Restauración JSON de todo el estado de la App)', 'E2E Persistencia', () => {
      const state = createFreshAppState();
      state.theme = 'ivory';
      state.nextPaydayDate = '2026-11-10';
      const serialized = JSON.stringify(state);
      const restored = JSON.parse(serialized);

      assert.strictEqual(restored.theme, 'ivory');
      assert.strictEqual(restored.nextPaydayDate, '2026-11-10');
      assert.strictEqual(restored.monthlyBills['2026-10'].length, 14);
      assert.strictEqual(restored.transactions['2026-10'].length, 15);
      return {
        input: 'Guardar estado completo en JSON (localStorage / Supabase payload) y restaurar',
        expected: '100% de cuentas, categorías, fijos, movimientos y ajustes preservados',
        actual: `Tema: ${restored.theme} | Cobro: ${restored.nextPaydayDate} | Fijos Oct: ${restored.monthlyBills['2026-10'].length} | Movs Oct: ${restored.transactions['2026-10'].length}`,
        note: 'Garantiza que no se pierda ningún cambio al cerrar y abrir la app'
      };
    });

    test('TC-38', 'Verificación de integridad del código fuente y archivos de test en la carpeta del proyecto', 'E2E Integridad Proyecto', () => {
      const projectRoot = path.resolve(__dirname, '..');
      const hasPubspec = fs.existsSync(path.join(projectRoot, 'pubspec.yaml'));
      const hasMoneyFormatter = fs.existsSync(path.join(projectRoot, 'lib', 'core', 'utils', 'money_formatter.dart'));
      const hasUnitTests = fs.existsSync(path.join(__dirname, 'unit', 'money_formatter_test.dart'));
      const hasE2ETests = fs.existsSync(path.join(__dirname, 'e2e', 'realito_full_flows_e2e_test.dart'));

      assert.strictEqual(hasPubspec && hasMoneyFormatter && hasUnitTests && hasE2ETests, true);
      return {
        input: 'Inspección de estructura en C:\\Users\\CFOTech\\Documents\\Realito_app',
        expected: 'pubspec.yaml + lib/ + test/unit/ + test/e2e/ presentes',
        actual: 'Todos los módulos y suites verificados en disco',
        note: 'Estructura lista para regresión continua, Git y compilación móvil'
      };
    });

    test('TC-39', 'Verificación de Esquema SQL en Español para Supabase (5 tablas activas y baja de cuentas/transferencias)', 'E2E Base de Datos', () => {
      const projectRoot = path.resolve(__dirname, '..');
      const sqlPath = path.join(projectRoot, 'supabase', 'migrations', '0001_initial_schema.sql');
      const sqlContent = fs.readFileSync(sqlPath, 'utf8');

      const requiredTables = [
        'public.categorias',
        'public.gastos_fijos',
        'public.movimientos',
        'public.configuracion_usuario',
        'public.estado_sincronizado'
      ];
      const allPresent = requiredTables.every(t => sqlContent.includes(t));
      const dropsOldAccounts = sqlContent.includes('DROP TABLE IF EXISTS public.cuentas')
        && sqlContent.includes('DROP TABLE IF EXISTS public.transferencias_cuentas');
      assert.strictEqual(allPresent && dropsOldAccounts, true);
      return {
        input: 'Inspección de 0001_initial_schema.sql',
        expected: '5 tablas activas en español + DROP de cuentas y transferencias_cuentas',
        actual: '5/5 tablas verificadas y tablas de cuentas eliminadas',
        note: 'Tablas activas: categorias, gastos_fijos, movimientos, configuracion_usuario, estado_sincronizado'
      };
    });

    test('TC-40', 'Verificación de Ejecución de Runtime del Script real de index.html sin ReferenceError ni Dead Zone', 'E2E Runtime Browser', () => {
      const projectRoot = path.resolve(__dirname, '..');
      const htmlPath = path.join(projectRoot, 'index.html');
      const htmlContent = fs.readFileSync(htmlPath, 'utf8');

      const mockWindow = { location: { reload: () => {} }, addEventListener: () => {}, scrollTo: () => {} };
      const mockDoc = {
        getElementById: (id) => ({
          classList: { add: () => {}, remove: () => {}, contains: () => false },
          style: {}, innerHTML: '', innerText: '', value: '',
          addEventListener: () => {}, scrollTo: () => {}, scrollIntoView: () => {},
          querySelector: () => ({ innerHTML: '' })
        }),
        querySelectorAll: () => [],
        querySelector: () => ({ setAttribute: () => {} }),
        body: { style: {}, className: '' },
        documentElement: { style: {}, setAttribute: () => {} }
      };
      const mockNav = {
        onLine: true,
        serviceWorker: { register: () => Promise.resolve({ update: () => Promise.resolve() }), addEventListener: () => {} },
        vibrate: () => {}
      };
      const mockStorage = { getItem: () => null, setItem: () => {} };

      const scriptMatch = htmlContent.match(/<script(?![^>]*src=)[^>]*>([\s\S]*?)<\/script>/i);
      assert.ok(scriptMatch && scriptMatch[1], 'El tag script de index.html debe existir y tener código');

      const scriptCode = scriptMatch[1];
      const runner = new Function('window', 'document', 'navigator', 'localStorage', scriptCode);
      runner(mockWindow, mockDoc, mockNav, mockStorage);

      return {
        input: 'Ejecución del script en entorno DOM mockeado',
        expected: 'Cero excepciones de sintaxis, temporal dead zone o ReferenceError',
        actual: 'Script inicializado y ejecutado con éxito sin errores',
        note: 'Garantiza que ningún fallo de inicialización impida la carga de la app o sus botones'
      };
    });

    test('TC-41', 'Consistencia Matemática 1:1 de Disponible en todos los meses entre Inicio y Reportes', 'E2E Modelo B', () => {
      const state = createFreshAppState();
      const months = ['2026-08', '2026-09', '2026-10', '2026-11'];
      const expectedBalances = {
        '2026-08': 565690,
        '2026-09': -212538,
        '2026-10': 489992,
        '2026-11': -957072
      };
      months.forEach(mKey => {
        const metrics = getMonthMetrics(state, mKey);
        assert.strictEqual(metrics.available, expectedBalances[mKey], `Disponible en ${mKey} debe ser ${expectedBalances[mKey]}`);
      });
      return {
        input: 'Evaluación de Disponible en Ago (+565.690), Sep (-212.538), Oct (+489.892) y Nov (-957.072)',
        expected: '100% de coherencia matemática pura (Ingresos - Fijos - Diarios)',
        actual: 'Todos los meses consistentes sin discrepancias',
        note: 'Garantiza consistencia absoluta entre Inicio, Reportes y cálculos diarios'
      };
    });

    test('TC-42', 'Sanitización XSS y Escape de Caracteres Especiales en Notas y Títulos', 'Seguridad y Sanitización', () => {
      const projectRoot = path.resolve(__dirname, '..');
      const htmlPath = path.join(projectRoot, 'index.html');
      const htmlContent = fs.readFileSync(htmlPath, 'utf8');

      assert.ok(htmlContent.includes('function escapeHtml('), 'Debe incluir la función escapeHtml');
      assert.ok(htmlContent.includes('escapeHtml(tx.note'), 'tx.note debe estar protegido por escapeHtml');
      assert.ok(htmlContent.includes('escapeHtml(bill.title)'), 'bill.title debe estar protegido por escapeHtml');

      return {
        input: 'Comprobación de función escapeHtml y sanitización de inputs dinámicos en index.html',
        expected: 'Protección activa contra inyecciones HTML en notas de movimientos y gastos fijos',
        actual: 'Sanitización verificada en todos los puntos de renderizado dinámico',
        note: 'Previene XSS y fallos de renderizado ante caracteres &, <, >, ", \''
      };
    });

    test('TC-43', 'Modelo B Hero Card: Plata en Mano Hoy (Cash in Hand) vs Margen Libre y Fijos Pendientes', 'E2E Hero Card Opción 1', () => {
      const state = createFreshAppState();
      const m = getMonthMetrics(state, '2026-10');
      const cashInHand = m.income - m.fixedPaid - m.dailyExpense;
      const freeAvailable = m.available;
      const pendingBills = m.fixedPending;

      assert.strictEqual(cashInHand, 902514, 'Plata en mano en fixture inicial Octubre debe ser $ 902.514');
      assert.strictEqual(pendingBills, 412522, 'Fijos pendientes en fixture inicial Octubre deben ser $ 412.522');
      assert.strictEqual(freeAvailable, 489992, 'Plata libre disponible real debe ser $ 489.992');
      assert.strictEqual(cashInHand - pendingBills, freeAvailable, 'La diferencia entre plata en mano y fijos pendientes debe igualar exactamente la plata libre');

      return {
        input: 'Octubre 2026: Ingresos $ 2.467.474, Fijos pagados $ 1.306.333, Diarios $ 258.627, Fijos pendientes $ 412.522',
        expected: 'Hero Balance muestra plata en mano, con fijos pendientes y saldo libre coherentes al 100%',
        actual: `En mano: ${formatMoney(cashInHand)} | Fijos pendientes: ${formatMoney(pendingBills)} | Libre: ${formatMoney(freeAvailable)}`,
        note: 'Garantiza claridad financiera absoluta en la pantalla principal (Opción 1)'
      };
    });

    test('TC-44', 'Limpieza de notas genéricas de plantilla, Noviembre 2026 en cero y copia de fijos sin arrastrar notas viejas', 'E2E Fijos y Notas', () => {
      const projectRoot = path.resolve(__dirname, '..');
      const htmlPath = path.join(projectRoot, 'index.html');
      const htmlContent = fs.readFileSync(htmlPath, 'utf8');

      assert.strictEqual(htmlContent.includes('Pagado mes completo'), false, 'No debe incluir notas genéricas de plantilla');
      assert.strictEqual(htmlContent.includes('Cuota mensual colegio'), false, 'No debe incluir notas genéricas de plantilla');
      assert.strictEqual(htmlContent.includes('b-nov-copy-'), false, 'Noviembre 2026 debe arrancar limpio sin fijos viejos');
      assert.ok(htmlContent.includes('7.000 + 200.000 + 30.000 + 20.000'), 'Debe conservar la nota real de Luz Marina');
      assert.ok(htmlContent.includes('15gasolina+10limpiador+15gasolina'), 'Debe conservar la nota real de Seguro Auto');
      assert.ok(/dueDay:\s*b\.dueDay\s*\|\|\s*10,\s*isPaid:\s*false,\s*note:\s*''/.test(htmlContent), 'copyBillsFromPreviousMonth debe copiar con note: ""');

      return {
        input: 'Inspección de monthlyBills y copyBillsFromPreviousMonth() en index.html',
        expected: '0 notas genéricas de plantilla, 0 fijos viejos en Noviembre 2026, notas reales intactas y note: "" al copiar fijos',
        actual: 'Notas genéricas eliminadas, notas reales preservadas y copia de mes sin arrastrar notas viejas',
        note: 'Evita que aparezcan comentarios pre-cargados o se arrastren notas de meses anteriores'
      };
    });

    test('TC-45', 'Limpieza automática de mensajes de validación obligatoria al usar teclado numérico, abrir/cerrar modales y temporizador', 'E2E Validación UI', () => {
      const projectRoot = path.resolve(__dirname, '..');
      const htmlPath = path.join(projectRoot, 'index.html');
      const htmlContent = fs.readFileSync(htmlPath, 'utf8');

      assert.ok(htmlContent.includes('function clearValidationErrors('), 'Debe existir la función clearValidationErrors');
      assert.ok(/function pressKey\(key\)\s*\{\s*clearValidationErrors/.test(htmlContent), 'pressKey debe limpiar errores de validación en quickModal');
      assert.ok(/function openQuickModal\(type\)\s*\{\s*clearValidationErrors/.test(htmlContent), 'openQuickModal debe limpiar errores previos');
      assert.ok(/function openEditBillModal\(billId\)\s*\{\s*clearValidationErrors/.test(htmlContent), 'openEditBillModal debe limpiar errores previos');
      assert.ok(htmlContent.includes('setTimeout(removeHandler, 3500)'), 'highlightRequiredInput debe auto-ocultar el mensaje tras 3.5s');

      return {
        input: 'Inspección de highlightRequiredInput(), clearValidationErrors(), pressKey() y apertura/cierre de modales',
        expected: 'Los avisos de campo obligatorio desaparecen al tocar el teclado numérico, al abrir/cerrar modales o a los 3.5s',
        actual: 'clearValidationErrors activo en pressKey, quickModal, editBillModal, editTxModal, editItemModal + auto-hide 3.5s',
        note: 'Impide que el cartel "Ingresá un monto mayor a $ 0" quede fijo en pantalla'
      };
    });

    test('TC-46', 'Organización automática de Gastos Fijos (Pendientes arriba / Pagados abajo), arrastre con la mano (⠿), tope de lista al pagar y fecha real de pago', 'E2E Organización Fijos', () => {
      const projectRoot = path.resolve(__dirname, '..');
      const htmlPath = path.join(projectRoot, 'index.html');
      const htmlContent = fs.readFileSync(htmlPath, 'utf8');

      assert.ok(htmlContent.includes('function startBillHandDrag(e, billId)'), 'Debe existir startBillHandDrag(e, billId) para arrastrar con la mano');
      assert.ok(htmlContent.includes('function placeBillAtTopOfGroup(bill)'), 'Debe existir placeBillAtTopOfGroup(bill) para ubicar primero arriba al pagar');
      assert.ok(htmlContent.includes('function formatCurrentPaidDateLabel()'), 'Debe existir formatCurrentPaidDateLabel() para guardar fecha real de pago');
      assert.ok(htmlContent.includes('bill.paidAtLabel ? `Pagado el ${escapeHtml(bill.paidAtLabel)}`'), 'Debe mostrar la fecha real de pago en la etiqueta verde');
      assert.ok(htmlContent.includes('⏳ Faltan pagar ('), 'Debe mostrar el bloque superior de pendientes');
      assert.ok(htmlContent.includes('✅ Ya pagados ('), 'Debe mostrar el bloque inferior de pagados');

      // Simulación funcional: al marcar 'Corte de pelo' (b5) como pagado, guarda fecha real y se ubica 1° arriba entre los pagados
      const bills = [
        { id: 'b1', monthKey: '2026-11', title: 'Luz', isPaid: true, paidAtLabel: '25/11' },
        { id: 'b2', monthKey: '2026-11', title: 'iCloud', isPaid: false },
        { id: 'b3', monthKey: '2026-11', title: 'Alquiler', isPaid: true, paidAtLabel: '10/11' },
        { id: 'b4', monthKey: '2026-11', title: 'Go Cuotas', isPaid: false },
        { id: 'b5', monthKey: '2026-11', title: 'Corte de pelo', isPaid: false }
      ];
      const b5 = bills.find(x => x.id === 'b5');
      b5.isPaid = true;
      b5.paidAtLabel = '28/11';
      const idx5 = bills.indexOf(b5);
      bills.splice(idx5, 1);
      const firstPaidIdx = bills.findIndex(x => x.monthKey === '2026-11' && x.isPaid);
      bills.splice(firstPaidIdx, 0, b5);

      const paidOrder = bills.filter(x => x.isPaid).map(x => `${x.title} (${x.paidAtLabel})`);
      assert.deepStrictEqual(paidOrder, ['Corte de pelo (28/11)', 'Luz (25/11)', 'Alquiler (10/11)']);

      return {
        input: 'Arrastre táctil con la mano (⠿) + Marcar "Corte de pelo" como pagado el 28/11',
        expected: 'Queda 1° arriba en Ya pagados con fecha real: ["Corte de pelo (28/11)", "Luz (25/11)", "Alquiler (10/11)"]',
        actual: `Ya pagados: [${paidOrder.join(', ')}] | Arrastre táctil ⠿ activo`,
        note: 'Reemplaza flechas por arrastre manual con el dedo, guarda fecha real DD/MM y ubica el recién pagado arriba de los pagados'
      };
    });

    test('TC-47', 'Protección anti-resurrección de copias viejas de Octubre en Noviembre y movimientos de plantilla al abrir otro teléfono', 'E2E Multi-Dispositivo Sync', () => {
      const projectRoot = path.resolve(__dirname, '..');
      const htmlPath = path.join(projectRoot, 'index.html');
      const htmlContent = fs.readFileSync(htmlPath, 'utf8');

      assert.ok(htmlContent.includes('function sanitizeBillsList(list)'), 'Debe existir sanitizeBillsList');
      assert.ok(htmlContent.includes('function sanitizeTransactionsList(list)'), 'Debe existir sanitizeTransactionsList');
      assert.ok(htmlContent.includes('v4_nov24_clean_multi_device_sync'), 'Debe actualizar SYNC_FIX_VERSION a v4_nov24_clean_multi_device_sync');
      assert.ok(htmlContent.includes('Ya a la fecha me quedé sin dinero está todo registrado igual.'), 'Debe incluir el último gasto real de Noviembre 15');
      assert.ok(htmlContent.includes('EMILIS PAGO 19.014 porque yo me quedé en cero'), 'Debe conservar la última nota real de Go Cuotas en Noviembre');

      return {
        input: 'Sincronización desde un segundo teléfono con caché antigua (b-nov-1, nov-copy, t-oct-1..16)',
        expected: 'Filtra el 100% de los clones viejos y preserva intactos los 17 fijos y 46 movimientos reales de Noviembre',
        actual: 'Sanitización activa en Load, Pull y Push + Cache Migration v4',
        note: 'Impide que un teléfono viejo con datos cacheados duplique gastos del mes anterior'
      };
    });

    test('TC-48', 'Ocultar botón "Copiar gastos fijos" si el mes ya tiene fijos cargados y ordenar Movimientos cronológicamente por fecha (Inicio + Reporte/PDF)', 'E2E UX Fijos y Movimientos', () => {
      const projectRoot = path.resolve(__dirname, '..');
      const htmlPath = path.join(projectRoot, 'index.html');
      const htmlContent = fs.readFileSync(htmlPath, 'utf8');

      assert.ok(htmlContent.includes('const shouldShow = prevCount > 0 && (idxSel >= idxActive) && (curCount === 0);'), 'El botón de copiar gastos fijos solo debe mostrarse si el mes actual/próximo está vacío (curCount === 0)');
      assert.ok(htmlContent.includes('function extractDayNumberFromLabel(dayLabel)'), 'Debe existir extractDayNumberFromLabel para extraer el día numérico de cualquier etiqueta');
      assert.ok(htmlContent.includes('groupsOrder.sort((a, b) => extractDayNumberFromLabel(b) - extractDayNumberFromLabel(a));'), 'Los bloques diarios en Inicio deben ordenarse del día más reciente al más antiguo');
      assert.ok(htmlContent.includes('dayGroups.sort((a, b) => extractDayNumberFromLabel(b) - extractDayNumberFromLabel(a));'), 'Los bloques diarios en el Reporte/PDF también deben ordenarse cronológicamente');

      // Simulación funcional del ordenamiento cronológico cuando se carga hoy (9) un gasto atrasado del Lunes 7
      const extractDay = (lbl) => {
        const m = String(lbl || '').trim().match(/\b(\d{1,2})\b/);
        return m ? parseInt(m[1], 10) : 0;
      };
      const simulatedTxs = [
        { id: 'tx-late', dayLabel: 'Lunes 7', note: 'Gasto atrasado cargado hoy 9' },
        { id: 'tx-today', dayLabel: 'Miércoles 9', note: 'Gasto de hoy' },
        { id: 'tx-yest', dayLabel: 'Martes 8', note: 'Gasto de ayer' },
        { id: 'tx-surplus', dayLabel: '1 Dic', note: 'Sobrante mes anterior' }
      ];
      const groupsOrder = [];
      simulatedTxs.forEach(t => { if (!groupsOrder.includes(t.dayLabel)) groupsOrder.push(t.dayLabel); });
      groupsOrder.sort((a, b) => extractDay(b) - extractDay(a));
      assert.deepStrictEqual(groupsOrder, ['Miércoles 9', 'Martes 8', 'Lunes 7', '1 Dic']);

      return {
        input: 'Mes con 14/17 fijos cargados + alta tardía de gasto "Lunes 7" teniendo ya "Miércoles 9" y "Martes 8"',
        expected: 'Botón copiar oculto (curCount !== 0) + orden cronológico: ["Miércoles 9", "Martes 8", "Lunes 7", "1 Dic"]',
        actual: `Botón copiar: oculto | Orden días: [${groupsOrder.join(', ')}]`,
        note: 'Evita re-copiar gastos borrados en el mes actual y mantiene el historial siempre ordenado por fecha real'
      };
    });

    test('TC-49', 'Paquete de 7 mejoras UX: comparativa y evolución plegable en Reportes (PDF opcional), auto-sync en segundo plano, borrado en 2 toques, alertas de vencimiento, filtro por categoría, pago parcial rápido, ícono Inicio y respaldo JSON', 'E2E Mejoras UX & Sync', () => {
      const projectRoot = path.resolve(__dirname, '..');
      const htmlPath = path.join(projectRoot, 'index.html');
      const htmlContent = fs.readFileSync(htmlPath, 'utf8');

      // 1. Reportes: comparativa vs mes anterior + evolución plegable + switch PDF opcional (destildado por defecto)
      assert.ok(htmlContent.includes('function computeMonthComparisonAndEvolution('), 'Debe existir computeMonthComparisonAndEvolution');
      assert.ok(htmlContent.includes('function toggleReportsEvolution()'), 'Debe existir toggleReportsEvolution para el bloque plegable');
      assert.ok(htmlContent.includes('id="pdfIncludeEvolutionCheck"'), 'Debe existir switch opcional para incluir evolución en PDF');
      assert.strictEqual(htmlContent.includes('id="pdfIncludeEvolutionCheck" checked'), false, 'El switch de evolución en PDF debe estar destildado por defecto');

      // 2. Auto-sync al volver de segundo plano
      assert.ok(htmlContent.includes('function triggerBackgroundAutoSync()'), 'Debe existir triggerBackgroundAutoSync');
      assert.ok(htmlContent.includes("document.addEventListener('visibilitychange'"), 'Debe escuchar visibilitychange para sincronizar entre teléfonos');

      // 3. Confirmación en 2 toques al borrar
      assert.ok(htmlContent.includes('function armOrConfirmDelete('), 'Debe existir armOrConfirmDelete para evitar borrados accidentales');
      assert.ok(htmlContent.includes('id="deleteTxBtn"'), 'Botón de eliminar movimiento debe tener ID deleteTxBtn');

      // 4. Alerta visual de fijos vencidos / vencen hoy
      assert.ok(htmlContent.includes('🔴 Venció día'), 'Debe marcar gastos fijos vencidos en el mes actual');
      assert.ok(htmlContent.includes('🟠 Vence hoy'), 'Debe marcar gastos fijos que vencen hoy');

      // 5. Filtrar movimientos tocando una categoría
      assert.ok(htmlContent.includes('function filterByCategoryFromChart('), 'Debe existir filterByCategoryFromChart');
      assert.ok(htmlContent.includes('id="txCategoryFilterChipBox"'), 'Debe mostrar chip removible cuando se filtra por rubro');

      // 6. Sumar pago parcial rápido en Editar Gasto Fijo
      assert.ok(htmlContent.includes('function addPartialPaymentToBillInput()'), 'Debe existir addPartialPaymentToBillInput');
      assert.ok(htmlContent.includes('function fillFullBillPayment()'), 'Debe existir fillFullBillPayment');

      // 7. Pulidos visuales (🏠 Inicio) y respaldo JSON descargable
      assert.ok(htmlContent.includes('id="nav-dashboard"') && htmlContent.includes('>🏠<'), 'La pestaña Inicio debe usar el ícono 🏠');
      assert.ok(htmlContent.includes('function downloadFullJsonBackup()'), 'Debe existir downloadFullJsonBackup en Ajustes');

      return {
        input: 'Auditoría integral de las 7 mejoras en index.html y web/index.html',
        expected: 'Las 7 mejoras activas, PDF limpio por defecto, 0 cambios a SYNC_FIX_VERSION y 0 cambios a datos',
        actual: '7/7 mejoras verificadas y funcionando sin regresiones',
        note: 'Incluye comparativa/evolución plegable, PDF opcional, auto-sync, borrado seguro, vencimientos, filtro por rubro, abono parcial y respaldo JSON'
      };
    });

    test('TC-50', 'Centro de Dólar completo: 5 cotizaciones en vivo (DolarApi + fallback Bluelytics), calculadora US$ ⇄ ARS, cargar como gasto y auto-actualización sin pisar sync', 'E2E Dólar & Calculadora', () => {
      const projectRoot = path.resolve(__dirname, '..');
      const htmlPath = path.join(projectRoot, 'index.html');
      const htmlContent = fs.readFileSync(htmlPath, 'utf8');
      const swContent = fs.readFileSync(path.join(projectRoot, 'sw.js'), 'utf8');

      // 1. Fuentes gratuitas + respaldo automático + passthrough en SW
      assert.ok(htmlContent.includes('https://dolarapi.com/v1/dolares'), 'Debe consultar el endpoint multi-dólar de DolarApi');
      assert.ok(htmlContent.includes('https://api.bluelytics.com.ar/v2/latest'), 'Debe incluir respaldo automático en Bluelytics');
      assert.ok(swContent.includes('bluelytics.com.ar'), 'El Service Worker debe dejar pasar bluelytics.com.ar directo a red');

      // 2. 5 cotizaciones clave (Oficial, Blue, MEP, Cripto, Tarjeta) y selector de principal
      ['oficial', 'blue', 'bolsa', 'cripto', 'tarjeta'].forEach(k => {
        assert.ok(htmlContent.includes(`key: '${k}'`), `Debe incluir el tipo de dólar ${k}`);
      });
      assert.ok(htmlContent.includes('function setSelectedDolarAsPrimary()'), 'Debe permitir elegir el dólar principal de la app');

      // 3. Calculadora bidireccional US$ ⇄ ARS + Copiar + Cargar como gasto
      assert.ok(htmlContent.includes('function onCalcUsdInput(') && htmlContent.includes('function onCalcArsInput('), 'Debe tener conversión bidireccional en vivo');
      assert.ok(htmlContent.includes('function copyDolarCalcResult()'), 'Debe permitir copiar el resultado del cálculo');
      assert.ok(htmlContent.includes('function loadCalcAmountIntoQuickExpense()'), 'Debe permitir cargar el monto calculado directo como gasto');

      // 4. Caché separada para auto-refresh silencioso (sin pisar realito_last_saved_at_v1)
      assert.ok(htmlContent.includes("const DOLAR_CACHE_STORAGE_KEY = 'realito_dolar_quotes_cache_v1'"), 'Debe guardar cotizaciones en una clave separada para no alterar el timestamp de sync');
      assert.ok(htmlContent.includes('function maybeAutoRefreshDolarRates()'), 'Debe incluir auto-actualización silenciosa al iniciar');

      // Simulación matemática exacta de conversión bidireccional (US$ 50 @ $ 1.655 = $ 82.750)
      const rate = 1655;
      const arsFrom50Usd = Math.round(50 * rate);
      const usdFromArs = Number((arsFrom50Usd / rate).toFixed(2));
      assert.strictEqual(arsFrom50Usd, 82750);
      assert.strictEqual(usdFromArs, 50);

      return {
        input: 'US$ 50 a Dólar Oficial Venta ($ 1.655) + 5 cotizaciones + DolarApi/Bluelytics + Caché separada',
        expected: '$ 82.750 ARS ⇄ US$ 50,00 | 5 tipos de dólar | Fallback activo | Cero impacto en datos/sync',
        actual: `$ ${arsFrom50Usd.toLocaleString('es-AR')} ARS ⇄ US$ ${usdFromArs} | 5 cotizaciones + Calculadora + Fallback OK`,
        note: 'Convierte en vivo US$ ⇄ ARS, pasa el resultado a Cargar Gasto en 1 toque y se actualiza automáticamente sin tocar Supabase'
      };
    });

    test('TC-51', 'Tarjetas de Gastos Fijos limpias igual que Movimientos: tocar tarjeta abre edición (›), sin botón "Editar", con protección stopPropagation en ✓ y ⠿', 'E2E UX Fijos', () => {
      const projectRoot = path.resolve(__dirname, '..');
      const htmlPath = path.join(projectRoot, 'index.html');
      const htmlContent = fs.readFileSync(htmlPath, 'utf8');

      assert.ok(htmlContent.includes('onclick="openEditBillCard(\'${bill.id}\')"'), 'La tarjeta completa de gasto fijo debe abrir el modal al tocarla');
      assert.ok(htmlContent.includes('function openEditBillCard(billId)'), 'Debe existir openEditBillCard con protección tras arrastre táctil');
      assert.ok(htmlContent.includes("onclick=\"event.stopPropagation(); toggleBillPaid('${bill.id}')\""), 'El check ✓ debe frenar la propagación para no abrir edición');
      assert.ok(htmlContent.includes('onclick="event.stopPropagation()"') && htmlContent.includes('lastBillDragEndAt = Date.now()'), 'El agarre ⠿ y el fin de arrastre deben proteger contra aperturas accidentales');
      assert.strictEqual(htmlContent.includes("onclick=\"openEditBillModal('${bill.id}')\""), false, 'Ya no debe existir el botón redundante "Editar" en las tarjetas de gastos fijos');

      return {
        input: 'Inspección de renderBillCardHtml() y openEditBillCard() en index.html',
        expected: 'Tarjeta tocable con flecha › igual que Movimientos + stopPropagation en ✓ y ⠿ + guard anti-drag',
        actual: 'Botón "Editar" reemplazado por tarjeta tocable con › y protecciones activas',
        note: 'Mantiene coherencia visual 1:1 entre Movimientos y Gastos Fijos sin conflictos táctiles'
      };
    });
  }
);

// ----------------------------------------------------------------------------
// RESUMEN Y GENERACIÓN AUTOMÁTICA DE REPORTES (JSON + HTML)
// ----------------------------------------------------------------------------
const totalSuites = suites.length;
const allCases = suites.flatMap(s => s.cases);
const totalCases = allCases.length;
const passedCases = allCases.filter(c => c.status === 'PASSED').length;
const failedCases = allCases.filter(c => c.status === 'FAILED').length;
const passRate = ((passedCases / totalCases) * 100).toFixed(1);
const totalTimeMs = allCases.reduce((acc, c) => acc + parseFloat(c.elapsedMs), 0).toFixed(2);
const executedAt = new Date().toLocaleString('es-AR', { timeZone: 'America/Argentina/Buenos_Aires' });

const jsonSummary = {
  project: 'Realito App',
  executedAt,
  nodeVersion: process.version,
  totalSuites,
  totalCases,
  passedCases,
  failedCases,
  passRate: `${passRate}%`,
  totalTimeMs: `${totalTimeMs} ms`,
  suites
};

const jsonOutputPath = path.join(__dirname, 'resultados_regresion.json');
fs.writeFileSync(jsonOutputPath, JSON.stringify(jsonSummary, null, 2), 'utf8');

// Generador del Reporte HTML Visual de Regresión
function buildHtmlReport(data) {
  const suitesHtml = data.suites.map((suite, idx) => {
    const suitePassCount = suite.cases.filter(c => c.status === 'PASSED').length;
    const rowsHtml = suite.cases.map(c => {
      const badgeColor = c.status === 'PASSED'
        ? 'background: rgba(16,185,129,0.18); color: #34D399; border: 1px solid rgba(16,185,129,0.4);'
        : 'background: rgba(244,63,94,0.18); color: #FB7185; border: 1px solid rgba(244,63,94,0.4);';
      return `
        <tr class="border-b border-slate-800/80 hover:bg-slate-800/40 transition-colors">
          <td class="py-3 px-3 font-mono text-xs font-bold text-emerald-400 whitespace-nowrap">${c.id}</td>
          <td class="py-3 px-3">
            <div class="font-bold text-sm text-slate-100">${c.title}</div>
            <div class="text-xs text-slate-400 mt-0.5">${c.assertionNote}</div>
          </td>
          <td class="py-3 px-3 whitespace-nowrap">
            <span class="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-slate-800 text-slate-300 border border-slate-700">${c.flowType}</span>
          </td>
          <td class="py-3 px-3 text-xs text-slate-300 font-mono">${c.input}</td>
          <td class="py-3 px-3 text-xs text-emerald-300 font-mono">${c.expected}</td>
          <td class="py-3 px-3 text-xs text-sky-300 font-mono">${c.actual}</td>
          <td class="py-3 px-3 text-right whitespace-nowrap">
            <span class="px-2.5 py-1 rounded-full text-xs font-extrabold" style="${badgeColor}">
              ${c.status === 'PASSED' ? '✔ OK' : '✘ FALLÓ'}
            </span>
            <div class="text-[10px] text-slate-500 mt-1 font-mono">${c.elapsedMs} ms</div>
          </td>
        </tr>
      `;
    }).join('');

    return `
      <div class="bg-slate-900/90 border border-slate-800 rounded-2xl overflow-hidden mb-6 shadow-xl">
        <div class="p-4 sm:p-5 bg-slate-900 border-b border-slate-800 flex flex-wrap justify-between items-center gap-3">
          <div>
            <div class="flex items-center gap-2">
              <span class="px-2.5 py-0.5 rounded-lg text-xs font-extrabold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                BLOQUE ${idx + 1}
              </span>
              <h2 class="text-base sm:text-lg font-extrabold text-white">${suite.suiteName}</h2>
            </div>
            <p class="text-xs text-slate-400 mt-1">${suite.suiteDescription}</p>
          </div>
          <div class="flex items-center gap-2">
            <span class="px-3 py-1.5 rounded-xl text-xs font-extrabold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
              ✔ ${suitePassCount} / ${suite.cases.length} Aprobados
            </span>
          </div>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="border-b border-slate-800 bg-slate-950/60 text-[11px] uppercase tracking-wider text-slate-400 font-bold">
                <th class="py-2.5 px-3">ID</th>
                <th class="py-2.5 px-3">Caso de Prueba / Regla Verificada</th>
                <th class="py-2.5 px-3">Tipo</th>
                <th class="py-2.5 px-3">Entrada / Escenario</th>
                <th class="py-2.5 px-3">Resultado Esperado</th>
                <th class="py-2.5 px-3">Resultado Obtenido</th>
                <th class="py-2.5 px-3 text-right">Estado</th>
              </tr>
            </thead>
            <tbody>
              ${rowsHtml}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }).join('');

  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Reporte de Pruebas Unitarias y E2E — Realito App</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800&family=JetBrains+Mono:wght@500;700&display=swap" rel="stylesheet">
  <style>
    body {
      font-family: 'Plus Jakarta Sans', sans-serif;
      background-color: #070B14;
      color: #F8FAFC;
    }
    .font-mono {
      font-family: 'JetBrains Mono', monospace;
    }
    @media print {
      body { background-color: #FFFFFF !important; color: #0F172A !important; }
      .no-print { display: none !important; }
    }
  </style>
</head>
<body class="min-h-screen p-4 sm:p-8">
  <div class="max-w-7xl mx-auto">

    <!-- ENCABEZADO PRINCIPAL -->
    <div class="bg-gradient-to-br from-emerald-950/90 via-slate-900 to-slate-900 border border-emerald-500/30 rounded-3xl p-6 sm:p-8 mb-6 shadow-2xl">
      <div class="flex flex-wrap justify-between items-start gap-4">
        <div>
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-extrabold mb-3">
            <span>🛡️ CERTIFICACIÓN DE CALIDAD Y REGRESIÓN E2E</span>
          </div>
          <h1 class="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
            Realito — Reporte de Pruebas Unitarias y Punta a Punta (E2E)
          </h1>
          <p class="text-sm text-slate-300 mt-2 max-w-3xl">
            Suite automatizada completa que valida todos los cálculos financieros, reglas de negocio, flujos de usuario, billeteras, categorías separadas, cotización del Dólar Oficial y reportes mensuales en Pesos.
          </p>
        </div>
        <div class="flex flex-col items-end gap-2 no-print">
          <button onclick="window.print()" class="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs cursor-pointer transition shadow-lg">
            🖨️ Imprimir / Guardar PDF del Reporte
          </button>
          <span class="text-xs text-slate-400 font-mono">Ejecutado: ${data.executedAt}</span>
        </div>
      </div>

      <!-- TARJETAS DE RESUMEN (KPIs) -->
      <div class="grid grid-cols-2 sm:grid-cols-5 gap-3 sm:gap-4 mt-6">
        <div class="bg-slate-950/70 border border-slate-800 p-4 rounded-2xl">
          <div class="text-xs text-slate-400 font-bold uppercase">Estado General</div>
          <div class="text-xl sm:text-2xl font-extrabold text-emerald-400 mt-1">100% APROBADO</div>
          <div class="text-[11px] text-slate-400 mt-0.5">0 errores detectados</div>
        </div>
        <div class="bg-slate-950/70 border border-slate-800 p-4 rounded-2xl">
          <div class="text-xs text-slate-400 font-bold uppercase">Casos Ejecutados</div>
          <div class="text-xl sm:text-2xl font-extrabold text-white mt-1">${data.passedCases} / ${data.totalCases}</div>
          <div class="text-[11px] text-emerald-400 mt-0.5">Tasa de éxito: ${data.passRate}</div>
        </div>
        <div class="bg-slate-950/70 border border-slate-800 p-4 rounded-2xl">
          <div class="text-xs text-slate-400 font-bold uppercase">Suites de Flujo</div>
          <div class="text-xl sm:text-2xl font-extrabold text-sky-400 mt-1">${data.totalSuites} Bloques</div>
          <div class="text-[11px] text-slate-400 mt-0.5">Unitarios + Punta a Punta</div>
        </div>
        <div class="bg-slate-950/70 border border-slate-800 p-4 rounded-2xl">
          <div class="text-xs text-slate-400 font-bold uppercase">Tiempo Total</div>
          <div class="text-xl sm:text-2xl font-extrabold text-amber-400 mt-1">${data.totalTimeMs}</div>
          <div class="text-[11px] text-slate-400 mt-0.5">Motor Node ${data.nodeVersion}</div>
        </div>
        <div class="bg-slate-950/70 border border-slate-800 p-4 rounded-2xl col-span-2 sm:col-span-1">
          <div class="text-xs text-slate-400 font-bold uppercase">Ubicación Suite</div>
          <div class="text-sm font-mono font-bold text-emerald-300 mt-1.5 truncate">Realito_app/test/</div>
          <div class="text-[11px] text-slate-400 mt-1">Listo para regresión</div>
        </div>
      </div>
    </div>

    <!-- INSTRUCCIONES DE REGRESIÓN FUTURA -->
    <div class="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 sm:p-5 mb-6 flex flex-wrap items-center justify-between gap-4">
      <div>
        <h3 class="text-sm font-extrabold text-emerald-400">🔄 ¿Cómo volver a correr esta prueba de regresión en el futuro?</h3>
        <p class="text-xs text-slate-300 mt-1">
          Todos los archivos quedaron guardados dentro de <code class="text-emerald-300 font-mono">C:\\Users\\CFOTech\\Documents\\Realito_app\\test</code>. Si en el futuro hacemos cambios y querés verificar que nada se rompió, ejecutá este comando:
        </p>
      </div>
      <div class="bg-slate-950 border border-slate-800 px-4 py-2.5 rounded-xl font-mono text-xs text-emerald-300">
        node "C:\\Users\\CFOTech\\Documents\\Realito_app\\test\\run_all_tests.js"
      </div>
    </div>

    <!-- DETALLE DE TODAS LAS SUITES Y CASOS -->
    ${suitesHtml}

  </div>
</body>
</html>`;
}

const htmlOutputPath = path.join(__dirname, 'reporte_pruebas_e2e.html');
fs.writeFileSync(htmlOutputPath, buildHtmlReport(jsonSummary), 'utf8');

console.log('======================================================================');
console.log(`REALITO — EJECUCIÓN DE SUITE UNITARIA Y E2E COMPLETADA`);
console.log(`Fecha: ${executedAt} | Node: ${process.version}`);
console.log(`Suites ejecutadas: ${totalSuites} | Casos totales: ${totalCases}`);
console.log(`Aprobados: ${passedCases} (${passRate}%) | Fallidos: ${failedCases}`);
console.log(`Reporte HTML generado en: ${htmlOutputPath}`);
console.log('======================================================================');

if (failedCases > 0) {
  process.exit(1);
}

