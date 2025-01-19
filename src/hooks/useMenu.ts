import { useEffect, useState } from "react";
import axios from "axios";
import { MenuItem } from "../types";

const useMenu = (): MenuItem[] => {
  const [menu, setMenu] = useState<MenuItem[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const cachedData = localStorage.getItem("menuData");
        if (cachedData) {
          setMenu(JSON.parse(cachedData) as MenuItem[]);
        } else {
          const response = await axios.get<{ data: MenuItem[] }>(
            "https://hungryhulk-server.onrender.com/api/menu"
          );
          const responseData = response.data.data;
          localStorage.setItem("menuData", JSON.stringify(responseData));
          setMenu(responseData);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    fetchData();
  }, []);

  return menu;
};

export default useMenu;
