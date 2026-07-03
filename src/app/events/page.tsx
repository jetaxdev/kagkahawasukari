const events = [
  { name: "Friday Kesha", date: "June 21, 2026", time: "9:00 PM" },
  { name: "Youth Service", date: "June 28, 2026", time: "2:00 PM" },
  { name: "Family Sunday", date: "July 5, 2026", time: "8:00 AM" },
];

export default function EventsPage() {
  return (
    <section className="space-y-6">
      <h1 className="text-4xl font-semibold text-(--secondary)">Events</h1>
      <p className="max-w-3xl text-slate-700">
        Stay connected with upcoming gatherings and special programs.
      </p>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {events.map((event) => (
          <article key={event.name} className="rounded-2xl border border-black/10 bg-white p-5">
            <h2 className="text-2xl font-semibold text-(--primary)">{event.name}</h2>
            <p className="mt-2 text-slate-700">Date: {event.date}</p>
            <p className="text-slate-700">Time: {event.time}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
