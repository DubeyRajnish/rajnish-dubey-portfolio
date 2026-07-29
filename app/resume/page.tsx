import { CheckCircle2, Download, FileText } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { SectionIntro } from "@/components/section-intro";
export const metadata = { title: "Resume" };
export default function ResumePage() {
  return (
    <PageShell>
      <main>
        <div className="page-intro">
          <div className="container">
            <p className="eyebrow">Résumé</p>
            <h1 className="title">A concise record of impact.</h1>
          </div>
        </div>
        <section className="section">
          <div className="container">
            <SectionIntro
              eyebrow="Resume preview"
              title="Business Intelligence Manager"
              lead="Download the print-ready PDF or review the complete résumé directly in your browser."
            />
            <div className="resume-grid">
              <div className="resume-viewer">
                <iframe
                  title="Rajnish Dubey resume preview"
                  src="/resume/rajnish-dubey-resume.pdf#view=FitH"
                />
              </div>
              <aside className="resume-aside card">
                <FileText size={32} color="#2563eb" />
                <h2 style={{ marginBottom: 10 }}>Rajnish Dubey</h2>
                <p>
                  Business Intelligence Manager with deep experience in Power BI, Python, SQL, AWS,
                  automation, revenue intelligence, and telecom analytics.
                </p>
                <ul className="check-list">
                  <li>
                    <CheckCircle2 size={16} /> 10+ years of experience
                  </li>
                  <li>
                    <CheckCircle2 size={16} /> Telecom, banking & data services
                  </li>
                  <li>
                    <CheckCircle2 size={16} /> Executive reporting & dashboards
                  </li>
                  <li>
                    <CheckCircle2 size={16} /> Scalable automation & ETL
                  </li>
                </ul>
                <a
                  href="/resume/rajnish-dubey-resume.pdf"
                  download
                  className="button button-primary"
                >
                  <Download size={17} /> Download PDF
                </a>
              </aside>
            </div>
          </div>
        </section>
      </main>
    </PageShell>
  );
}
