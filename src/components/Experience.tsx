import type { Experience as Role } from "@/types";
import Image from "next/image";
import { Plus } from "lucide-react";
import SectionTitle from "./SectionTitle";

export default function Experience({ experience }: { experience: Role[] }) {
  if (!experience.length) return null;
  return (
    <section className="wrap block-section split" id="experience">
      <SectionTitle title="Work" accent="experience" label="Career" />
      <div className="timeline">
        {experience.map((role,i) => (
          <details key={role.id} open={i===0 || !role.description} className="job">
            <summary>
              {role.logo_url && <Image className="org-logo" unoptimized src={role.logo_url} width={48} height={48} alt="" />}
              <span>
                <span className="mono">{role.duration}</span>
                <strong>{role.company}</strong>
                <span>{role.role}{role.location_type && ' · ' + role.location_type}</span>
              </span>
              {role.description && <Plus size={20}/>}
            </summary>
            {role.description && <ul>{role.description.split("\n").filter(s => s.trim()).map((item,k) =>
              <li key={k}>{item.replace(/^\s*[-●*•]\s*/, "")}</li>)}</ul>}
          </details>
        ))}
      </div>
    </section>
  );
}
