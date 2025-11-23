import { NextRequest, NextResponse } from 'next/server'
import { ordersStorage } from '@/lib/orders-storage'

export async function POST(request: NextRequest) {
  try {
    const orderData = await request.json()
    
    // Validate required fields
    const requiredFields = ['fullName', 'phone', 'district', 'address', 'quantity']
    for (const field of requiredFields) {
      if (!orderData[field]) {
        return NextResponse.json({
          success: false,
          message: `${field} ফিল্ডটি আবশ্যক`
        }, { status: 400 })
      }
    }

    // Create order object
    const newOrder = {
      id: `ORD${String(ordersStorage.getOrders().length + 1).padStart(3, '0')}`,
      customerName: orderData.fullName,
      phone: orderData.phone,
      district: orderData.district,
      address: orderData.address,
      product: 'PKG সিক্রেট লিপবাম',
      quantity: orderData.quantity,
      basePrice: 390 * orderData.quantity,
      deliveryCharge: orderData.deliveryCharge,
      price: orderData.totalPrice,
      status: 'pending',
      orderDate: new Date().toISOString().split('T')[0],
      deliveryDate: null
    }

    // Add to shared storage
    ordersStorage.addOrder(newOrder)

    return NextResponse.json({
      success: true,
      message: 'অর্ডার সফলভাবে পাঠানো হয়েছে! আমরা শীঘ্রই আপনার সাথে যোগাযোগ করব।',
      orderId: newOrder.id,
      order: newOrder
    })
  } catch (error) {
    return NextResponse.json({
      success: false,
      message: 'অর্ডার পাঠাতে ব্যর্থ হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।'
    }, { status: 500 })
  }
}