/**
 * PH Calhas.com - Progressive Web App (PWA) / SPA
 * Lógica da Aplicação, Catálogo Fixo com Categorias, Gestão de Estado e Persistência
 */

// ==========================================================================
// 1. Catálogo Fixo de Peças e Valores Oficiais
// ==========================================================================
const FIXED_CATALOG = [
  // Categoria: Galvanizado: Chapa 26
  { id: 'g26-10', category: 'Galvanizado: Chapa 26', name: 'Corte 10', price: 7.00, unit: 'm' },
  { id: 'g26-15', category: 'Galvanizado: Chapa 26', name: 'Corte 15', price: 9.00, unit: 'm' },
  { id: 'g26-20', category: 'Galvanizado: Chapa 26', name: 'Corte 20', price: 11.50, unit: 'm' },
  { id: 'g26-25', category: 'Galvanizado: Chapa 26', name: 'Corte 25', price: 14.50, unit: 'm' },
  { id: 'g26-30', category: 'Galvanizado: Chapa 26', name: 'Corte 30', price: 17.30, unit: 'm' },
  { id: 'g26-33', category: 'Galvanizado: Chapa 26', name: 'Corte 33', price: 19.20, unit: 'm' },
  { id: 'g26-35', category: 'Galvanizado: Chapa 26', name: 'Corte 35', price: 20.20, unit: 'm' },
  { id: 'g26-40', category: 'Galvanizado: Chapa 26', name: 'Corte 40', price: 23.30, unit: 'm' },
  { id: 'g26-45', category: 'Galvanizado: Chapa 26', name: 'Corte 45', price: 26.00, unit: 'm' },
  { id: 'g26-50', category: 'Galvanizado: Chapa 26', name: 'Corte 50', price: 29.00, unit: 'm' },
  { id: 'g26-55', category: 'Galvanizado: Chapa 26', name: 'Corte 55', price: 32.00, unit: 'm' },
  { id: 'g26-60', category: 'Galvanizado: Chapa 26', name: 'Corte 60', price: 34.80, unit: 'm' },
  { id: 'g26-65', category: 'Galvanizado: Chapa 26', name: 'Corte 65', price: 37.60, unit: 'm' },
  { id: 'g26-70', category: 'Galvanizado: Chapa 26', name: 'Corte 70', price: 40.45, unit: 'm' },
  { id: 'g26-75', category: 'Galvanizado: Chapa 26', name: 'Corte 75', price: 44.00, unit: 'm' },
  { id: 'g26-80', category: 'Galvanizado: Chapa 26', name: 'Corte 80', price: 46.20, unit: 'm' },
  { id: 'g26-100', category: 'Galvanizado: Chapa 26', name: 'Corte 100', price: 58.00, unit: 'm' },
  { id: 'g26-120', category: 'Galvanizado: Chapa 26', name: 'Corte 120', price: 69.50, unit: 'm' },

  // Categoria: Galvanizado: Chapa 28
  { id: 'g28-10', category: 'Galvanizado: Chapa 28', name: 'Corte 10', price: 5.40, unit: 'm' },
  { id: 'g28-15', category: 'Galvanizado: Chapa 28', name: 'Corte 15', price: 7.50, unit: 'm' },
  { id: 'g28-20', category: 'Galvanizado: Chapa 28', name: 'Corte 20', price: 10.80, unit: 'm' },
  { id: 'g28-25', category: 'Galvanizado: Chapa 28', name: 'Corte 25', price: 13.50, unit: 'm' },
  { id: 'g28-30', category: 'Galvanizado: Chapa 28', name: 'Corte 30', price: 16.20, unit: 'm' },
  { id: 'g28-33', category: 'Galvanizado: Chapa 28', name: 'Corte 33', price: 17.80, unit: 'm' },
  { id: 'g28-35', category: 'Galvanizado: Chapa 28', name: 'Corte 35', price: 18.90, unit: 'm' },
  { id: 'g28-40', category: 'Galvanizado: Chapa 28', name: 'Corte 40', price: 21.60, unit: 'm' },
  { id: 'g28-45', category: 'Galvanizado: Chapa 28', name: 'Corte 45', price: 24.30, unit: 'm' },
  { id: 'g28-50', category: 'Galvanizado: Chapa 28', name: 'Corte 50', price: 27.00, unit: 'm' },
  { id: 'g28-55', category: 'Galvanizado: Chapa 28', name: 'Corte 55', price: 29.70, unit: 'm' },
  { id: 'g28-60', category: 'Galvanizado: Chapa 28', name: 'Corte 60', price: 32.40, unit: 'm' },
  { id: 'g28-65', category: 'Galvanizado: Chapa 28', name: 'Corte 65', price: 35.10, unit: 'm' },
  { id: 'g28-70', category: 'Galvanizado: Chapa 28', name: 'Corte 70', price: 37.80, unit: 'm' },
  { id: 'g28-75', category: 'Galvanizado: Chapa 28', name: 'Corte 75', price: 40.50, unit: 'm' },
  { id: 'g28-80', category: 'Galvanizado: Chapa 28', name: 'Corte 80', price: 43.20, unit: 'm' },
  { id: 'g28-100', category: 'Galvanizado: Chapa 28', name: 'Corte 100', price: 54.00, unit: 'm' },
  { id: 'g28-120', category: 'Galvanizado: Chapa 28', name: 'Corte 120', price: 64.80, unit: 'm' },

  // Categoria: Galvalume: Chapa 28
  { id: 'gl28-10', category: 'Galvalume: Chapa 28', name: 'Corte 10', price: 5.60, unit: 'm' },
  { id: 'gl28-15', category: 'Galvalume: Chapa 28', name: 'Corte 15', price: 8.40, unit: 'm' },
  { id: 'gl28-20', category: 'Galvalume: Chapa 28', name: 'Corte 20', price: 11.20, unit: 'm' },
  { id: 'gl28-25', category: 'Galvalume: Chapa 28', name: 'Corte 25', price: 14.00, unit: 'm' },
  { id: 'gl28-30', category: 'Galvalume: Chapa 28', name: 'Corte 30', price: 16.80, unit: 'm' },
  { id: 'gl28-33', category: 'Galvalume: Chapa 28', name: 'Corte 33', price: 18.50, unit: 'm' },
  { id: 'gl28-35', category: 'Galvalume: Chapa 28', name: 'Corte 35', price: 19.60, unit: 'm' },
  { id: 'gl28-40', category: 'Galvalume: Chapa 28', name: 'Corte 40', price: 22.40, unit: 'm' },
  { id: 'gl28-45', category: 'Galvalume: Chapa 28', name: 'Corte 45', price: 25.20, unit: 'm' },
  { id: 'gl28-50', category: 'Galvalume: Chapa 28', name: 'Corte 50', price: 28.00, unit: 'm' },
  { id: 'gl28-55', category: 'Galvalume: Chapa 28', name: 'Corte 55', price: 30.80, unit: 'm' },
  { id: 'gl28-60', category: 'Galvalume: Chapa 28', name: 'Corte 60', price: 33.60, unit: 'm' },
  { id: 'gl28-65', category: 'Galvalume: Chapa 28', name: 'Corte 65', price: 36.40, unit: 'm' },
  { id: 'gl28-70', category: 'Galvalume: Chapa 28', name: 'Corte 70', price: 39.20, unit: 'm' },
  { id: 'gl28-75', category: 'Galvalume: Chapa 28', name: 'Corte 75', price: 42.00, unit: 'm' },
  { id: 'gl28-80', category: 'Galvalume: Chapa 28', name: 'Corte 80', price: 44.80, unit: 'm' },
  { id: 'gl28-100', category: 'Galvalume: Chapa 28', name: 'Corte 100', price: 56.00, unit: 'm' },
  { id: 'gl28-120', category: 'Galvalume: Chapa 28', name: 'Corte 120', price: 67.20, unit: 'm' },

  // Categoria: Condutor
  { id: 'cond-28', category: 'Condutor', name: 'Corte 28', price: 20.15, unit: 'm' },
  { id: 'cond-33', category: 'Condutor', name: 'Corte 33', price: 22.20, unit: 'm' },
  { id: 'cond-35', category: 'Condutor', name: 'Corte 35', price: 23.50, unit: 'm' },
  { id: 'cond-40', category: 'Condutor', name: 'Corte 40', price: 27.00, unit: 'm' },
  { id: 'cond-45', category: 'Condutor', name: 'Corte 45', price: 30.25, unit: 'm' },
  { id: 'cond-50', category: 'Condutor', name: 'Corte 50', price: 33.60, unit: 'm' },
  { id: 'cond-55', category: 'Condutor', name: 'Corte 55', price: 36.95, unit: 'm' },
  { id: 'cond-60', category: 'Condutor', name: 'Corte 60', price: 40.30, unit: 'm' },

  // Categoria: Bocais
  { id: 'bocal-3', category: 'Bocais', name: 'Bocal 3"', price: 7.50, unit: 'un' },
  { id: 'bocal-4', category: 'Bocais', name: 'Bocal 4"', price: 8.00, unit: 'un' },
  { id: 'bocal-6-150', category: 'Bocais', name: 'Bocal 6"', price: 12.00, unit: 'un' },
  { id: 'bocal-ret-20', category: 'Bocais', name: 'Bocal Retangular 20cm', price: 16.00, unit: 'un' },
  { id: 'bocal-ret-40', category: 'Bocais', name: 'Bocal Retangular 40cm', price: 32.00, unit: 'un' },
  { id: 'bocal-afunilado', category: 'Bocais', name: 'Bocal Afunilado', price: 25.00, unit: 'un' },
  { id: 'bocal-ret-redondo', category: 'Bocais', name: 'Bocal Retangular p/ Redondo', price: 30.00, unit: 'un' },

  // Categoria: Outros
  { id: 'out-sache-pu-unipro', category: 'Outros', name: 'Sachê PU Unipro', price: 27.00, unit: 'un' },
  { id: 'out-sache-pu-mastiflex', category: 'Outros', name: 'Sachê PU Mastiflex', price: 33.00, unit: 'un' },
  { id: 'out-bisnaga-pu-mastiflex', category: 'Outros', name: 'Bisnaga PU Mastiflex', price: 29.00, unit: 'un' },
  { id: 'out-bisnaga-pu-unipro', category: 'Outros', name: 'Bisnaga PU Unipro', price: 22.00, unit: 'un' },
  { id: 'out-paraf-200', category: 'Outros', name: 'Parafuso (200)', price: 50.00, unit: 'un' },
  { id: 'out-lapis-pedreiro', category: 'Outros', name: 'Lápis de pedreiro', price: 3.50, unit: 'un' },
  { id: 'out-paraf-agulha-100', category: 'Outros', name: 'Parafuso agulha (100)', price: 15.00, unit: 'un' },
  { id: 'out-paraf-flangeado', category: 'Outros', name: 'Parafuso flangeado', price: 2.50, unit: 'un' },
  { id: 'out-paraf-ag', category: 'Outros', name: 'Parafuso Agulha (1000)', price: 90.00, unit: 'un' },
  { id: 'out-paraf-broc', category: 'Outros', name: 'Parafuso Brocante (1000)', price: 90.00, unit: 'un' },
  { id: 'out-broca', category: 'Outros', name: 'Broca 6 Videa', price: 10.00, unit: 'un' },
  { id: 'out-pu', category: 'Outros', name: 'PU', price: 24.00, unit: 'un' },
  { id: 'out-kit-paraf-bucha-100', category: 'Outros', name: 'Kit Parafuso c/ bucha (100)', price: 27.00, unit: 'un' }
];

