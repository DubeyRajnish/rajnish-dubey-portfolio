import { PageShell } from "@/components/page-shell";
import { SectionIntro } from "@/components/section-intro";
import { SkillGrid } from "@/components/skill-grid";
export const metadata = { title: "Skills" };
export default function SkillsPage() {
  return (
    <PageShell>
      <main>
        <div className="page-intro">
          <div className="container">
            <p className="eyebrow">Technical expertise</p>
            <h1 className="title">The stack behind the insight.</h1>
          </div>
        </div>
        <section className="section">
          <div className="container">
            <SectionIntro
              eyebrow="Capabilities"
              title="An end-to-end analytics toolkit."
              lead="Experienced in the full journey from raw data and cloud infrastructure to executive-level dashboards and automated action."
            />
            <SkillGrid />
          </div>
        </section>
      </main>
    </PageShell>
  );
}
