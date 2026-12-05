import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// 如果在函数内部使用 `await`，此函数可以标记为 `async`
export function middleware(request: NextRequest) {
  console.log('middleware','🚀')
  console.log(request.nextUrl.pathname)
  
  const response = NextResponse.next()
  
  // 添加安全头
  response.headers.set('X-Frame-Options', 'DENY')
  response.headers.set('X-Content-Type-Options', 'nosniff')
  response.headers.set('Referrer-Policy', 'origin-when-cross-origin')
  response.headers.set('Permissions-Policy', 'geolocation=(self)')
  
  // 设置CORS策略
  response.headers.set('Access-Control-Allow-Origin', process.env.NODE_ENV === 'production' ? '你的域名.com' : '*')
  response.headers.set('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS')
  response.headers.set('Access-Control-Allow-Headers', 'X-Requested-With, Content-Type, Accept, Authorization')
  
  return response
}

// 查看下面的"匹配路径"了解更多
export const config = {
  // 匹配所有路径
  matcher: ['/((?!api|static|.*\\..*|_next).*)'],
}