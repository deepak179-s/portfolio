import { ArrowUp } from "lucide-react";
import type { Profile } from "@/types";

export default function Footer({ profile }: { profile: Profile | null }) {
  return (
    <footer className="wrap">
      <span>© {new Date().getFullYear()} {profile?.name || "Deepak Kumar"}</span>
      <a href="#hero" className="link">Back to top <ArrowUp size={15}/></a>
    </footer>
  );
}
