import { PROFILE } from "../../data/profile";
import AboutSection from "../AboutSection/AboutSection";
import ContactSection from "../ContactSection/ContactSection";
import Header from "../Header/Header";
import Hero from "../Hero/Hero";
import ProjectCatalog from "../ProjectCatalog/ProjectCatalog";
import css from "./App.module.css";

const CURRENT_YEAR = new Date().getFullYear();

export default function App() {
  return (
    <div className={css.wrapper}>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Header />

      <main id="main-content" tabIndex={-1}>
        <Hero />
        <ProjectCatalog />
        <AboutSection />
        <ContactSection />
      </main>

      <footer className={css.footer}>
        <div className={`container ${css.footerInner}`}>
          <span>
            &copy; {CURRENT_YEAR} {PROFILE.name}
          </span>
        </div>
      </footer>
    </div>
  );
}
