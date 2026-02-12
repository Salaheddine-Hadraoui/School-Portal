import React from "react";
import { Search } from "lucide-react";

export default function SearchInput({ searchTerm, setSearchTerm }) {
  return (
    <div className="relative">
      <Search
        className="absolute left-3.5 top-1.5 w-6 h-6 text-[var(--primary)] stroke-2"
        aria-hidden="true"
        viewBox="0 0 24 24"
      />
      <input
        type="text"
        placeholder="Rechercher des cours..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-full h-10 pl-10 pr-4 rounded-lg outline-none 
                bg-[var(--background)] text-[var(--text-dark)] 
                border-2 border-transparent
                transition duration-300 ease-in-out
                placeholder:text-[#9e9ea7]

                focus:border-[var(--primary)]/40
                focus:bg-[var(--background)]
                focus:shadow-[0_0_0_4px_rgba(7,2,90,0.1)]

                hover:border-[var(--primary)]/40
                hover:bg-[var(--background)]
                hover:shadow-[0_0_0_4px_rgba(7,2,90,0.1)]"
      />
    </div>
  );
}
