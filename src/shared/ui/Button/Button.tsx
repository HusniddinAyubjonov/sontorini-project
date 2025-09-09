import { Link } from "react-router";
import type { IButton } from "./TypeButtops";

export default function Button({ title, className, hrefTo }: IButton) {
  return (
    <>
      <Link to={hrefTo}>
        <button
          className={className}
          style={{
            fontFamily: "Hind Madurai",
            fontWeight: 500,
            fontStyle: "normal",
            fontSize: "16px",
            lineHeight: "100%",
            letterSpacing: "3%",
            textTransform: "uppercase",
          }}
        >
          {title}
        </button>
      </Link>
    </>
  );
}
