import { useEffect, useState } from "react";
import api from "../lib/api";
import { BlogItem } from "../types";

const BLOG_CACHE_KEY = "blogData";

const useBlog = (): BlogItem[] => {
  const [blogs, setBlogs] = useState<BlogItem[]>([]);

  useEffect(() => {
    let isMounted = true;

    const cachedData = localStorage.getItem(BLOG_CACHE_KEY);
    if (cachedData) {
      try {
        setBlogs(JSON.parse(cachedData) as BlogItem[]);
      } catch {
        localStorage.removeItem(BLOG_CACHE_KEY);
      }
    }

    const fetchData = async () => {
      try {
        const response = await api.get<{ data: BlogItem[] }>("/api/blog");
        const responseData = response.data.data ?? [];
        if (isMounted) {
          localStorage.setItem(BLOG_CACHE_KEY, JSON.stringify(responseData));
          setBlogs(responseData);
        }
      } catch (error) {
        console.error("Error fetching blog data:", error);
      }
    };

    fetchData();

    return () => {
      isMounted = false;
    };
  }, []);

  return blogs;
};

export default useBlog;
