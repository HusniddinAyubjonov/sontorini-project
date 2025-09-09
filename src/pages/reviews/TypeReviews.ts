export interface FormData {
  name: string;
  text: string;
  star: number;
}

export interface IReviews {
  fullName: string;
  text: string;
  country: string;
  star: number;
}

export interface ReviewStore {
  reviews: IReviews[];
  addReview: (review: IReviews) => void;
  deleteReview: (index: number) => void;
  updateReview: (index: number, updated: IReviews) => void;
  loadReviews: () => void;
}
