import style from "./SliderCarousel.module.css";
import Button from "../../shared/ui/Button/Button";
import { useState } from "react";
import { SliderCarousel } from "./Constants";
import type { ICard } from "./TypeSliderCarousel";

export default function Cards() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const cardWidth = 408 + 44;
  const visibleCards = 3;
  const maxIndex = SliderCarousel.length - visibleCards;

  const next = () => {
    setCurrentIndex((prev) => (prev < maxIndex ? prev + 1 : prev));
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : 0));
  };

  return (
    <div className={style.container}>
      <div className={style.sliderWrapper}>
        <div className={style.cards}>
          <div
            className={style.cardsInner}
            style={{ transform: `translateX(-${currentIndex * cardWidth}px)` }}
          >
            {SliderCarousel.map((card: ICard, idx: number) => (
              <div key={idx} className={style.card}>
                <img
                  src={card.image}
                  alt={card.typeRoom}
                  className={style.image}
                />
                <span>
                  <h3>{card.typeRoom}</h3>
                  <p>{card.txtKVM}</p>
                  <hr />
                  <p>👤 {card.people}</p>
                  <hr />
                  <p>{card.veiwType}</p>
                </span>
                <div className={style.cardBtns}>
                  <Button
                    title="забронировать"
                    className={style.cardBtn}
                    hrefTo="/booking"
                  />
                  <Button
                    title="подробнее"
                    className={style.cardBtn2}
                    hrefTo="/404"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className={style.sliderBtns}>
        <button className={style.prevBtn} onClick={prev}>
          ←
        </button>
        <button className={style.nextBtn} onClick={next}>
          →
        </button>
      </div>
    </div>
  );
}
