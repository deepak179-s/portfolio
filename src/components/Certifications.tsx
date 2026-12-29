import { ArrowUpRight, Award } from "lucide-react";
import Image from "next/image";
import type { Certification } from "@/types";
import SectionTitle from "./SectionTitle";

export default function Certifications({ certifications }: { certifications: Certification[] }) {
  if (!certifications.length) return null;
  return (
    <section className="wrap block-section" id="certifications">
      <SectionTitle title="Professional" accent="certifications" label="Credentials" />
      <ul>
        {certifications.map(cert => (
          <li className="credential" key={cert.id}>
            {cert.logo_url ? <Image className="org-logo" unoptimized width={52} height={52}
              src={cert.logo_url} alt="" /> : <Award size={32}/>}
            <div>
              <h3>{cert.title}</h3>
              <p>{cert.issuer}{cert.issue_date && " · " + cert.issue_date}
                {cert.expiration_date && " · Expires " + cert.expiration_date}</p>
            </div>
            {cert.credential_url && <a href={cert.credential_url} target="_blank" rel="noreferrer"
              aria-label={`Show credential for ${cert.title}`} className="round-link"><ArrowUpRight size={20}/></a>}
          </li>
        ))}
      </ul>
    </section>
  );
}
