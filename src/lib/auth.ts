import { NextRequest } from 'next/server';
import jwt from 'jsonwebtoken';

// 验证JWT token的函数
export function verifyToken(token: string) {
  try {
    const secret = process.env.JWT_SECRET || 'your-secret-key-here';
    return jwt.verify(token, secret) as { userId: number; username: string };
  } catch (error) {
    console.error('Token verification error:', error);
    return null;
  }
}

// 从请求中提取token的函数
export function getTokenFromRequest(request: NextRequest): string | null {
  // 尝试从Authorization header获取token
  const authHeader = request.headers.get('authorization');
  if (authHeader && authHeader.startsWith('Bearer ')) {
    return authHeader.substring(7, authHeader.length);
  }

  // 如果header中没有，则尝试从cookie获取（如果适用）
  // const cookieHeader = request.headers.get('cookie');
  // if (cookieHeader) {
  //   const cookies = parseCookies(cookieHeader);
  //   return cookies['auth-token'] || null;
  // }

  return null;
}

// 检查用户是否已认证
export function isAuthenticated(request: NextRequest): boolean {
  const token = getTokenFromRequest(request);
  if (!token) {
    return false;
  }

  const decoded = verifyToken(token);
  return decoded !== null;
}