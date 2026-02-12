import React from "react";
import { Filter, ChevronDown } from "lucide-react";

export default function SearchSelect({
  modules,
  selectedModule,
  setSelectedModule,
}) {
  return (
    <div className="relative inline-block group md:w-full w-15">
      <div
        className="
        bg-[var(--background)] px-3 py-2 rounded-lg flex items-center justify-between gap-2 
        cursor-pointer w-fit select-none"
      >
        <Filter className="text-gray-400 w-4 h-4" />
        <span className="flex-1 capitalize truncate">
          {selectedModule === "all" ? "Tous les modules" : selectedModule}
        </span>

        <ChevronDown className="w-4 h-4 transition-transform duration-300 group-hover:rotate-180" />
      </div>

      <div
        className="
          absolute text-[var(--text-white)] left-0 top-6 bg-[var(--background-dark)] rounded-lg p-4 mt-2.5
          opacity-0 translate-y-2 pointer-events-none
          group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto
          transition-all duration-300 z-50"
      >
        {modules.map((module) => {
          const label = module === "all" ? "Tous les modules" : module;

          return (
            <div key={module}>
              <input
                id={module}
                name="module"
                type="radio"
                className="hidden"
                checked={selectedModule === module}
                onChange={() => setSelectedModule(module)}
              />

              <label
                htmlFor={module}
                className="
                  block px-3 py-2 rounded-md cursor-pointer text-sm capitalize
                  transition-colors duration-200 hover:bg-[#323741]
                "
              >
                {label}
              </label>
            </div>
          );
        })}
      </div>
    </div>
  );
}
