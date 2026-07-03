import Image from "next/image";
import Link from "next/link";
import Hero from "@/components/Hero";

const visionStatement =
  "To raise Holy Spirit-empowered leaders who will inspire and resource a generation to serve and influence every sphere of society through the love of Jesus Christ in collaboration with His global church.";

const missionStatement =
  "To be a theologically sound and culturally relevant church that evangelizes, equips, and engages all communities with the Gospel through the transforming power of Jesus Christ.";

export default function Home() {
  return (
    <div className="-mx-4 space-y-14 sm:-mx-6 lg:-mx-8">
      <Hero />

      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 rounded-4xl bg-white p-6 shadow-[0_25px_80px_rgba(15,23,42,0.08)] md:grid-cols-[1.05fr_1fr] md:p-8">
          <div className="overflow-hidden rounded-3xl">
            <Image
              src="/images/kagcathedral.jpg"
              alt="Church building"
              width={900}
              height={650}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="flex flex-col justify-center space-y-5 py-2">
            <p className="text-sm font-black uppercase tracking-[0.25em] text-orange-500">KAG Kahawa Sukari</p>
            <h2 className="text-4xl font-black uppercase leading-none text-slate-900 sm:text-5xl">Welcome</h2>
            <p className="max-w-xl text-lg leading-8 text-slate-600">
              KAG Kahawa Sukari (Kenya Assemblies of God) is a vibrant Pentecostal family church located along Bungoma Road 4th Avenue in the Kahawa Sukari neighborhood.
            </p>
            <div className="grid gap-3">
              <article className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4">
                <h3 className="text-sm font-black uppercase tracking-wide text-slate-900">Vision</h3>
                <p className="mt-2 text-sm leading-6 text-slate-700">{visionStatement}</p>
              </article>
              <article className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4">
                <h3 className="text-sm font-black uppercase tracking-wide text-slate-900">Mission</h3>
                <p className="mt-2 text-sm leading-6 text-slate-700">{missionStatement}</p>
              </article>
            </div>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                href="/about"
                className="inline-flex rounded-xl border-2 border-slate-900 px-6 py-3 text-sm font-black uppercase tracking-wide text-slate-900 transition-colors hover:bg-slate-900 hover:text-white"
              >
                Learn More
              </Link>
              <Link
                href="/ministries"
                className="inline-flex rounded-xl bg-orange-500 px-6 py-3 text-sm font-black uppercase tracking-wide text-white transition-colors hover:bg-orange-400"
              >
                Explore Ministries
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
