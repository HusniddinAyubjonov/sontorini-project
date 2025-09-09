import style from "./LearnMore.module.css";
import { useState } from "react";
import { cardNumber } from "./constants";
import type { INumberCard } from "./TypeLearnMore";

export default function LearnMore() {
  const [visibleCount, setVisibleCount] = useState(6);

  const visibleProducts = cardNumber.slice(0, visibleCount);

  const handleShowMore = () => {
    setVisibleCount((prev) => Math.min(prev + 6, cardNumber.length));
  };

  return (
    <div className={style.container}>
      <div className={style.imgsBox}>
        {visibleProducts.map((card: INumberCard) => (
          <div key={card.id} className={style.imgs}>
            <img
              src={card.image}
              alt={card.image}
              className={style[`image${length}`]}
            />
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