// ==========================================================================
// 2. Estado Global da Aplicação
// ==========================================================================
const AppState = {
  catalog: FIXED_CATALOG, // Catálogo 100% fixo no código
  currentOrder: {
    calheiroName: '',
    calheiroCpf: '',
    calheiroPhone: '',
    calheiroCep: '',
    calheiroRua: '',
    calheiroNumero: '',
    calheiroBairro: '',
    calheiroCidade: '',
    clientFinalName: '',
    // Compatibilidade reversa:
    caleiroName: '',
    caleiroCpf: '',
    orderAddress: '',
    clientName: '',
    clientPhone: '',
    items: [], // { id, pieceId, pieceName, category, name, unitPrice, unit, meters, subtotal }
    // Modificadores de Orçamento
    discountType: 'percent', // 'percent' | 'money'
    discountValue: 0,
    hasExtraService: false,
    extraServiceFee: 25.00
  },
  orderHistory: [],
  activeTab: 'calculadora',
  selectedCategoryFilter: 'all',

  init() {
    // O catálogo é sempre o fixo atualizado
    this.catalog = FIXED_CATALOG;

    // Carregar Pedido Rascunho do localStorage se existir
    const storedOrder = localStorage.getItem('ph_calhas_current_order');
    if (storedOrder) {
      try {
        const parsed = JSON.parse(storedOrder);
        this.currentOrder = {
          calheiroName: parsed.calheiroName || parsed.caleiroName || parsed.clientName || '',
          calheiroCpf: parsed.calheiroCpf || parsed.caleiroCpf || '',
          calheiroPhone: parsed.calheiroPhone || parsed.caleiroPhone || parsed.clientPhone || '',
          calheiroCep: parsed.calheiroCep || '',
          calheiroRua: parsed.calheiroRua || '',
          calheiroNumero: parsed.calheiroNumero || '',
          calheiroBairro: parsed.calheiroBairro || '',
          calheiroCidade: parsed.calheiroCidade || '',
          orderAddress: parsed.orderAddress || '',
          clientFinalName: parsed.clientFinalName || '',
          caleiroName: parsed.calheiroName || parsed.caleiroName || parsed.clientName || '',
          caleiroCpf: parsed.calheiroCpf || parsed.caleiroCpf || '',
          clientName: parsed.calheiroName || parsed.caleiroName || parsed.clientName || '',
          clientPhone: parsed.calheiroPhone || parsed.caleiroPhone || parsed.clientPhone || '',
          items: Array.isArray(parsed.items) ? parsed.items : [],
          discountType: parsed.discountType === 'money' ? 'money' : 'percent',
          discountValue: Math.max(0, Number(parsed.discountValue) || 0),
          hasExtraService: Boolean(parsed.hasExtraService),
          extraServiceFee: 25.00
        };
      } catch (e) {
        this.currentOrder = {
          calheiroName: '',
          calheiroCpf: '',
          calheiroPhone: '',
          calheiroCep: '',
          calheiroRua: '',
          calheiroNumero: '',
          calheiroBairro: '',
          calheiroCidade: '',
          clientFinalName: '',
          caleiroName: '',
          caleiroCpf: '',
          orderAddress: '',
          clientName: '',
          clientPhone: '',
          items: [],
          discountType: 'percent',
          discountValue: 0,
          hasExtraService: false,
          extraServiceFee: 25.00
        };
      }
    }

    // Carregar Histórico de Pedidos
    const storedHistory = localStorage.getItem('ph_calhas_order_history');
    if (storedHistory) {
      try {
        this.orderHistory = JSON.parse(storedHistory);
      } catch (e) {
        this.orderHistory = [];
      }
    }
  },

  saveCurrentOrder() {
    localStorage.setItem('ph_calhas_current_order', JSON.stringify(this.currentOrder));
  },

  saveOrderHistory() {
    localStorage.setItem('ph_calhas_order_history', JSON.stringify(this.orderHistory));
  },

  // Helpers de Cálculo
  getOrderSubtotal(order = this.currentOrder) {
    const items = (order && Array.isArray(order.items)) ? order.items : [];
    return items.reduce((acc, item) => acc + (Number(item.subtotal) || 0), 0);
  },

  getDiscountAmount(order = this.currentOrder, subtotal) {
    if (subtotal === undefined) subtotal = this.getOrderSubtotal(order);
    const type = order?.discountType || 'percent';
    const val = Math.max(0, Number(order?.discountValue) || 0);
    if (val <= 0 || subtotal <= 0) return 0;
    if (type === 'percent') {
      return Math.min(subtotal, (subtotal * val) / 100);
    } else {
      return Math.min(subtotal, val);
    }
  },

  getExtraServiceAmount(order = this.currentOrder) {
    if (!order || !order.hasExtraService) return 0;
    return Number(order.extraServiceFee) || 25.00;
  },

  getOrderTotal(order = this.currentOrder) {
    const subtotal = this.getOrderSubtotal(order);
    const discount = this.getDiscountAmount(order, subtotal);
    const extra = this.getExtraServiceAmount(order);
    return Math.max(0, subtotal - discount + extra);
  },

  getOrderCalculations(order = this.currentOrder) {
    const subtotal = this.getOrderSubtotal(order);
    const discountType = order?.discountType || 'percent';
    const discountValue = Math.max(0, Number(order?.discountValue) || 0);
    const discountAmount = this.getDiscountAmount(order, subtotal);
    const hasExtraService = Boolean(order?.hasExtraService);
    const extraServiceFee = hasExtraService ? (Number(order?.extraServiceFee) || 25.00) : 0;
    const total = Math.max(0, subtotal - discountAmount + extraServiceFee);

    const discountLabel = discountType === 'percent'
      ? `${discountValue.toLocaleString('pt-BR', { maximumFractionDigits: 2 })}%`
      : formatMoney(discountValue);

    return {
      subtotal,
      discountType,
      discountValue,
      discountAmount,
      discountLabel,
      hasExtraService,
      extraServiceFee,
      total
    };
  },

  getOrderItemsCount() {
    return this.currentOrder.items.length;
  }
};

// ==========================================================================
// 3. Utilitários de Formatação
// ==========================================================================
function formatMoney(value) {
  const num = Number(value) || 0;
  return num.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function formatMeters(value, unit = 'm') {
  const num = Number(value) || 0;
  if (unit === 'm') {
    return `${num.toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 2 })} m`;
  }
  return `${num.toLocaleString('pt-BR', { minimumFractionDigits: 0, maximumFractionDigits: 2 })} ${unit}`;
}

function formatDateTime(isoString) {
  if (!isoString) return '';
  const date = new Date(isoString);
  return date.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

function getFormattedAddress(order) {
  if (!order) return '';
  const parts = [];
  const cep = (order.calheiroCep || '').trim();
  const rua = (order.calheiroRua || '').trim();
  const num = (order.calheiroNumero || '').trim();
  const bairro = (order.calheiroBairro || '').trim();
  const cidade = (order.calheiroCidade || '').trim();

  if (rua) {
    let ruaPart = rua;
    if (num) ruaPart += `, Nº ${num}`;
    parts.push(ruaPart);
  } else if (num) {
    parts.push(`Nº ${num}`);
  }

  if (bairro) parts.push(`Bairro ${bairro}`);
  if (cidade) parts.push(cidade);
  if (cep) parts.push(`CEP ${cep}`);

  if (parts.length > 0) return parts.join(' - ');
  if (order.orderAddress && order.orderAddress !== 'Não informado') {
    return order.orderAddress.trim();
  }
  return '';
}

// --------------------------------------------------------------------------
// 3.1. Validação Algorítmica e Máscara Inteligente de CPF e CNPJ
// --------------------------------------------------------------------------
function validateCPF(cpf) {
  if (!cpf) return false;
  const clean = String(cpf).replace(/\D/g, '');
  if (clean.length !== 11) return false;
  // Rejeita sequências com todos os dígitos repetidos (ex: 111.111.111-11)
  if (/^(\d)\1{10}$/.test(clean)) return false;

  // Cálculo do primeiro dígito verificador
  let sum = 0;
  for (let i = 0; i < 9; i++) {
    sum += parseInt(clean.charAt(i), 10) * (10 - i);
  }
  let rest = (sum * 10) % 11;
  if (rest === 10 || rest === 11) rest = 0;
  if (rest !== parseInt(clean.charAt(9), 10)) return false;

  // Cálculo do segundo dígito verificador
  sum = 0;
  for (let i = 0; i < 10; i++) {
    sum += parseInt(clean.charAt(i), 10) * (11 - i);
  }
  rest = (sum * 10) % 11;
  if (rest === 10 || rest === 11) rest = 0;
  if (rest !== parseInt(clean.charAt(10), 10)) return false;

  return true;
}

function validateCNPJ(cnpj) {
  if (!cnpj) return false;
  const clean = String(cnpj).replace(/\D/g, '');
  if (clean.length !== 14) return false;
  // Rejeita sequências com todos os dígitos repetidos (ex: 00000000000000)
  if (/^(\d)\1{13}$/.test(clean)) return false;

  // Cálculo do primeiro dígito verificador
  let size = 12;
  let numbers = clean.substring(0, size);
  let digits = clean.substring(size);
  let sum = 0;
  let pos = size - 7; // Começa em 5

  for (let i = size; i >= 1; i--) {
    sum += Number(numbers.charAt(size - i)) * pos--;
    if (pos < 2) pos = 9;
  }

  let result = sum % 11 < 2 ? 0 : 11 - (sum % 11);
  if (result !== Number(digits.charAt(0))) return false;

  // Cálculo do segundo dígito verificador
  size = 13;
  numbers = clean.substring(0, size);
  sum = 0;
  pos = size - 7; // Começa em 6

  for (let i = size; i >= 1; i--) {
    sum += Number(numbers.charAt(size - i)) * pos--;
    if (pos < 2) pos = 9;
  }

  result = sum % 11 < 2 ? 0 : 11 - (sum % 11);
  if (result !== Number(digits.charAt(1))) return false;

  return true;
}

function validateCPFOrCNPJ(value) {
  if (!value) return false;
  const clean = String(value).replace(/\D/g, '');
  if (clean.length === 11) return validateCPF(clean);
  if (clean.length === 14) return validateCNPJ(clean);
  return false;
}

function formatCPFOrCNPJ(value) {
  const digits = String(value || '').replace(/\D/g, '').slice(0, 14);
  if (digits.length <= 11) {
    if (digits.length <= 3) return digits;
    if (digits.length <= 6) return `${digits.slice(0, 3)}.${digits.slice(3)}`;
    if (digits.length <= 9) return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6)}`;
    return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6, 9)}-${digits.slice(9, 11)}`;
  } else {
    // Formatação de CNPJ progressiva (12 a 14 dígitos)
    if (digits.length <= 12) {
      return `${digits.slice(0, 2)}.${digits.slice(2, 5)}.${digits.slice(5, 8)}/${digits.slice(8)}`;
    }
    return `${digits.slice(0, 2)}.${digits.slice(2, 5)}.${digits.slice(5, 8)}/${digits.slice(8, 12)}-${digits.slice(12, 14)}`;
  }
}

// Mantido para compatibilidade reversa
function formatCPF(value) {
  return formatCPFOrCNPJ(value);
}

function handleCpfInput(e) {
  const input = e ? e.target : (document.getElementById('summary-calheiro-cpf') || document.getElementById('summary-caleiro-cpf'));
  if (!input) return;

  const rawValue = input.value;
  const formatted = formatCPFOrCNPJ(rawValue);
  input.value = formatted;

  const digits = formatted.replace(/\D/g, '');
  const feedback = document.getElementById('cpf-validation-feedback');

  if (digits.length === 0) {
    input.classList.remove('is-valid', 'is-invalid');
    if (feedback) {
      feedback.textContent = '';
      feedback.className = 'cpf-feedback';
    }
  } else if (digits.length <= 11) {
    if (digits.length === 11) {
      if (validateCPF(digits)) {
        input.classList.remove('is-invalid');
        input.classList.add('is-valid');
        if (feedback) {
          feedback.textContent = '✓ CPF Válido';
          feedback.className = 'cpf-feedback valid';
        }
      } else {
        input.classList.remove('is-valid');
        input.classList.add('is-invalid');
        if (feedback) {
          feedback.textContent = '✗ CPF Inválido (dígitos verificadores incorretos)';
          feedback.className = 'cpf-feedback invalid';
        }
      }
    } else {
      input.classList.remove('is-valid', 'is-invalid');
      if (feedback) {
        feedback.textContent = `${digits.length}/11 dígitos (CPF)`;
        feedback.className = 'cpf-feedback info';
      }
    }
  } else {
    // 12 a 14 dígitos (CNPJ)
    if (digits.length === 14) {
      if (validateCNPJ(digits)) {
        input.classList.remove('is-invalid');
        input.classList.add('is-valid');
        if (feedback) {
          feedback.textContent = '✓ CNPJ Válido';
          feedback.className = 'cpf-feedback valid';
        }
      } else {
        input.classList.remove('is-valid');
        input.classList.add('is-invalid');
        if (feedback) {
          feedback.textContent = '✗ CNPJ Inválido (dígitos verificadores incorretos)';
          feedback.className = 'cpf-feedback invalid';
        }
      }
    } else {
      input.classList.remove('is-valid', 'is-invalid');
      if (feedback) {
        feedback.textContent = `${digits.length}/14 dígitos (CNPJ)`;
        feedback.className = 'cpf-feedback info';
      }
    }
  }

  updateOrderClientInfo();
}

