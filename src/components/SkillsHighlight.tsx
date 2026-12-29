import Image from "next/image";
import { techIcons } from "@/utils/icons";

const stack = ["Python", "React", "Next.js", "TypeScript", "Node.js", "MongoDB",
  "PostgreSQL", "Tailwind CSS", "C++", "AWS", "Express.js"];

export default function SkillsHighlight({ standalone }: { standalone: boolean }) {
  return (
    <div id={standalone ? "skills" : undefined} className="stack-strip" role="region" aria-label="Technology stack">
      {[0, 1].map(copy => (
        <ul key={copy} aria-hidden={copy === 1}>
          {stack.map(skill => (
            <li key={skill}>
              {techIcons[skill] && <Image src={techIcons[skill]} unoptimized alt="" width={28} height={28} />}
              {skill}
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}
