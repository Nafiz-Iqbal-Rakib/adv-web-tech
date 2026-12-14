import Link from "next/link";
import { student, MAX_CREDITS, MAX_SEATS } from "./data";

export default function HomePage() {
  return (
    <div>
      <h1 className="heading">Welcome to AIUB Course Registration</h1>

      <div className="card">
        <h2>Student Information</h2>

        <p>Name: {student.name}</p>
        <p>ID: {student.id}</p>

        <h3>Completed Courses</h3>

        {student.completed.map((course) => (
          <span className="course-tag" key={course}>
            {course}
          </span>
        ))}
      </div>

      <div className="card">
        <h2>Registration Rules</h2>
        <p>1. Duplicate course cannot be taken.</p>
        <p>2. Prerequisite must be completed.</p>
        <p>3. Maximum seats: {MAX_SEATS}</p>
        <p>4. Maximum credits: {MAX_CREDITS}</p>
      </div>

      <Link className="btn" href="/registration/register">
        Start Registration
      </Link>
    </div>
  );
}
