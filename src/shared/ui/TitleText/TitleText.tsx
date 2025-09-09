import style from "./titleText.module.css";
import type { ITexts } from "./TypeTitle";

export default function TitleText({
  imageLeft,
  titleText,
  subtitleText,
  imageRight,
}: ITexts) {
  return (
    <>
      <div className={style.titleBox}>
        <img src={imageLeft} alt="" />
        <div>
          <h1>{titleText}</h1>
          <h2>{subtitleText}</h2>
        </div>
        <img src={imageRight} alt="" />
      </div>
    </>
  );
}
