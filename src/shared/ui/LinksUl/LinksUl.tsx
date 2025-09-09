import { Link } from "react-router";
import style from "./linksUl.module.css";
import { menuTxt, menuTxtPTwo } from "./Constants";

export default function LinksUl() {
  return (
    <div className={style.linksui}>
      <ul>
        {menuTxt.map((item, index) => (
          <li key={index}>
            <Link to={item.href}>{item.title}</Link>
          </li>
        ))}
      </ul>

      <ul>
        {menuTxtPTwo.map((item, index) => (
          <li key={index}>
            <Link to={item.href}>{item.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
