import { ReviewItem } from "../types";
import { useCachedFetch } from "./useCachedFetch";

const useReview = (): ReviewItem[] => {
  return useCachedFetch<ReviewItem>("/api/review", "reviewData");
};

export default useReview;
