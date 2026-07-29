"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import projects from "@/data/projects.json";
import { type Project } from "@/types";
export function ProjectCarousel() {
  return (
    <Swiper
      modules={[Autoplay]}
      autoplay={{ delay: 2600, disableOnInteraction: false }}
      spaceBetween={12}
      slidesPerView={1.15}
      breakpoints={{ 680: { slidesPerView: 2.2 }, 980: { slidesPerView: 3.1 } }}
      aria-label="Project highlights"
    >
      {(projects as Project[]).map((project, index) => (
        <SwiperSlide key={project.title}>
          <div className={`project-visual ${project.accent}`}>
            <div className="project-kicker">Featured solution</div>
            <div className="project-symbol">{String(index + 1).padStart(2, "0")}</div>
            <p
              style={{
                position: "relative",
                zIndex: 1,
                margin: "13px 0 0",
                color: "white",
                fontWeight: 800,
              }}
            >
              {project.title}
            </p>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
