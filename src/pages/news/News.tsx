import NewBox from "../../Companents/newsBox/NewBox";
import TitleText from "../../shared/ui/TitleText/TitleText";
import Footer from "../../widgets/footer/Footer";
import Navbar from "../../widgets/navbar/Navbar";
import style from "./News.module.css";

export default function News() {
  return (
    <div>
      <Navbar />
      <section className={style.container}>
        <div className={style.headTitle}>
          <TitleText titleText="новости" />
        </div>
        <NewBox/>
      </section>
      <Footer />
    </div>
  );
}
