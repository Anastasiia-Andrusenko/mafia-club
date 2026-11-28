import Link from "next/link";
import Container from "../Container/Container";
import NavBar from "../NavBar/NavBar";
import css from "./Header.module.css";
import Image from "next/image";
import LangSwitcher from "../LangSwitcher/LangSwitcher";
import SantaHat from "../Holiday/SantaHat";
import { useHolidaySeason } from "@/hooks/useHoliday";
import { useEffect, useRef, useState } from "react";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useFocusTrap } from "@/hooks/useFocusTrap";
import { useScrollLock } from "@/hooks/useScrollLock";
import { GiHamburgerMenu } from "react-icons/gi";
import { RiCloseLargeLine } from "react-icons/ri";
import { LuShoppingCart } from "react-icons/lu";
import { useTranslation } from "@/hooks/useTranslation";
import { MdContactPhone } from "react-icons/md";

// Header switches between the burger menu and the inline desktop nav here.
// Keep in sync with the `min-width` media queries in Header / NavBar /
// LangSwitcher CSS modules.
const HEADER_DESKTOP_QUERY = "(min-width: 1024px)";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  // Follows the viewport live (the old one-off window.innerWidth check left
  // the header stuck in its initial state after a resize).
  const isDesktop = useMediaQuery(HEADER_DESKTOP_QUERY);
  const { t } = useTranslation();
  const toggleRef = useRef<HTMLButtonElement>(null);
  // The element focus is trapped in while the mobile drawer is open: it holds
  // the logo, close button, drawer links and language switcher.
  const [wrapper, setWrapper] = useState<HTMLDivElement | null>(null);
  const isDrawerOpen = isMenuOpen && !isDesktop;
  // In season the floating holiday controls stay usable over the open menu.
  const hasHolidayControls = useHolidaySeason();

  // Crossing into the desktop layout always closes the mobile menu.
  useEffect(() => {
    if (isDesktop) setIsMenuOpen(false);
  }, [isDesktop]);

  useEffect(() => {
    if (isMenuOpen) {
      setIsVisible(true);
      // Where the scrollbar takes space (desktop / tablet), reserve its width
      // so the layout does not shift when the scroll lock below removes it
      // (globals.css + header read --scrollbar-comp).
      const root = document.documentElement;
      const scrollbar = window.innerWidth - root.clientWidth;
      root.style.setProperty("--scrollbar-comp", `${scrollbar}px`);
      // Take the page behind the drawer out of the tab order and the
      // accessibility tree. Toasts stay outside this list so they are still
      // announced.
      const background = document.querySelectorAll("#main, #footer");
      background.forEach((el) => el.setAttribute("inert", ""));
      // Safari does not focus a button on click, so do it explicitly.
      toggleRef.current?.focus();
      return () => {
        background.forEach((el) => el.removeAttribute("inert"));
        root.style.removeProperty("--scrollbar-comp");
      };
    }
    const timer = setTimeout(() => setIsVisible(false), 1000);
    return () => clearTimeout(timer);
  }, [isMenuOpen]);

  // Declared after the effect above: it has to measure the scrollbar first.
  useScrollLock(isMenuOpen, false);

  // Following a link closes the menu without moving focus.
  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  // Dismissing it (close button, Escape) returns focus to the burger.
  const dismissMenu = () => {
    closeMenu();
    toggleRef.current?.focus();
  };

  const toggleMenu = () => {
    if (isMenuOpen) dismissMenu();
    else setIsMenuOpen(true);
  };

  useFocusTrap(
    isDrawerOpen ? wrapper : null,
    dismissMenu,
    "#holiday-dock",
  );

  return (
    <header className={css.header}>
      <Container>
        <div
          ref={setWrapper}
          className={css.headerWrapper}
          role={isDrawerOpen ? "dialog" : undefined}
          // aria-modal would hide the holiday controls from screen readers;
          // the page itself is already inert (effect above).
          aria-modal={(isDrawerOpen && !hasHolidayControls) || undefined}
          aria-label={isDrawerOpen ? t.a11y.menu : undefined}
        >
          <Link href="/" className={css.logo} onClick={closeMenu}>
            <div className={css.logoContent}>
              {/* Decorative: the brand name is right next to it. 36x44 matches the
                  real 327x398 artwork (the old 40x44 stretched it); it is above
                  the fold on every page, so never lazy-load it. */}
              {/* exactly the image's box, so the holiday hat lines up */}
              <span className={css.logoMark}>
                <Image
                  src="/img/logo-sm.webp"
                  alt=""
                  width={36}
                  height={44}
                  loading="eager"
                />
                <SantaHat />
              </span>
              <div className={css.logo_text}>
                <p className={css.mafia}>MAFIA</p>
                <span className={css.dream}>DREAM CLUB</span>
              </div>
            </div>
          </Link>

          {!isDesktop && (
            <div className={css.actions}>
              {!isMenuOpen && (
                <Link
                  href="#footer"
                  className={css.contacts}
                  onClick={closeMenu}
                  aria-label={t.a11y.contacts}
                >
                  <MdContactPhone aria-hidden="true" />
                </Link>
              )}

              {!isMenuOpen && (
                <Link
                  href="/basket"
                  className={css.basketBtn}
                  aria-label={t.a11y.basket}
                >
                  <LuShoppingCart aria-hidden="true" />
                </Link>
              )}
              <button
                ref={toggleRef}
                type="button"
                className={`${css.menuButton} ${
                  isMenuOpen ? css.menuButtonOpen : ""
                }`}
                onClick={toggleMenu}
                aria-label={isMenuOpen ? t.a11y.menuClose : t.a11y.menuOpen}
                aria-expanded={isMenuOpen}
              >
                {isMenuOpen ? (
                  <span className={css.closeIcon}>
                    <RiCloseLargeLine aria-hidden="true" />
                  </span>
                ) : (
                  <span className={css.burgerIcon}>
                    <GiHamburgerMenu aria-hidden="true" />
                  </span>
                )}
              </button>
            </div>
          )}
          {/* Always rendered, so every nav link is in the server HTML. Below
              the desktop breakpoint CSS hides it while the menu is closed. */}
          <div
            className={`${css.nav} ${
              isMenuOpen || isDesktop ? css.navOpen : ""
            } ${!isVisible ? css.closedOnMobile : ""}`}
            // Still on screen while it fades out, but no longer focusable.
            // (React 18 wants the string form; its types only allow boolean.)
            {...((!isMenuOpen && isVisible && !isDesktop
              ? { inert: "" }
              : {}) as object)}
          >
            <NavBar closeMenu={closeMenu} isDesktop={isDesktop} />
            {isMenuOpen && (
              <>
                {" "}
                <Link
                  href="/basket"
                  className={css.basketBtnNav}
                  onClick={closeMenu}
                >
                  <LuShoppingCart />
                  {t.basket.basket}
                </Link>
                <Link
                  href="#footer"
                  className={`${css.basketBtnNav} ${css.cont}`}
                  onClick={closeMenu}
                >
                  <MdContactPhone />
                  {t.nav.contact}
                </Link>
              </>
            )}
          </div>
          <LangSwitcher className={!isMenuOpen ? css.closedOnMobile : ""} />
        </div>
      </Container>
      {/* Without JS the mobile menu cannot be opened, so list the primary
          links for those visitors. */}
      <noscript>
        <nav aria-label="Main">
          <ul>
            <li>
              <Link href="/">{t.nav.main}</Link>
            </li>
            <li>
              <Link href="/services/">{t.nav.services}</Link>
            </li>
            <li>
              <Link href="/services/vip/">{t.services.vip}</Link>
            </li>
            <li>
              <Link href="/services/corporate/">{t.services.corporate}</Link>
            </li>
            <li>
              <Link href="/services/outdoor/">{t.services.outdoor}</Link>
            </li>
            <li>
              <Link href="/services/kids/">{t.services.kids}</Link>
            </li>
            <li>
              <Link href="/services/birthday/">{t.services.birth}</Link>
            </li>
            <li>
              <Link href="/services/extras/">{t.extrasP.pageName}</Link>
            </li>
            <li>
              <Link href="/gallery/">{t.nav.gallery}</Link>
            </li>
            <li>
              <Link href="/rules/">{t.nav.rules}</Link>
            </li>
            <li>
              <Link href="/shop/">{t.nav.shop}</Link>
            </li>
            <li>
              <Link href="/reviews/">{t.nav.reviews}</Link>
            </li>
          </ul>
        </nav>
      </noscript>
    </header>
  );
};

export default Header;
