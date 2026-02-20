import { useEffect, useState } from "react";
import axios from "axios";
import api from "../lib/api";

export function useCachedFetch<T>(endpoint: string, cacheKey: string): T[] {
  const [data, setData] = useState<T[]>([]);

  useEffect(() => {
    const controller = new AbortController();

    try {
      const cached = window.localStorage.getItem(cacheKey);
      if (cached) {
        const parsed = JSON.parse(cached) as T[];
        if (Array.isArray(parsed)) {
          setData(parsed);
        }
      }
    } catch {
      window.localStorage.removeItem(cacheKey);
    }

    const fetchData = async () => {
      try {
        const response = await api.get<{ data: T[] }>(endpoint, {
          signal: controller.signal,
        });
        const items = Array.isArray(response.data.data)
          ? response.data.data
          : [];
        if (!controller.signal.aborted) {
          setData(items);
          try {
            window.localStorage.setItem(cacheKey, JSON.stringify(items));
          } catch {
            // ignore quota errors
          }
        }
      } catch (error) {
        if (!axios.isCancel(error)) {
          console.error(`Error fetching ${endpoint}:`, error);
        }
      }
    };

    void fetchData();

    return () => {
      controller.abort();
    };
  }, [endpoint, cacheKey]);

  return data;
}
