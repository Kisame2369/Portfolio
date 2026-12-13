import { useState } from "react";
import { PROFILE } from "../../data/profile";
import PixelIcon from "../PixelIcon/PixelIcon";
import css from "./ContactSection.module.css";

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className={css.section}>
      <div className="container">
        <div className={css.box}>
          <div className={css.boxBar}>
            <span>COMMS // START A PROJECT</span>
            <span className={css.tag}>AVAILABLE 08:00-22:00 GMT+1</span>
          </div>

          <div className={css.boxBody}>
            <div className={css.lead}>
              <h2 className={css.heading}>Need a website or React app?</h2>
              <p className={css.text}>
                Available for freelance projects, landing pages, and full-stack
                React builds. Reach out directly via email, LinkedIn, or phone.
              </p>

              <div className={css.primaryActions}>
                <a href={`mailto:${PROFILE.email}`} className={css.emailBtn}>
                  <PixelIcon name="mail" size={16} />
                  <span>{PROFILE.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className={css.copyBtn}
                  aria-label="Copy email address"
                >
                  <PixelIcon name={copied ? "check" : "copy"} size={15} />
                  <span>{copied ? "Copied!" : "Copy Email"}</span>
                </button>
                <span className={css.srLive} aria-live="polite">
                  {copied ? "Email copied to clipboard" : ""}
                </span>
              </div>
            </div>

            <ul className={css.linkList}>
              <li>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={css.channelLink}
                >
                  <PixelIcon name="github" size={16} />
                  <span>GitHub / Kisame2369</span>
                  <PixelIcon name="external" size={14} className={css.trailing} />
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={css.channelLink}
                >
                  <PixelIcon name="linkedin" size={16} />
                  <span>LinkedIn Profile</span>
                  <PixelIcon name="external" size={14} className={css.trailing} />
                </a>
              </li>
              <li>
                <a
                  href={`tel:${PROFILE.phone}`}
                  className={css.channelLink}
                >
                  <PixelIcon name="phone" size={16} />
                  <span>{PROFILE.phone}</span>
                </a>
              </li>
              <li className={css.locationItem}>
                <PixelIcon name="pin" size={16} />
                <span>{PROFILE.location}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
