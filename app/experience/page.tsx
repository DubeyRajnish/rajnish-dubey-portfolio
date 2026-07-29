import { PageShell } from "@/components/page-shell";
import { ExperienceTimeline } from "@/components/experience-timeline";
import { SectionIntro } from "@/components/section-intro";
export const metadata = { title: "Experience" };
export default function ExperiencePage() {
  return (
    <PageShell>
      <main>
        <div className="page-intro">
          <div className="container">
            <p className="eyebrow">Career history</p>
            <h1 className="title">A decade of data-led outcomes.</h1>
          </div>
        </div>
        <section className="section">
          <div className="container">
            <SectionIntro
              eyebrow="Professional timeline"
              title="Experience that compounds."
              lead="From data analysis to leading enterprise business intelligence, every role has sharpened an ability to make data actionable."
            />
            <ExperienceTimeline />
          </div>
        </section>
      </main>
    </PageShell>
  );
}
