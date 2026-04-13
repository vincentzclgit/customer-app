import { NextResponse } from 'next/server'
import { prisma } from '@/app/lib/prisma'
import { hashPassword } from '@/app/lib/auth'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { username, password, role } = body

    if (!username || !password) {
      return NextResponse.json(
        { error: '用户名和密码不能为空' },
        { status: 400 }
      )
    }

    // 检查用户是否已存在
    const existingUser = await prisma.user.findUnique({
      where: { username }
    })

    if (existingUser) {
      return NextResponse.json(
        { error: '用户名已存在' },
        { status: 400 }
      )
    }

    // 加密密码
    const hashedPassword = await hashPassword(password)

    // 创建用户（第一个用户自动成为管理员）
    const userCount = await prisma.user.count()
    const userRole = userCount === 0 ? 'admin' : (role || 'user')

    const user = await prisma.user.create({
      data: {
        username,
        password: hashedPassword,
        role: userRole
      }
    })

    return NextResponse.json({
      message: '注册成功',
      userId: user.id,
        role: user.role
    })
  } catch (error) {
    console.error('注册失败:', error)
    return NextResponse.json(
      { error: '注册失败' },
      { status: 500 }
    )
  }
}
