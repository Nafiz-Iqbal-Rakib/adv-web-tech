"use client";

import { useState } from "react";
import { student, initialCourses, MAX_CREDITS, MAX_SEATS } from "../data";

type Course = (typeof initialCourses)[number];

function CourseRow({
  course,
  onTake,
}: {
  course: Course;
  onTake: (course: Course) => void;
}) {
  return (
    <tr>
      <td>{course.code}</td>
      <td>{course.name}</td>
      <td>{course.credits}</td>
      <td>
        {course.enrolled}/{MAX_SEATS}
      </td>
      <td>
        {course.enrolled === MAX_SEATS
          ? "FULL"
          : `${MAX_SEATS - course.enrolled} seats left`}
      </td>
      <td>
        <button className="btn" onClick={() => onTake(course)}>
          Take
        </button>
      </td>
    </tr>
  );
}

function RegisteredList({
  registered,
  onDrop,
}: {
  registered: Course[];
  onDrop: (course: Course) => void;
}) {
  return (
    <div className="card">
      <h2>Registered Courses</h2>

      {registered.length === 0 ? (
        <p>No courses registered yet.</p>
      ) : (
        registered.map((course) => (
          <p key={course.code}>
            {course.code} - {course.name} ({course.credits} credits){" "}
            <button className="btn" onClick={() => onDrop(course)}>
              Drop
            </button>
          </p>
        ))
      )}
    </div>
  );
}

export default function RegisterPage() {
  const [courses, setCourses] = useState(initialCourses);
  const [registered, setRegistered] = useState<Course[]>([]);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  const totalCredits = registered.reduce(
    (sum, course) => sum + course.credits,
    0,
  );

  function takeCourse(course: Course) {
    if (registered.some((c) => c.code === course.code)) {
      setSuccess(false);
      setMessage(`You have already taken ${course.name}.`);
      return;
    }

    const missing = course.prereq.find((p) => !student.completed.includes(p));

    if (missing) {
      setSuccess(false);
      setMessage(
        `Cannot take ${course.name}. Prerequisite not completed: ${missing}.`,
      );
      return;
    }

    if (course.enrolled >= MAX_SEATS) {
      setSuccess(false);
      setMessage(`${course.code} is FULL (${MAX_SEATS}/${MAX_SEATS}).`);
      return;
    }

    if (totalCredits + course.credits > MAX_CREDITS) {
      setSuccess(false);
      setMessage(
        `Cannot take ${course.name}. Credit limit is ${MAX_CREDITS} (you have ${totalCredits} cr).`,
      );
      return;
    }

    setRegistered([...registered, course]);

    setCourses(
      courses.map((c) =>
        c.code === course.code ? { ...c, enrolled: c.enrolled + 1 } : c,
      ),
    );

    setSuccess(true);
    setMessage(`${course.name} registered successfully.`);
  }

  function dropCourse(course: Course) {
    setRegistered(registered.filter((c) => c.code !== course.code));

    setCourses(
      courses.map((c) =>
        c.code === course.code ? { ...c, enrolled: c.enrolled - 1 } : c,
      ),
    );

    setSuccess(true);
    setMessage(`${course.name} dropped successfully.`);
  }

  return (
    <div>
      <h1 className="heading">Course Registration</h1>

      <div className="card">
        <h2>Student: {student.name}</h2>
        <p>ID: {student.id}</p>
        <p>
          Total Credits: {totalCredits} / {MAX_CREDITS}
        </p>
      </div>

      <div className="card">
        <h2>Available Courses</h2>

        <table className="course-table">
          <thead>
            <tr>
              <th>Code</th>
              <th>Name</th>
              <th>Credits</th>
              <th>Seats</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {courses.map((course) => (
              <CourseRow
                key={course.code}
                course={course}
                onTake={takeCourse}
              />
            ))}
          </tbody>
        </table>
      </div>

      {message && (
        <div className="card">
          <p style={{ color: success ? "green" : "red" }}>{message}</p>
        </div>
      )}

      <RegisteredList registered={registered} onDrop={dropCourse} />

      <div className="card">
        <h3>
          Total Credits: {totalCredits} / {MAX_CREDITS}
        </h3>
      </div>
    </div>
  );
}
