import { PROJECTS } from "../../data/projects";
import ProjectCard from "../ProjectCard/ProjectCard";
import css from "./ProjectCatalog.module.css";

export default function ProjectCatalog() {
  return (
    <section id="projects" className={css.section}>
      <div className="container">
        <div className={css.headerRow}>
          <div>
            <p className={css.kicker}>PROJECT ARCHIVE // LIVE DEMOS</p>
            <h2 className={css.heading}>
              Selected Work
            </h2>
          </div>

        </div>

        <div className={css.grid}>
          {PROJECTS.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              priority={index < 2}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
