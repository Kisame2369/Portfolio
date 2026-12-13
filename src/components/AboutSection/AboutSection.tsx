import { PROFILE } from "../../data/profile";
import css from "./AboutSection.module.css";

export default function AboutSection() {
  return (
    <section id="about" className={css.section}>
      <div className="container">
        <p className={css.kicker}>BACKGROUND // EXPERIENCE &amp; STACK</p>
        <h2 className={css.heading}>About Me</h2>

        <div className={css.grid}>
          <div className={css.panel}>
            <div className={css.panelBar}>
              <span>01 // EXPERIENCE &amp; EDUCATION</span>
            </div>
            <div className={css.panelBody}>
              <h3 className={css.subTitle}>Work Experience</h3>
              <ul className={css.timeline}>
                {PROFILE.experience.map((item) => (
                  <li key={item.organization} className={css.timelineItem}>
                    <span className={css.period}>{item.period}</span>
                    <strong className={css.itemTitle}>
                      {item.title} — {item.organization}
                    </strong>
                    <ul className={css.bullets}>
                      {item.highlights.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>

              <h3 className={css.subTitle}>Education</h3>
              <ul className={css.timeline}>
                {PROFILE.education.map((edu) => (
                  <li key={edu.institution} className={css.timelineItem}>
                    <span className={css.period}>{edu.period}</span>
                    <strong className={css.itemTitle}>{edu.institution}</strong>
                    <p className={css.degree}>{edu.degree}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className={css.panel}>
            <div className={css.panelBar}>
              <span>02 // SKILLS &amp; LANGUAGES</span>
            </div>
            <div className={css.panelBody}>
              <div className={css.skillGroups}>
                {PROFILE.skillGroups.map((group) => (
                  <div key={group.label} className={css.skillGroup}>
                    <h3 className={css.subTitle}>{group.label}</h3>
                    <ul className={css.tagList}>
                      {group.items.map((skill) => (
                        <li key={skill} className={css.skillTag} translate="no">
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className={css.languagesBlock}>
                <h3 className={css.subTitle}>Languages</h3>
                <ul className={css.langGrid}>
                  {PROFILE.languages.map((lang) => (
                    <li key={lang.name} className={css.langItem}>
                      <span>{lang.name}</span>
                      <strong className={css.langLevel}>{lang.level}</strong>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
