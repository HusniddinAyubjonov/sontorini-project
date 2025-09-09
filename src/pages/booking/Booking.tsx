import { useState } from "react";
import { useForm } from "react-hook-form";
import styles from "./Booking.module.css";
import { yupResolver } from "@hookform/resolvers/yup";
import type { FormValues } from "./TypeBooking";
import { schema } from "./Schema";
import logo from "../../assets/icon/logoModal.svg";
import Navbar from "../../widgets/navbar/Navbar";
import Header from "../../widgets/header/Header";
import Footer from "../../widgets/footer/Footer";

export default function Booking() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: yupResolver(schema),
    mode: "onChange",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const onSubmit = (data: FormValues) => {
    console.log("Данные бронирования:", data);
    setIsSubmitted(true);
    reset();

    setTimeout(() => {
      setIsSubmitted(false);
    }, 5000);
  };

  const closeSuccess = () => {
    setIsSubmitted(false);
  };

  return (
    <div className={styles.container}>
      <Navbar />

      <header className={styles.container}>
        <Header className={styles.banner1} />
      </header>
      <div className={styles.container}>
        <div className={styles.headerText}>
          <h1>Бронирование</h1>
        </div>
      </div>
      {!isSubmitted ? (
        <form
          className={styles.formWrapper}
          onSubmit={handleSubmit(onSubmit)}
          noValidate
        >
          <input
            className={styles.input}
            type="text"
            placeholder="Ваше имя"
            {...register("name")}
            disabled={isSubmitting}
          />
          <p className={styles["error-text"]}>{errors.name?.message}</p>

          <input
            className={styles.input}
            type="tel"
            placeholder="Ваш телефон"
            {...register("phone")}
            disabled={isSubmitting}
          />
          <p className={styles["error-text"]}>{errors.phone?.message}</p>

          <div className={styles.row}>
            <input
              className={styles.input}
              type="date"
              {...register("checkIn")}
              disabled={isSubmitting}
            />
            <input
              className={styles.input}
              type="date"
              {...register("checkOut")}
              disabled={isSubmitting}
            />
          </div>
          <p className={styles["error-text"]}>
            {errors.checkIn?.message || errors.checkOut?.message}
          </p>

          <div className={styles.row}>
            <select
              {...register("adults")}
              className={styles.select}
              disabled={isSubmitting}
            >
              <option value="">Взрослые</option>
              <option value="0">0</option>
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="больше 4">больше 4</option>
            </select>
            <select
              {...register("children")}
              className={styles.select}
              disabled={isSubmitting}
            >
              <option value="">Дети до 12 лет</option>
              <option value="0">0</option>
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="больше 4">больше 4</option>
            </select>
          </div>
          <p className={styles["error-text"]}>
            {errors.adults?.message || errors.children?.message}
          </p>

          <select
            {...register("roomType")}
            className={styles.select}
            disabled={isSubmitting}
          >
            <option value="">Выберите тип номера</option>
            <option value="standard">Стандарт</option>
            <option value="luxe">Люкс</option>
            <option value="deluxe">Делюкс</option>
          </select>
          <p className={styles["error-text"]}>{errors.roomType?.message}</p>

          <label className={styles.note}>
            <input
              type="checkbox"
              {...register("agree")}
              disabled={isSubmitting}
            />
            <span>
              Нажимая на кнопку, вы автоматически соглашаетесь{" "}
              <a href="#" className={styles.link}>
                с Политикой конфиденциальности
              </a>
            </span>
          </label>
          <p className={styles["error-text"]}>{errors.agree?.message}</p>

          <button
            type="submit"
            className={styles.button}
            disabled={isSubmitting}
          >
            {isSubmitting ? "Отправка..." : "Забронировать"}
          </button>
        </form>
      ) : (
        <div className={styles.successModal}>
          <button className={styles.closeButton} onClick={closeSuccess}>
            ✕
          </button>
          <img src={logo} alt="" />
          <p className={styles.successText}>
            Ваши данные отправлены,
            <br /> мы свяжемся с Вами <br /> в ближайшее время
          </p>
        </div>
      )}

      <Footer />
    </div>
  );
}
