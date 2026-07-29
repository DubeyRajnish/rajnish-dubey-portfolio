"use client";
import Link from "next/link";
import { Download, Menu, Moon, Sun, X } from "lucide-react";
import { useState } from "react";
import { useTheme } from "./theme-provider";
const links = [
  { href: "/", label: "Home" },
  { href: "/about/", label: "About" },
  { href: "/experience/", label: "Experience" },
  { href: "/projects/", label: "Projects" },
  { href: "/skills/", label: "Skills" },
  { href: "/resume/", label: "Resume" },
  { href: "/contact/", label: "Contact" },
];
export function Navbar() {
  const [open, setOpen] = useState(false);
  const { dark, toggle } = useTheme();
  return (
    <div className="nav-wrap">
      <nav className="nav container" aria-label="Main navigation">
        <Link href="/" className="brand" aria-label="Rajnish Dubey home">
          <span className="brand-mark">RD</span>
          <span>Rajnish Dubey</span>
        </Link>
        <div className="nav-links">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="nav-link">
              {link.label}
            </Link>
          ))}
        </div>
        <div className="nav-actions">
          <button className="theme-button" onClick={toggle} aria-label="Toggle color theme">
            {dark ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <a
            className="button button-primary button-small download"
            href="/resume/rajnish-dubey-resume.pdf"
            download
          >
            <Download size={15} /> Resume
          </a>
          <button
            className="mobile-toggle"
            onClick={() => setOpen(!open)}
            aria-label="Toggle navigation"
            aria-expanded={open}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
        {open && (
          <div className="mobile-menu open">
            {links.map((link) => (
              <Link onClick={() => setOpen(false)} key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </nav>
    </div>
  );
}
