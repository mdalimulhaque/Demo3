import { writeFileSync, readFileSync, existsSync } from 'fs'
import { join } from 'path'

const STORAGE_FILE = join(process.cwd(), 'orders-storage.json')

interface Order {
  id: string
  customerName: string
  phone: string
  email?: string
  address: string
  division: string
  district: string
  product: string
  quantity: number
  basePrice: number
  deliveryCharge: number
  price: number
  status: 'pending' | 'processing' | 'confirmed' | 'delivered'
  orderDate: string
  deliveryDate?: string
}

// Initialize storage file if it doesn't exist
if (!existsSync(STORAGE_FILE)) {
  const initialOrders: Order[] = [
    {
      id: 'ORD001',
      customerName: 'রহিম উদ্দিন',
      phone: '01712345678',
      email: 'rahim@email.com',
      address: 'বাড়ি #১২, রোড #৫, ধানমন্ডি',
      division: 'ঢাকা',
      district: 'ঢাকা',
      product: 'PKG সিক্রেট লিপবাম',
      quantity: 2,
      basePrice: 780,
      deliveryCharge: 70,
      price: 850,
      status: 'pending',
      orderDate: '2024-01-15',
      deliveryDate: null
    },
    {
      id: 'ORD002',
      customerName: 'ফাতেমা বেগম',
      phone: '01823456789',
      email: 'fatema@email.com',
      address: 'বাড়ি #৮, রোড #৩, পল্টন',
      division: 'ঢাকা',
      district: 'ঢাকা',
      product: 'PKG সিক্রেট লিপবাম',
      quantity: 1,
      basePrice: 390,
      deliveryCharge: 70,
      price: 460,
      status: 'processing',
      orderDate: '2024-01-14',
      deliveryDate: null
    },
    {
      id: 'ORD003',
      customerName: 'করিম মিয়া',
      phone: '01934567890',
      email: '',
      address: 'বাড়ি #১৫, রোড #২, চকবাজার',
      division: 'চট্টগ্রাম',
      district: 'চট্টগ্রাম',
      product: 'PKG সিক্রেট লিপবাম',
      quantity: 3,
      basePrice: 1170,
      deliveryCharge: 120,
      price: 1290,
      status: 'confirmed',
      orderDate: '2024-01-13',
      deliveryDate: '2024-01-16'
    },
    {
      id: 'ORD004',
      customerName: 'আয়েশা সিদ্দিকা',
      phone: '01645678901',
      email: 'ayesha@email.com',
      address: 'বাড়ি #২০, রোড #৮, শাহবাগ',
      division: 'ঢাকা',
      district: 'ঢাকা',
      product: 'PKG সিক্রেট লিপবাম',
      quantity: 1,
      basePrice: 390,
      deliveryCharge: 70,
      price: 460,
      status: 'delivered',
      orderDate: '2024-01-12',
      deliveryDate: '2024-01-15'
    }
  ]
  writeFileSync(STORAGE_FILE, JSON.stringify(initialOrders, null, 2))
}

export const ordersStorage = {
  getOrders: (): Order[] => {
    try {
      if (existsSync(STORAGE_FILE)) {
        const data = readFileSync(STORAGE_FILE, 'utf8')
        return JSON.parse(data)
      }
    } catch (error) {
      console.error('Error reading orders:', error)
      return []
    }
    return []
  },

  saveOrders: (orders: Order[]) => {
    try {
      writeFileSync(STORAGE_FILE, JSON.stringify(orders, null, 2))
    } catch (error) {
      console.error('Error saving orders:', error)
    }
  },

  addOrder: (order: Order) => {
    const orders = ordersStorage.getOrders()
    orders.push(order)
    ordersStorage.saveOrders(orders)
  },

  updateOrderStatus: (orderId: string, status: string) => {
    const orders = ordersStorage.getOrders()
    const orderIndex = orders.findIndex(order => order.id === orderId)
    if (orderIndex !== -1) {
      orders[orderIndex].status = status
      if (status === 'delivered') {
        orders[orderIndex].deliveryDate = new Date().toISOString().split('T')[0]
      }
      ordersStorage.saveOrders(orders)
    }
  },

  findOrder: (orderId: string) => {
    const orders = ordersStorage.getOrders()
    return orders.find(order => order.id === orderId)
  }
}