import { initialCourses, student, MAX_SEATS } from "../../data";
import { notFound } from "next/navigation";

export default async function CourseDetail({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;

  const course = initialCourses.find((c) => c.code.replace(" ", "-") === code);

  if (!course) {
    notFound();
  }

  const eligible = course.prereq.every((p) => student.completed.includes(p));

  const missing = course.prereq.find((p) => !student.completed.includes(p));

  return (
    <div className="card">
      <h1 className="heading">{course.name}</h1>

      <p>Code: {course.code}</p>
      <p>Credits: {course.credits}</p>
      <p>Prerequisite: {course.prereq.join(", ") || "None"}</p>
      <p>
        Seats: {course.enrolled}/{MAX_SEATS}
      </p>

      <h3>{eligible ? "Eligible" : `Not eligible: missing ${missing}`}</h3>
    </div>
  );
}
