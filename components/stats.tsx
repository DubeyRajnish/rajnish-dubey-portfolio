"use client";
import CountUp from "react-countup";
import profile from "@/data/profile.json";
export function Stats() {
  return (
    <div className="stats">
      {profile.stats.map((stat) => (
        <div className="stat glass" key={stat.label}>
          <strong>
            <CountUp end={stat.value} duration={1.6} enableScrollSpy scrollSpyOnce />
            {stat.suffix}
          </strong>
          <span>{stat.label}</span>
        </div>
      ))}
    </div>
  );
}
