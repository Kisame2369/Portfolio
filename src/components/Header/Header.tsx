import { PROFILE } from "../../data/profile";
import PixelIcon from "../PixelIcon/PixelIcon";
import css from "./Header.module.css";

export default function Header() {
  return (
    <header className={css.header}>
      <div className={`container ${css.inner}`}>
        <a href="#top" className={css.brand} aria-label={PROFILE.shortHandle}>
          <span className={css.brandPixel} aria-hidden="true" />
          <span translate="no">
            IVAN.N<span className={css.brandSuffix}> // DEV</span>
          </span>
        </a>

        <nav className={css.nav} aria-label="Primary">
          <a href="#projects" className={css.navLink}>
            Projects
          </a>
          <a href="#about" className={css.navLink}>
            About
          </a>
          <a href="#contact" className={css.navLink}>
            Contact
          </a>
        </nav>

        <a
          href={`mailto:${PROFILE.email}`}
          className={css.ctaButton}
          aria-label="Hire Me via email"
        >
          <PixelIcon name="mail" size={14} />
          <span className={css.ctaLabel}>Hire Me</span>
        </a>
      </div>
    </header>
  );
}
