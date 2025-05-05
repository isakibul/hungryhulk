import { useEffect, useState } from "react";
import api from "../lib/api";
import { MenuItem } from "../types";

const MENU_CACHE_KEY = "menuData";

const useMenu = (): MenuItem[] => {
  const [menu, setMenu] = useState<MenuItem[]>([]);

  useEffect(() => {
    let isMounted = true;

    const cachedData = localStorage.getItem(MENU_CACHE_KEY);
    if (cachedData) {
      try {
        setMenu(JSON.parse(cachedData) as MenuItem[]);
      } catch {
        localStorage.removeItem(MENU_CACHE_KEY);
      }
    }

    const fetchData = async () => {
      try {
        const response = await api.get<{ data: MenuItem[] }>("/api/menu");
        const responseData = response.data.data ?? [];
        if (isMounted) {
          localStorage.setItem(MENU_CACHE_KEY, JSON.stringify(responseData));
          setMenu(responseData);
        }
      } catch (error) {
        console.error("Error fetching menu data:", error);
      }
    };

    fetchData();

    return () => {
      isMounted = false;
    };
  }, []);

  return menu;
};

export default useMenu;
