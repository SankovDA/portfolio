"use client";

type NavigationProps = {
  activePage: string;
  setActivePage: (page: string) => void;
  darkMode: boolean;
};

export default function Navigation({
  activePage,
  setActivePage,
  darkMode,
}: NavigationProps) {
  const navigationItems = [
    { id: "home", label: "Home", number: "01" },
    { id: "about", label: "About", number: "02" },
    { id: "projects", label: "Projects", number: "03" },
    { id: "skills&tools", label: "Skills & Tools", number: "04" },
    { id: "experience", label: "Experience", number: "05" },
    { id: "education", label: "Education", number: "06" },
    { id: "contact", label: "Contact", number: "07" },
  ];

  return (
    <aside className="flex h-screen w-60 shrink-0 flex-col justify-between border-r border-zinc-200 px-8 py-10">
      <div>
        {/* Logo */}
        <button
            onClick={() => setActivePage("home")}
            className="text-left"
        >
            <img
                src="/profile.jpg"
                alt="Danila Sankov"
                className="mb-5 h-20 w-20 rounded-full object-cover"
            />

            <div className="text-lg font-semibold tracking-[-0.035em]">
              Danila Sankov
            </div>

            <div className="mt-2 text-[13px] font-normal leading-6 tracking-[-0.02em] text-zinc-500">
              Software Developer
              <br />
              danilsankovfox@gmail.com
            </div>
        </button>
        {/* Navigation */}
        <nav className="mt-20">
          <ul className="space-y-4">
            {navigationItems.map((item) => {
              const isActive = activePage === item.id;

              return (
                <li key={item.id}>
                  <button
                    onClick={() => setActivePage(item.id)}
                    className="group flex items-center gap-4 text-left"
                  >
                    <span
                      className={`text-[10px] transition-colors ${
                        isActive
                          ? "text-zinc-500"
                          : "text-zinc-300 group-hover:text-zinc-500"
                      }`}
                    >
                    </span>

                    <span
                      className={`relative text-[15px] font-medium tracking-[-0.025em] transition-colors ${
                        isActive
                          ? darkMode
                            ? "text-white"
                            : "text-zinc-950"
                          : darkMode
                            ? "text-zinc-400 group-hover:text-white"
                            : "text-zinc-500 group-hover:text-zinc-950"
                      }`}
                    >
                      {item.label}

                      <span
                        className={`absolute -bottom-1 left-0 h-px transition-all duration-300 ${
                          darkMode ? "bg-white" : "bg-zinc-900"
                        } ${
                          isActive ? "w-full" : "w-0 group-hover:w-full"
                        }`}
                      />
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      {/* Footer */}
      <div>
        <div className="mb-6 text-xs font-normal leading-5 text-zinc-400">
          Based in Saint Petersburg
          <br />
          Working with web & automation
        </div>

        <div className="border-t border-zinc-200 pt-5">
          <div className="flex gap-5 text-xs font-normal tracking-[-0.015em] text-zinc-400">
            <a
              href="#"
              className="transition-colors hover:text-zinc-900"
            >
              GitHub
            </a>

            <a
              href="#"
              className="transition-colors hover:text-zinc-900"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </aside>
  );
}