import { useEffect, useState } from "react";
import axios from "axios";
import { MenuItem } from "../types";

const usePopularMenu = (): MenuItem[] => {
  const [popularMenu, setPopularMenu] = useState<MenuItem[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const cachedData = localStorage.getItem("popularMenuData");
        if (cachedData) {
          setPopularMenu(JSON.parse(cachedData) as MenuItem[]);
        } else {
          const response = await axios.get<{ data: MenuItem[] }>(
            "https://hungryhulk-server.onrender.com/api/popularmenu"
          );
          const responseData = response.data.data;
          localStorage.setItem("popularMenuData", JSON.stringify(responseData));
          setPopularMenu(responseData);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    fetchData();
  }, []);

  return popularMenu;
};

export default usePopularMenu;
