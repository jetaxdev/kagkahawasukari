type SermonCardProps = {
  title: string;
  speaker: string;
  date: string;
  verse: string;
};

export default function SermonCard({ title, speaker, date, verse }: SermonCardProps) {
  return (
    <article className="rounded-2xl border border-black/10 bg-(--card) p-5 shadow-sm">
      <p className="text-xs font-black uppercase tracking-wide text-(--primary)">{date}</p>
      <h3 className="mt-2 text-xl font-semibold text-(--secondary)">{title}</h3>
      <p className="mt-2 text-sm text-slate-600">Speaker: {speaker}</p>
      <p className="mt-1 text-sm text-slate-600">Scripture: {verse}</p>
    </article>
  );
}
