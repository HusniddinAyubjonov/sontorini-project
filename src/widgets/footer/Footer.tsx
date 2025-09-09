import style from "./footer.module.css";
import logo from "../../shared/icons/logo.svg";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPhone } from "@fortawesome/free-solid-svg-icons";
import LinksUl from "../../shared/ui/LinksUl/LinksUl";
import SocialLink from "../../shared/ui/SocialLinks/SocialLink";

export default function Footer() {
  return (
    <div className={style.container}>
      <footer>
        <div className={style.footer}>
          <img src={logo} alt="logo" />

          <span>
            <p>
              <FontAwesomeIcon icon={faPhone} /> 8(912) 038-80-44
            </p>
            <h3>
              298690, Россия, Крым, г. Ялта, пгт Форос, Форосский спуск, 1
            </h3>
          </span>

          <LinksUl />
        </div>

        <div className={style.secuarity}>
          <p>© 2022 Cанторини. Все права защищены.</p>
          <SocialLink />
          <a href="">Политика конфиденциальности</a>
        </div>
      </footer>
    </div>
  );
}
