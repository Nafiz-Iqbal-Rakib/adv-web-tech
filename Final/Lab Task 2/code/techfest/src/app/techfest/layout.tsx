import Link from "next/link";

export default function TechFestLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <nav className="flex items-center justify-between bg-slate-900 px-6 py-4 text-white">
        <Link
          href="/techfest"
          className="text-base font-bold tracking-tight text-white transition-colors hover:text-sky-400 sm:text-xl"
        >
          AIUB Tech Fest
        </Link>

        <div className="flex items-center gap-4 text-sm font-medium sm:gap-6 sm:text-base">
          <Link
            href="/techfest"
            className="text-slate-200 transition-colors hover:text-sky-400"
          >
            Home
          </Link>
          <Link
            href="/techfest/events"
            className="text-slate-200 transition-colors hover:text-sky-400"
          >
            Events
          </Link>
          <Link
            href="/techfest/register"
            className="text-slate-200 transition-colors hover:text-sky-400"
          >
            Register
          </Link>
        </div>
      </nav>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">{children}</main>
    </div>
  );
}
