import SermonCard from "@/components/SermonCard";

const sermonList = [
  {
    title: "Walking by Faith",
    speaker: "Rev. Samuel Kariuki",
    date: "June 9, 2026",
    verse: "2 Corinthians 5:7",
  },
  {
    title: "The Power of Prayer",
    speaker: "Pastor Grace Wanjiku",
    date: "June 2, 2026",
    verse: "James 5:16",
  },
  {
    title: "Living with Purpose",
    speaker: "Pastor Daniel Mwangi",
    date: "May 26, 2026",
    verse: "Ephesians 2:10",
  },
  {
    title: "Love One Another",
    speaker: "Pastor Ruth Nyambura",
    date: "May 19, 2026",
    verse: "John 13:34",
  },
  {
    title: "Hope in Hard Times",
    speaker: "Rev. Samuel Kariuki",
    date: "May 12, 2026",
    verse: "Romans 15:13",
  },
  {
    title: "Faithful Stewardship",
    speaker: "Pastor Grace Wanjiku",
    date: "May 5, 2026",
    verse: "1 Peter 4:10",
  },
];

export default function SermonsPage() {
  return (
    <section className="space-y-6">
      <h1 className="text-4xl font-semibold text-(--secondary)">Sermons</h1>
      <p className="max-w-3xl text-slate-700">
        Listen, reflect, and grow through teachings from our weekly services.
      </p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {sermonList.map((sermon) => (
          <SermonCard key={`${sermon.title}-${sermon.date}`} {...sermon} />
        ))}
      </div>
    </section>
  );
}
