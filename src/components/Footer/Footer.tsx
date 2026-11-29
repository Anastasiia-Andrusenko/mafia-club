import Link from "next/link";
import { useTranslation } from "../../hooks/useTranslation";
import Container from "../Container/Container";
import css from "./Footer.module.css";
import Image from "next/image";
import { FaPhoneSquareAlt } from "react-icons/fa";
import { IoMdMail } from "react-icons/io";
import { FaYoutube } from "react-icons/fa";
import { FaSquareFacebook } from "react-icons/fa6";
import { FaTelegram } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import Overlay from "../Overlay/Overlay";
import SantaHat from "../Holiday/SantaHat";
import { GOOGLE_CONVERSIONS } from "@/constants/analytics";

const Footer: React.FC = () => {
  const { t } = useTranslation();

  const handlePhoneClick = () => {
    if (typeof window !== "undefined" && window.gtag) {
      window.gtag("event", "conversion", {
        send_to: `${GOOGLE_CONVERSIONS.PHONE_CLICK}`,
      });
    }
  };

  const handleTelegramClick = () => {
    if (typeof window !== "undefined" && window.gtag) {
      window.gtag("event", "conversion", {
        send_to: `${GOOGLE_CONVERSIONS.TELEGRAM_CLICK}`,
      });
    }
  };

  return (
    <footer className={css.footer} id="footer">
      <Container>
        <div className={css.wrapper}>
          <Link href="/" className={css.logo} aria-label={t.footer.homeLabel}>
            {/* exactly the image's box, so the holiday hat lines up */}
            <span className={css.logoMark}>
              <Image src="/img/logo-sm.webp" alt="" width={49} height={60} />
              <SantaHat />
            </span>
          </Link>
          <Overlay />
          <ul className={css.contacts}>
            <li className={css.contact_item}>
              <span className={css.contact_text}>{t.footer.mail}</span>
              <Link
                href="mailto:info@mafiadream.com.ua"
                className={css.contact_link}
              >
                <IoMdMail className={css.contact_icon} aria-hidden="true" />
                info@mafiadream.com.ua
              </Link>
            </li>
            <li className={css.contact_item}>
              <span className={css.contact_text}>{t.footer.call}</span>
              <Link
                href="tel:+380976258545"
                className={css.contact_link}
                onClick={handlePhoneClick}
              >
                <FaPhoneSquareAlt className={css.contact_icon} aria-hidden="true" />
                +380 97 625 85 45
              </Link>
              <Link
                href="tel:+380665986425"
                className={css.contact_link}
                onClick={handlePhoneClick}
              >
                <FaPhoneSquareAlt className={css.contact_icon} aria-hidden="true" />
                +380 66 598 64 25
              </Link>
            </li>
          </ul>
          <div className={css.social}>
            <p className={css.social_text}>{t.footer.getInTouch}</p>
            <ul className={css.social_list}>
              <li className={css.social_item}>
                <Link
                  href="https://www.youtube.com/user/MafiaDreamClub"
                  className={css.social_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t.footer.youtubeLabel}
                >
                  <FaYoutube aria-hidden="true" />
                </Link>
              </li>
              <li className={css.social_item}>
                <Link
                  href="https://t.me/Khovaka"
                  className={css.social_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t.footer.telegramLabel}
                  onClick={handleTelegramClick}
                >
                  <FaTelegram aria-hidden="true" />
                </Link>
              </li>
              <li className={css.social_item}>
                <Link
                  href="https://www.facebook.com/MafiaDreamClub"
                  className={css.social_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t.footer.facebookLabel}
                >
                  <FaSquareFacebook aria-hidden="true" />
                </Link>
              </li>
              <li className={css.social_item}>
                <Link
                  href="https://www.instagram.com/mafia_dream_club/"
                  className={css.social_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t.footer.instagramLabel}
                >
                  <FaInstagram aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <address className={css.address}>
          <p>&copy; MAFIA Dream Club</p>
          <p>{t.footer.address}</p>
        </address>
      </Container>
    </footer>
  );
};

export default Footer;
