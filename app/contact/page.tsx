import { PageShell } from "@/components/page-shell";
import { ContactDetails } from "@/components/contact-details";
import { ContactForm } from "@/components/contact-form";
import { SectionIntro } from "@/components/section-intro";
export const metadata = { title: "Contact" };
export default function ContactPage() {
  return (
    <PageShell>
      <main>
        <div className="page-intro">
          <div className="container">
            <p className="eyebrow">Let’s connect</p>
            <h1 className="title">Have a data challenge worth solving?</h1>
          </div>
        </div>
        <section className="section">
          <div className="container">
            <SectionIntro
              eyebrow="Contact"
              title="Start a useful conversation."
              lead="For business intelligence, analytics, automation, or consulting opportunities, send a message or connect directly."
            />
            <div className="contact-grid">
              <div>
                <ContactDetails />
                <iframe
                  className="map"
                  title="Gurugram, Haryana map"
                  loading="lazy"
                  src="https://www.google.com/maps?q=Gurugram,Haryana,India&output=embed"
                />
              </div>
              <ContactForm />
            </div>
          </div>
        </section>
      </main>
    </PageShell>
  );
}
