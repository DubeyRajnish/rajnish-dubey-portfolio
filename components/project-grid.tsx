"use client";
import { ExternalLink } from "lucide-react";
import projects from "@/data/projects.json";
import { type Project } from "@/types";
import { Reveal } from "./reveal";
export function ProjectGrid({ limited = false }: { limited?: boolean }) {
  const items = (projects as Project[]).slice(0, limited ? 3 : undefined);
  return (
    <div className="projects-grid">
      {items.map((project, index) => (
        <Reveal key={project.title} delay={index * 0.06}>
          <article className="project-card card">
            <div className={`project-visual ${project.accent}`}>
              <div className="project-kicker">Analytics solution</div>
              <div className="project-symbol">{String(index + 1).padStart(2, "0")}</div>
            </div>
            <div className="project-body">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-footer">
                <div className="stack">
                  {project.stack.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
                <div className="icon-links">
                  <a className="icon-link" href="/contact/" aria-label={`Discuss ${project.title}`}>
                    <ExternalLink size={14} />
                  </a>
                </div>
              </div>
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  );
}
