import { useEffect, useState } from "react";
import api from "../lib/api";
import { ReviewItem } from "../types";

const REVIEW_CACHE_KEY = "reviewData";

const useReview = (): ReviewItem[] => {
  const [review, setReview] = useState<ReviewItem[]>([]);

  useEffect(() => {
    let isMounted = true;

    const cachedData = localStorage.getItem(REVIEW_CACHE_KEY);
    if (cachedData) {
      try {
        setReview(JSON.parse(cachedData) as ReviewItem[]);
      } catch {
        localStorage.removeItem(REVIEW_CACHE_KEY);
      }
    }

    const fetchData = async () => {
      try {
        const response = await api.get<{ data: ReviewItem[] }>("/api/review");
        const responseData = response.data.data ?? [];
        if (isMounted) {
          localStorage.setItem(REVIEW_CACHE_KEY, JSON.stringify(responseData));
          setReview(responseData);
        }
      } catch (error) {
        console.error("Error fetching review data:", error);
      }
    };

    fetchData();

    return () => {
      isMounted = false;
    };
  }, []);

  return review;
};

export default useReview;
