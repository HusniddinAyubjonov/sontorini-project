import { create } from "zustand";
import type { ReviewStore } from "./TypeReviews";

export const useReviewStore = create<ReviewStore>((set) => ({
  reviews: [],
  addReview: (review) => {
    set((state) => {
      const updated = [...state.reviews, review];
      localStorage.setItem("reviews", JSON.stringify(updated));
      return { reviews: updated };
      
    });
  },
  deleteReview: (index) => {
    set((state) => {
      const updated = [...state.reviews];
      updated.splice(index, 1);
      localStorage.setItem("reviews", JSON.stringify(updated));
      return { reviews: updated };
    });
  },
  updateReview: (index, updatedReview) => {
    set((state) => {
      const updated = [...state.reviews];
      updated[index] = updatedReview;
      localStorage.setItem("reviews", JSON.stringify(updated));
      return { reviews: updated };
    });
  },
  loadReviews: () => {
    const data = localStorage.getItem("reviews");
    if (data) {
      try {
        const parsed = JSON.parse(data);
        const validReviews = parsed.filter(
          (r: any) =>
            r &&
            typeof r.text === "string" &&
            typeof r.fullName === "string" &&
            typeof r.country === "string" &&
            typeof r.star === "number"
        );
        set({ reviews: validReviews });
      } catch (e) {
        alert("Ошибка загрузки отзывов из localStorage" + e);
        set({ reviews: [] });
      }
    }
  },
}));
