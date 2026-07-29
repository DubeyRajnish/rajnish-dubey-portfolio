"use client";
import Image from "next/image";
import Link from "next/link";
import { Download, Linkedin, Mail } from "lucide-react";
import { useEffect, useState } from "react";
import profile from "@/data/profile.json";
import { Stats } from "./stats";
const roles = profile.specialties;
export function Hero() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const timer = window.setInterval(
      () => setIndex((current) => (current + 1) % roles.length),
      2300,
    );
    return () => window.clearInterval(timer);
  }, []);
  return (
    <section className="hero">
      <div className="hero-grid container">
        <div>
          <p className="eyebrow">Data, strategy & measurable impact</p>
          <h1>
            Rajnish <span className="gradient-text">Dubey</span>
          </h1>
          <p className="type-line">{roles[index]}</p>
          <p className="hero-copy">{profile.summary}</p>
          <div className="hero-buttons">
            <a href="/resume/rajnish-dubey-resume.pdf" download className="button button-primary">
              <Download size={17} /> Download Resume
            </a>
            <Link href="/contact/" className="button button-secondary">
              <Mail size={17} /> Contact Me
            </Link>
            <a
              href={profile.linkedin}
              className="button button-secondary"
              target="_blank"
              rel="noreferrer"
            >
              <Linkedin size={17} /> LinkedIn
            </a>
          </div>
          <Stats />
        </div>
        <div className="portrait-wrap">
          <Image
            className="portrait"
            src="/images/rajnish-dubey.png"
            width={1024}
            height={1536}
            priority
            alt="Rajnish Dubey, Business Intelligence Manager"
          />
          <span className="available">
            <i className="online" />
            Available for consulting
          </span>
        </div>
      </div>
    </section>
  );
}
