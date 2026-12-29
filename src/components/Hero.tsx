import { ArrowUpRight } from "lucide-react";
import { getPlatformDetails } from "@/utils/helpers";
import type { Profile, SocialLink } from "@/types";

interface HeroProps {
  profile?: Pick<Profile, "name" | "cv_url" | "email"> | null;
  socialLinks: SocialLink[];
}

export default function Hero({ profile, socialLinks }: HeroProps) {
  const name = profile?.name?.trim() || "Deepak Kumar";
  const cvUrl = profile?.cv_url || "https://drive.google.com/file/d/1hjHBFBXq13E9bsxwfzi2lFCfSk4i-_eu/view?usp=sharing";
  const networks = socialLinks.length ? socialLinks : [
    { platform: "GitHub", url: "https://github.com/deepak179-s" },
    { platform: "LinkedIn", url: "https://www.linkedin.com/in/deepak179-s/" },
  ];
  const links = networks.filter(({ platform }) => !/mail/i.test(platform))
    .map(({ platform, url }) => getPlatformDetails(platform, url));

  return (
    <section className="wrap intro" id="hero" aria-labelledby="nameplate">
      <h1 id="nameplate" className={name.length > 13 ? "long-name" : undefined}>
        {name.split(/\s+/).map((word, i, words) => (
          <span className="word" key={i}>
            {i > 0 && " "}{word}{i === words.length - 1 && <span className="stop">.</span>}
          </span>
        ))}
      </h1>
      <div className="byline">
        <div>
          <p className="role">AI engineer &amp; full-stack developer</p>
          <p className="location">Jalandhar, India</p>
        </div>
        <div className="networks">
          {links.map(({ name, href }) => (
            <a key={href} href={href} target="_blank" rel="noreferrer" className="link">{name} <ArrowUpRight size={16}/></a>
          ))}
          <a className="link" href={cvUrl} target="_blank" rel="noreferrer">Résumé <ArrowUpRight size={16}/></a>
        </div>
      </div>
    </section>
  );
}
