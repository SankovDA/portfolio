"use client";

import { useState } from "react";

type TopBarProps = {
  activePage: string;
  setActivePage: (page: string) => void;
  darkMode: boolean;
  setDarkMode: (value: boolean) => void;
};

export default function TopBar({
  activePage,
  setActivePage,
  darkMode,
  setDarkMode,
}: TopBarProps) {
  const [search, setSearch] = useState("");

  const sections = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "projects", label: "Projects" },
    { id: "experience", label: "Experience" },
    { id: "contact", label: "Contact" },
  ];

  const filteredSections = sections.filter((section) =>
    section.label.toLowerCase().includes(search.toLowerCase())
  );

  const handleSectionClick = (id: string) => {
    setActivePage(id);
    setSearch("");
  };

  return (
    <header
      className={`flex h-20 shrink-0 items-center justify-between border-b px-8 ${
        darkMode ? "border-zinc-800" : "border-zinc-200"
      }`}
    >
      {/* Left links */}
      <div className="flex items-center gap-8">
        <button
          onClick={() => setActivePage("home")}
          className={`text-sm transition-colors ${
            activePage === "home"
              ? darkMode
                ? "text-zinc-100"
                : "text-zinc-950"
              : darkMode
                ? "text-zinc-500 hover:text-zinc-100"
                : "text-zinc-400 hover:text-zinc-900"
          }`}
        >
          Home
        </button>

        <a
          href="https://www.linkedin.com/in/danila-sankov-358075431"
          target="_blank"
          rel="noopener noreferrer"
          className={`text-sm transition-colors ${
            darkMode
              ? "text-zinc-500 hover:text-zinc-100"
              : "text-zinc-400 hover:text-zinc-900"
          }`}
        >
          LinkedIn ↗
        </a>

        <a
          href="https://drive.google.com/file/d/1bkcKoNJ3bz1KpdD8xWoe2FaY9ffTp1CZ/view?usp=sharing"
          target="_blank"
          rel="noopener noreferrer"
          className={`text-sm transition-colors ${
            darkMode
              ? "text-zinc-500 hover:text-zinc-100"
              : "text-zinc-400 hover:text-zinc-900"
          }`}
        >
          Resume ↗
        </a>
      </div>

      {/* Right controls */}
      <div className="flex items-center gap-5">
        {/* Search */}
        <div className="relative">
          <input
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search sections..."
            className="h-11 w-64 rounded-xl border border-zinc-200 bg-zinc-50 px-4 text-sm outline-none transition-colors placeholder:text-zinc-400 focus:border-zinc-400"
          />

          {search && (
            <div className="absolute left-0 top-13 z-20 w-full overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm">
              {filteredSections.length > 0 ? (
                filteredSections.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => handleSectionClick(section.id)}
                    className="block w-full px-4 py-3 text-left text-sm text-zinc-600 transition-colors hover:bg-zinc-50 hover:text-zinc-950"
                  >
                    {section.label}
                  </button>
                ))
              ) : (
                <div className="px-4 py-3 text-sm text-zinc-400">
                  No sections found
                </div>
              )}
            </div>
          )}
        </div>

        {/* Theme */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          aria-label="Toggle theme"
          className="flex h-10 w-10 items-center justify-center rounded-full text-lg text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900"
        >
          {darkMode ? "☀" : "☾"}
        </button>

        {/* GitHub */}
        <a
          href="#"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className="text-zinc-500 transition-colors hover:text-zinc-950"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2.17c-3.2.7-3.87-1.35-3.87-1.35-.53-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.75 1.18 1.75 1.18 1.02 1.75 2.68 1.24 3.33.95.1-.74.4-1.24.73-1.53-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.27 1.18-3.07-.12-.29-.51-1.45.11-3.03 0 0 .96-.31 3.15 1.17A10.9 10.9 0 0 1 12 5.1c.97 0 1.94.13 2.85.38 2.19-1.48 3.15-1.17 3.15-1.17.62 1.58.23 2.74.11 3.03.73.8 1.18 1.82 1.18 3.07 0 4.41-2.69 5.38-5.25 5.67.41.35.78 1.04.78 2.1v3.17c0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
          </svg>
        </a>
      </div>
    </header>
  );
}