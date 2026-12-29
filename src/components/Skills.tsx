import type { Skill } from "@/types";
import SectionTitle from "./SectionTitle";
import { getCategoryIcon } from "@/utils/helpers";

export default function Skills({ skills }: { skills: Skill[] }) {
  if (!skills.length) return null;
  return (
    <section id="skills" className="wrap block-section split">
      <SectionTitle title="My" accent="toolkit" label="Skills & technologies"/>
      <div>
        {skills.map(({ id, category, skills: items }) => {
          const Icon = getCategoryIcon(category);
          return (
            <div className="skill-row" key={id}>
              <h3><Icon size={21} strokeWidth={1.65}/>{category}</h3>
              <ul className="tags">{items.map(item => <li key={item}>{item}</li>)}</ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
