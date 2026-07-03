const galleryItems = [
  { title: "Sunday Worship", image: "/images/sunday-worship.jpg" },
  { title: "Youth Fellowship", image: "/images/youth-fellowship.jpg" },
  { title: "Children Ministry", image: "/images/children-ministry.jpg" },
  { title: "KAG Praise and Worship", image: "/images/kagpraise.jpg" },
  { title: "Community Outreach", image: "/images/community-outreach.jpg" },
  { title: "Women Fellowship" },
  { title: "Men's Fellowship", image: "/images/mens-fellowship.jpg" },
  { title: "KAG Youth Games", image: "/images/kagyouthfootball.jpg" },
];

export default function GalleryPage() {
  return (
    <section className="space-y-6">
      <h1 className="text-4xl font-semibold text-(--secondary)">Gallery</h1>
      <p className="max-w-3xl text-slate-700">
        Moments of worship, fellowship, and impact from our church family.
      </p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {galleryItems.map((item) => (
          <article
            key={item.title}
            className="rounded-2xl border border-black/10 bg-linear-to-br from-(--secondary)/15 to-(--accent)/20 p-5"
          >
            {item.image ? (
              <div
                className="flex aspect-video items-end rounded-xl border border-white/60 bg-cover bg-center p-3"
                style={{
                  backgroundImage: `linear-gradient(to top, rgb(15 23 42 / 72%), rgb(15 23 42 / 20%)), url(${item.image})`,
                }}
              >
                <p className="text-sm font-black tracking-wide text-white">{item.title}</p>
              </div>
            ) : (
              <div className="flex aspect-video items-center justify-center rounded-xl border border-white/60 bg-white/60 text-center text-sm font-black tracking-wide text-(--secondary)">
                {item.title}
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
