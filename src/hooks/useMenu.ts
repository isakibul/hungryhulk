import { MenuItem } from "../types";
import { useCachedFetch } from "./useCachedFetch";

const useMenu = (): MenuItem[] => {
  return useCachedFetch<MenuItem>("/api/menu", "menuData");
};

export default useMenu;
