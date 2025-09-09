import Footer from "../../widgets/footer/Footer";
import Navbar from "../../widgets/navbar/Navbar";
import style from "./NumberPage.module.css";
import Header from "../../widgets/header/Header";
import TitleText from "../../shared/ui/TitleText/TitleText";
import txtRightImg from "../../shared/icons/circle-right.svg";
import txtLeftImg from "../../shared/icons/circle-left.svg";
import CardNumber from "../../Companents/card-number-page/CardNumber";

export default function NumberPage() {
  return (
    <div>
      <Navbar />
      <header className={style.container}>
        <Header
          className={style.banner1}
          headerTitle="Комфортный отдых в Крыму"
        />
      </header>

      <section className={style.container}>
        <TitleText
          imageLeft={txtLeftImg}
          titleText="Номера"
          subtitleText="Выбери свой номер"
          imageRight={txtRightImg}
        />
      </section>
      <CardNumber/>
      <Footer />
    </div>
  );
}