// --------------------------------------------------------------------------
// 3.2. Formatação de CEP e Consulta Automática ViaCEP
// --------------------------------------------------------------------------
function formatCEP(value) {
  const digits = String(value || '').replace(/\D/g, '').slice(0, 8);
  if (digits.length <= 5) return digits;
  return `${digits.slice(0, 5)}-${digits.slice(5)}`;
}

let lastQueriedCep = '';

async function handleCepInput(e) {
  const input = e ? e.target : document.getElementById('summary-calheiro-cep');
  if (!input) return;

  const rawValue = input.value;
  const formatted = formatCEP(rawValue);
  input.value = formatted;

  const digits = formatted.replace(/\D/g, '');
  const feedback = document.getElementById('cep-validation-feedback');

  if (digits.length === 0) {
    lastQueriedCep = '';
    input.classList.remove('is-valid', 'is-invalid');
    if (feedback) {
      feedback.textContent = '';
      feedback.className = 'cep-feedback';
    }
    updateOrderClientInfo();
    return;
  }

  if (digits.length < 8) {
    lastQueriedCep = '';
    input.classList.remove('is-valid', 'is-invalid');
    if (feedback) {
      feedback.textContent = `${digits.length}/8 dígitos`;
      feedback.className = 'cep-feedback info';
    }
    updateOrderClientInfo();
    return;
  }

  // Quando completar 8 dígitos, consultar a API ViaCEP
  if (digits.length === 8 && digits !== lastQueriedCep) {
    lastQueriedCep = digits;
    await fetchAddressByCep(digits, input, feedback);
  }
}

async function fetchAddressByCep(cleanCep, inputEl, feedbackEl) {
  const input = inputEl || document.getElementById('summary-calheiro-cep');
  const feedback = feedbackEl || document.getElementById('cep-validation-feedback');

  if (feedback) {
    feedback.textContent = 'Buscando endereço no ViaCEP...';
    feedback.className = 'cep-feedback loading';
  }

  try {
    const response = await fetch(`https://viacep.com.br/ws/${cleanCep}/json/`);
    if (!response.ok) throw new Error('Falha na resposta do serviço de CEP');

    const data = await response.json();

    if (data.erro) {
      if (input) {
        input.classList.remove('is-valid');
        input.classList.add('is-invalid');
      }
      if (feedback) {
        feedback.textContent = '✗ CEP não localizado na base dos Correios';
        feedback.className = 'cep-feedback invalid';
      }
      return;
    }

    // Preenchimento automático dos campos de endereço
    const ruaInput = document.getElementById('summary-calheiro-rua');
    const bairroInput = document.getElementById('summary-calheiro-bairro');
    const cidadeInput = document.getElementById('summary-calheiro-cidade');
    const numInput = document.getElementById('summary-calheiro-numero');

    if (ruaInput && data.logradouro) {
      ruaInput.value = data.logradouro;
      ruaInput.classList.remove('is-invalid');
    }
    if (bairroInput && data.bairro) {
      bairroInput.value = data.bairro;
      bairroInput.classList.remove('is-invalid');
    }
    if (cidadeInput) {
      const cidadeUf = data.localidade ? `${data.localidade} - ${data.uf}` : '';
      if (cidadeUf) {
        cidadeInput.value = cidadeUf;
        cidadeInput.classList.remove('is-invalid');
      }
    }

    if (input) {
      input.classList.remove('is-invalid');
      input.classList.add('is-valid');
    }
    if (feedback) {
      feedback.textContent = '✓ Endereço preenchido automaticamente';
      feedback.className = 'cep-feedback valid';
    }

    // Atualiza o estado da aplicação
    updateOrderClientInfo();

    // Mover o foco automaticamente para o campo Número
    if (numInput) {
      numInput.focus();
      numInput.select();
    }
  } catch (err) {
    console.warn('Erro ao consultar ViaCEP:', err);
    if (feedback) {
      feedback.textContent = 'Consulta indisponível no momento (preencha manualmente)';
      feedback.className = 'cep-feedback info';
    }
  }
}

function showToast(message, type = 'normal') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      ${type === 'success'
      ? '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline>'
      : type === 'danger'
        ? '<circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line>'
        : '<circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line>'
    }
    </svg>
    <span>${message}</span>
  `;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 2800);
}

// ==========================================================================
// 4. Navegação SPA (Abas)
// ==========================================================================
function switchTab(tabId) {
  AppState.activeTab = tabId;

  // Atualizar botões de abas
  document.querySelectorAll('.tab-btn').forEach(btn => {
    const isTarget = btn.getAttribute('data-tab') === tabId;
    btn.classList.toggle('active', isTarget);
  });

  // Atualizar painéis
  document.querySelectorAll('.tab-pane').forEach(pane => {
    const isTarget = pane.id === `tab-${tabId}`;
    pane.classList.toggle('active', isTarget);
  });

  // Renderizar a tela específica quando acessada
  if (tabId === 'catalogo') renderCatalog();
  if (tabId === 'calculadora') initCalculator();
  if (tabId === 'resumo') renderOrderSummary();
  if (tabId === 'historico') renderOrderHistory();

  updateLiveFooter();

  // Scroll ao topo suavemente
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ==========================================================================
// 5. Atualização do Rodapé Fixo e Badges
// ==========================================================================
function updateLiveFooter() {
  const footer = document.getElementById('live-footer-panel');
  const countBadge = document.getElementById('footer-items-count');
  const amountEl = document.getElementById('footer-total-amount');
  const cartBadge = document.getElementById('badge-cart-count');

  const total = AppState.getOrderTotal();
  const count = AppState.getOrderItemsCount();

  // Atualizar Badge da Aba Resumo
  if (cartBadge) {
    cartBadge.textContent = count > 0 ? count : '';
    cartBadge.setAttribute('data-count', count);
  }

  // Rodapé visível sempre que houver itens e não estiver na aba de Resumo
  if (footer && countBadge && amountEl) {
    countBadge.textContent = `${count} ${count === 1 ? 'item' : 'itens'}`;
    amountEl.textContent = formatMoney(total);

    if (count > 0 && AppState.activeTab !== 'resumo') {
      footer.classList.add('visible');
    } else {
      footer.classList.remove('visible');
    }
  }
}

// ==========================================================================
// 6. Aba 1: Catálogo de Peças (Tabela Fixa Agrupada por Categoria)
// ==========================================================================
function renderCatalog(filterText = '') {
  const container = document.getElementById('catalog-grid');
  if (!container) return;

  const search = filterText.toLowerCase().trim();

  // Agrupar itens por categoria
  const categoriesMap = {};
  AppState.catalog.forEach(item => {
    const matches = !search ||
      item.name.toLowerCase().includes(search) ||
      item.category.toLowerCase().includes(search);

    if (matches) {
      if (!categoriesMap[item.category]) {
        categoriesMap[item.category] = [];
      }
      categoriesMap[item.category].push(item);
    }
  });

  const categories = Object.keys(categoriesMap);

  if (categories.length === 0) {
    container.innerHTML = `
      <div class="empty-state" style="grid-column: 1 / -1;">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="10"></circle>
          <line x1="12" y1="8" x2="12" y2="12"></line>
          <line x1="12" y1="16" x2="12.01" y2="16"></line>
        </svg>
        <h3>Nenhum item encontrado</h3>
        <p>Tente buscar por corte (ex: Corte 33), chapa ou categoria.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = categories.map(catName => {
    const items = categoriesMap[catName];
    return `
      <div class="category-block" style="grid-column: 1 / -1;">
        <div class="category-block-title">
          <span>${escapeHtml(catName)}</span>
          <span class="category-block-count">${items.length} ${items.length === 1 ? 'item' : 'itens'}</span>
        </div>

        <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 12px;">
          ${items.map(item => `
            <div class="catalog-item-card" style="padding: 14px;">
              <div>
                <div class="item-header-info">
                  <span class="item-badge-type">${item.category.split(':')[0]}</span>
                </div>
                <h4 class="item-name">${escapeHtml(item.name)}</h4>
                <div class="item-price-row">
                  <span class="price-label">Valor:</span>
                  <span class="price-val">${formatMoney(item.price)} <span class="unit">/${item.unit || 'm'}</span></span>
                </div>
              </div>
              <button class="btn btn-outline btn-sm" onclick="selectPieceFromCatalog('${item.id}')" style="width: 100%; margin-top: 8px;">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="4" y="2" width="16" height="20" rx="2"></rect>
                  <line x1="8" y1="6" x2="16" y2="6"></line>
                </svg>
                Orçar esta peça
              </button>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }).join('');
}

// Atalho rápido: clicar em "Orçar esta peça" no catálogo já a seleciona na calculadora
function selectPieceFromCatalog(pieceId) {
  switchTab('calculadora');

  // Encontrar peça
  const piece = AppState.catalog.find(p => p.id === pieceId);
  if (piece) {
    // Selecionar categoria correspondente
    setCategoryFilter(piece.category);
    const select = document.getElementById('calc-piece-select');
    if (select) {
      select.value = piece.id;
      onCalculatorPieceChange();
    }
  }

  const metersInput = document.getElementById('calc-meters-input');
  if (metersInput) {
    metersInput.focus();
    metersInput.select();
  }
}

// ==========================================================================
// 7. Aba 2: Calculadora / Orçamento (com optgroup e Filtro Rápido)
// ==========================================================================
let currentCalcPiece = null;

function initCalculator() {
  populateCalculatorSelect(AppState.selectedCategoryFilter);
  calculateItemSubtotal();
}

function setCategoryFilter(category) {
  AppState.selectedCategoryFilter = category;

  // Atualizar botões de categoria
  document.querySelectorAll('.cat-pill-btn').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-cat') === category);
  });

  populateCalculatorSelect(category);
}

function populateCalculatorSelect(categoryFilter = 'all') {
  const select = document.getElementById('calc-piece-select');
  if (!select) return;

  const previousSelectedId = select.value;
  select.innerHTML = '<option value="">-- Selecione a peça / corte --</option>';

  // Filtrar itens pela categoria selecionada
  const filteredCatalog = categoryFilter === 'all'
    ? AppState.catalog
    : AppState.catalog.filter(p => p.category === categoryFilter);

  // Agrupar por categoria para criar os <optgroup>
  const categoriesMap = {};
  filteredCatalog.forEach(piece => {
    if (!categoriesMap[piece.category]) {
      categoriesMap[piece.category] = [];
    }
    categoriesMap[piece.category].push(piece);
  });

  // Criar <optgroup> para cada categoria
  Object.keys(categoriesMap).forEach(catName => {
    const group = document.createElement('optgroup');
    group.label = catName;

    categoriesMap[catName].forEach(piece => {
      const opt = document.createElement('option');
      opt.value = piece.id;
      opt.textContent = `${piece.name} — ${formatMoney(piece.price)} / ${piece.unit || 'm'}`;
      group.appendChild(opt);
    });

    select.appendChild(group);
  });

  // Restaurar seleção prévia se ainda existir no filtro
  if (previousSelectedId && filteredCatalog.some(p => p.id === previousSelectedId)) {
    select.value = previousSelectedId;
  } else if (filteredCatalog.length > 0) {
    select.value = filteredCatalog[0].id;
  }

  onCalculatorPieceChange();
}

