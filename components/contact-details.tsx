import { Linkedin, Mail, MapPin, Phone } from "lucide-react";
import profile from "@/data/profile.json";
const items = [
  {
    icon: Phone,
    label: "Phone",
    value: profile.phone,
    href: `tel:${profile.phone.replace(/\s/g, "")}`,
  },
  { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { icon: Linkedin, label: "LinkedIn", value: "Connect professionally", href: profile.linkedin },
  {
    icon: MapPin,
    label: "Location",
    value: profile.location,
    href: "https://maps.google.com/?q=Gurugram,Haryana,India",
  },
];
export function ContactDetails() {
  return (
    <div className="contact-cards">
      {items.map(({ icon: Icon, label, value, href }) => (
        <a
          className="contact-card card"
          href={href}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel={href.startsWith("http") ? "noreferrer" : undefined}
          key={label}
        >
          <span className="contact-card-icon">
            <Icon size={19} />
          </span>
          <span>
            <b>{label}</b>
            <span>{value}</span>
          </span>
        </a>
      ))}
    </div>
  );
}
