import { NextRequest, NextResponse } from 'next/server'
import { ordersStorage } from '@/lib/orders-storage'

export async function GET(request: NextRequest) {
  try {
    return NextResponse.json({
      success: true,
      orders: ordersStorage.getOrders()
    })
  } catch (error) {
    return NextResponse.json({
      success: false,
      message: 'অর্ডার লোড করতে ব্যর্থ হয়েছে'
    }, { status: 500 })
  }
}

export async function PUT(request: NextRequest) {
  try {
    const { orderId, status } = await request.json()

    const orderIndex = ordersStorage.getOrders().findIndex(order => order.id === orderId)
    if (orderIndex === -1) {
      return NextResponse.json({
        success: false,
        message: 'অর্ডার পাওয়া যায়নি'
      }, { status: 404 })
    }

    ordersStorage.updateOrderStatus(orderId, status)

    return NextResponse.json({
      success: true,
      message: 'অর্ডার স্ট্যাটাস আপডেট হয়েছে',
      order: ordersStorage.findOrder(orderId)
    })
  } catch (error) {
    return NextResponse.json({
      success: false,
      message: 'অর্ডার আপডেট করতে ব্যর্থ হয়েছে'
    }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const orderData = await request.json()
    
    const newOrder = {
      id: `ORD${String(ordersStorage.getOrders().length + 1).padStart(3, '0')}`,
      ...orderData,
      status: 'pending',
      orderDate: new Date().toISOString().split('T')[0],
      deliveryDate: null
    }

    ordersStorage.addOrder(newOrder)

    return NextResponse.json({
      success: true,
      message: 'অর্ডার সফলভাবে যোগ করা হয়েছে',
      order: newOrder
    })
  } catch (error) {
    return NextResponse.json({
      success: false,
      message: 'অর্ডার যোগ করতে ব্যর্থ হয়েছে'
    }, { status: 500 })
  }
}