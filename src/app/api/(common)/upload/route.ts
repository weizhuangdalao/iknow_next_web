import { NextResponse } from "next/server";
import path from "path";
import fs from "fs/promises";

export async function POST(request: Request) {
  const formData = await request.formData();
  console.log("请求参数", formData);
  const file = formData.get("file") as File;
  if (!file) {
    return NextResponse.json(
      {
        code: -1,
        message: "文件未上传",
      },
      { status: 500 }
    );
  }

  try {
    //上传文件的目录
    const uploadDir = path.join(
      process.cwd(),
      "public",
      "uploads",
      "accountsImg"
    );

    //读取文件内容
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    //生成文件名
    const fileName = `${Date.now()}-${file.name}`;
    //生成文件路径
    const filePath = path.join(uploadDir, fileName);
    //写入文件
    await fs.writeFile(filePath, buffer);
    //返回文件名和路径
    const resFilePath = new URL(`/uploads/accountsImg/${fileName}`, process.env.LOCAL_URL);
    return NextResponse.json(
      {
        code: 200,
        message: "上传成功",
        data: { fileName, filePath: resFilePath },
      },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        code: -1,
        message: error,
      },
      { status: 500 }
    );
  }
}
