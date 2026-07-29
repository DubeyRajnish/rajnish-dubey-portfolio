import Link from "next/link";
import { ArrowRight, Award, BriefcaseBusiness, Sparkles } from "lucide-react";
import profile from "@/data/profile.json";
import { ExperienceTimeline } from "@/components/experience-timeline";
import { Hero } from "@/components/hero";
import { PageShell } from "@/components/page-shell";
import { ProjectCarousel } from "@/components/project-carousel";
import { ProjectGrid } from "@/components/project-grid";
import { Reveal } from "@/components/reveal";
import { SkillGrid } from "@/components/skill-grid";
import { SectionIntro } from "@/components/section-intro";
const schema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  email: profile.email,
  url: "https://rajnishdubey.com",
  sameAs: [profile.linkedin],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Gurugram",
    addressRegion: "Haryana",
    addressCountry: "IN",
  },
  knowsAbout: profile.specialties,
};
export default function Home() {
  return (
    <PageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <Hero />
      <main>
        <section className="section">
          <div className="container">
            <SectionIntro
              eyebrow="The executive perspective"
              title="Data that makes business move."
              lead="Rajnish connects strategy to execution - building reliable intelligence systems that turn complex operations into clear, measurable decisions."
            />
            <div className="about-grid">
              <Reveal>
                <article className="about-copy card">
                  <p className="eyebrow">Professional summary</p>
                  <h2 style={{ marginTop: 0 }}>A practical builder of analytics capability.</h2>
                  <p>{profile.summary}</p>
                  <div className="specialties">
                    {profile.specialties.map((item) => (
                      <span className="pill" key={item}>
                        {item}
                      </span>
                    ))}
                  </div>
                  <Link
                    href="/about/"
                    className="button button-secondary"
                    style={{ marginTop: 25 }}
                  >
                    More about Rajnish <ArrowRight size={16} />
                  </Link>
                </article>
              </Reveal>
              <div className="achievements">
                <Reveal delay={0.08}>
                  <article className="achievement card">
                    <Sparkles size={19} color="#2563eb" />
                    <b>Revenue intelligence</b>
                    <span>
                      Dashboards and data models that make commercial performance visible.
                    </span>
                  </article>
                </Reveal>
                <Reveal delay={0.15}>
                  <article className="achievement card">
                    <BriefcaseBusiness size={19} color="#2563eb" />
                    <b>Cross-functional delivery</b>
                    <span>
                      Translating technical capability into confident executive decisions.
                    </span>
                  </article>
                </Reveal>
                <Reveal delay={0.22}>
                  <article className="achievement card">
                    <Award size={19} color="#2563eb" />
                    <b>Automation at scale</b>
                    <span>Reduced reporting time by 40% through reusable data workflows.</span>
                  </article>
                </Reveal>
              </div>
            </div>
          </div>
        </section>
        <section className="section" style={{ background: "rgb(37 99 235 / .035)" }}>
          <div className="container">
            <SectionIntro
              eyebrow="Core capabilities"
              title="Expertise across the analytics lifecycle."
            />
            <SkillGrid />
            <div style={{ marginTop: 28 }}>
              <Link href="/skills/" className="button button-secondary">
                Explore technical skills <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>
        <section className="section">
          <div className="container">
            <SectionIntro eyebrow="Professional timeline" title="Experience built on impact." />
            <ExperienceTimeline limited />
            <Link href="/experience/" className="button button-secondary" style={{ marginTop: 10 }}>
              View full experience <ArrowRight size={16} />
            </Link>
          </div>
        </section>
        <section className="section" style={{ background: "rgb(37 99 235 / .035)" }}>
          <div className="container">
            <SectionIntro eyebrow="Selected work" title="Analytics products, not just reports." />
            <ProjectGrid limited />
            <div style={{ marginTop: 32 }}>
              <ProjectCarousel />
            </div>
            <Link href="/projects/" className="button button-secondary" style={{ marginTop: 27 }}>
              View all projects <ArrowRight size={16} />
            </Link>
          </div>
        </section>
      </main>
    </PageShell>
  );
}
