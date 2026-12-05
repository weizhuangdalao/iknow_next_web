"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

export default function KnowItem() {
  const params = useParams();
  const { knowString } = params;
  const [knowInfo, setKnowInfo] = useState<any>({});

  useEffect(() => {
    setBlogInfo().then((res) => {
      console.log("获取博客列表成功", res);
      setKnowInfo(res);
    });
  }, [knowString]);

  const setBlogInfo = async () => {
    try {
      const response = await fetch(`/api/blog/${knowString}`);
      if (!response.ok) {
        throw new Error("网络错误，无法获取博客列表");
      }
      const { code, data } = await response.json();
      if (code === 200) {
        return data;
      } else {
        return {};
      }
    } catch (error) {
      console.error("获取博客列表失败:", error);
      return {};
    }
  };

  return (
    <div className="min-h-screen py-20">
      <div className="w-[50%]">
        <div>{knowInfo.title}</div>
        <div dangerouslySetInnerHTML={{ __html: knowInfo.content || "" }} />
      </div>
    </div>
  );
}
