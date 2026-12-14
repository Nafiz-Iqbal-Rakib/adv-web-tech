"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { events } from "../data";

interface FormErrors {
  name?: string;
  studentId?: string;
  email?: string;
  event?: string;
}

function RegisterForm() {
  const searchParams = useSearchParams();
  const eventFromQuery = searchParams.get("event") ?? "";
  const validQueryEvent = events.some(
    (ev) => ev.title === eventFromQuery && ev.booked < ev.seats
  )
    ? eventFromQuery
    : "";

  const [name, setName] = useState("");
  const [studentId, setStudentId] = useState("");
  const [email, setEmail] = useState("");
  const [selectedEvent, setSelectedEvent] = useState(validQueryEvent);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedEvent, setSubmittedEvent] = useState<string | null>(null);
  const [submittedName, setSubmittedName] = useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const newErrors: FormErrors = {};

    if (!name.trim()) {
      newErrors.name = "Full name is required.";
    }
    if (!studentId.trim()) {
      newErrors.studentId = "Student ID is required.";
    }
    if (!email.trim()) {
      newErrors.email = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }
    if (!selectedEvent) {
      newErrors.event = "Please select an event.";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setSubmittedEvent(null);
      return;
    }

    setErrors({});
    setSubmittedName(name.trim());
    setSubmittedEvent(selectedEvent);
    setName("");
    setStudentId("");
    setEmail("");
    setSelectedEvent("");
  }

  return (
    <div className="mx-auto max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-lg md:p-8">
      <div className="mb-6 space-y-1">
        <h1 className="text-2xl font-extrabold text-slate-900">
          Event Registration
        </h1>
        <p className="text-sm text-slate-600">
          Fill in your student details to register for an AIUB Tech Fest 2026
          event.
        </p>
      </div>

      {submittedEvent && (
        <div className="mb-6 rounded-xl border border-green-200 bg-green-50 p-4 text-green-800">
          <p className="font-bold">Registration Successful!</p>
          <p className="mt-1 text-sm">
            Thank you, <span className="font-semibold">{submittedName}</span>.
            You are registered for{" "}
            <span className="font-semibold">{submittedEvent}</span>.
          </p>
        </div>
      )}

      <form noValidate onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label
            htmlFor="name"
            className="mb-1.5 block text-sm font-semibold text-slate-700"
          >
            Full Name
          </label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors({ ...errors, name: undefined });
            }}
            placeholder="e.g. Rahim Ahmed"
            className={`w-full rounded-lg border px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.name ? "border-red-500" : "border-slate-300"
            }`}
          />
          {errors.name && (
            <p className="mt-1 text-xs font-medium text-red-600">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="studentId"
            className="mb-1.5 block text-sm font-semibold text-slate-700"
          >
            Student ID
          </label>
          <input
            id="studentId"
            type="text"
            value={studentId}
            onChange={(e) => {
              setStudentId(e.target.value);
              if (errors.studentId) {
                setErrors({ ...errors, studentId: undefined });
              }
            }}
            placeholder="e.g. 23-50001-1"
            className={`w-full rounded-lg border px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.studentId ? "border-red-500" : "border-slate-300"
            }`}
          />
          {errors.studentId && (
            <p className="mt-1 text-xs font-medium text-red-600">
              {errors.studentId}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="email"
            className="mb-1.5 block text-sm font-semibold text-slate-700"
          >
            Email Address
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors({ ...errors, email: undefined });
            }}
            placeholder="e.g. rahim@student.aiub.edu"
            className={`w-full rounded-lg border px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.email ? "border-red-500" : "border-slate-300"
            }`}
          />
          {errors.email && (
            <p className="mt-1 text-xs font-medium text-red-600">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="event"
            className="mb-1.5 block text-sm font-semibold text-slate-700"
          >
            Select Event
          </label>
          <select
            id="event"
            value={selectedEvent}
            onChange={(e) => {
              setSelectedEvent(e.target.value);
              if (errors.event) setErrors({ ...errors, event: undefined });
            }}
            className={`w-full rounded-lg border bg-white px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.event ? "border-red-500" : "border-slate-300"
            }`}
          >
            <option value="">-- Choose an event --</option>
            {events.map((event) => {
              const isFull = event.booked >= event.seats;
              return (
                <option key={event.id} value={event.title} disabled={isFull}>
                  {event.title} ({event.date}){isFull ? " - Sold out" : ""}
                </option>
              );
            })}
          </select>
          {errors.event && (
            <p className="mt-1 text-xs font-medium text-red-600">
              {errors.event}
            </p>
          )}
        </div>

        <button
          type="submit"
          className="w-full rounded-lg bg-blue-600 px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          Submit Registration
        </button>
      </form>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <div className="py-4">
      <Suspense
        fallback={
          <div className="mx-auto max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-lg md:p-8">
            Loading registration form...
          </div>
        }
      >
        <RegisterForm />
      </Suspense>
    </div>
  );
}
