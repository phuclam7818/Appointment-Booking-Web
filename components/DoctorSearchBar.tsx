"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

export default function DoctorSearchBar() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const [query, setQuery] = useState(searchParams.get("name") || "");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault(); // Ngăn trang bị load lại
    
    const params = new URLSearchParams(searchParams);
    if (query) {
      params.set("name", query);
    } else {
      params.delete("name");
    }

    router.push(`/doctors?${params.toString()}`);
  };

  return (
    <form onSubmit={handleSearch} className="flex gap-2 max-w-xl mx-auto">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search by doctor name..."
        className="flex-1 border-2 border-blue-200 rounded-lg px-4 py-2 focus:border-blue-500 outline-none"
      />
      <button 
        type="submit"
        className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
      >
        Search
      </button>
    </form>
  );
}