import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { username, password } = await request.json()

    // Simple authentication check (in production, use proper database and hashing)
    if (username === 'admin' && password === 'admin123') {
      // Generate a simple token (in production, use JWT)
      const token = Buffer.from(`${username}:${Date.now()}`).toString('base64')
      
      return NextResponse.json({
        success: true,
        message: 'লগইন সফল',
        token: token,
        user: {
          username: username,
          role: 'admin'
        }
      })
    } else {
      return NextResponse.json({
        success: false,
        message: 'ভুল ইউজারনেম বা পাসওয়ার্ড'
      }, { status: 401 })
    }
  } catch (error) {
    return NextResponse.json({
      success: false,
      message: 'সার্ভার ত্রুটি'
    }, { status: 500 })
  }
}