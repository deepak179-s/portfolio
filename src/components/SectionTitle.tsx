import { Sparkle } from "lucide-react";

export default function SectionTitle({ title, accent, label }: {
  title: string; accent: string; label: string;
}) {
  return (
    <div className="section-title">
      <p className="eyebrow mono"><Sparkle size={14} fill="currentColor" />{label}</p>
      <h2>{title} <em>{accent}</em></h2>
    </div>
  );
}
