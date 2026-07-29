import { PageShell } from "@/components/page-shell";
import { ProjectGrid } from "@/components/project-grid";
import { SectionIntro } from "@/components/section-intro";
export const metadata = { title: "Projects" };
export default function ProjectsPage() {
  return (
    <PageShell>
      <main>
        <div className="page-intro">
          <div className="container">
            <p className="eyebrow">Selected solutions</p>
            <h1 className="title">Applied intelligence in practice.</h1>
          </div>
        </div>
        <section className="section">
          <div className="container">
            <SectionIntro
              eyebrow="Project portfolio"
              title="Solutions designed for faster, clearer decisions."
              lead="Representative work across telecom revenue, executive reporting, automation, cloud analytics, and customer insight."
            />
            <ProjectGrid />
          </div>
        </section>
      </main>
    </PageShell>
  );
}
