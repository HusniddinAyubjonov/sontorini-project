import TabGallery from "../../Companents/second-tab/TabGallery";
import Footer from "../../widgets/footer/Footer";
import Header from "../../widgets/header/Header";
import Navbar from "../../widgets/navbar/Navbar";
import style from "./gallery.module.css";

export default function Gallery() {
  return (
    <div>
      <Navbar />
      <div className={style.container}>
        <header>
          <Header className={style.banner1} headerTitle="галерея" />
        </header>
      </div>
      <TabGallery />

      <Footer />
    </div>
  );
}
