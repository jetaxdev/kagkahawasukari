import MinistryCard from "@/components/MinistryCard";

const ministryList = [
  {
    title: "Men Fellowship",
    summary: "Building godly men through accountability, prayer, and practical leadership.",
  },
  {
    title: "Women Fellowship",
    summary: "A warm community for growth, mentorship, and spiritual encouragement.",
  },
  {
    title: "Youth Ministry",
    summary: "Equipping teenagers and young adults to live boldly for Christ.",
  },
  {
    title: "Children Ministry",
    summary: "Nurturing children with Bible teaching, songs, and joyful fellowship.",
  },
  {
    title: "Worship Team",
    summary: "Leading the congregation in meaningful and Spirit-led worship.",
  },
  {
    title: "Outreach Ministry",
    summary: "Serving the community through evangelism and acts of compassion.",
  },
];

export default function MinistriesPage() {
  return (
    <section className="space-y-6">
      <h1 className="text-4xl font-semibold text-(--secondary)">Ministries</h1>
      <p className="max-w-3xl text-slate-700">
        There is a place for everyone to belong, serve, and grow at KAG Kahawa Sukari.
      </p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {ministryList.map((ministry) => (
          <MinistryCard key={ministry.title} {...ministry} />
        ))}
      </div>
    </section>
  );
}
