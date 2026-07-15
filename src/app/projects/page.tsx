import type { Metadata } from "next";
import { ExternalLink } from "lucide-react";
import { buildExternalLink, projects } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Projects | Kaloyan Gantchev",
  description: "Selected projects and work by Kaloyan Gantchev.",
};

export default function ProjectsPage() {
  return (
    <main className="site-main page-main">
      <header className="page-heading">
        <h1>Projects</h1>
        <p>
          A compact record of shipped work, experiments, and tools that show
          where my attention is going.
        </p>
      </header>

      <section className="project-list" aria-label="Selected projects">
        {projects.map((project) => (
          <a
            key={project.name}
            href={buildExternalLink(project.link)}
            target="_blank"
            rel="noreferrer noopener"
            className="project-row"
          >
            <span className="project-name">{project.name}</span>
            <span className="project-description">{project.description}</span>
            <ExternalLink className="project-icon" aria-hidden="true" />
          </a>
        ))}
      </section>
    </main>
  );
}