function onCalculatorPieceChange() {
  const select = document.getElementById('calc-piece-select');
  const selectedId = select ? select.value : null;

  currentCalcPiece = AppState.catalog.find(p => p.id === selectedId) || null;

  const catDisplay = document.getElementById('preview-calc-category');
  const nameDisplay = document.getElementById('preview-calc-name');
  const priceDisplay = document.getElementById('preview-calc-price');

  if (currentCalcPiece) {
    if (catDisplay) catDisplay.textContent = currentCalcPiece.category;
    if (nameDisplay) nameDisplay.textContent = currentCalcPiece.name;
    if (priceDisplay) priceDisplay.textContent = `${formatMoney(currentCalcPiece.price)} / ${currentCalcPiece.unit || 'm'}`;
  } else {
    if (catDisplay) catDisplay.textContent = 'Peça Selecionada';
    if (nameDisplay) nameDisplay.textContent = 'Nenhuma peça selecionada';
    if (priceDisplay) priceDisplay.textContent = 'R$ 0,00';
  }

  calculateItemSubtotal();
}

function adjustMeters(delta) {
  const input = document.getElementById('calc-meters-input');
  if (!input) return;

  let val = parseFloat(input.value) || 0;
  val = Math.max(0.5, Math.round((val + delta) * 10) / 10);
  input.value = val;
  calculateItemSubtotal();
}

function setQuickMeters(meters) {
  const input = document.getElementById('calc-meters-input');
  if (!input) return;

  let current = parseFloat(input.value) || 0;
  input.value = (Math.round((current + meters) * 10) / 10);
  calculateItemSubtotal();
}

function calculateItemSubtotal() {
  const input = document.getElementById('calc-meters-input');
  const formulaEl = document.getElementById('calc-formula-display');
  const subtotalEl = document.getElementById('calc-subtotal-display');

  const meters = input ? (parseFloat(input.value) || 0) : 0;
  const price = currentCalcPiece ? currentCalcPiece.price : 0;
  const unit = currentCalcPiece ? (currentCalcPiece.unit || 'm') : 'm';
  const subtotal = meters * price;

  if (formulaEl) {
    if (currentCalcPiece && meters > 0) {
      formulaEl.textContent = `${formatMeters(meters, unit)} × ${formatMoney(price)}`;
    } else {
      formulaEl.textContent = 'Insira a metragem / quantidade';
    }
  }

  if (subtotalEl) {
    subtotalEl.textContent = formatMoney(subtotal);
  }

  return { meters, price, unit, subtotal };
}

function addItemToOrder() {
  if (!currentCalcPiece) {
    showToast('Selecione uma peça antes de adicionar ao pedido.', 'danger');
    return;
  }

  const { meters, price, unit, subtotal } = calculateItemSubtotal();

  if (meters <= 0) {
    showToast('Informe uma quantidade/metragem maior que 0.', 'danger');
    const input = document.getElementById('calc-meters-input');
    if (input) input.focus();
    return;
  }

  // Nome formatado com Categoria e Peça para fácil identificação
  const fullPieceName = `${currentCalcPiece.category} - ${currentCalcPiece.name}`;

  const newItem = {
    id: 'item-' + Date.now() + '-' + Math.random().toString(36).substr(2, 4),
    pieceId: currentCalcPiece.id,
    pieceName: fullPieceName,
    category: currentCalcPiece.category,
    name: currentCalcPiece.name,
    unitPrice: price,
    unit: unit,
    meters: meters,
    subtotal: subtotal
  };

  AppState.currentOrder.items.push(newItem);
  AppState.saveCurrentOrder();

  showToast(`Adicionado: ${currentCalcPiece.name} (${formatMeters(meters, unit)})`, 'success');
  updateLiveFooter();

  // Resetar metragem para facilitar a próxima inserção
  const input = document.getElementById('calc-meters-input');
  if (input) {
    input.value = '1';
    calculateItemSubtotal();
  }
}

// ==========================================================================
// 8.0. Controles e Gatilhos de Modificadores (Desconto e Serviço Extra)
// ==========================================================================
function setDiscountType(type) {
  AppState.currentOrder.discountType = type === 'money' ? 'money' : 'percent';
  AppState.saveCurrentOrder();

  const btnPercent = document.getElementById('btn-discount-percent');
  const btnMoney = document.getElementById('btn-discount-money');
  const prefix = document.getElementById('discount-symbol-prefix');
  const input = document.getElementById('order-discount-value');

  if (btnPercent) btnPercent.classList.toggle('active', AppState.currentOrder.discountType === 'percent');
  if (btnMoney) btnMoney.classList.toggle('active', AppState.currentOrder.discountType === 'money');
  if (prefix) prefix.textContent = AppState.currentOrder.discountType === 'money' ? 'R$' : '%';

  if (input) {
    if (AppState.currentOrder.discountType === 'percent') {
      input.placeholder = '0';
      input.max = '100';
    } else {
      input.placeholder = '0,00';
      input.removeAttribute('max');
    }
  }

  updateOrderTotals();
}

function handleDiscountInput(e) {
  const inputEl = e?.target || document.getElementById('order-discount-value');
  const rawVal = inputEl ? parseFloat(inputEl.value) : 0;
  AppState.currentOrder.discountValue = Math.max(0, isNaN(rawVal) ? 0 : rawVal);
  AppState.saveCurrentOrder();
  updateOrderTotals();
}

function toggleExtraService(checked) {
  AppState.currentOrder.hasExtraService = Boolean(checked);
  AppState.currentOrder.extraServiceFee = 25.00;
  AppState.saveCurrentOrder();
  updateOrderTotals();
}

function updateOrderTotals() {
  const calc = AppState.getOrderCalculations(AppState.currentOrder);

  // 1. Atualizar preview interativo do desconto
  const discountPreview = document.getElementById('discount-calc-preview');
  if (discountPreview) {
    if (calc.discountAmount > 0) {
      discountPreview.textContent = `Desconto de ${calc.discountLabel} = - ${formatMoney(calc.discountAmount)}`;
      discountPreview.className = 'modifier-feedback active-discount';
    } else {
      discountPreview.textContent = 'Sem desconto aplicado';
      discountPreview.className = 'modifier-feedback';
    }
  }

  // 2. Atualizar preview interativo do serviço adicional
  const servicePreview = document.getElementById('service-calc-preview');
  if (servicePreview) {
    if (calc.hasExtraService) {
      servicePreview.textContent = `✓ Fechar tampa da calha (+ ${formatMoney(calc.extraServiceFee)})`;
      servicePreview.className = 'modifier-feedback active-service';
    } else {
      servicePreview.textContent = 'Serviço não selecionado';
      servicePreview.className = 'modifier-feedback';
    }
  }

  // 3. Atualizar card de valor total no Resumo
  const totalAmountEl = document.getElementById('summary-grand-total');
  if (totalAmountEl) {
    totalAmountEl.textContent = formatMoney(calc.total);
  }

  // 4. Detalhamento matemático explicativo
  const breakdownEl = document.getElementById('summary-total-breakdown');
  if (breakdownEl) {
    const parts = [`Peças: ${formatMoney(calc.subtotal)}`];
    if (calc.discountAmount > 0) {
      parts.push(`Desconto (${calc.discountLabel}): - ${formatMoney(calc.discountAmount)}`);
    }
    if (calc.hasExtraService) {
      parts.push(`Tampa calha: + ${formatMoney(calc.extraServiceFee)}`);
    }
    if (parts.length > 1) {
      breakdownEl.textContent = parts.join(' | ');
    } else {
      breakdownEl.textContent = 'Soma de todas as peças e metragens calculadas';
    }
  }

  // 5. Atualizar rodapé flutuante e badge
  updateLiveFooter();
}

// ==========================================================================
// 8. Aba 3: Resumo do Pedido
// ==========================================================================
function renderOrderSummary() {
  const nameInput = document.getElementById('summary-calheiro-name') || document.getElementById('summary-caleiro-name');
  const cpfInput = document.getElementById('summary-calheiro-cpf') || document.getElementById('summary-caleiro-cpf');
  const phoneInput = document.getElementById('summary-calheiro-phone') || document.getElementById('summary-caleiro-phone');
  const cepInput = document.getElementById('summary-calheiro-cep');
  const ruaInput = document.getElementById('summary-calheiro-rua');
  const numInput = document.getElementById('summary-calheiro-numero');
  const bairroInput = document.getElementById('summary-calheiro-bairro');
  const cidadeInput = document.getElementById('summary-calheiro-cidade');
  const clientFinalInput = document.getElementById('summary-client-final-name');

  const listContainer = document.getElementById('order-items-list');
  const emptyState = document.getElementById('summary-empty-state');
  const totalCountEl = document.getElementById('summary-items-count-badge');

  // Preencher dados do calheiro/pedido
  if (nameInput) {
    nameInput.value = AppState.currentOrder.calheiroName || AppState.currentOrder.caleiroName || AppState.currentOrder.clientName || '';
  }
  if (cpfInput) {
    cpfInput.value = formatCPF(AppState.currentOrder.calheiroCpf || AppState.currentOrder.caleiroCpf || '');
    if (cpfInput.value) {
      handleCpfInput({ target: cpfInput });
    }
  }
  if (phoneInput) {
    phoneInput.value = AppState.currentOrder.calheiroPhone || AppState.currentOrder.caleiroPhone || AppState.currentOrder.clientPhone || '';
  }
  if (cepInput) {
    cepInput.value = formatCEP(AppState.currentOrder.calheiroCep || '');
    if (cepInput.value.replace(/\D/g, '').length === 8) {
      cepInput.classList.add('is-valid');
    }
  }
  if (ruaInput) ruaInput.value = AppState.currentOrder.calheiroRua || '';
  if (numInput) numInput.value = AppState.currentOrder.calheiroNumero || '';
  if (bairroInput) bairroInput.value = AppState.currentOrder.calheiroBairro || '';
  if (cidadeInput) cidadeInput.value = AppState.currentOrder.calheiroCidade || '';
  if (clientFinalInput) clientFinalInput.value = AppState.currentOrder.clientFinalName || '';

  // Preencher controles de modificadores
  const discountInput = document.getElementById('order-discount-value');
  const serviceCheckbox = document.getElementById('order-extra-service');
  const btnPercent = document.getElementById('btn-discount-percent');
  const btnMoney = document.getElementById('btn-discount-money');
  const prefix = document.getElementById('discount-symbol-prefix');

  const currentType = AppState.currentOrder.discountType || 'percent';
  if (btnPercent) btnPercent.classList.toggle('active', currentType === 'percent');
  if (btnMoney) btnMoney.classList.toggle('active', currentType === 'money');
  if (prefix) prefix.textContent = currentType === 'money' ? 'R$' : '%';

  if (discountInput) {
    discountInput.value = (AppState.currentOrder.discountValue > 0) ? AppState.currentOrder.discountValue : '';
    if (currentType === 'percent') {
      discountInput.placeholder = '0';
      discountInput.max = '100';
    } else {
      discountInput.placeholder = '0,00';
      discountInput.removeAttribute('max');
    }
  }
  if (serviceCheckbox) {
    serviceCheckbox.checked = Boolean(AppState.currentOrder.hasExtraService);
  }

  const items = AppState.currentOrder.items;
  if (totalCountEl) totalCountEl.textContent = `${items.length} ${items.length === 1 ? 'item' : 'itens'}`;

  // Atualiza totais e breakdown em tempo real
  updateOrderTotals();

  if (!items || items.length === 0) {
    if (listContainer) listContainer.innerHTML = '';
    if (emptyState) emptyState.style.display = 'block';
    return;
  }

  if (emptyState) emptyState.style.display = 'none';

  if (listContainer) {
    listContainer.innerHTML = items.map((item, index) => `
      <div class="order-item-row">
        <div class="item-desc-col">
          <div class="item-desc-name">${escapeHtml(item.pieceName)}</div>
          <div class="item-desc-meta">
            ${formatMeters(item.meters, item.unit || 'm')} × ${formatMoney(item.unitPrice)}
          </div>
        </div>
        <div class="item-math-col">
          <div class="item-math-subtotal">${formatMoney(item.subtotal)}</div>
        </div>
        <button class="item-delete-btn" onclick="removeOrderItem(${index})" title="Remover item">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="3 6 5 6 21 6"></polyline>
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
          </svg>
        </button>
      </div>
    `).join('');
  }
}

