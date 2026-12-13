import type { ProjectItem } from "../../types/project";
import PixelIcon from "../PixelIcon/PixelIcon";
import css from "./ProjectCard.module.css";

interface ProjectCardProps {
  project: ProjectItem;
  priority?: boolean;
}

export default function ProjectCard({
  project,
  priority = false,
}: ProjectCardProps) {
  return (
    <article className={css.card}>
      <div className={css.topBar}>
        <span className={css.metaBadge}>
          {project.projectType} · {project.role}
        </span>
      </div>

      <a
        href={project.liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={css.previewLink}
        aria-label={`${project.liveLabel}: ${project.title} (opens in new tab)`}
      >
        <img
          src={project.previewImage}
          alt={project.previewAlt}
          width={800}
          height={500}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          className={css.previewImage}
        />
      </a>

      <div className={css.body}>
        <h3 className={css.title}>{project.title}</h3>
        <p className={css.description}>{project.description}</p>

        <ul className={css.stackList} aria-label="Technologies used">
          {project.techStack.map((tech) => (
            <li key={tech} className={css.stackTag} translate="no">
              {tech}
            </li>
          ))}
        </ul>
      </div>

      <footer className={css.footer}>
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={css.liveButton}
          aria-label={`${project.liveLabel}: ${project.title} (opens in new tab)`}
        >
          <span>{project.liveLabel}</span>
          <PixelIcon name="external" size={14} />
        </a>

        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={css.githubButton}
          aria-label={`View ${project.title} source code on GitHub (opens in new tab)`}
        >
          <PixelIcon name="github" size={14} />
          <span>{project.secondaryGithubUrl ? "Frontend Repo" : "GitHub"}</span>
        </a>

        {project.secondaryGithubUrl && (
          <a
            href={project.secondaryGithubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={css.githubButton}
            aria-label={`View ${project.title} backend server repository on GitHub (opens in new tab)`}
          >
            <PixelIcon name="terminal" size={14} />
            <span>API Repo</span>
          </a>
        )}
      </footer>
    </article>
  );
}
