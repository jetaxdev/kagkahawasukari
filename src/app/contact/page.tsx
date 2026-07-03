export default function ContactPage() {
  return (
    <section className="space-y-6">
      <h1 className="text-4xl font-semibold text-(--secondary)">Contact Us</h1>
      <p className="max-w-3xl text-slate-700">
        We would love to hear from you and help you connect with KAG Kahawa Sukari.
      </p>

      <div className="grid gap-4 md:grid-cols-2">
        <article className="rounded-2xl border border-black/10 bg-white p-5">
          <h2 className="text-2xl font-semibold text-(--primary)">Visit</h2>
          <p className="mt-2 text-slate-700">Along Bungoma Road 4th Avenue, Kahawa Sukari</p>
          <p className="text-slate-700">First Service: 8:00 AM - 10:00 AM</p>
          <p className="text-slate-700">Second Service: 10:00 AM - 1:00 PM</p>
        </article>

        <article className="rounded-2xl border border-black/10 bg-white p-5">
          <h2 className="text-2xl font-semibold text-(--primary)">Reach Out</h2>
          <p className="mt-2 text-slate-700">Phone: +254 722580861</p>
          <p className="text-slate-700">Email: kagfamilychurch@gmail.com</p>
        </article>
      </div>
    </section>
  );
}
