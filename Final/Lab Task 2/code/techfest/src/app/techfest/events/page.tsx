"use client";

import { useState } from "react";
import { categories, events } from "../data";
import EventCard from "../components/EventCard";

export default function EventsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredEvents =
    selectedCategory === "All"
      ? events
      : events.filter((event) => event.category === selectedCategory);

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
          Tech Fest Events
        </h1>
        <p className="text-sm text-slate-600 sm:text-base">
          Filter events by category and reserve your seat before spots fill up.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {categories.map((category) => {
          const isSelected = selectedCategory === category;

          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                isSelected
                  ? "border border-blue-600 bg-blue-600 text-white"
                  : "border border-slate-300 bg-white text-slate-700 hover:border-blue-500 hover:text-blue-600"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredEvents.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </div>
  );
}
