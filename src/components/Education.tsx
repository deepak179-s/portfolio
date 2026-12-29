import { GraduationCap } from "lucide-react";
import type { Education as Degree } from "@/types";
import SectionTitle from "./SectionTitle";

export default function Education({ education }: { education: Degree[] }) {
  if (!education.length) return null;
  return (
    <section className="wrap block-section" id="education">
      <SectionTitle title="My" accent="education" label="Academic background" />
      <div className="degrees">
        {education.map(degree => (
          <article key={degree.id}>
            <div className="mono"><GraduationCap size={24}/>{degree.duration}</div>
            <h3>{degree.degree}</h3>
            <p>{degree.institution}</p>
            <div className="degree-foot"><span>{degree.location}</span><strong>{degree.score}</strong></div>
          </article>
        ))}
      </div>
    </section>
  );
}
