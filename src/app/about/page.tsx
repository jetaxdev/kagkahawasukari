export default function AboutPage() {
  return (
    <section className="space-y-6">
      <h1 className="text-4xl font-semibold text-(--secondary)">About KAG Kahawa Sukari</h1>
      <p className="max-w-3xl text-lg text-slate-700">
        KAG Kahawa Sukari (Kenya Assemblies of God) is a vibrant Pentecostal family church located along Bungoma Road in the Kahawa Sukari neighborhood.
      </p>
      <div className="grid gap-4 md:grid-cols-2">
        <article className="rounded-2xl border border-black/10 bg-white p-5">
          <h2 className="text-2xl font-semibold text-(--primary)">Our Vision</h2>
          <p className="mt-2 text-slate-700">
            To raise Holy Spirit-empowered leaders who will inspire and resource a generation to serve and influence every sphere of society through the love of Jesus Christ in collaboration with His global church.
          </p>
        </article>
        <article className="rounded-2xl border border-black/10 bg-white p-5">
          <h2 className="text-2xl font-semibold text-(--primary)">Our Mission</h2>
          <p className="mt-2 text-slate-700">
            To be a theologically sound and culturally relevant church that evangelizes, equips, and engages all communities with the Gospel through the transforming power of Jesus Christ.
          </p>
        </article>
      </div>
    </section>
  );
}
