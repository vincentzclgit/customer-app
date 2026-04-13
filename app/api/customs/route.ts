import { NextResponse } from 'next/server'
import { prisma } from '@/app/lib/prisma'
import { verifySession } from '@/app/lib/auth'

// 获取当前用户会话
async function getCurrentUser(request: Request) {
  const sessionToken = request.cookies.get('session')?.value
  if (!sessionToken) return null
  
  const session = await verifySession(sessionToken)
  if (!session) return null
  
  const user = await prisma.user.findUnique({
    where: { id: session.userId },
    select: { id: true, username: true, role: true }
  })
  
  return user
}

// GET - 获取所有客户记录
export async function GET(request: Request) {
  try {
    const user = await getCurrentUser(request)
    
    if (!user) {
      return NextResponse.json(
        { error: '请先登录' },
        { status: 401 }
      )
    }

    const customs = await prisma.customer.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        user: {
          select: { username: true }
        }
      }
    })
    return NextResponse.json(customs)
  } catch (error) {
    return NextResponse.json(
      { error: '获取数据失败' },
      { status: 500 }
    )
  }
}

// POST - 创建新客户记录
export async function POST(request: Request) {
  try {
    const user = await getCurrentUser(request)
    
    if (!user) {
      return NextResponse.json(
        { error: '请先登录' },
        { status: 401 }
      )
    }

    const body = await request.json()
    const {
      project,
      year,
      settlementDate,
      sales,
      totalQuantity,
      totalAmount,
      processingFee,
      careFee,
      installationFee,
      auxiliaryFee,
      transportFee
    } = body

    // 自动计算总金额
    const grandTotal = 
      totalAmount + 
      processingFee + 
      careFee + 
      installationFee + 
      auxiliaryFee + 
      transportFee

    const customer = await prisma.customer.create({
      data: {
        project,
        year: parseInt(year),
        settlementDate: new Date(settlementDate),
        sales,
        totalQuantity: parseFloat(totalQuantity),
        totalAmount: parseFloat(totalAmount),
        processingFee: parseFloat(processingFee),
        careFee: parseFloat(careFee),
        installationFee: parseFloat(installationFee),
        auxiliaryFee: parseFloat(auxiliaryFee),
        transportFee: parseFloat(transportFee),
        grandTotal,
        userId: user.id
      }
    })

    return NextResponse.json(customer)
  } catch (error) {
    console.error('创建记录失败:', error)
    return NextResponse.json(
      { error: '创建记录失败' },
      { status: 500 }
    )
  }
}

// DELETE - 删除客户记录（仅管理员）
export async function DELETE(request: Request) {
  try {
    const user = await getCurrentUser(request)
    
    if (!user) {
      return NextResponse.json(
        { error: '请先登录' },
        { status: 401 }
      )
    }

    // 检查权限
    if (user.role !== 'admin') {
      return NextResponse.json(
        { error: '权限不足，只有管理员可以删除记录' },
        { status: 403 }
      )
    }

    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')
    
    if (!id) {
      return NextResponse.json(
        { error: '缺少 ID 参数' },
        { status: 400 }
      )
    }

    await prisma.customer.delete({
      where: { id: parseInt(id) }
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json(
      { error: '删除失败' },
      { status: 500 }
    )
  }
}
