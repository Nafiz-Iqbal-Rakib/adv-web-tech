import Link from "next/link";

export default function RegistrationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <nav className="navbar">
        <h2>AIUB Registration</h2>

        <div>
          <Link href="/registration">Home</Link>
          <Link href="/registration/courses">Courses</Link>
          <Link href="/registration/register">Register</Link>
        </div>
      </nav>

      <main className="container">{children}</main>
    </div>
  );
}
