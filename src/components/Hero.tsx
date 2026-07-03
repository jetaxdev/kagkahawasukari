import Link from "next/link";

const quickLinks = [
  {
    title: "Upcoming Events",
    description: "Stay up to date with church activities",
    accent: "bg-amber-500",
    icon: "calendar",
  },
  {
    title: "Latest Sermons",
    description: "Watch or listen to recent messages",
    accent: "bg-sky-500",
    icon: "sermon",
  },
  {
    title: "Prayer Requests",
    description: "Submit your prayer needs online",
    accent: "bg-cyan-500",
    icon: "prayer",
  },
  {
    title: "Get Involved",
    description: "Find your place to serve and belong",
    accent: "bg-orange-500",
    icon: "heart",
  },
];

function QuickIcon({ type }: { type: string }) {
  if (type === "calendar") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-7 w-7 fill-none stroke-current stroke-2">
        <path d="M7 3v4M17 3v4M4 9h16" />
        <rect x="4" y="5" width="16" height="15" rx="2" />
      </svg>
    );
  }

  if (type === "sermon") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-7 w-7 fill-current">
        <path d="M3 7.5A2.5 2.5 0 0 1 5.5 5h6A2.5 2.5 0 0 1 14 7.5v9a2.5 2.5 0 0 1-2.5 2.5h-6A2.5 2.5 0 0 1 3 16.5Zm13 2.2 5-3.2v11l-5-3.2Z" />
      </svg>
    );
  }

  if (type === "prayer") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-7 w-7 fill-none stroke-current stroke-2">
        <path d="M8 4c1.8 0 3 1 4 2.4C13 5 14.2 4 16 4c2.8 0 5 2.3 5 5.1 0 5.8-9 10.9-9 10.9S3 14.9 3 9.1C3 6.3 5.2 4 8 4Z" />
        <path d="M12 7v6M9 10h6" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-7 w-7 fill-none stroke-current stroke-2">
      <path d="M12 20.5 4.8 13.9a4.8 4.8 0 0 1 0-6.9 4.9 4.9 0 0 1 7 .2l.2.2.2-.2a4.9 4.9 0 0 1 7-.2 4.8 4.8 0 0 1 0 6.9Z" />
    </svg>
  );
}

export default function Hero() {
  return (
    <section className="relative">
      <div className="relative overflow-hidden rounded-b-3xl rounded-t-none bg-slate-950 text-white shadow-2xl">
        <div
          aria-hidden="true"
          className="h-140 w-full bg-cover bg-center"
          style={{
            backgroundImage: "url('/images/hero-main.jpg'), url('/images/worship-hero.svg')",
          }}
        />
        <div className="absolute inset-0 bg-linear-to-b from-slate-950/35 via-slate-900/30 to-slate-950/55" />
        <div className="absolute inset-0 bg-linear-to-r from-slate-950/55 via-transparent to-slate-950/30" />

        <div className="absolute inset-x-0 top-0 flex justify-center px-4 pt-28 text-center sm:px-6 lg:px-8 lg:pt-32">
          <div className="max-w-4xl space-y-8">
            <h1 className="text-5xl font-black uppercase leading-none tracking-tight sm:text-6xl lg:text-7xl">
              Grow In Faith.
              <br />
              Serve With Love.
            </h1>
            <div>
              <Link
                href="/contact"
                className="inline-flex rounded-xl bg-orange-500 px-8 py-4 text-lg font-black uppercase tracking-wide text-white shadow-lg transition-transform hover:-translate-y-0.5 hover:bg-orange-400"
              >
                Plan Your Visit
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto -mt-12 grid max-w-6xl gap-4 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        {quickLinks.map((item) => (
          <article
            key={item.title}
            className="rounded-2xl border border-slate-200 bg-white px-5 py-6 shadow-[0_18px_45px_rgba(15,23,42,0.12)]"
          >
            <div className="flex items-start gap-4">
              <span className={`inline-flex h-12 w-12 items-center justify-center rounded-xl ${item.accent} text-white`}>
                <QuickIcon type={item.icon} />
              </span>
              <div>
                <h2 className="text-xl font-extrabold uppercase leading-tight text-slate-900">{item.title}</h2>
                <p className="mt-2 text-base leading-6 text-slate-600">{item.description}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
