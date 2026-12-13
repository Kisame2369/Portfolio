import { PROFILE } from "../../data/profile";
import PixelIcon from "../PixelIcon/PixelIcon";
import css from "./Hero.module.css";

export default function Hero() {
  return (
    <section id="top" className={css.hero}>
      <div className={`container ${css.grid}`}>
        <div className={css.intro}>
          <div className={css.statusBadge}>
            <span className={css.statusDot} aria-hidden="true" />
            <span>STATUS: {PROFILE.availability}</span>
          </div>

          <h1 className={css.title}>{PROFILE.headline}</h1>

          <p className={css.subtitle}>{PROFILE.summary}</p>

          <div className={css.actions}>
            <a href="#projects" className={css.primaryBtn}>
              <span>Browse Projects</span>
              <PixelIcon name="arrow-down" size={16} />
            </a>
            <a
              href="#contact"
              className={css.secondaryBtn}
            >
              <PixelIcon name="mail" size={16} />
              <span>Get in Touch</span>
            </a>
          </div>
        </div>

        <aside className={css.console} aria-label="Developer profile summary">
          <div className={css.consoleBar}>
            <span className={css.consoleTitle}>SYS // PROFILE_01</span>
            <div className={css.windowDots} aria-hidden="true">
              <span className={css.dotOrange} />
              <span className={css.dotWhite} />
              <span className={css.dotBlue} />
            </div>
          </div>

          <div className={css.consoleBody}>
            <div className={css.identityRow}>
              <img
                src="/ivan-nesterenko.jpg"
                alt="Ivan Nesterenko"
                className={css.profilePhoto}
                width={112}
                height={112}
              />
              <div>
                <p className={css.devName}>{PROFILE.name}</p>
                <p className={css.devRole}>{PROFILE.role}</p>
              </div>
            </div>

            <dl className={css.specList}>
              <div className={css.specRow}>
                <dt>Base</dt>
                <dd>{PROFILE.location}</dd>
              </div>
              <div className={css.specRow}>
                <dt>Core Stack</dt>
                <dd>React · TypeScript · Node.js</dd>
              </div>
              <div className={css.specRow}>
                <dt>Recent Role</dt>
                <dd>Novi-Agro Ltd. (Full-Stack)</dd>
              </div>
            </dl>
          </div>
        </aside>
      </div>
    </section>
  );
}
