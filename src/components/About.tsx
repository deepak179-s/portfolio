import Image from "next/image";
import { ArrowDownRight, MapPin } from "lucide-react";
import type { Profile } from "@/types";
import SectionTitle from "./SectionTitle";

export default function About({ profile }: { profile?: Profile | null }) {
  const name = profile?.name || "Deepak Kumar";
  const about = profile?.about;
  const bio = profile?.bio;
  const repeated = bio && about?.replace(/<[^>]*>/g, "").trim().startsWith(bio.replace(/(\.{3}|…)$/, ""));
  return (
    <section className="wrap block-section split about" id="about">
      <div className="portrait">
        <Image src={profile?.profile_photo_url || "/profile.jpg"} alt={name}
          fill unoptimized sizes="(max-width:760px) 90vw, 35vw"/>
        <span className="mono"><MapPin size={15}/> Jalandhar, India</span>
      </div>
      <div>
        <SectionTitle title="About" accent="me" label={name} />
        {bio && !repeated && <p className="bio">{bio}</p>}
        {about && <div className="story" dangerouslySetInnerHTML={{__html:about}}/>}
        {!about && !bio && <p>I build web applications and machine learning models.</p>}
        <a className="link" href="#contact">Get in touch <ArrowDownRight size={19}/></a>
      </div>
    </section>
  );
}
