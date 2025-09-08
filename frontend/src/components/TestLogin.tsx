"use client";

import { useState } from "react";

export default function TestLogin() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Username (email) entered:", email); // 👈 shows in browser console
    alert("Username entered: " + email); // 👈 also shows popup
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 border rounded">
      <label className="block mb-2 text-sm font-medium">Email (Username)</label>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="border px-2 py-1 mb-4 w-full"
        placeholder="Enter your email"
      />
      <button
        type="submit"
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Check Username
      </button>
    </form>
  );
}