function updateOrderClientInfo() {
  const nameInput = document.getElementById('summary-calheiro-name') || document.getElementById('summary-caleiro-name');
  const cpfInput = document.getElementById('summary-calheiro-cpf') || document.getElementById('summary-caleiro-cpf');
  const phoneInput = document.getElementById('summary-calheiro-phone') || document.getElementById('summary-caleiro-phone');
  const cepInput = document.getElementById('summary-calheiro-cep');
  const ruaInput = document.getElementById('summary-calheiro-rua');
  const numInput = document.getElementById('summary-calheiro-numero');
  const bairroInput = document.getElementById('summary-calheiro-bairro');
  const cidadeInput = document.getElementById('summary-calheiro-cidade');
  const clientFinalInput = document.getElementById('summary-client-final-name');

  if (nameInput) {
    AppState.currentOrder.calheiroName = nameInput.value;
    AppState.currentOrder.caleiroName = nameInput.value;
    AppState.currentOrder.clientName = nameInput.value;
    if (nameInput.value.trim()) nameInput.classList.remove('is-invalid');
  }
  if (cpfInput) {
    AppState.currentOrder.calheiroCpf = cpfInput.value;
    AppState.currentOrder.caleiroCpf = cpfInput.value;
  }
  if (phoneInput) {
    AppState.currentOrder.calheiroPhone = phoneInput.value;
    AppState.currentOrder.caleiroPhone = phoneInput.value;
    AppState.currentOrder.clientPhone = phoneInput.value;
  }
  if (cepInput) {
    AppState.currentOrder.calheiroCep = cepInput.value;
    if (cepInput.value.replace(/\D/g, '').length === 8) {
      cepInput.classList.remove('is-invalid');
    }
  }
  if (ruaInput) {
    AppState.currentOrder.calheiroRua = ruaInput.value;
    if (ruaInput.value.trim()) ruaInput.classList.remove('is-invalid');
  }
  if (numInput) {
    AppState.currentOrder.calheiroNumero = numInput.value;
    if (numInput.value.trim()) numInput.classList.remove('is-invalid');
  }
  if (bairroInput) {
    AppState.currentOrder.calheiroBairro = bairroInput.value;
    if (bairroInput.value.trim()) bairroInput.classList.remove('is-invalid');
  }
  if (cidadeInput) {
    AppState.currentOrder.calheiroCidade = cidadeInput.value;
    if (cidadeInput.value.trim()) cidadeInput.classList.remove('is-invalid');
  }
  if (clientFinalInput) {
    AppState.currentOrder.clientFinalName = clientFinalInput.value;
  }

  AppState.currentOrder.orderAddress = getFormattedAddress(AppState.currentOrder);
  AppState.saveCurrentOrder();
}

function removeOrderItem(index) {
  if (index >= 0 && index < AppState.currentOrder.items.length) {
    AppState.currentOrder.items.splice(index, 1);
    AppState.saveCurrentOrder();
    renderOrderSummary();
    updateLiveFooter();
    showToast('Item removido do pedido.', 'normal');
  }
}

function clearCurrentOrder() {
  if (AppState.currentOrder.items.length === 0 && !AppState.currentOrder.calheiroName && !AppState.currentOrder.caleiroName && !AppState.currentOrder.clientName) return;

  if (confirm('Deseja realmente limpar todos os itens e campos deste orçamento atual?')) {
    AppState.currentOrder = {
      calheiroName: '',
      calheiroCpf: '',
      calheiroPhone: '',
      calheiroCep: '',
      calheiroRua: '',
      calheiroNumero: '',
      calheiroBairro: '',
      calheiroCidade: '',
      clientFinalName: '',
      caleiroName: '',
      caleiroCpf: '',
      orderAddress: '',
      clientName: '',
      clientPhone: '',
      items: [],
      discountType: 'percent',
      discountValue: 0,
      hasExtraService: false,
      extraServiceFee: 25.00
    };
    AppState.saveCurrentOrder();

    // Resetar campos de modificadores no DOM
    const discountInput = document.getElementById('order-discount-value');
    if (discountInput) discountInput.value = '';
    const serviceCheckbox = document.getElementById('order-extra-service');
    if (serviceCheckbox) serviceCheckbox.checked = false;

    renderOrderSummary();
    updateLiveFooter();

    // Limpar estados visuais de erro/validação
    const inputIds = [
      'summary-calheiro-name',
      'summary-calheiro-cpf',
      'summary-calheiro-phone',
      'summary-calheiro-cep',
      'summary-calheiro-rua',
      'summary-calheiro-numero',
      'summary-calheiro-bairro',
      'summary-calheiro-cidade'
    ];
    inputIds.forEach(id => {
      const el = document.getElementById(id);
      if (el) el.classList.remove('is-invalid', 'is-valid');
    });

    const cpfFeedback = document.getElementById('cpf-validation-feedback');
    if (cpfFeedback) {
      cpfFeedback.textContent = '';
      cpfFeedback.className = 'cpf-feedback';
    }

    const cepFeedback = document.getElementById('cep-validation-feedback');
    if (cepFeedback) {
      cepFeedback.textContent = '';
      cepFeedback.className = 'cep-feedback';
    }

    showToast('Orçamento limpo.', 'normal');
  }
}

function finalizeOrder() {
  const nameInput = document.getElementById('summary-calheiro-name') || document.getElementById('summary-caleiro-name');
  const cpfInput = document.getElementById('summary-calheiro-cpf') || document.getElementById('summary-caleiro-cpf');
  const phoneInput = document.getElementById('summary-calheiro-phone') || document.getElementById('summary-caleiro-phone');
  const cepInput = document.getElementById('summary-calheiro-cep');
  const ruaInput = document.getElementById('summary-calheiro-rua');
  const numInput = document.getElementById('summary-calheiro-numero');
  const bairroInput = document.getElementById('summary-calheiro-bairro');
  const cidadeInput = document.getElementById('summary-calheiro-cidade');

  const calheiroName = nameInput ? nameInput.value.trim() : '';
  const calheiroCpf = cpfInput ? cpfInput.value.trim() : '';
  const calheiroPhone = phoneInput ? phoneInput.value.trim() : '';
  const calheiroCep = cepInput ? cepInput.value.trim() : '';
  const calheiroRua = ruaInput ? ruaInput.value.trim() : '';
  const calheiroNumero = numInput ? numInput.value.trim() : '';
  const calheiroBairro = bairroInput ? bairroInput.value.trim() : '';
  const calheiroCidade = cidadeInput ? cidadeInput.value.trim() : '';

  if (!calheiroName) {
    showToast('Por favor, informe o Nome do Calheiro para finalizar o pedido.', 'danger');
    if (nameInput) { nameInput.classList.add('is-invalid'); nameInput.focus(); }
    return;
  }

  const digits = calheiroCpf.replace(/\D/g, '');

  if (!calheiroCpf) {
    showToast('Por favor, informe o CPF ou CNPJ do Calheiro.', 'danger');
    if (cpfInput) { cpfInput.classList.add('is-invalid'); cpfInput.focus(); }
    return;
  }

  if (!validateCPFOrCNPJ(digits)) {
    const errorMsg = digits.length > 11
      ? 'CNPJ inválido! Corrija os dígitos verificadores antes de finalizar.'
      : 'CPF inválido! Corrija os dígitos verificadores antes de finalizar.';
    showToast(errorMsg, 'danger');
    if (cpfInput) { cpfInput.classList.add('is-invalid'); cpfInput.focus(); }
    return;
  }

  const cepDigits = calheiroCep.replace(/\D/g, '');
  if (!calheiroCep || cepDigits.length !== 8) {
    showToast('Por favor, informe o CEP do Calheiro (8 dígitos).', 'danger');
    if (cepInput) { cepInput.classList.add('is-invalid'); cepInput.focus(); }
    return;
  }

  if (!calheiroRua) {
    showToast('Por favor, informe a Rua / Logradouro do Calheiro.', 'danger');
    if (ruaInput) { ruaInput.classList.add('is-invalid'); ruaInput.focus(); }
    return;
  }

  if (!calheiroNumero) {
    showToast('Por favor, informe o Número do endereço do Calheiro.', 'danger');
    if (numInput) { numInput.classList.add('is-invalid'); numInput.focus(); }
    return;
  }

  if (!calheiroBairro) {
    showToast('Por favor, informe o Bairro do Calheiro.', 'danger');
    if (bairroInput) { bairroInput.classList.add('is-invalid'); bairroInput.focus(); }
    return;
  }

  if (!calheiroCidade) {
    showToast('Por favor, informe a Cidade do Calheiro.', 'danger');
    if (cidadeInput) { cidadeInput.classList.add('is-invalid'); cidadeInput.focus(); }
    return;
  }

  if (AppState.currentOrder.items.length === 0) {
    showToast('Adicione pelo menos uma peça ao pedido na Calculadora.', 'danger');
    return;
  }

  updateOrderClientInfo();

  const formattedAddress = getFormattedAddress(AppState.currentOrder);
  const calc = AppState.getOrderCalculations(AppState.currentOrder);

  const finishedOrder = {
    id: 'PED-' + Date.now().toString().slice(-6),
    calheiroName: calheiroName,
    calheiroCpf: calheiroCpf,
    calheiroPhone: calheiroPhone,
    calheiroCep: calheiroCep,
    calheiroRua: calheiroRua,
    calheiroNumero: calheiroNumero,
    calheiroBairro: calheiroBairro,
    calheiroCidade: calheiroCidade,
    orderAddress: formattedAddress,
    clientFinalName: AppState.currentOrder.clientFinalName || '',
    // Compatibilidade reversa
    caleiroName: calheiroName,
    caleiroCpf: calheiroCpf,
    clientName: calheiroName,
    clientPhone: calheiroPhone,
    items: [...AppState.currentOrder.items],
    // Detalhamento e modificadores salvos
    subtotal: calc.subtotal,
    discountType: calc.discountType,
    discountValue: calc.discountValue,
    discountAmount: calc.discountAmount,
    discountLabel: calc.discountLabel,
    hasExtraService: calc.hasExtraService,
    extraServiceFee: calc.extraServiceFee,
    total: calc.total,
    date: new Date().toISOString()
  };

  // Salvar no Histórico (mais recentes primeiro)
  AppState.orderHistory.unshift(finishedOrder);
  AppState.saveOrderHistory();

  // Limpar pedido atual
  AppState.currentOrder = {
    calheiroName: '',
    calheiroCpf: '',
    calheiroPhone: '',
    calheiroCep: '',
    calheiroRua: '',
    calheiroNumero: '',
    calheiroBairro: '',
    calheiroCidade: '',
    clientFinalName: '',
    caleiroName: '',
    caleiroCpf: '',
    orderAddress: '',
    clientName: '',
    clientPhone: '',
    items: [],
    discountType: 'percent',
    discountValue: 0,
    hasExtraService: false,
    extraServiceFee: 25.00
  };
  AppState.saveCurrentOrder();

  // Resetar campos de modificadores no DOM
  const discountInput = document.getElementById('order-discount-value');
  if (discountInput) discountInput.value = '';
  const serviceCheckbox = document.getElementById('order-extra-service');
  if (serviceCheckbox) serviceCheckbox.checked = false;

  showToast(`Pedido de ${calheiroName} finalizado e salvo com sucesso!`, 'success');

  // Redirecionar para o histórico para ver o pedido salvo
  switchTab('historico');
}

