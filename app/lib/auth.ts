import bcrypt from 'bcryptjs'

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12)
}

export async function verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
  return bcrypt.compare(password, hashedPassword)
}

export async function createSession(userId: number, role: string) {
  // 简单的 session 实现（生产环境建议使用 JWT）
  const sessionData = {
    userId,
    role,
    expires: Date.now() + 24 * 60 * 60 * 1000 // 24 小时过期
  }
  return Buffer.from(JSON.stringify(sessionData)).toString('base64')
}

export async function verifySession(sessionToken: string) {
  try {
    const decoded = Buffer.from(sessionToken, 'base64').toString('utf-8')
    const session = JSON.parse(decoded)
    
    if (session.expires < Date.now()) {
      return null
    }
    
    return {
      userId: session.userId,
      role: session.role
    }
  } catch {
    return null
  }
}
