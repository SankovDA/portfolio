"use client";

import { useState, useEffect, type FormEvent } from "react";
import Image from "next/image";
import Navigation from "./components/Navigation";
import TopBar from "./components/Topbar";
import {
  siJavascript,
  siTypescript,
  siPython,
  siReact,
  siNextdotjs,
  siVuedotjs,
  siNodedotjs,
  siFastapi,
  siGit,
  siDocker,
} from "simple-icons";


export default function Home() {
  const [activePage, setActivePage] = useState("home");
  const [darkMode, setDarkMode] = useState(false);
  const [contactStatus, setContactStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    if (!selectedImage) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedImage(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedImage]);

  async function handleContactSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();
    setContactStatus("sending");

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch(
        "https://formspree.io/f/mnpjrrka",
        {
          method: "POST",
          body: formData,
          headers: {
            Accept: "application/json",
          },
        }
      );

      if (!response.ok) {
        throw new Error("Failed to send message");
      }

      form.reset();
      setContactStatus("success");
    } catch {
      setContactStatus("error");
    }
  }

  return (
    <main className={`flex h-screen overflow-hidden ${
      darkMode
        ? "bg-[#181a1f] text-zinc-100"
        : "bg-[#f7f7f5] text-zinc-900"
    }`}>
      <Navigation
        activePage={activePage}
        setActivePage={setActivePage}
        darkMode={darkMode}
      />
      <section className="relative flex min-w-0 flex-1 flex-col overflow-hidden">
        <TopBar
          activePage={activePage}
          setActivePage={setActivePage}
          darkMode={darkMode}
          setDarkMode={setDarkMode}
        />
        <div
          key={activePage}
          className="min-h-0 flex-1 w-full animate-[fadeIn_0.35s_ease-out] overflow-y-auto px-8 pt-6 sm:px-12 sm:pt-8 lg:px-16 lg:pt-6"
        >
          {/* HOME */}
          {activePage === "home" && (
            <div className="w-full max-w-5xl">
              <h1 className="text-5xl font-semibold leading-[1.05] tracking-[-0.045em] sm:text-4xl lg:text-5xl">
                Danila Sankov
              </h1>

              <h2 className="mt-4 max-w-6xl text-4xl font-semibold leading-[1.15] tracking-[-0.035em] text-zinc-500 sm:text-4xl">
                Software Developer focused on web applications and automation
              </h2>

              <p className="mt-7 max-w-6xl text-base font-normal leading-7 text-zinc-500 sm:text-lg sm:leading-8">
                I am a software developer focused on building web applications,
                automation tools, and practical engineering solutions. I work
                with JavaScript, TypeScript, Python, Vue.js, React, Node.js, and
                FastAPI, combining frontend and backend development with
                infrastructure automation and data processing. I enjoy turning
                repetitive and complex processes into reliable, reusable tools
                with clear interfaces and predictable results.
              </p>
            </div>
          )}

          {/* ABOUT */}
          {activePage === "about" && (
            <div className="w-full max-w-5xl">
              
              <h1 className="text-5xl font-semibold leading-[1.05] tracking-[-0.045em] sm:text-4xl lg:text-5xl">
                About me
              </h1>

              <div className="mt-7 max-w-6xl space-y-6 text-lg leading-8 text-zinc-500">
                <p>
                  I develop web applications and automation tools for practical engineering tasks.
                  My work combines frontend and backend development, data processing and infrastructure-oriented
                  automation.               
                  I enjoy turning repetitive processes into reusable tools with clear interfaces and predictable results.
                </p>
              </div>
            </div>
          )}

          {/* PROJECTS */}
          {activePage === "projects" && (
            <div className="w-full max-w-5xl">
              <h1 className="text-5xl font-semibold leading-[1.05] tracking-[-0.045em] sm:text-4xl lg:text-5xl">
                Project
              </h1>

              <div className="mt-12">
                <button
                  onClick={() => setActivePage("audit")}
                  className="group block w-full border-t border-zinc-200 py-7 text-left transition-colors hover:border-zinc-900"
                >
                  <div className="flex items-start justify-between gap-8">
                    <div className="flex gap-6">

                      <div>
                        <h2 className="text-2xl font-medium tracking-tight">
                          Network Configuration Audit
                        </h2>

                        <p className="mt-2 text-sm text-zinc-400">
                          Automation · Python · Web application
                        </p>
                      </div>
                    </div>

                    <span className="text-zinc-400 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-zinc-900">
                      →
                    </span>
                  </div>
                </button>

                <button
                  onClick={() => setActivePage("portfolio")}
                  className="group block w-full border-t border-zinc-200 py-7 text-left transition-colors hover:border-zinc-900"
                >
                  <div className="flex items-start justify-between gap-8">
                    <div>
                      <h2 className="text-2xl font-medium tracking-tight">
                        Portfolio Website
                      </h2>

                      <p className="mt-2 text-sm text-zinc-400">
                        Next.js · React · TypeScript · Tailwind CSS
                      </p>
                    </div>

                    <span className="text-zinc-400 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-zinc-900">
                      →
                    </span>
                  </div>
                </button>

                <div className="border-t border-zinc-200" />
              </div>
            </div>
          )}

          {/* SKILL & TOOLS */}
          {activePage === "skills&tools" && (
            <div className="w-full max-w-4xl">
              <h1 className="text-5xl font-semibold leading-[1.05] tracking-[-0.045em] sm:text-4xl lg:text-5xl">
                Skill & Tools
              </h1>

              <h2 className="mt-4 max-w-6xl text-4xl font-semibold leading-[1.15] tracking-[-0.035em] text-zinc-500 sm:text-4xl">
                Learned by coding all night and debugging all day!
              </h2>              
              

              <div className="mt-12 grid max-w-4xl grid-cols-3 gap-x-6 gap-y-10 sm:grid-cols-4 lg:grid-cols-5">
                {[
                  { name: "Python", icon: siPython },
                  { name: "JavaScript", icon: siJavascript },
                  { name: "TypeScript", icon: siTypescript },
                  { name: "React", icon: siReact },
                  { name: "Next.js", icon: siNextdotjs },
                  { name: "Vue.js", icon: siVuedotjs },
                  { name: "Node.js", icon: siNodedotjs },
                  { name: "FastAPI", icon: siFastapi },
                  { name: "Git", icon: siGit },
                  {name: "Docker", icon: siDocker}
                ].map(({ name, icon }) => (
                  <div
                    key={name}
                    className="group flex flex-col items-center gap-3 py-2"
                  >
                    <div className="flex h-16 w-16 items-center justify-center transition-transform duration-200 group-hover:-translate-y-1">
                      <svg
                        role="img"
                        aria-label={name}
                        viewBox= "0 0 24 24"
                        className="h-9 w-9 transition-transform duration-200 group-hover:scale-110"
                        fill={`#${icon.hex}`}
                      >
                        <path d={icon.path} />
                      </svg>
                    </div>

                    <span className="text-sm font-medium tracking-[-0.02em] text-zinc-500 transition-colors group-hover:text-zinc-950">
                      {name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
          {/* EXPERIENCE */}
          {activePage === "experience" && (
            <div className="w-full max-w-5xl">
              <h1 className="text-5xl font-semibold leading-[1.05] tracking-[-0.045em]">
                Experience
              </h1>

              <h2 className="mt-4 max-w-4xl text-3xl font-semibold leading-[1.2] tracking-[-0.035em] text-zinc-500 sm:text-4xl">
                Turning complex processes into practical software solutions.
              </h2>

              <div className="mt-12 max-w-4xl">
                <article className="grid gap-4 sm:grid-cols-[150px_1fr] sm:gap-8">
                  {/* Period */}
                  <div className="pt-1">
                    <span className="text-sm font-medium tracking-[-0.02em] text-zinc-400">
                      Sep 2025 — Present
                    </span>
                  </div>

                  {/* Position */}
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="text-[10px] font-semibold tracking-[0.16em] text-zinc-400">
                        FULL-TIME
                      </span>

                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />

                      <span className="text-xs font-medium text-zinc-500">
                        Current position
                      </span>
                    </div>

                    <h3 className={`mt-3 text-2xl font-semibold leading-snug tracking-[-0.035em] sm:text-3xl ${
                      darkMode ? "text-zinc-100" : "text-zinc-900"
                    }`}>
                      Full Stack Developer
                    </h3>

                    <p className={`mt-2 text-base font-medium leading-7 ${
                      darkMode ? "text-zinc-300" : "text-zinc-600"
                    }`}>
                      Gazprom Neft Information Technologies
                    </p>

                    <p className="mt-5 max-w-3xl text-sm leading-7 text-zinc-500 sm:text-base">
                      Developing internal web applications and automation tools
                      for infrastructure management and information security.
                      Working across frontend and backend systems, integrating
                      APIs and transforming infrastructure data into practical
                      tools for engineering teams.
                    </p>

                    {/* Responsibilities */}
                    <div className="mt-8">
                      <h4 className="text-xs font-semibold tracking-[0.12em] text-zinc-400">
                        WHAT I DO
                      </h4>

                      <ul className="mt-4 space-y-3">
                        {[
                          "Build and maintain web applications using Vue.js, React, JavaScript and TypeScript.",
                          "Develop backend services and automation scripts with Python and Node.js.",
                          "Integrate REST APIs and process, filter and visualize infrastructure data.",
                          "Improve existing systems through refactoring, bug fixing and feature development.",
                        ].map((item) => (
                          <li
                            key={item}
                            className="flex gap-3 text-sm leading-7 text-zinc-600 sm:text-base"
                          >
                            <span className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-300" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Technologies */}
                    <div className="mt-12">
                      <h4 className="text-xs font-semibold tracking-[0.12em] text-zinc-400">
                        TECHNOLOGIES
                      </h4>

                      <div className="mt-4 mb-8 flex flex-wrap gap-2">
                        {[
                          "JavaScript",
                          "TypeScript",
                          "Vue.js",
                          "React",
                          "Python",
                          "Node.js",
                          "REST API",
                          "Git",
                          "Docker",
                          "Kubernetes"
                        ].map((technology) => (
                          <span
                            key={technology}
                            className="rounded-full border border-zinc-200 px-3 py-1.5 text-xs font-medium text-zinc-500"
                          >
                            {technology}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              </div>
            </div>
          )}
          {/* EDUCATION */}
          {activePage === "education" && (
            <div className="w-full max-w-5xl">
              <h1 className={`text-5xl font-semibold leading-[1.05] tracking-[-0.045em] ${
                darkMode ? "text-zinc-100" : "text-zinc-950"
              }`}>
                Education
              </h1>

              <h2 className={`mt-4 max-w-4xl text-3xl font-semibold leading-[1.2] tracking-[-0.035em] sm:text-4xl ${
                darkMode ? "text-zinc-400" : "text-zinc-500"
              }`}>
                Building a strong technical foundation, one step at a time.
              </h2>

              <div className="mt-12 max-w-4xl">
                {[
                  {
                    period: "2023 - 2025",
                    type: "MASTER'S DEGREE",
                    title: "Electrical Power Engineering and Electrical Engineering",
                    institution:
                      "Peter the Great St. Petersburg Polytechnic University",
                    specialty:
                      "Digital Control and Power Distribution Electrical and Electronic Equipment",
                  },
                  {
                    period: "2019 - 2023",
                    type: "BACHELOR'S DEGREE",
                    title: "Electrical Power Engineering and Electrical Engineering",
                    institution:
                      "Peter the Great St. Petersburg Polytechnic University",
                    specialty:
                      "Electrical Equipment and Power Supply Systems for Industrial Enterprises",
                  },
                  {
                    period: "Jun 2025 - Nov 2025",
                    type: "ADDITIONAL EDUCATION",
                    title: "Information Security",
                    institution: "Bryansk State Technical University",
                    specialty:
                      "Information security using cryptographic and non-cryptographic methods",
                  },
                ].map((item, index) => (
                  <article
                    key={item.type}
                    className={`group grid gap-4 py-8 sm:grid-cols-[150px_1fr] sm:gap-8 ${
                      index !== 0
                        ? darkMode
                          ? "border-t border-zinc-800"
                          : "border-t border-zinc-200"
                        : ""
                    }`}
                  >
                    <div className="pt-1">
                      <span className={`text-sm font-medium tracking-[-0.02em] ${
                        darkMode ? "text-zinc-500" : "text-zinc-400"
                      }`}>
                        {item.period}
                      </span>
                    </div>

                    <div>
                      <span className={`text-[10px] font-semibold tracking-[0.16em] ${
                        darkMode ? "text-zinc-500" : "text-zinc-400"
                      }`}>
                        {item.type}
                      </span>

                      <h3 className={`mt-3 text-xl font-semibold leading-snug tracking-[-0.03em] transition-colors sm:text-2xl ${
                        darkMode
                          ? "text-zinc-100 group-hover:text-zinc-300"
                          : "text-zinc-900 group-hover:text-zinc-600"
                      }`}>
                        {item.title}
                      </h3>

                      <p className={`mt-2 text-base font-medium leading-7 ${
                        darkMode ? "text-zinc-300" : "text-zinc-600"
                      }`}>
                        {item.institution}
                      </p>

                      <p className={`mt-3 max-w-2xl text-sm leading-7 ${
                        darkMode ? "text-zinc-400" : "text-zinc-500"
                      }`}>
                        {item.specialty}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* CONTACT */}
          {activePage === "contact" && (
            <div className="w-full max-w-4xl">
              <h1 className="text-5xl font-semibold leading-[1.05] tracking-[-0.045em]">
                Let&apos;s build something useful. 
              </h1>

              <h2 className="mt-4 max-w-6xl text-4xl font-semibold leading-[1.15] tracking-[-0.035em] text-zinc-500 sm:text-4xl">
                Get in touch before I write another line of code!
              </h2>

              <p className="mt-6 max-w-2xl text-base leading-8 text-zinc-500">
                Whether you have an interesting project, a job opportunity,
                or just want to connect, feel free to send me a message.
                I&apos;ll get back to you as soon as possible.
              </p>

              <form
                onSubmit={handleContactSubmit}
                className="mt-12 max-w-2xl space-y-7"
              >
                <div className="grid gap-7 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-2 block text-sm font-medium text-zinc-700"
                    >
                      Your name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      placeholder="John Doe"
                      required
                      maxLength={100}
                      className="w-full border-b border-zinc-300 bg-transparent py-3 text-sm outline-none transition-colors placeholder:text-zinc-400 focus:border-zinc-900"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-2 block text-sm font-medium text-zinc-700"
                    >
                      Your email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      placeholder="john@example.com"
                      required
                      maxLength={254}
                      className="w-full border-b border-zinc-300 bg-transparent py-3 text-sm outline-none transition-colors placeholder:text-zinc-400 focus:border-zinc-900"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-2 block text-sm font-medium text-zinc-700"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    placeholder="Project inquiry, job opportunity..."
                    required
                    maxLength={200}
                    className="w-full border-b border-zinc-300 bg-transparent py-3 text-sm outline-none transition-colors placeholder:text-zinc-400 focus:border-zinc-900"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block text-sm font-medium text-zinc-700"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    placeholder="Tell me a little about what you have in mind..."
                    required
                    minLength={10}
                    maxLength={5000}
                    rows={5}
                    className="w-full resize-y border-b border-zinc-300 bg-transparent py-3 text-sm leading-7 outline-none transition-colors placeholder:text-zinc-400 focus:border-zinc-900"
                  />
                </div>

                <input
                  type="text"
                  name="_gotcha"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />

                <div className="flex flex-wrap items-center gap-5 pt-2">
                  <button
                    type="submit"
                    disabled={contactStatus === "sending"}
                    className="inline-flex items-center gap-3 border border-zinc-900 bg-zinc-900 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-zinc-700 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {contactStatus === "sending"
                      ? "Sending..."
                      : "Send message"}
                    <span aria-hidden="true">↗</span>
                  </button>

                  <span
                    role="status"
                    aria-live="polite"
                    className="text-sm text-zinc-500"
                  >
                    {contactStatus === "success" &&
                      "Message sent successfully. Thank you!"}
                    {contactStatus === "error" &&
                      "Couldn't send the message. Please try again."}
                  </span>
                </div>
              </form>

              <div className="mt-16 mb-12  border-zinc-200 pt-6">
                <p className="text-sm text-zinc-400">
                  Prefer email?
                </p>
                <a
                  href="mailto:danilsankovfox@gmail.com"
                  className="mt-2 inline-block text-base font-medium text-zinc-600 transition-colors hover:text-zinc-950"
                >
                  danilsankovfox@gmail.com
                </a>
              </div>
            </div>
          )}

          {/* NETWORK CONFIGURATION AUDIT */}
          {activePage === "audit" && (
            <div className="w-full max-w-5xl pb-12">
              <button
                onClick={() => setActivePage("projects")}
                className="group mb-8 inline-flex items-center gap-2 text-sm text-zinc-500 transition-colors hover:text-zinc-950"
              >
                <span className="transition-transform group-hover:-translate-x-1">
                  ←
                </span>
                Projects
              </button>

              {/* Header */}
              <div>
                <h1 className="mt-1 text-4xl font-semibold leading-[1.08] tracking-[-0.045em] sm:text-5xl">
                  Network Configuration Audit
                </h1>

                <div className="mt-4 max-w-5xl text-lg leading-8 text-zinc-500">
                  <p>
                    A Python-based automation tool designed to simplify network
                    configuration audits and reduce repetitive manual work.
                    The system analyzes configuration backups, applies
                    configurable validation rules, and identifies missing,
                    incorrect, or potentially non-compliant settings.

                  </p>

                  <p className="mt-4 max-w-5xl text-lg leading-8 text-zinc-500">
                    Audit results are processed into structured JSON data and
                    presented through a web interface, where engineers can review
                    device status, filter problematic configurations, and inspect
                    individual validation criteria. The tool also generates
                    Excel reports with color-coded results, making findings easier
                    to analyze, document, and share.
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  {[
                    { name: "Python", border: "hover:border-[#3776AB]/70" },
                    { name: "Vue.js", border: "hover:border-[#42B883]/70" },
                    { name: "REST API", border: "hover:border-zinc-400" },
                    { name: "JSON", border: "hover:border-[#C5A227]/70" },
                    { name: "Excel", border: "hover:border-[#217346]/70" },
                  ].map((tech) => (
                    <span
                      key={tech.name}
                      className={`
                        inline-flex items-center justify-center
                        rounded-xl border border-zinc-200
                        bg-white px-5 py-2
                        text-sm font-bold tracking-tight text-zinc-950
                        shadow-sm
                        transition-all duration-200 ease-out
                        hover:-translate-y-0.5 hover:shadow-md
                        ${tech.border}
                      `}
                    >
                      {tech.name}
                    </span>
                  ))}
                </div>
              </div>

              {/* Overview */}
              <div className="mt-8 grid gap-10 border-t border-zinc-200 pt-8 md:grid-cols-[1.2fr_0.8fr]">
                <section>
                  <h2 className="text-xl font-semibold tracking-[-0.03em]">
                    Overview
                  </h2>

                  <p className="mt-3 text-sm leading-7 text-zinc-500 sm:text-base">
                    Manual configuration audits require repetitive checks
                    and time-consuming result analysis. This solution
                    automates the workflow using configuration backups
                    and a set of configurable validation rules.
                  </p>

                  <p className="mt-3 text-sm leading-7 text-zinc-500 sm:text-base">
                    Results are presented in a web interface and exported
                    to Excel, helping engineers quickly identify devices
                    and criteria that need attention.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-semibold tracking-[-0.03em]">
                    Key features
                  </h2>

                  <ul className="mt-4 space-y-3">
                    {[
                      "Automated configuration checks",
                      "Configurable validation rules",
                      "Results grouped by device and criteria",
                      "Search and filtering in the web UI",
                      "Color-coded Excel reports",
                    ].map((feature) => (
                      <li
                        key={feature}
                        className="flex gap-3 text-sm leading-6 text-zinc-600"
                      >
                        <span className="text-zinc-400">↗</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </section>
              </div>

              {/* Screenshot */}
              <section className="mt-10">
                <div className="flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <h2 className="text-xl font-semibold tracking-[-0.03em]">
                      Interface & reports
                    </h2>
                    <p className="mt-2 text-sm text-zinc-500">
                      A closer look at the audit workflow.
                    </p>
                  </div>
                  <span className="text-xs text-zinc-400">
                    Configuration audit
                  </span>
                </div>

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div className="flex min-h-44 items-center justify-center rounded-lg border border-dashed border-zinc-300 bg-zinc-50 p-6 text-center">
                    <button
                      type="button"
                      onClick={() => setSelectedImage("/screenshots/audit-report.png")}
                      className="block w-full cursor-zoom-in"
                      aria-label="Увеличить скриншот"
                    >
                      <Image
                        src="/screenshots/audit-report.png"
                        alt="Network configuration audit report interface"
                        width={1600}
                        height={900}
                        className="h-auto w-full transition-opacity duration-200 hover:opacity-90"
                      />
                    </button>
                  </div>

                  {selectedImage && (
                    <div
                      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 sm:p-8"
                      onClick={() => setSelectedImage(null)}
                      role="dialog"
                      aria-modal="true"
                      aria-label="Просмотр изображения"
                    >
                      <button
                        type="button"
                        onClick={() => setSelectedImage(null)}
                        className="absolute right-5 top-5 z-10 text-3xl text-white/80 hover:text-white"
                        aria-label="Закрыть изображение"
                      >
                        ×
                      </button>

                      <div
                        className="relative max-h-full max-w-6xl"
                        onClick={(event) => event.stopPropagation()}
                      >
                        <Image
                          src={selectedImage}
                          alt="Увеличенный скриншот"
                          width={1920}
                          height={1080}
                          className="max-h-[90vh] w-auto max-w-full rounded-lg object-contain"
                        />
                      </div>
                    </div>
                  )}

                  {/* <div className="flex min-h-44 items-center justify-center rounded-lg border border-dashed border-zinc-300 bg-zinc-50 p-6 text-center">
                    <div>
                      <p className="text-sm font-medium text-zinc-600">
                        Excel report
                      </p>
                      <p className="mt-2 text-xs leading-5 text-zinc-400">
                        Validation statuses and color-coded results
                      </p>
                    </div>
                  </div> */}
                </div>
              </section>

              {/* Contribution */}
              <section className="mt-10 border-t border-zinc-200 pt-8">
                <h2 className="text-xl font-semibold tracking-[-0.03em]">
                  My contribution
                </h2>

                <p className="mt-3 max-w-6xl text-sm leading-7 text-zinc-500 sm:text-base">
                  Developed the audit logic, configurable validation
                  checks, result processing, web interface integration,
                  and report generation workflow.
                </p>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-200 pt-5">
                  <p className="max-w-xl text-xs leading-6 text-zinc-400">
                    Internal infrastructure details and configuration
                    data are omitted for confidentiality.
                  </p>

                  <button
                    onClick={() => setActivePage("projects")}
                    className="group inline-flex items-center gap-2 text-sm font-medium text-zinc-900"
                  >
                    All projects
                    <span className="transition-transform group-hover:translate-x-1">
                      →
                    </span>
                  </button>
                </div>
              </section>
            </div>
          )}

          {/* PORTFOLIO */}
          {activePage === "portfolio" && (
            <div className="w-full max-w-5xl pb-12">
              <button
                onClick={() => setActivePage("projects")}
                className="group mb-8 inline-flex items-center gap-2 text-sm text-zinc-500 transition-colors hover:text-zinc-950"
              >
                <span className="transition-transform group-hover:-translate-x-1">
                  ←
                </span>
                Projects
              </button>

              <h1 className="text-4xl font-semibold leading-[1.08] tracking-[-0.045em] sm:text-5xl">
                Portfolio Website
              </h1>

              <p className="mt-4 max-w-4xl text-lg leading-8 text-zinc-500">
                A personal portfolio built with Next.js, React, TypeScript,
                and Tailwind CSS to present selected projects, technical
                skills, and professional experience in a clean, responsive
                interface.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                {["Next.js", "React", "TypeScript", "Tailwind CSS"].map(
                  (tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center rounded-xl border border-zinc-200 bg-white px-5 py-2 text-sm font-bold tracking-tight text-zinc-950 shadow-sm"
                    >
                      {tech}
                    </span>
                  )
                )}
              </div>

              <section className="mt-10 border-t border-zinc-200 pt-8">
                <h2 className="text-xl font-semibold tracking-[-0.03em]">
                  Overview
                </h2>

                <p className="mt-3 text-sm leading-7 text-zinc-500 sm:text-base">
                  The portfolio brings together project case studies,
                  technical skills, and professional experience in a
                  single interface. It uses reusable React components,
                  interactive page navigation, responsive layouts,
                  and a theme toggle.
                </p>
              </section>

              <section className="mt-10 border-t border-zinc-200 pt-8">
                <h2 className="text-xl font-semibold tracking-[-0.03em]">
                  Key features
                </h2>

                <ul className="mt-4 space-y-3">
                  {[
                    "Responsive interface built with Tailwind CSS",
                    "Interactive navigation between portfolio sections",
                    "Light and dark themes",
                    "Project case studies with image previews",
                    "Contact form integration",
                  ].map((feature) => (
                    <li
                      key={feature}
                      className="flex gap-3 text-sm leading-6 text-zinc-600"
                    >
                      <span className="text-zinc-400">↗</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </section>

              <div className="mt-10 border-t border-zinc-200 pt-6">
                <button
                  onClick={() => setActivePage("projects")}
                  className="group inline-flex items-center gap-2 text-sm font-medium text-zinc-900"
                >
                  All projects
                  <span className="transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </button>
              </div>
            </div>
          )}



        </div>
      </section>
    </main>
  );
}