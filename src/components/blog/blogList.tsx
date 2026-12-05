"use client";
import { Avatar } from "antd";
import Link from "next/link";
import { isEven } from "@/utils/index";

interface BlogItem {
  id: number; // 文章ID
  title: string; // 文章标题
  content: string; // 文章内容(可以是Markdown或HTML)
  summary?: string; // 文章摘要(可选)
  slug?: string; // 用于SEO友好的URL
  isPublished: boolean; // 是否发布
  publishedAt: string; // 发布时间
  createdAt: string; //创建时间
  updatedAt: string; //更新时间
  authorId: number; // 关联用户(作者)
}

export default function BlogList({blogList}: { blogList: BlogItem[] }) {
  return (
    <div className="flex flex-col gap-4">
      {blogList.map((item: BlogItem, index: number) => (
        <Link
          href={`/blog/${item.id}`}
          key={item.id}
          className={`flex maoboli p-5 ${isEven(index) ? 'flex-row-reverse' : ''}`}
        >
          <Avatar
            size={100}
            src={`https://api.dicebear.com/7.x/miniavs/svg?seed=${index}`}
            className="min-w-[100px]"
          />
          <div className="flex flex-col justify-around gap-2">
            <h1 className="text-2xl font-bold">{item.title}</h1>
            <h1 className="text-sm">{item.summary}</h1>
          </div>
        </Link>
      ))}
    </div>
  );
};