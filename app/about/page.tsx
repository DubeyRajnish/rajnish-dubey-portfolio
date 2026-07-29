import { Award, Globe2, LineChart } from "lucide-react";
import profile from "@/data/profile.json";
import { PageShell } from "@/components/page-shell";
import { Reveal } from "@/components/reveal";
import { SectionIntro } from "@/components/section-intro";
import { Stats } from "@/components/stats";
export const metadata = { title: "About" };
export default function AboutPage() {
  return (
    <PageShell>
      <main>
        <div className="page-intro">
          <div className="container">
            <p className="eyebrow">About Rajnish</p>
            <h1 className="title">From source data to strategic direction.</h1>
          </div>
        </div>
        <section className="section">
          <div className="container">
            <div className="about-grid">
              <Reveal>
                <article className="about-copy card">
                  <SectionIntro
                    eyebrow="Professional summary"
                    title="Business intelligence with business context."
                  />
                  <p>{profile.summary}</p>
                  <p>
                    With experience across telecom, banking, and data services, Rajnish creates
                    analytics systems that are useful in the real world: clear dashboards,
                    dependable pipelines, sound data models, and automated action.
                  </p>
                  <div className="specialties">
                    {profile.specialties.map((item) => (
                      <span className="pill" key={item}>
                        {item}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
              <div className="achievements">
                <Reveal delay={0.06}>
                  <article className="achievement card">
                    <LineChart size={20} color="#2563eb" />
                    <b>Revenue & telecom analytics</b>
                    <span>
                      Focused on commercial performance, operational visibility, and customer
                      outcomes.
                    </span>
                  </article>
                </Reveal>
                <Reveal delay={0.12}>
                  <article className="achievement card">
                    <Globe2 size={20} color="#2563eb" />
                    <b>International perspective</b>
                    <span>Analytics solutions built to support diverse teams and markets.</span>
                  </article>
                </Reveal>
                <Reveal delay={0.18}>
                  <article className="achievement card">
                    <Award size={20} color="#2563eb" />
                    <b>Measurable improvement</b>
                    <span>
                      40% less reporting time, 30% less data-processing time, and stronger forecast
                      accuracy.
                    </span>
                  </article>
                </Reveal>
              </div>
            </div>
            <Stats />
          </div>
        </section>
      </main>
    </PageShell>
  );
}
