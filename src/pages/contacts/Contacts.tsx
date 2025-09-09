import { useState } from "react";
import { useForm } from "react-hook-form";
import styles from "./Contacts.module.css";
import { yupResolver } from "@hookform/resolvers/yup";
import type { FormValues } from "./TypeContacts";
import { schema } from "./Schema";
import logo from "../../assets/icon/logoModal.svg";
import Navbar from "../../widgets/navbar/Navbar";
import Header from "../../widgets/header/Header";
import Footer from "../../widgets/footer/Footer";

export default function Contacts() {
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
          <h1>свяжитесь с нами</h1>
        </div>
      </div>

      <div className={styles.formBox}>
        <span>
          <h3>/// 298690, Россия, Крым, г. Ялта, пгт Форос, Форосский спуск, 1</h3>
          <h4>/// +7 (912) 038-80-44</h4>
          <p>/// santorinihotel@mail.ru</p>
        </span>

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

            <div>
              <textarea
                id="comment"
                className={styles.commentInput}
                placeholder="Ваш комментарий"
                {...register("massage")}
                disabled={isSubmitting}
              />
              <p className={styles["error-text"]}>{errors.massage?.message}</p>
            </div>

            <label className={styles.note}>
              <input
                type="checkbox"
                {...register("agree")}
                disabled={isSubmitting}
              />{" "}
              Нажимая на кнопку, вы автоматически соглашаетесь{" "}
              <a href="#" className={styles.link}>
                с Политикой конфиденциальности
              </a>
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
      </div>

      <Footer />
    </div>
  );
}
