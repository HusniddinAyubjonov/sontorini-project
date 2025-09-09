import LearnMore from "../../Companents/learn-more-active-relaxing/LearnMore";
import Footer from "../../widgets/footer/Footer";
import Header from "../../widgets/header/Header";
import Navbar from "../../widgets/navbar/Navbar";
import style from "./activeRelaxing.module.css";

export default function ActiveRelaxing() {
  return (
    <div>
      <Navbar />
      <header className={style.container}>
        <Header className={style.banner1} />
      </header>
      <div className={style.container}>
        <div className={style.headerText}>
          <h1>активный отдых</h1>
        </div>
      </div>
      <LearnMore/>
      <Footer />
    </div>
  );
}
