import Navbar from "../../widgets/navbar/Navbar";
import Footer from "../../widgets/footer/Footer";
import txtRightImg from "../../shared/icons/circle-right.svg";
import txtLeftImg from "../../shared/icons/circle-left.svg";
import TitleText from "../../shared/ui/TitleText/TitleText";
import style from "./notFoundPage.module.css";

export default function NotFoundPage() {
  return (
    <div>
      <Navbar />
      <main>
        <section className={style.container}>
          <div className={style.title}>
            <TitleText
              imageLeft={txtLeftImg}
              titleText="404"
              imageRight={txtRightImg}
            />
            <p>
              Страницу, которую вы искали, похитили пираты. <br /> Попробуйте
              найти, то что было потеряно.
            </p>

            <input
              type="text"
              placeholder="&#128269;  Найти"
            />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
