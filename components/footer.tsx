"use client";
import { ArrowUp, Linkedin, Mail } from "lucide-react";
import { useEffect, useState } from "react";
import profile from "@/data/profile.json";
export function Footer() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const handleScroll = () => setShow(window.scrollY > 500);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return (
    <footer className="footer">
      <div className="footer-content container">
        <p>© {new Date().getFullYear()} Rajnish Dubey. Built for insight-led impact.</p>
        <div className="socials">
          <a
            className="icon-link"
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <Linkedin size={16} />
          </a>
          <a className="icon-link" href={`mailto:${profile.email}`} aria-label="Email">
            <Mail size={16} />
          </a>
        </div>
      </div>
      {show && (
        <button
          className="back-top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
        >
          <ArrowUp size={19} />
        </button>
      )}
    </footer>
  );
}
