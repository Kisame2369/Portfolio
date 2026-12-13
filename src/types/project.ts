export type ProjectCategory = "all" | "fullstack" | "landing" | "backend";

export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  category: Exclude<ProjectCategory, "all">;
  role: string;
  projectType: "Solo Project" | "Team Project";
  description: string;
  techStack: string[];
  liveUrl: string;
  liveLabel: string;
  githubUrl: string;
  secondaryGithubUrl?: string;
  previewImage: string;
  previewAlt: string;
}
