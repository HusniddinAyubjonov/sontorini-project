import style from "./header.module.css";
import type { IHeader } from "./TypeHeader";

export default function Header({ className, headerTitle }: IHeader) {
  return (
    <div>
      <header className={className}>
        <div className={style.banner}></div>
        <h1>{headerTitle}</h1>
      </header>
    </div>
  );
}
