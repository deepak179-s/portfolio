import BackgroundMusic from "./BackgroundMusic";
import { ArrowUp } from "lucide-react";
import type { Profile } from "@/types";

export default function Footer({ profile }: { profile: Pick<Profile, "name"> | null }) {
  return (
    <footer className="wrap">
      <span>© {new Date().getFullYear()} {profile?.name || "Deepak Kumar"}</span>
      <BackgroundMusic />
      <a href="#hero" className="link">Back to top <ArrowUp size={15}/></a>
    </footer>
  );
}
