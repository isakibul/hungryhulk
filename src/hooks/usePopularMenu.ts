import { useEffect, useState } from "react";
import api from "../lib/api";
import { MenuItem } from "../types";

const POPULAR_MENU_CACHE_KEY = "popularMenuData";

const usePopularMenu = (): MenuItem[] => {
  const [popularMenu, setPopularMenu] = useState<MenuItem[]>([]);

  useEffect(() => {
    let isMounted = true;

    const cachedData = localStorage.getItem(POPULAR_MENU_CACHE_KEY);
    if (cachedData) {
      try {
        setPopularMenu(JSON.parse(cachedData) as MenuItem[]);
      } catch {
        localStorage.removeItem(POPULAR_MENU_CACHE_KEY);
      }
    }

    const fetchData = async () => {
      try {
        const response = await api.get<{ data: MenuItem[] }>("/api/popularmenu");
        const responseData = response.data.data ?? [];
        if (isMounted) {
          localStorage.setItem(
            POPULAR_MENU_CACHE_KEY,
            JSON.stringify(responseData)
          );
          setPopularMenu(responseData);
        }
      } catch (error) {
        console.error("Error fetching popular menu data:", error);
      }
    };

    fetchData();

    return () => {
      isMounted = false;
    };
  }, []);

  return popularMenu;
};

export default usePopularMenu;
