type MinistryCardProps = {
  title: string;
  summary: string;
};

export default function MinistryCard({ title, summary }: MinistryCardProps) {
  return (
    <article className="rounded-2xl border border-black/10 bg-(--card) p-5 shadow-sm">
      <h3 className="text-xl font-semibold text-(--secondary)">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-700">{summary}</p>
    </article>
  );
}