// Exportar Orçamento para WhatsApp
function shareQuoteWhatsApp(order = null) {
  const target = order || {
    calheiroName: document.getElementById('summary-calheiro-name')?.value.trim() || document.getElementById('summary-caleiro-name')?.value.trim() || AppState.currentOrder.calheiroName || '',
    calheiroCpf: document.getElementById('summary-calheiro-cpf')?.value.trim() || document.getElementById('summary-caleiro-cpf')?.value.trim() || AppState.currentOrder.calheiroCpf || '',
    calheiroPhone: document.getElementById('summary-calheiro-phone')?.value.trim() || document.getElementById('summary-caleiro-phone')?.value.trim() || AppState.currentOrder.calheiroPhone || '',
    calheiroCep: document.getElementById('summary-calheiro-cep')?.value.trim() || AppState.currentOrder.calheiroCep || '',
    calheiroRua: document.getElementById('summary-calheiro-rua')?.value.trim() || AppState.currentOrder.calheiroRua || '',
    calheiroNumero: document.getElementById('summary-calheiro-numero')?.value.trim() || AppState.currentOrder.calheiroNumero || '',
    calheiroBairro: document.getElementById('summary-calheiro-bairro')?.value.trim() || AppState.currentOrder.calheiroBairro || '',
    calheiroCidade: document.getElementById('summary-calheiro-cidade')?.value.trim() || AppState.currentOrder.calheiroCidade || '',
    clientFinalName: document.getElementById('summary-client-final-name')?.value.trim() || AppState.currentOrder.clientFinalName || '',
    orderAddress: AppState.currentOrder.orderAddress || '',
    items: AppState.currentOrder.items,
    discountType: AppState.currentOrder.discountType,
    discountValue: AppState.currentOrder.discountValue,
    hasExtraService: AppState.currentOrder.hasExtraService,
    extraServiceFee: AppState.currentOrder.extraServiceFee,
    date: new Date().toISOString()
  };

  if (!target.items || target.items.length === 0) {
    showToast('Não há itens no pedido para compartilhar.', 'danger');
    return;
  }

  const calc = AppState.getOrderCalculations(target);

  const itemsText = target.items.map(i =>
    `▫️ *${i.pieceName}*\n   ${formatMeters(i.meters, i.unit || 'm')} × ${formatMoney(i.unitPrice)}/${i.unit || 'm'} = *${formatMoney(i.subtotal)}*`
  ).join('\n\n');

  // Montar estritamente as linhas dos dados que foram preenchidos (sem rótulos vazios ou linhas em branco)
  const clientLines = [];

  const calheiroDisplay = (target.calheiroName || target.caleiroName || target.clientName || '').trim();
  if (calheiroDisplay) {
    clientLines.push(`👤 *Calheiro:* ${calheiroDisplay}`);
  }

  const docValue = (target.calheiroCpf || target.caleiroCpf || '').trim();
  if (docValue && docValue !== 'Não informado') {
    const docDigits = docValue.replace(/\D/g, '');
    const docLabel = docDigits.length === 14 ? '🏢 *CNPJ:*' : '📄 *CPF:*';
    clientLines.push(`${docLabel} ${docValue}`);
  }

  const phoneValue = (target.calheiroPhone || target.caleiroPhone || target.clientPhone || '').trim();
  if (phoneValue) {
    clientLines.push(`📱 *Telefone/WhatsApp:* ${phoneValue}`);
  }

  const formattedAddress = getFormattedAddress(target);
  if (formattedAddress && formattedAddress !== 'Não informado') {
    clientLines.push(`📍 *Endereço do Calheiro:* ${formattedAddress}`);
  }

  const clientFinalName = (target.clientFinalName || '').trim();
  if (clientFinalName && clientFinalName !== '—' && clientFinalName !== '-') {
    clientLines.push(`🏠 *Destino (Cliente do Calheiro):* ${clientFinalName}`);
  }

  const dateValue = target.date || new Date().toISOString();
  clientLines.push(`📅 *Data:* ${formatDateTime(dateValue)}`);

  let modifiersBlock = '';
  if (calc.discountAmount > 0 || calc.hasExtraService) {
    modifiersBlock = `\n----------------------------------------\n📊 *Subtotal das Peças:* ${formatMoney(calc.subtotal)}`;
    if (calc.discountAmount > 0) {
      modifiersBlock += `\n🏷️ *Desconto Aplicado (${calc.discountLabel}):* - ${formatMoney(calc.discountAmount)}`;
    }
    if (calc.hasExtraService) {
      modifiersBlock += `\n🔧 *Serviço Adicional (Fechar tampa da calha):* + ${formatMoney(calc.extraServiceFee)}`;
    }
  }

  const clientBlockText = clientLines.join('\n');

  const message =
    `*ORÇAMENTO - PH CALHAS.COM* 🏠
calhas - rufos - pingadeiras - coifas - tubulações
WhatsApp: (14) 99677-4134
----------------------------------------
${clientBlockText}
----------------------------------------
*ITENS DO ORÇAMENTO:*

${itemsText}
${modifiersBlock}
----------------------------------------
💰 *VALOR TOTAL: ${formatMoney(calc.total)}*
----------------------------------------
_Orçamento válido por 10 dias._
*PH Calhas.com* | Fabricação Sob Medida`;

  // Copiar para a área de transferência
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(message).then(() => {
      showToast('Texto do orçamento copiado para a área de transferência!', 'success');
    }).catch(() => { });
  }

  // Abrir no WhatsApp
  const phone = phoneValue.replace(/\D/g, '');
  const url = phone
    ? `https://wa.me/55${phone}?text=${encodeURIComponent(message)}`
    : `https://api.whatsapp.com/send?text=${encodeURIComponent(message)}`;

  window.open(url, '_blank');
}

// ==========================================================================
// 8.1. Funções de Impressão e Geração de PDF Profissional (Folha A4)
// ==========================================================================
let currentModalOrderId = null;

function preparePrintSheet(orderData) {
  const sheet = document.getElementById('print-sheet');
  if (!sheet) return;

  const items = orderData.items || [];
  const itemsRowsHtml = items.map((item, index) => `
    <tr>
      <td style="text-align: center; width: 40px; font-weight: 700;">${index + 1}</td>
      <td><strong>${escapeHtml(item.pieceName || item.name)}</strong></td>
      <td style="text-align: center; font-weight: 600;">${formatMeters(item.meters, item.unit || 'm')}</td>
      <td style="text-align: right;">${formatMoney(item.unitPrice)}/${item.unit || 'm'}</td>
      <td style="text-align: right; font-weight: 800;">${formatMoney(item.subtotal)}</td>
    </tr>
  `).join('');

  const calheiroName = (orderData.calheiroName || orderData.caleiroName || orderData.clientName || '').trim();
  const calheiroCpf = (orderData.calheiroCpf || orderData.caleiroCpf || '').trim();
  const formattedAddress = getFormattedAddress(orderData);
  const clientFinalName = (orderData.clientFinalName || '').trim();
  const calheiroPhone = (orderData.calheiroPhone || orderData.caleiroPhone || orderData.clientPhone || '').trim();

  // Montar blocos informativos estritamente com os dados preenchidos
  const clientInfoBlocks = [];

  if (calheiroName) {
    clientInfoBlocks.push(`
      <div class="print-info-block">
        <span class="print-client-label">Nome do Calheiro:</span>
        <span class="print-client-name">${escapeHtml(calheiroName)}</span>
      </div>
    `);
  }

  if (calheiroCpf && calheiroCpf !== 'Não informado') {
    const docDigits = calheiroCpf.replace(/\D/g, '');
    const docLabel = docDigits.length === 14 ? 'CNPJ do Calheiro / Empresa:' : 'CPF do Calheiro:';
    clientInfoBlocks.push(`
      <div class="print-info-block">
        <span class="print-client-label">${docLabel}</span>
        <span class="print-client-val">${escapeHtml(calheiroCpf)}</span>
      </div>
    `);
  }

  if (calheiroPhone) {
    clientInfoBlocks.push(`
      <div class="print-info-block">
        <span class="print-client-label">Telefone / WhatsApp:</span>
        <span class="print-client-val">${escapeHtml(calheiroPhone)}</span>
      </div>
    `);
  }

  if (clientFinalName && clientFinalName !== '—' && clientFinalName !== '-') {
    clientInfoBlocks.push(`
      <div class="print-info-block">
        <span class="print-client-label">Cliente do Calheiro (Destino):</span>
        <span class="print-client-val">${escapeHtml(clientFinalName)}</span>
      </div>
    `);
  }

  if (formattedAddress && formattedAddress !== 'Não informado') {
    clientInfoBlocks.push(`
      <div class="print-info-block full-width">
        <span class="print-client-label">Endereço do Calheiro:</span>
        <span class="print-client-val">${escapeHtml(formattedAddress)}</span>
      </div>
    `);
  }

  const clientCardHtml = clientInfoBlocks.length > 0 ? `
    <div class="print-client-card">
      <div class="print-client-grid">
        ${clientInfoBlocks.join('')}
      </div>
    </div>
  ` : '';

  const calc = AppState.getOrderCalculations(orderData);

  sheet.innerHTML = `
    <div class="print-sheet-header">
      <div class="print-top-branding">
        <img src="assets/logo.png" alt="PH Calhas.com" class="print-sheet-logo">
        <div class="print-company-tagline">calhas - rufos - pingadeiras - coifas - tubulações</div>
        <div class="print-whatsapp-line">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
          <span>WhatsApp: <strong>(14) 99677-4134</strong></span>
        </div>
      </div>
      <div class="print-meta-box">
        <div class="print-meta-badge">ORÇAMENTO</div>
        <div class="print-meta-item"><strong>Nº:</strong> ${escapeHtml(orderData.id || 'NOVO')}</div>
        <div class="print-meta-item"><strong>Data:</strong> ${formatDateTime(orderData.date || new Date().toISOString())}</div>
      </div>
    </div>

    ${clientCardHtml}

    <table class="print-sheet-table">
      <thead>
        <tr>
          <th style="width: 40px; text-align: center;">Item</th>
          <th>Descrição da Peça / Chapa</th>
          <th style="width: 110px; text-align: center;">Metragem / Qtd</th>
          <th style="width: 110px; text-align: right;">Preço Unit.</th>
          <th style="width: 120px; text-align: right;">Subtotal</th>
        </tr>
      </thead>
      <tbody>
        ${itemsRowsHtml || '<tr><td colspan="5" style="text-align:center; padding: 18px;">Nenhum item adicionado ao orçamento.</td></tr>'}
      </tbody>
      ${(items.length > 0 || calc.discountAmount > 0 || calc.hasExtraService) ? `
      <tfoot>
        <tr class="print-tfoot-subtotal">
          <td colspan="4" style="text-align: right; font-weight: 700;">Subtotal das Peças:</td>
          <td style="text-align: right; font-weight: 800;">${formatMoney(calc.subtotal)}</td>
        </tr>
        ${calc.discountAmount > 0 ? `
        <tr class="print-tfoot-discount">
          <td colspan="4" style="text-align: right; font-weight: 700; color: #B91C1C;">Desconto aplicado:</td>
          <td style="text-align: right; font-weight: 800; color: #B91C1C;">- ${formatMoney(calc.discountAmount)}</td>
        </tr>
        ` : ''}
        ${calc.hasExtraService ? `
        <tr class="print-tfoot-service">
          <td colspan="4" style="text-align: right; font-weight: 700; color: #1D4ED8;">Serviço Adicional: Fechar tampa da calha (+ R$ 25,00)</td>
          <td style="text-align: right; font-weight: 800; color: #1D4ED8;">+ ${formatMoney(calc.extraServiceFee)}</td>
        </tr>
        ` : ''}
        <tr class="print-tfoot-total">
          <td colspan="4" style="text-align: right; font-weight: 900; font-size: 10pt; text-transform: uppercase;">Valor Total Final:</td>
          <td style="text-align: right; font-weight: 900; font-size: 11pt; color: #001A4D;">${formatMoney(calc.total)}</td>
        </tr>
      </tfoot>
      ` : ''}
    </table>

    <div class="print-bottom-row">
      <div class="print-terms-box">
        <p><strong>Observações & Condições Gerais:</strong></p>
        <p>• Orçamento válido por 10 (dez) dias a partir da data de emissão.</p>
        <p>• Fabricação sob medida com material de alta durabilidade.</p>
        <p>• Atendimento rápido e compromisso com o cliente: <strong>PH Calhas.com</strong></p>
      </div>

      <div class="print-total-card">
        ${(calc.discountAmount > 0 || calc.hasExtraService) ? `
        <div class="print-total-breakdown-mini">
          <div class="print-mini-row"><span>Subtotal:</span> <strong>${formatMoney(calc.subtotal)}</strong></div>
          ${calc.discountAmount > 0 ? `<div class="print-mini-row text-discount"><span>Desconto:</span> <strong>- ${formatMoney(calc.discountAmount)}</strong></div>` : ''}
          ${calc.hasExtraService ? `<div class="print-mini-row text-service"><span>Tampa Calha:</span> <strong>+ ${formatMoney(calc.extraServiceFee)}</strong></div>` : ''}
        </div>
        ` : ''}
        <span class="print-total-label">VALOR TOTAL DO PEDIDO</span>
        <span class="print-total-amount">${formatMoney(calc.total)}</span>
      </div>
    </div>

    <div class="print-signatures-row">
      <div class="print-sig-col">
        <div class="print-sig-line"></div>
        <span>PH Calhas.com - Responsável Técnico</span>
      </div>
      <div class="print-sig-col">
        <div class="print-sig-line"></div>
        <span>${escapeHtml(calheiroName || 'Assinatura do Calheiro')}</span>
      </div>
    </div>
  `;
}

