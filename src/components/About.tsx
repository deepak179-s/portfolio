import { ArrowUpRight } from "lucide-react";
import type { Profile } from "@/types";
import SectionTitle from "./SectionTitle";

export default function About({ profile }: { profile?: Pick<Profile, "about" | "bio"> | null }) {
  const about = profile?.about;
  const bio = profile?.bio;
  const repeated = bio && about?.replace(/<[^>]*>/g, "").trim().startsWith(bio.replace(/(\.{3}|…)$/, ""));
  return (
    <section className="wrap block-section split about" id="about">
      <SectionTitle title="About me" />
      <div>
        {bio && !repeated && <p className="bio">{bio}</p>}
        {about && <div className="story" dangerouslySetInnerHTML={{__html:about}}/>}
        {!about && !bio && <p>I build web applications and machine learning models.</p>}
        <a className="link" href="#contact">Get in touch <ArrowUpRight size={17}/></a>
      </div>
    </section>
  );
}
