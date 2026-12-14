import Link from "next/link";
import { categories, events } from "./data";
import EventCard from "./components/EventCard";

export default function TechFestHomePage() {
  const totalEvents = events.length;
  const totalSeats = events.reduce((sum, event) => sum + event.seats, 0);
  const totalBooked = events.reduce((sum, event) => sum + event.booked, 0);
  const totalCategories = categories.filter((c) => c !== "All").length;
  const featuredEvents = events.slice(0, 3);

  return (
    <div className="space-y-10">
      <section className="rounded-2xl bg-gradient-to-r from-sky-600 to-indigo-700 p-6 text-white shadow-lg md:p-10">
        <div className="max-w-2xl space-y-4">
          <span className="inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">
            Jan 10 – Jan 13 • AIUB Campus
          </span>
          <h1 className="text-4xl font-extrabold tracking-tight md:text-5xl">
            AIUB Tech Fest 2026
          </h1>
          <p className="text-base text-sky-100 md:text-lg">
            Join four days of hackathons, hands-on workshops, competitive coding,
            and innovative student project showcases across campus.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/techfest/register"
              className="rounded-lg bg-white px-6 py-3 text-sm font-bold text-indigo-700 shadow transition-colors hover:bg-sky-50"
            >
              Register now
            </Link>
            <Link
              href="/techfest/events"
              className="rounded-lg border border-white/40 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              Browse Events
            </Link>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-medium text-slate-500">Total Events</p>
          <p className="mt-2 text-3xl font-extrabold text-slate-900">
            {totalEvents}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Across {totalCategories} event categories
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-medium text-slate-500">Total Seats</p>
          <p className="mt-2 text-3xl font-extrabold text-slate-900">
            {totalSeats}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Available across all venues
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-medium text-slate-500">Seats Booked</p>
          <p className="mt-2 text-3xl font-extrabold text-sky-600">
            {totalBooked}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {totalSeats - totalBooked} seats remaining
          </p>
        </div>
      </section>

      <section className="space-y-5">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-2xl font-bold text-slate-900">Featured Events</h2>
          <Link
            href="/techfest/events"
            className="text-sm font-semibold text-blue-600 transition-colors hover:text-blue-700"
          >
            View all events →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredEvents.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </section>
    </div>
  );
}
