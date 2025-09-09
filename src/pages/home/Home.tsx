import Footer from "../../widgets/footer/Footer";
import Navbar from "../../widgets/navbar/Navbar";
import style from "./Home.module.css";
import txtRightImg from "../../shared/icons/circle-right.svg";
import txtLeftImg from "../../shared/icons/circle-left.svg";
import TitleText from "../../shared/ui/TitleText/TitleText";
import Header from "../../widgets/header/Header";
import Cards from "../../Companents/cards/SliderCarousel";
import { Link } from "react-router";
import { useState } from "react";
import TabBox from "../../Companents/tabs/TabBox";
import video from "../../../public/video.mp4";
import { liked } from "./Constants";

export default function Home() {
  const [selectedImage, setSelectedImage] = useState(liked[0].image);

  const handleSelect = (image: string) => {
    setSelectedImage(image);
  };

  return (
    <div>
      <Navbar />
      <section className={style.container}>
        <Header
          className={style.banner1}
          headerTitle="Комфортный отдых в Крыму"
        />
      </section>
      <section className={style.container}>
        <TitleText
          imageLeft={txtLeftImg}
          titleText="Номера"
          subtitleText="Выбери свой номер"
          imageRight={txtRightImg}
        />
      </section>

      <section>
        <Cards />
      </section>

      <section className={style.container}>
        <Link to="/number">
          <h1 className={style.LearnMoreHome}>смотреть еще</h1>
        </Link>
      </section>

      <section className={style.container}>
        <TitleText titleText="вам понравится у нас " />
        <div className={style.LikedBoxs}>
          <div className={style.LikedBoxP}>
            {liked.map((info, key) => (
              <div className={style.likedBox} key={key}>
                <span onClick={() => handleSelect(info.image)}>
                  <h1>{info.id}</h1>
                  <h2>{info.info}</h2>
                </span>
                <Link to="/number">
                  <p>{info.goHref}</p>
                </Link>
              </div>
            ))}
          </div>

          <div style={{ marginTop: "20px" }}>
            <img
              src={selectedImage}
              alt="Selected"
              className={style.selectedImage}
            />
          </div>
        </div>
      </section>

      <section className={style.activeRelax}>
        <div className={style.container}>
          <TitleText titleText="Активный отдых в отеле санторини" />
          <TabBox />
        </div>
      </section>

      <section>
        <div className={style.container}>
          <TitleText
            titleText="посмотрите Обзорное видео о нашем отеле"
            imageLeft={txtLeftImg}
            imageRight={txtRightImg}
          />
          <video src={video} controls autoPlay loop muted>
            Ваш браузер не поддерживает видео.
          </video>
        </div>
        <hr className={style.hrFooter} />
      </section>

      <Footer />
    </div>
  );
}
