import { NextResponse } from 'next/server'

export async function POST() {
  const response = NextResponse.json({ message: '已登出' })
  response.cookies.delete('session')
  return response
}
