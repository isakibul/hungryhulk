import { MenuItem } from "../types";
import { useCachedFetch } from "./useCachedFetch";

const usePopularMenu = (): MenuItem[] => {
  return useCachedFetch<MenuItem>("/api/popularmenu", "popularMenuData");
};

export default usePopularMenu;
