import type { Skill } from "@/types";
import SectionTitle from "./SectionTitle";

export default function Skills({ skills }: { skills: Skill[] }) {
  if (!skills.length) return null;
  return (
    <section id="skills" className="wrap block-section split">
      <SectionTitle title="Skills" />
      <div>
        {skills.map(({ id, category, skills: items }) => {
          return (
            <div className="skill-row" key={id}>
              <h3>{category}</h3>
              <ul className="tags">{items.map(item => <li key={item}>{item}</li>)}</ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
