import style from "./CardNumber.module.css";
import Button from "../../shared/ui/Button/Button";
import { useState } from "react";
import { cardNumber } from "./constants";
import type { INumberCard } from "./TypeNumberPageCard";

export default function CardNumber() {
  const [visibleCount, setVisibleCount] = useState(6);

  const visibleProducts = cardNumber.slice(0, visibleCount);

  const handleShowMore = () => {
    setVisibleCount((prev) => Math.min(prev + 6, cardNumber.length));
  };

  return (
    <div className={style.container}>
      <div className={style.CardsBox}>
        {visibleProducts.map((card: INumberCard) => (
          <div key={card.id} className={style.card}>
            <img src={card.image} alt={card.typeRoom} className={style.image} />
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

      {visibleCount < cardNumber.length && (
        <button className={style.learnMore} onClick={handleShowMore}>
          Смотреть еще
        </button>
      )}
    </div>
  );
}
