import { Order, OrderStatus } from '../types';

const ORDERS_STORAGE_KEY = 'royal_orders_v1';

const INITIAL_ORDERS: Order[] = [
  {
    id: 'ord-101',
    orderNumber: 'ROYAL-882194',
    createdAt: '2026-09-24T09:15:00.000Z',
    customer: {
      fullName: 'Gabriel Silveira (Tatuador)',
      phone: '(61) 98122-3344',
      email: 'gabriel.tatuador@gmail.com',
      cpf: '045.892.111-90',
      street: 'SQS 308 Bloco B',
      number: '402',
      neighborhood: 'Asa Sul',
      city: 'Brasília',
      state: 'DF',
      cep: '70355-020',
      deliveryMethod: 'express_df',
      paymentMethod: 'pix',
      notes: 'Entregar na portaria até as 17h, por favor.'
    },
    items: [
      {
        id: '1',
        name: 'Tinta Dynamic Triple Black 240ml (8oz)',
        brand: 'Dynamic Ink USA',
        price: 450,
        quantity: 1,
        image: '/products/dynamic-triple-black.png'
      },
      {
        id: '4',
        name: 'Cartucho Cheyenne Safety Liner 0.30mm (Caixa 20un)',
        brand: 'Cheyenne Professional',
        price: 380,
        quantity: 2,
        image: '/products/cartucho-cheyenne-safety.png'
      }
    ],
    subtotal: 1210,
    discount: 60.50,
    shipping: 20,
    total: 1169.50,
    status: 'preparing',
    paymentMethod: 'pix',
    deliveryMethod: 'express_df',
    notes: 'Pagamento via PIX confirmado automaticamente.'
  },
  {
    id: 'ord-102',
    orderNumber: 'ROYAL-741902',
    createdAt: '2026-09-23T14:40:00.000Z',
    customer: {
      fullName: 'Marcela Vasconcelos',
      phone: '(61) 99118-7722',
      email: 'marcela.piercer@outlook.com',
      street: 'SCN Quadra 2, Liberty Mall',
      number: 'Sala 114',
      neighborhood: 'Asa Norte',
      city: 'Brasília',
      state: 'DF',
      cep: '70712-903',
      deliveryMethod: 'pickup_liberty',
      paymentMethod: 'credit_card',
      notes: 'Passo no estúdio às 15h para retirar os materiais.'
    },
    items: [
      {
        id: '13',
        name: 'Transfer Electrum Stencil Primer 240ml',
        brand: 'Electrum Supply',
        price: 240,
        quantity: 1,
        image: '/products/transfer-electrum-stencil.png'
      },
      {
        id: '9',
        name: 'Vaselina Reilly Tattoo Tropical Melancia 500g',
        brand: 'Reilly Tattoo Care',
        price: 65,
        quantity: 2,
        image: '/products/vaselina-reilly-melancia.png'
      }
    ],
    subtotal: 370,
    discount: 0,
    shipping: 0,
    total: 370,
    status: 'delivered',
    paymentMethod: 'credit_card',
    deliveryMethod: 'pickup_liberty',
    notes: 'Retirado na recepção do estúdio.'
  },
  {
    id: 'ord-103',
    orderNumber: 'ROYAL-630248',
    createdAt: '2026-09-22T11:20:00.000Z',
    customer: {
      fullName: 'Lucas Santiago',
      phone: '(62) 98844-1100',
      email: 'santiago.tattoo@gmail.com',
      street: 'Rua T-55, Edifício Evidence',
      number: '920',
      neighborhood: 'Setor Bueno',
      city: 'Goiânia',
      state: 'GO',
      cep: '74215-170',
      deliveryMethod: 'correios_sedex',
      paymentMethod: 'pix',
      notes: 'Envio prioritário por favor.'
    },
    items: [
      {
        id: '7',
        name: 'Tinta Iron Works Preto Linha 30ml',
        brand: 'Iron Works Brasil',
        price: 95,
        quantity: 3,
        image: '/products/ironworks-preto-linha.png'
      },
      {
        id: '15',
        name: 'Pele Sintética Silicone Realista Dupla Face 3mm',
        brand: 'Royal Practice Art',
        price: 75,
        quantity: 2,
        image: '/products/pele-sintetica-silicone.png'
      }
    ],
    subtotal: 435,
    discount: 21.75,
    shipping: 35,
    total: 448.25,
    status: 'shipped',
    paymentMethod: 'pix',
    deliveryMethod: 'correios_sedex',
    trackingCode: 'NL189472651BR',
    notes: 'Objeto postado na agência Central dos Correios.'
  }
];

class OrdersService {
  private orders: Order[] = [];
  private listeners: ((orders: Order[]) => void)[] = [];

  constructor() {
    this.loadOrders();
  }

  private loadOrders() {
    try {
      const raw = localStorage.getItem(ORDERS_STORAGE_KEY);
      if (raw) {
        this.orders = JSON.parse(raw);
      } else {
        this.orders = INITIAL_ORDERS;
        this.saveOrders();
      }
    } catch (e) {
      console.error('Erro ao carregar pedidos:', e);
      this.orders = INITIAL_ORDERS;
    }
  }

  private saveOrders() {
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(this.orders));
    } catch (e) {
      console.error('Erro ao salvar pedidos:', e);
    }
    this.notify();
  }

  public getAll(): Order[] {
    return [...this.orders];
  }

  public getById(id: string): Order | undefined {
    return this.orders.find(o => o.id === id || o.orderNumber === id);
  }

  public getByEmail(email: string): Order[] {
    const clean = email.trim().toLowerCase();
    return this.orders.filter(o => o.customer.email.toLowerCase() === clean);
  }

  public createOrder(data: Omit<Order, 'id' | 'orderNumber' | 'createdAt'>): Order {
    const newOrder: Order = {
      ...data,
      id: 'ord-' + Date.now(),
      orderNumber: 'ROYAL-' + Math.floor(100000 + Math.random() * 900000),
      createdAt: new Date().toISOString()
    };

    this.orders.unshift(newOrder);
    this.saveOrders();
    return newOrder;
  }

  public updateStatus(id: string, status: OrderStatus): boolean {
    const order = this.orders.find(o => o.id === id || o.orderNumber === id);
    if (!order) return false;
    order.status = status;
    this.saveOrders();
    return true;
  }

  public updateTrackingCode(id: string, trackingCode: string): boolean {
    const order = this.orders.find(o => o.id === id || o.orderNumber === id);
    if (!order) return false;
    order.trackingCode = trackingCode.trim();
    if (order.status === 'preparing' || order.status === 'paid') {
      order.status = 'shipped';
    }
    this.saveOrders();
    return true;
  }

  public deleteOrder(id: string): boolean {
    const prevLen = this.orders.length;
    this.orders = this.orders.filter(o => o.id !== id && o.orderNumber !== id);
    if (this.orders.length !== prevLen) {
      this.saveOrders();
      return true;
    }
    return false;
  }

  public subscribe(callback: (orders: Order[]) => void): () => void {
    this.listeners.push(callback);
    callback(this.getAll());
    return () => {
      this.listeners = this.listeners.filter(l => l !== callback);
    };
  }

  private notify() {
    const copy = this.getAll();
    this.listeners.forEach(cb => cb(copy));
  }
}

export const ordersService = new OrdersService();
