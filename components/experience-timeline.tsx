import experiences from "@/data/experience.json";
import { type Experience } from "@/types";
import { Reveal } from "./reveal";
export function ExperienceTimeline({ limited = false }: { limited?: boolean }) {
  const entries = (experiences as Experience[]).slice(0, limited ? 2 : undefined);
  return (
    <div className="timeline">
      {entries.map((job, index) => (
        <Reveal key={job.role} delay={index * 0.08}>
          <article className="timeline-item card">
            <div className="job-top">
              <div>
                <h2 className="job-title">{job.role}</h2>
                <p className="company">
                  {job.company} · {job.location}
                </p>
              </div>
              <time className="period">{job.period}</time>
            </div>
            <ul>
              {job.bullets.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <ul className="achievement-list">
              {job.achievements.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        </Reveal>
      ))}
    </div>
  );
}
