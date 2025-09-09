import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faVk,
  faYoutube,
  faYandexInternational,
} from "@fortawesome/free-brands-svg-icons";

export default function SocialLink() {
  return (
    <>
      <div>
        <FontAwesomeIcon icon={faVk} size="2x" />
        <FontAwesomeIcon icon={faYoutube} size="2x" />
        <FontAwesomeIcon icon={faYandexInternational} size="2x" />
      </div>
    </>
  );
}