function printCurrentOrder() {
  if (!AppState.currentOrder.items || AppState.currentOrder.items.length === 0) {
    showToast('Adicione pelo menos uma peça ao pedido para imprimir.', 'danger');
    return;
  }

  const calheiroName = document.getElementById('summary-calheiro-name')?.value.trim() || document.getElementById('summary-caleiro-name')?.value.trim() || AppState.currentOrder.calheiroName || '';
  const calheiroCpf = document.getElementById('summary-calheiro-cpf')?.value.trim() || document.getElementById('summary-caleiro-cpf')?.value.trim() || AppState.currentOrder.calheiroCpf || '';
  const calheiroPhone = document.getElementById('summary-calheiro-phone')?.value.trim() || document.getElementById('summary-caleiro-phone')?.value.trim() || AppState.currentOrder.calheiroPhone || '';
  const calheiroCep = document.getElementById('summary-calheiro-cep')?.value.trim() || AppState.currentOrder.calheiroCep || '';
  const calheiroRua = document.getElementById('summary-calheiro-rua')?.value.trim() || AppState.currentOrder.calheiroRua || '';
  const calheiroNumero = document.getElementById('summary-calheiro-numero')?.value.trim() || AppState.currentOrder.calheiroNumero || '';
  const calheiroBairro = document.getElementById('summary-calheiro-bairro')?.value.trim() || AppState.currentOrder.calheiroBairro || '';
  const calheiroCidade = document.getElementById('summary-calheiro-cidade')?.value.trim() || AppState.currentOrder.calheiroCidade || '';
  const clientFinalName = document.getElementById('summary-client-final-name')?.value.trim() || AppState.currentOrder.clientFinalName || '';

  const calc = AppState.getOrderCalculations(AppState.currentOrder);

  const orderData = {
    id: 'ORÇAMENTO',
    calheiroName: calheiroName,
    calheiroCpf: calheiroCpf,
    calheiroPhone: calheiroPhone,
    calheiroCep: calheiroCep,
    calheiroRua: calheiroRua,
    calheiroNumero: calheiroNumero,
    calheiroBairro: calheiroBairro,
    calheiroCidade: calheiroCidade,
    orderAddress: getFormattedAddress({ calheiroCep, calheiroRua, calheiroNumero, calheiroBairro, calheiroCidade, orderAddress: AppState.currentOrder.orderAddress }),
    clientFinalName: clientFinalName,
    caleiroName: calheiroName,
    caleiroCpf: calheiroCpf,
    clientName: calheiroName,
    clientPhone: calheiroPhone,
    items: AppState.currentOrder.items,
    discountType: AppState.currentOrder.discountType,
    discountValue: AppState.currentOrder.discountValue,
    hasExtraService: AppState.currentOrder.hasExtraService,
    extraServiceFee: AppState.currentOrder.extraServiceFee,
    subtotal: calc.subtotal,
    discountAmount: calc.discountAmount,
    total: calc.total,
    date: new Date().toISOString()
  };

  preparePrintSheet(orderData);
  window.print();
}

function printHistoricalOrder(orderId) {
  const order = AppState.orderHistory.find(o => o.id === orderId);
  if (!order) {
    showToast('Pedido não encontrado no histórico.', 'danger');
    return;
  }

  preparePrintSheet(order);
  window.print();
}

function printFromModal() {
  if (currentModalOrderId) {
    printHistoricalOrder(currentModalOrderId);
  }
}

// ==========================================================================
// 9. Aba 4: Histórico de Pedidos
// ==========================================================================
function renderOrderHistory(filterText = null) {
  const container = document.getElementById('history-list');
  const totalCountEl = document.getElementById('stat-total-orders');
  const totalRevenueEl = document.getElementById('stat-total-revenue');

  const history = AppState.orderHistory;

  // Atualizar Estatísticas
  const totalRev = history.reduce((acc, o) => acc + (o.total || 0), 0);
  if (totalCountEl) totalCountEl.textContent = history.length;
  if (totalRevenueEl) totalRevenueEl.textContent = formatMoney(totalRev);

  if (!container) return;

  const searchInput = document.getElementById('history-search-input');
  const activeFilter = (filterText !== null ? filterText : (searchInput ? searchInput.value : '')).trim();

  const cleanFilterDigits = activeFilter.replace(/\D/g, '');
  const filterLower = activeFilter.toLowerCase();

  const filtered = history.filter(o => {
    if (!activeFilter) return true;
    const nameMatch = (o.clientName && o.clientName.toLowerCase().includes(filterLower)) ||
      (o.calheiroName && o.calheiroName.toLowerCase().includes(filterLower)) ||
      (o.caleiroName && o.caleiroName.toLowerCase().includes(filterLower));
    const finalClientMatch = o.clientFinalName && o.clientFinalName.toLowerCase().includes(filterLower);
    const idMatch = o.id && o.id.toLowerCase().includes(filterLower);
    const docMatch = cleanFilterDigits.length >= 3 && (o.calheiroCpf || o.caleiroCpf) &&
      String(o.calheiroCpf || o.caleiroCpf).replace(/\D/g, '').includes(cleanFilterDigits);
    return nameMatch || finalClientMatch || idMatch || docMatch;
  });

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
          <polyline points="14 2 14 8 20 8"></polyline>
          <line x1="16" y1="13" x2="8" y2="13"></line>
          <line x1="16" y1="17" x2="8" y2="17"></line>
          <polyline points="10 9 9 9 8 9"></polyline>
        </svg>
        <h3>${activeFilter ? 'Nenhum pedido encontrado' : 'Nenhum pedido no histórico'}</h3>
        <p>${activeFilter ? `Não encontramos pedidos correspondentes a "${escapeHtml(activeFilter)}".` : 'Finalize um orçamento no Resumo do Pedido para salvar o registro aqui.'}</p>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(order => {
    const calheiroDisplay = order.calheiroName || order.caleiroName || order.clientName || 'Calheiro';
    const clientFinalName = (order.clientFinalName || '').trim();

    return `
      <div class="history-card">
        <div class="history-card-header">
          <div>
            <span style="font-size: 0.75rem; font-weight: 700; color: var(--color-accent);">${escapeHtml(order.id)}</span>
            <h4 class="history-client-name">${escapeHtml(calheiroDisplay)}</h4>
            ${(clientFinalName && clientFinalName !== '—' && clientFinalName !== '-') ? `
              <div class="history-client-final">
                <span class="history-client-final-label">Cliente final:</span>
                <span class="history-client-final-name">${escapeHtml(clientFinalName)}</span>
              </div>
            ` : ''}
          </div>
          <span class="history-date">${formatDateTime(order.date)}</span>
        </div>

        <div class="history-card-body">
          <div class="history-items-summary">
            ${order.items ? order.items.length : 0} ${(order.items && order.items.length === 1) ? 'item orçado' : 'itens orçados'}
          </div>
          <div class="history-total-val">${formatMoney(order.total)}</div>
        </div>

        <div class="history-actions-row">
          <button class="btn btn-outline btn-sm" onclick="viewOrderDetails('${order.id}')">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
              <circle cx="12" cy="12" r="3"></circle>
            </svg>
            Ver Detalhes
          </button>

          <button class="btn btn-whatsapp btn-sm" onclick="shareHistoricalOrder('${order.id}')">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
            </svg>
            WhatsApp
          </button>

          <button class="btn btn-outline btn-sm" onclick="printHistoricalOrder('${order.id}')" title="Imprimir / Salvar PDF">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="6 9 6 2 18 2 18 9"></polyline>
              <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path>
              <rect x="6" y="14" width="12" height="8"></rect>
            </svg>
            PDF
          </button>

          <button class="btn btn-danger-outline btn-sm" onclick="deleteHistoricalOrder('${order.id}')" title="Excluir pedido">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="3 6 5 6 21 6"></polyline>
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
            </svg>
          </button>
        </div>
      </div>
    `;
  }).join('');
}

