export default function SeatsBar({
  booked,
  seats,
}: {
  booked: number;
  seats: number;
}) {
  const isFull = booked >= seats;
  const percent = seats > 0 ? Math.min(100, Math.round((booked / seats) * 100)) : 0;
  const fillColor = isFull ? "bg-red-500" : "bg-blue-600";

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-xs font-medium">
        <span className="text-slate-600">
          Seats: {booked} / {seats}
        </span>
        <span className={isFull ? "font-semibold text-red-600" : "text-slate-500"}>
          {isFull ? "Full" : `${seats - booked} left`}
        </span>
      </div>
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-gray-200">
        <div
          className={`h-full rounded-full transition-all ${fillColor}`}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
