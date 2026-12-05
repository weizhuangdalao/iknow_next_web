import prisma from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";
import { format } from "date-fns";
//获取博客列表
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = Number(searchParams.get("page")) || 1; // 当前页码
    const pageSize = Number(searchParams.get("pageSize")) || 10; // 每页数量
    const [total, list] = await Promise.all([
      prisma.blog.count(), // 获取总数
      prisma.blog.findMany({
        skip: (page - 1) * Number(pageSize), // 跳过前一页的几条数据
        take: pageSize, // 取几条数据
        orderBy: {
          createdAt: "desc", // 按创建时间降序排列
        },
      }),
    ]);

    // 格式化时间
    const newList = list.map(
      (item: { createdAt: string; updatedAt: string }) => {
        return {
          ...item,
          createdAt: format(item.createdAt, "yyyy-MM-dd HH:mm:ss"),
          updatedAt: format(item.updatedAt, "yyyy-MM-dd HH:mm:ss"),
        };
      }
    );
    return NextResponse.json({
      code: 200,
      data: { list: newList, total, page, pageSize },
      message: "获取成功",
    });
  } catch (error) {
    return NextResponse.json({ code: -1, message: error }, { status: 500 });
  }
}

//添加博客
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    console.log("添加博客", body);
    const blog = await prisma.blog.create({
      data: body,
    });

    return NextResponse.json(
      { code: 200, data: blog, message: "创建成功" },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { code: -1, message: error },
      {
        status: 500,
      }
    );
  }
}
