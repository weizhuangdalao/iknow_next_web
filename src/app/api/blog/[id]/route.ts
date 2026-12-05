import prisma from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

// 获取博客详情
export async function GET(
  _: NextRequest,
  { params }: { params: { id: string } }
) {
  const { id } = await params;
  try {
    const blog = await prisma.blog.findUnique({
      where: {
        id: Number(id),
      },
    });
    return blog
      ? NextResponse.json({ code: 200, data: blog })
      : NextResponse.json({ code: -1, message: "博客不存在" }, { status: 404 });
  } catch (error) {
    return NextResponse.json({ code: -1, message: error }, { status: 500 });
  }
}

// 更新博客
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const { id } = await params;
  try {
    const body = await request.json();
    const blog = await prisma.blog.update({
      where: {
        id: Number(id),
      },
      data: {
        ...body,
      },
    });
    return NextResponse.json({ code: 200, data: blog, message: "更新成功" });
  } catch (error) {
    return NextResponse.json({ code: -1, message: error }, { status: 500 });
  }
}
//删除博客
export async function DELETE(
  _: NextRequest,
  { params }: { params: { id: string } }
) {
  const { id } = await params;
  try {
    const blog = await prisma.blog.delete({
      where: {
        id: Number(id),
      },
    });
    return NextResponse.json({ code: 200, data: blog, message: "删除成功" });
  } catch (error) {
    return NextResponse.json({ code: -1, message: error }, { status: 500 });
  }
}
