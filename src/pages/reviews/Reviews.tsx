import style from "./Reviews.module.css";
import Footer from "../../widgets/footer/Footer";
import Navbar from "../../widgets/navbar/Navbar";
import Header from "../../widgets/header/Header";
import { stars } from "./Constants";
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { schema } from "./Schema";
import { yupResolver } from "@hookform/resolvers/yup";
import { useReviewStore } from "./Store";
import type { FormData, IReviews } from "./TypeReviews";

// ✅ Импорты для Toastify
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function Reviews() {
  const [rating, setRating] = useState<number>(0);
  const [isEditing, setIsEditing] = useState<number | null>(null);
  const { reviews, addReview, deleteReview, updateReview, loadReviews } =
    useReviewStore();

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: yupResolver(schema),
  });

  useEffect(() => {
    try {
      loadReviews();
    } catch (e) {
      toast.error("Ошибка загрузки отзывов из localStorage");
    }
  }, [loadReviews]);

  const onSubmit = (data: FormData) => {
    const newReview: IReviews = {
      fullName: data.name,
      text: data.text,
      country: "Крым",
      star: rating,
    };

    if (isEditing !== null) {
      updateReview(isEditing, newReview);
      toast.info("Отзыв обновлён!");
      setIsEditing(null);
    } else {
      addReview(newReview);
      toast.success("Отзыв добавлен!");
    }

    reset();
    setRating(0);
  };

  const handleStarClick = (star: number) => {
    setRating(star);
    setValue("star", star);
  };

  return (
    <div>
      <Navbar />
      <ToastContainer position="top-right" autoClose={3000} />

      <header>
        <header className={style.container}>
          <Header className={style.banner1} />
        </header>
        <div className={style.container}>
          <div className={style.headerText}>
            <h1>отзывы о santorini</h1>
          </div>
        </div>
      </header>

      <main>
        <section>
          <div className={style.container}>
            <form onSubmit={handleSubmit(onSubmit)}>
              <div className={style.starsBox}>
                {stars.map((star) => (
                  <span
                    key={star}
                    onClick={() => handleStarClick(star)}
                    style={{ cursor: "pointer", fontSize: "2rem" }}
                  >
                    {star <= rating ? "★" : "☆"}
                  </span>
                ))}
              </div>
              {errors.star && (
                <p className={style.error}>{errors.star.message}</p>
              )}

              <input type="text" placeholder="Имя" {...register("name")} />
              {errors.name && (
                <p className={style.error}>{errors.name.message}</p>
              )}

              <input type="text" placeholder="Отзыв" {...register("text")} />
              {errors.text && (
                <p className={style.error}>{errors.text.message}</p>
              )}

              <button type="submit">
                {isEditing !== null ? "Сохранить изменения" : "Оставить отзыв"}
              </button>

              {isEditing !== null && (
                <button
                  type="button"
                  onClick={() => {
                    reset();
                    setRating(0);
                    setIsEditing(null);
                  }}
                >
                  Отменить
                </button>
              )}
            </form>
          </div>
        </section>

        <section className={style.container}>
          <div>
            {reviews.length === 0 && (
              <p className={style.noReviews}>Пока нет отзывов</p>
            )}
            {reviews.map((review, index) => (
              <div key={index} className={style.review}>
                <div className={style.stars}>
                  {"★".repeat(review.star) + "☆".repeat(5 - review.star)}
                </div>

                <p className={style.text}>{review.text}</p>

                <p className={style.author}>
                  {review.fullName}, {review.country}
                </p>

                <button
                  className={style.edit}
                  onClick={() => {
                    setValue("name", review.fullName);
                    setValue("text", review.text);
                    setValue("star", review.star);
                    setRating(review.star);
                    setIsEditing(index);
                  }}
                >
                  Изменить
                </button>

                <button
                  className={style.delete}
                  onClick={() => {
                    deleteReview(index);
                    toast.error("Отзыв удалён");
                  }}
                >
                  Удалить
                </button>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
