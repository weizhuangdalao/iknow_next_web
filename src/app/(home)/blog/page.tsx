"use client";

import IconFont from "@/components/iconFont";
import SreachInput from "@/components/blog/sreachInput";
import BlogList from "@/components/blog/blogList";
import { useEffect, useMemo, useState } from "react";
import { Tag, Avatar } from "antd";

interface arrayType {
  name: string;
  icon: React.ReactNode;
  link: string;
  id: number;
}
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

const myLanguage: Array<arrayType> = [
  {
    name: "Html",
    icon: <IconFont type="icon-HTML" />,
    link: "/blog/html",
    id: 1,
  },
  {
    name: "Css",
    icon: <IconFont type="icon-css" />,
    link: "/blog/css",
    id: 2,
  },
  {
    name: "JavaScript",
    icon: <IconFont type="icon-JavaScript" />,
    link: "/blog/javascript",
    id: 3,
  },
  {
    name: "Vue",
    icon: <IconFont type="icon-Vue" />,
    link: "/blog/vue",
    id: 4,
  },
  {
    name: "React",
    icon: <IconFont type="icon-React" />,
    link: "/blog/react",
    id: 5,
  },
  {
    name: "Ts",
    icon: <IconFont type="icon-typescript" />,
    link: "/blog/typescript",
    id: 6,
  },
  {
    name: "NodeJs",
    icon: <IconFont type="icon-nodejs-copy" />,
    link: "/blog/nodejs",
    id: 7,
  },
  {
    name: "Webpack",
    icon: <IconFont type="icon-webpack" />,
    link: "/blog/webpack",
    id: 8,
  },
  {
    name: "Vite",
    icon: <IconFont type="icon-vite" />,
    link: "/blog/vite",
    id: 10,
  },
  // {
  //   name: "Vite",
  //   icon: <IconFont type="icon-vite" />,
  //   link: "/blog/vite",
  //   id: 11,
  // },
  // {
  //   name: "Vite",
  //   icon: <IconFont type="icon-vite" />,
  //   link: "/blog/vite",
  //   id: 12,
  // },
];
export default function BlogPage() {
  const [sreachValue, setSreachValue] = useState("");
  const [selectedTags, setSelectedTags] = useState<number[]>([]);
  const [blogList, setBlogList] = useState<Array<BlogItem>>([]); //博客列表

  useEffect(() => {
    getBlogList(sreachValue, selectedTags).then((res) => {
      console.log("获取博客列表成功", res);
      setBlogList(res);
    });
  }, []);

  async function getBlogList(
    sreachValue: string,
    selectedTags: number[]
  ): Promise<Array<BlogItem>> {
    console.log("获取博客列表", sreachValue, selectedTags);
    // 这里可以根据sreachValue和selectedTags来过滤博客列表
    try {
      const params = new URLSearchParams({
        // sreachValue: "",
        // selectedTags: 1
        page: "1",
        pageSize: "10",
      });
      // 模拟获取博客列表
      const response = await fetch(`/api/blog?${params.toString()}`);

      if (!response.ok) {
        throw new Error("网络错误，无法获取博客列表");
      }

      const { code, data } = await response.json();
      if (code !== 200) {
        return [];
      } else {
        return data.list; // 假设返回的数据格式符合BlogItem类型
      }
    } catch (error) {
      console.error("获取博客列表失败:", error);
      return [];
    }
  }
  function handleChange(tagItem: number, checked: boolean) {
    const newSelectedTags = checked
      ? [...selectedTags, tagItem]
      : selectedTags.filter((id) => id !== tagItem);
    setSelectedTags(newSelectedTags);
  }

  const myLanguageTags = useMemo(() => {
    return myLanguage.map((item) => (
      <Tag.CheckableTag
        key={item.id}
        checked={selectedTags.includes(item.id)}
        onChange={(checked) => handleChange(item.id, checked)}
      >
        <div className="flex justify-center items-center">
          <Avatar
            size="small"
            style={{ background: "none" }}
            icon={item.icon}
          />
          <span className="text-white font-bold">{item.name}</span>
        </div>
      </Tag.CheckableTag>
    ));
  }, [selectedTags]);

  return (
    <div className="flex flex-col justify-center w-[50%] mx-auto pt-20 pb-50">
      {/* 表单搜索相关 */}
      <SreachInput {...{ sreachValue, setSreachValue }} />
      {/* 标签搜索 */}
      <div className="flex maoboli mt-5 flex-wrap gap-2 p-5">
        {myLanguageTags}
      </div>
      {/* 博客列表 */}
      <div className="mt-5">
        <BlogList blogList={blogList} />
      </div>
    </div>
  );
}
