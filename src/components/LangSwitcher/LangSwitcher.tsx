import css from "./LangSwitcher.module.css";
import { useTranslation } from "@/context/LanguageContext";

type LangSwitcherProps = {
  className?: string;
};

const LangSwitcher = ({ className = "" }: LangSwitcherProps) => {
  const { changeLanguage, language } = useTranslation();

  // aria-disabled instead of disabled: the button just pressed keeps keyboard
  // focus rather than dropping it to <body>.
  return (
    <ul className={`${css.container} ${className}`}>
      <li>
        <button
          type="button"
          className={css.btn}
          onClick={() => {
            changeLanguage("ua");
            console.log("Switching to UA");
          }}
          aria-disabled={language === "ua"}
        >
          UA
        </button>
      </li>
      <li>
        <button
          type="button"
          className={css.btn}
          onClick={() => {
            changeLanguage("ru");
            console.log("Switching to RU");
          }}
          aria-disabled={language === "ru"}
        >
          RU
        </button>
      </li>
    </ul>
  );
};

export default LangSwitcher;
