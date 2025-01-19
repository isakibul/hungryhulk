import { useEffect, useState } from "react";
import axios from "axios";
import { BlogItem } from "../types";

const useBlog = (): BlogItem[] => {
  const [blogs, setBlogs] = useState<BlogItem[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const cachedData = localStorage.getItem("blogData");
        if (cachedData) {
          setBlogs(JSON.parse(cachedData) as BlogItem[]);
        } else {
          const response = await axios.get<{ data: BlogItem[] }>(
            "https://hungryhulk-server.onrender.com/api/blog"
          );
          const responseData = response.data.data;
          localStorage.setItem("blogData", JSON.stringify(responseData));
          setBlogs(responseData);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, []);

  return blogs;
};

export default useBlog;
