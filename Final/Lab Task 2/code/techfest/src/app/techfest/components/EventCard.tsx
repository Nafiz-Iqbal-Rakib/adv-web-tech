import Link from "next/link";
import CategoryBadge from "./CategoryBadge";
import SeatsBar from "./SeatsBar";

export interface TechFestEvent {
  id: number;
  title: string;
  category: string;
  date: string;
  venue: string;
  seats: number;
  booked: number;
}

export default function EventCard({ event }: { event: TechFestEvent }) {
  const isSoldOut = event.booked >= event.seats;

  return (
    <div className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow transition-shadow duration-200 hover:shadow-xl">
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <CategoryBadge category={event.category} />
          <span className="text-xs font-medium text-slate-500">{event.date}</span>
        </div>

        <h3 className="text-lg font-bold text-slate-900">{event.title}</h3>

        <div className="space-y-1 text-sm text-slate-600">
          <p>
            <span className="font-medium text-slate-700">Venue:</span> {event.venue}
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <SeatsBar booked={event.booked} seats={event.seats} />

        {isSoldOut ? (
          <button
            type="button"
            disabled
            className="w-full rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-300 disabled:text-gray-600"
          >
            Sold out
          </button>
        ) : (
          <Link
            href={`/techfest/register?event=${encodeURIComponent(event.title)}`}
            className="block w-full rounded-lg bg-blue-600 px-4 py-2.5 text-center text-sm font-semibold text-white transition-colors hover:bg-blue-700"
          >
            Book
          </Link>
        )}
      </div>
    </div>
  );
}
