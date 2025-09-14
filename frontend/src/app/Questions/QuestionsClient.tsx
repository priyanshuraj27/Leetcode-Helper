"use client";

import React, { useState } from "react";

export default function QuestionsClient({ questions }: { questions: any[] }) {
  const [search, setSearch] = useState("");
  const filtered = questions.filter((q) => {
    const searchLower = search.toLowerCase();
    return (
      q.title.toLowerCase().includes(searchLower) ||
      q.id.toString().includes(searchLower)
    );
  });

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">LeetCode Questions</h1>
      <input
        type="text"
        placeholder="Search questions..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border px-3 py-2 w-full rounded-md mb-4"
      />
      <ul className="space-y-2">
        {filtered.slice(0, 50).map((q) => (
          <li
            key={q.id}
            className="flex justify-between items-center border p-3 rounded-md"
          >
            <div>
              <p className="font-medium">
                {q.id}. {q.title}
              </p>
              <span
                className={`text-sm ${
                  q.difficulty === "Easy"
                    ? "text-green-500"
                    : q.difficulty === "Medium"
                    ? "text-yellow-500"
                    : "text-red-500"
                }`}
              >
                {q.difficulty}
              </span>
            </div>
            <button
              onClick={() => alert(`Added ${q.title}`)}
              className="bg-blue-500 text-white px-3 py-1 rounded-md hover:bg-blue-600"
            >
              Add
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
