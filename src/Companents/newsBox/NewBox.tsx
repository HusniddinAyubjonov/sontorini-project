import React, { useState } from "react";
import style from "./NewBox.module.css";
import { Link } from "react-router";
import { newsBox } from "./constants";

export default function NewBox() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? newsBox.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === newsBox.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className={style.container}>
      <div className={style.slider}>
        <div className={style.boxs}>
          <img
            src={newsBox[currentIndex].image}
            alt={newsBox[currentIndex].title}
          />
          <span>
            <h2>{newsBox[currentIndex].title}</h2>
            <p>{newsBox[currentIndex].subTitle}</p>
            <Link to={newsBox[currentIndex].goHref}>Читать новость</Link>
          </span>
        </div>
      </div>

      <div className={style.btns}>
        <button onClick={handlePrev}>←</button>
        <span>
          {newsBox.map((_, index) => (
            <h3
              key={index}
              className={index === currentIndex ? style.active : ""}
              onClick={() => setCurrentIndex(index)}
              style={{ cursor: "pointer" }}
            >
              {index + 1}
            </h3>
          ))}
        </span>
        <button onClick={handleNext}>→</button>
      </div>
    </div>
  );
}
