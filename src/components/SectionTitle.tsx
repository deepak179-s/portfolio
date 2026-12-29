export default function SectionTitle({ title, count }: { title: string; count?: number }) {
  return (
    <h2 className="section-title">
      {title}{count !== undefined && <sup>{String(count).padStart(2, "0")}</sup>}
    </h2>
  );
}
