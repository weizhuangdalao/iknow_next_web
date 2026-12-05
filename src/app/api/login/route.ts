import { NextRequest, NextResponse } from "next/server";
import bcrypt from 'bcryptjs'; // 需要安装: npm install bcryptjs @types/bcryptjs

// 模拟用户数据 - 实际项目中应该从数据库获取
const users = [
  {
    id: 1,
    username: "admin",
    // 这里应该存储加密后的密码，而不是明文
    // 例如使用: await bcrypt.hash("123456", 10)
    passwordHash: "$2a$10$8K5pJyCZBqQrn3ON3ZgpruO5L7iOGsXM3wF7fQQhBF2vEaH9DpUzK", // "123456"的hash值
  }
];

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();
    const { username, password } = data;

    // 验证输入
    if (!username || !password) {
      return NextResponse.json(
        { code: -1, message: "用户名和密码不能为空" },
        { status: 400 }
      );
    }

    // 查找用户
    const user = users.find(u => u.username === username);
    
    if (!user || !bcrypt.compareSync(password, user.passwordHash)) {
      return NextResponse.json(
        { code: -1, message: "用户名或密码错误" },
        { status: 401 }
      );
    }

    // 生成JWT token - 需要安装: npm install jsonwebtoken @types/jsonwebtoken
    const jwt = require('jsonwebtoken');
    const token = jwt.sign(
      { userId: user.id, username: user.username },
      process.env.JWT_SECRET || 'your-secret-key-here', // 应该使用环境变量中的密钥
      { expiresIn: '24h' }
    );

    // 设置安全cookie
    const response = NextResponse.json({
      code: 0,
      message: "登录成功",
      token,
      user: { id: user.id, username: user.username }
    });

    // 设置HttpOnly cookie（可选，取决于需求）
    // response.cookies.set('auth-token', token, {
    //   httpOnly: true,
    //   secure: process.env.NODE_ENV === 'production',
    //   maxAge: 60 * 60 * 24, // 24小时
    //   sameSite: 'strict',
    //   path: '/',
    // });

    return response;
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json(
      { code: -1, message: "服务器错误" },
      { status: 500 }
    );
  }
}

// 处理OPTIONS预检请求
export async function OPTIONS(request: NextRequest) {
  return new Response(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': process.env.NODE_ENV === 'production' ? '你的域名.com' : '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'X-Requested-With, Content-Type, Accept, Authorization',
    },
  });
}