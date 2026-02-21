import { BlogItem } from "../types";
import { useCachedFetch } from "./useCachedFetch";

const useBlog = (): BlogItem[] => {
  return useCachedFetch<BlogItem>("/api/blog", "blogData");
};

export default useBlog;
