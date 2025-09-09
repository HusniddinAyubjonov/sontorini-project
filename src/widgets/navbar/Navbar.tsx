import style from "./navbar.module.css";
import burgerMenuImg from "../../shared/icons/burger-icon.svg";
import burgerMenuXImg from "../../shared/icons/burger-iconX.svg";
import logo from "../../shared/icons/logo.svg";
import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPhone } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router";
import Button from "../../shared/ui/Button/Button";
import LinksUl from "../../shared/ui/LinksUl/LinksUl";
import imgNav from "../../../public/favicon.svg";
import SocialLink from "../../shared/ui/SocialLinks/SocialLink";

export default function Navbar() {
  const [burderMenu, setBurderMenu] = useState(false);

  return (
    <nav>
      <div className={style.container}>
        <div className={style.navigation}>
          <div className={style.navLogos}>
            <button onClick={() => setBurderMenu(!burderMenu)}>
              <img src={burgerMenuImg} alt="menu" />
            </button>
            <Link to="/">
              <img src={logo} alt="logo" />
            </Link>
          </div>

          <div className={style.faviconBox}>
            <img src={imgNav} alt="img" />
          </div>

          <Button
            title="забронировать"
            className={style.btnNav}
            hrefTo="/booking"
          />
        </div>
      </div>

      <div className={`${style.burgerMenu} ${burderMenu ? style.active : ""}`}>
        <div className={style.menuNav}>
          <button onClick={() => setBurderMenu(!burderMenu)}>
            <img src={burgerMenuXImg} alt="X" />
          </button>
          <img src={logo} alt="logo" />
        </div>

        <div className={style.linksMenu}>
          <LinksUl />
        </div>
        <hr />

        <div className={style.menuFooter}>
          <h3>
            <FontAwesomeIcon icon={faPhone} /> 8(912) 038-80-44
          </h3>

          <p>298690, Россия, Крым, г. Ялта, пгт Форос, Форосский спуск, 1А</p>

          <span>
            <SocialLink />
          </span>
        </div>
      </div>
    </nav>
  );
}
