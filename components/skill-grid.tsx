import { BarChart3, BrainCircuit, CloudCog, Database } from "lucide-react";
import skills from "@/data/skills.json";
import { type SkillGroup } from "@/types";
import { Reveal } from "./reveal";
const icons = [BarChart3, BrainCircuit, Database, CloudCog];
export function SkillGrid() {
  return (
    <div className="skills-grid">
      {(skills as SkillGroup[]).map((group, index) => {
        const Icon = icons[index];
        return (
          <Reveal key={group.category} delay={index * 0.06}>
            <article className="skill-card card">
              <span className="skill-icon">
                <Icon size={20} />
              </span>
              <h3>{group.category}</h3>
              <ul className="skill-list">
                {group.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </article>
          </Reveal>
        );
      })}
    </div>
  );
}