function viewOrderDetails(orderId) {
  const order = AppState.orderHistory.find(o => o.id === orderId);
  if (!order) return;

  currentModalOrderId = orderId;
  const modal = document.getElementById('order-detail-modal');
  const title = document.getElementById('modal-order-title');
  const body = document.getElementById('modal-order-body');

  const calheiroDisplay = order.calheiroName || order.caleiroName || order.clientName || 'Calheiro';
  title.textContent = `Detalhes: ${calheiroDisplay} (${order.id})`;

  const itemsHtml = (order.items || []).map(item => `
    <div style="display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid var(--border-light);">
      <div>
        <div style="font-weight: 700; color: var(--color-primary);">${escapeHtml(item.pieceName)}</div>
        <div style="font-size: 0.85rem; color: var(--text-muted);">${formatMeters(item.meters, item.unit || 'm')} × ${formatMoney(item.unitPrice)}/${item.unit || 'm'}</div>
      </div>
      <div style="font-weight: 800; color: var(--color-primary);">${formatMoney(item.subtotal)}</div>
    </div>
  `).join('');

  const formattedAddress = getFormattedAddress(order);
  const calc = AppState.getOrderCalculations(order);

  body.innerHTML = `
    <div style="margin-bottom: 16px; background: var(--bg-card-alt); padding: 12px; border-radius: var(--radius-md);">
      <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 4px;">Data: <strong>${formatDateTime(order.date)}</strong></p>
      <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 4px;">Calheiro: <strong>${escapeHtml(calheiroDisplay)}</strong></p>
      ${(order.calheiroCpf || order.caleiroCpf) ? `<p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 4px;">${String(order.calheiroCpf || order.caleiroCpf).replace(/\D/g, '').length === 14 ? 'CNPJ' : 'CPF'}: <strong>${escapeHtml(order.calheiroCpf || order.caleiroCpf)}</strong></p>` : ''}
      ${(formattedAddress && formattedAddress !== 'Não informado') ? `<p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 4px;">Endereço do Calheiro: <strong>${escapeHtml(formattedAddress)}</strong></p>` : ''}
      ${(order.clientFinalName && order.clientFinalName.trim() !== '' && order.clientFinalName !== '—') ? `<p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 4px;">Destino (Cliente do Calheiro): <strong>${escapeHtml(order.clientFinalName)}</strong></p>` : ''}
      ${(order.calheiroPhone || order.caleiroPhone || order.clientPhone) ? `<p style="font-size: 0.85rem; color: var(--text-muted);">Telefone/WhatsApp: <strong>${escapeHtml(order.calheiroPhone || order.caleiroPhone || order.clientPhone)}</strong></p>` : ''}
    </div>
    
    <h5 style="font-size: 0.95rem; font-weight: 800; margin-bottom: 8px; color: var(--color-primary);">Itens do Pedido:</h5>
    <div style="margin-bottom: 16px;">
      ${itemsHtml}
    </div>

    <div style="background: var(--bg-card-alt); padding: 14px; border-radius: var(--radius-md);">
      <div style="display: flex; justify-content: space-between; margin-bottom: 6px; font-size: 0.9rem;">
        <span style="color: var(--text-muted);">Subtotal das Peças:</span>
        <span style="font-weight: 700;">${formatMoney(calc.subtotal)}</span>
      </div>
      ${calc.discountAmount > 0 ? `
      <div style="display: flex; justify-content: space-between; margin-bottom: 6px; font-size: 0.9rem; color: var(--color-danger);">
        <span>Desconto aplicado (${calc.discountLabel}):</span>
        <span style="font-weight: 700;">- ${formatMoney(calc.discountAmount)}</span>
      </div>` : ''}
      ${calc.hasExtraService ? `
      <div style="display: flex; justify-content: space-between; margin-bottom: 6px; font-size: 0.9rem; color: var(--color-accent);">
        <span>Serviço Adicional (Fechar tampa da calha):</span>
        <span style="font-weight: 700;">+ ${formatMoney(calc.extraServiceFee)}</span>
      </div>` : ''}
      <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--border-light); padding-top: 8px; margin-top: 6px;">
        <span style="font-weight: 800; font-size: 1rem;">VALOR TOTAL:</span>
        <span style="font-size: 1.4rem; font-weight: 900; color: var(--color-accent);">${formatMoney(calc.total)}</span>
      </div>
    </div>
  `;

  modal.classList.add('active');
}

function closeOrderDetailsModal() {
  const modal = document.getElementById('order-detail-modal');
  if (modal) modal.classList.remove('active');
}

function shareHistoricalOrder(orderId) {
  const order = AppState.orderHistory.find(o => o.id === orderId);
  if (order) {
    shareQuoteWhatsApp(order);
  }
}

function deleteHistoricalOrder(orderId) {
  const order = AppState.orderHistory.find(o => o.id === orderId);
  if (!order) return;

  const calheiroDisplay = order.calheiroName || order.caleiroName || order.clientName || 'Calheiro';
  if (confirm(`Deseja realmente remover o pedido ${order.id} de "${calheiroDisplay}" do histórico?`)) {
    AppState.orderHistory = AppState.orderHistory.filter(o => o.id !== orderId);
    AppState.saveOrderHistory();

    // Ler o valor atual do input de pesquisa e reaplicar o filtro automaticamente
    const searchInput = document.getElementById('history-search-input');
    const currentFilter = searchInput ? searchInput.value : '';
    renderOrderHistory(currentFilter);

    showToast('Pedido removido do histórico.', 'normal');
  }
}

// ==========================================================================
// 9.1. Gerenciamento de Dados (Exportar e Importar Backup LocalStorage)
// ==========================================================================
function exportBackupData() {
  try {
    const rawHistory = localStorage.getItem('ph_calhas_order_history');
    const rawCurrentOrder = localStorage.getItem('ph_calhas_current_order');

    const orderHistory = rawHistory ? JSON.parse(rawHistory) : (AppState.orderHistory || []);
    const currentOrder = rawCurrentOrder ? JSON.parse(rawCurrentOrder) : (AppState.currentOrder || null);

    const backupPayload = {
      app: 'PH Calhas.com',
      version: '1.0',
      exportedAt: new Date().toISOString(),
      ph_calhas_order_history: Array.isArray(orderHistory) ? orderHistory : [],
      ph_calhas_current_order: currentOrder
    };

    const jsonString = JSON.stringify(backupPayload, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = url;
    link.download = 'phcalhas_backup_data.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast('Backup exportado com sucesso!', 'success');
  } catch (err) {
    console.error('Erro ao exportar backup:', err);
    showToast('Erro ao gerar o arquivo de backup.', 'danger');
  }
}

function triggerImportBackup() {
  const fileInput = document.getElementById('backup-file-input');
  if (fileInput) {
    fileInput.value = ''; // Permite selecionar o mesmo arquivo novamente se necessário
    fileInput.click();
  }
}

function handleImportBackupFile(event) {
  const file = event?.target?.files?.[0];
  if (!file) return;

  const reader = new FileReader();

  reader.onload = function (e) {
    try {
      const content = e.target.result;
      const parsed = JSON.parse(content);

      let restoredHistory = null;
      let restoredCurrentOrder = null;

      // Suporta formato de objeto de backup completo ou array direto de pedidos
      if (Array.isArray(parsed)) {
        restoredHistory = parsed;
      } else if (parsed && typeof parsed === 'object') {
        if (Array.isArray(parsed.ph_calhas_order_history)) {
          restoredHistory = parsed.ph_calhas_order_history;
        } else if (Array.isArray(parsed.orderHistory)) {
          restoredHistory = parsed.orderHistory;
        }

        if (parsed.ph_calhas_current_order && typeof parsed.ph_calhas_current_order === 'object') {
          restoredCurrentOrder = parsed.ph_calhas_current_order;
        } else if (parsed.currentOrder && typeof parsed.currentOrder === 'object') {
          restoredCurrentOrder = parsed.currentOrder;
        }
      }

      if (!Array.isArray(restoredHistory)) {
        showToast('Arquivo de backup inválido ou incompatível.', 'danger');
        return;
      }

      // Salvar informações de volta no localStorage
      localStorage.setItem('ph_calhas_order_history', JSON.stringify(restoredHistory));

      if (restoredCurrentOrder) {
        localStorage.setItem('ph_calhas_current_order', JSON.stringify(restoredCurrentOrder));
      }

      // Recarregar estado da aplicação e atualizar a interface
      AppState.init();

      const searchInput = document.getElementById('history-search-input');
      if (searchInput) searchInput.value = '';

      renderOrderHistory();
      renderOrderSummary();
      updateLiveFooter();

      showToast('Backup restaurado com sucesso!', 'success');
    } catch (err) {
      console.error('Erro ao importar backup:', err);
      showToast('Erro ao ler o arquivo. Certifique-se de que é um JSON válido.', 'danger');
    } finally {
      event.target.value = '';
    }
  };

  reader.onerror = function () {
    showToast('Não foi possível ler o arquivo selecionado.', 'danger');
    event.target.value = '';
  };

  reader.readAsText(file, 'UTF-8');
}

// ==========================================================================
// 10. Utilitário contra XSS
// ==========================================================================
function escapeHtml(string) {
  if (!string) return '';
  return String(string)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// ==========================================================================
// 11. Inicialização e Event Listeners
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
  // Inicializar Estado com catálogo oficial
  AppState.init();

  // Registrar Tabs
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const tabId = btn.getAttribute('data-tab');
      switchTab(tabId);
    });
  });

  // Filtro Rápido de Categorias (Pills) na Calculadora
  document.querySelectorAll('.cat-pill-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const cat = btn.getAttribute('data-cat');
      setCategoryFilter(cat);
    });
  });

  // Eventos da Calculadora
  const pieceSelect = document.getElementById('calc-piece-select');
  if (pieceSelect) {
    pieceSelect.addEventListener('change', onCalculatorPieceChange);
  }

  const metersInput = document.getElementById('calc-meters-input');
  if (metersInput) {
    metersInput.addEventListener('input', calculateItemSubtotal);
  }

  // Busca no Catálogo
  const catalogSearch = document.getElementById('catalog-search-input');
  if (catalogSearch) {
    catalogSearch.addEventListener('input', (e) => {
      renderCatalog(e.target.value);
    });
  }

  // Busca no Histórico
  const historySearch = document.getElementById('history-search-input');
  if (historySearch) {
    historySearch.addEventListener('input', (e) => {
      renderOrderHistory(e.target.value);
    });
  }

  // Inputs do Calheiro / Pedido no Resumo
  const inputsToListen = [
    'summary-calheiro-name',
    'summary-calheiro-phone',
    'summary-calheiro-rua',
    'summary-calheiro-numero',
    'summary-calheiro-bairro',
    'summary-calheiro-cidade',
    'summary-client-final-name'
  ];

  inputsToListen.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('input', updateOrderClientInfo);
  });

  const calheiroCpfInput = document.getElementById('summary-calheiro-cpf') || document.getElementById('summary-caleiro-cpf');
  if (calheiroCpfInput) {
    calheiroCpfInput.addEventListener('input', handleCpfInput);
  }

  const calheiroCepInput = document.getElementById('summary-calheiro-cep');
  if (calheiroCepInput) {
    calheiroCepInput.addEventListener('input', handleCepInput);
  }

  // Listener para modificador de desconto em tempo real
  const orderDiscountInput = document.getElementById('order-discount-value');
  if (orderDiscountInput) {
    orderDiscountInput.addEventListener('input', handleDiscountInput);
  }

  // Listener para captura de Ctrl+P / impressão nativa do navegador
  window.addEventListener('beforeprint', () => {
    const sheet = document.getElementById('print-sheet');
    if (sheet && (!sheet.innerHTML || sheet.innerHTML.trim() === '')) {
      const calheiroName = document.getElementById('summary-calheiro-name')?.value.trim() || document.getElementById('summary-caleiro-name')?.value.trim() || AppState.currentOrder.calheiroName || '';
      const calheiroCpf = document.getElementById('summary-calheiro-cpf')?.value.trim() || document.getElementById('summary-caleiro-cpf')?.value.trim() || '';
      const calheiroPhone = document.getElementById('summary-calheiro-phone')?.value.trim() || document.getElementById('summary-caleiro-phone')?.value.trim() || '';
      const calheiroCep = document.getElementById('summary-calheiro-cep')?.value.trim() || '';
      const calheiroRua = document.getElementById('summary-calheiro-rua')?.value.trim() || '';
      const calheiroNumero = document.getElementById('summary-calheiro-numero')?.value.trim() || '';
      const calheiroBairro = document.getElementById('summary-calheiro-bairro')?.value.trim() || '';
      const calheiroCidade = document.getElementById('summary-calheiro-cidade')?.value.trim() || '';
      const clientFinalName = document.getElementById('summary-client-final-name')?.value.trim() || '';

      const calc = AppState.getOrderCalculations(AppState.currentOrder);

      preparePrintSheet({
        id: 'ORÇAMENTO',
        calheiroName: calheiroName,
        calheiroCpf: calheiroCpf,
        calheiroPhone: calheiroPhone,
        calheiroCep: calheiroCep,
        calheiroRua: calheiroRua,
        calheiroNumero: calheiroNumero,
        calheiroBairro: calheiroBairro,
        calheiroCidade: calheiroCidade,
        orderAddress: getFormattedAddress({ calheiroCep, calheiroRua, calheiroNumero, calheiroBairro, calheiroCidade, orderAddress: AppState.currentOrder.orderAddress }),
        clientFinalName: clientFinalName,
        caleiroName: calheiroName,
        caleiroCpf: calheiroCpf,
        clientName: calheiroName,
        clientPhone: calheiroPhone,
        items: AppState.currentOrder.items,
        discountType: AppState.currentOrder.discountType,
        discountValue: AppState.currentOrder.discountValue,
        hasExtraService: AppState.currentOrder.hasExtraService,
        extraServiceFee: AppState.currentOrder.extraServiceFee,
        subtotal: calc.subtotal,
        discountAmount: calc.discountAmount,
        total: calc.total,
        date: new Date().toISOString()
      });
    }
  });

  // Iniciar na aba Calculadora
  switchTab('calculadora');
  updateLiveFooter();

  // Heartbeat para manter o executável desktop ativo enquanto a janela estiver aberta
  function startDesktopHeartbeat() {
    const ping = () => {
      fetch('/api/heartbeat', { cache: 'no-store' }).catch(() => { });
    };
    ping();
    setInterval(ping, 3000);
  }
  startDesktopHeartbeat();

  // Limpar caches antigos e desregistrar qualquer Service Worker para sempre carregar os arquivos mais recentes
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.getRegistrations().then((registrations) => {
      registrations.forEach((reg) => reg.unregister());
    });
  }
  if ('caches' in window) {
    caches.keys().then((names) => {
      names.forEach((name) => caches.delete(name));
    }).catch(() => { });
  }
});



