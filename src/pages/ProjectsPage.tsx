import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, FolderGit2, Layers, Mail } from "lucide-react";

type ProjectCategory = "All" | "Full-Stack" | "Frontend" | "Backend & Data";

interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, "All">;
  summary: string;
  highlights: string[];
  stack: string[];
}

const CATEGORIES: ProjectCategory[] = [
  "All",
  "Full-Stack",
  "Frontend",
  "Backend & Data",
];

const PROJECTS: ProjectItem[] = [
  {
    id: "clinic-finance-portal",
    title: "Clinic Billing & Record Tracker",
    category: "Full-Stack",
    summary:
      "Web application designed to organize patient billing records, payment status summaries, and daily administrative reports with a clean dashboard interface.",
    highlights: [
      "Structured financial record tables with search and status filtering",
      "REST API endpoints backed by relational tables for reliable ledger tracking",
    ],
    stack: ["React", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL"],
  },
  {
    id: "community-outreach-hub",
    title: "Community & Youth Program Directory",
    category: "Full-Stack",
    summary:
      "Responsive platform for publishing workshops, volunteer sessions, and program updates for community initiatives and training cohorts.",
    highlights: [
      "Mobile-first layouts with clear schedule cards and registration flows",
      "Document-backed content storage for flexible program announcements",
    ],
    stack: ["React", "JavaScript", "Tailwind CSS", "Node.js", "MongoDB"],
  },
  {
    id: "blush-berry-portfolio",
    title: "Personal Developer Portfolio",
    category: "Frontend",
    summary:
      "Multi-route portfolio built with React Router, Tailwind CSS v4.3 custom theme tokens, light/dark mode persistence, and responsive typography.",
    highlights: [
      "Persistent header and footer with route-aware navigation",
      "Continuous motion stack strip and custom portrait framing",
    ],
    stack: ["React", "TypeScript", "Tailwind CSS", "HTML", "CSS"],
  },
  {
    id: "reporting-api-service",
    title: "Structured Reporting & Data API",
    category: "Backend & Data",
    summary:
      "Backend service providing validated CRUD endpoints, clean summary queries, and export-friendly records for operational reporting workflows.",
    highlights: [
      "Consistent JSON response handling and input validation",
      "Relational and document data models tailored to reporting needs",
    ],
    stack: ["Node.js", "TypeScript", "PostgreSQL", "MongoDB"],
  },
];

const ProjectsPage = () => {
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>("All");

  const filteredProjects =
    selectedCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  return (
    <section
      id="projects"
      className="py-12 sm:py-16 lg:py-24 bg-light-bg dark:bg-dark-bg text-rose-950 dark:text-rose-50 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Heading */}
        <div className="max-w-3xl space-y-3">
          <p className="text-sm font-semibold tracking-wide text-brand-primary dark:text-rose-400">
            Projects
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-rose-950 dark:text-white">
            Selected Web &amp; Full-Stack Work
          </h1>
          <p className="text-base sm:text-lg text-rose-900/80 dark:text-rose-200/80 leading-relaxed">
            Practical web applications, interfaces, and backend data workflows
            built with HTML, CSS, JavaScript, Tailwind CSS, TypeScript, React,
            Node.js, PostgreSQL, and MongoDB.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap gap-2"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  active
                    ? "bg-brand-primary text-white"
                    : "bg-light-surface dark:bg-dark-surface text-rose-900 dark:text-rose-100 border border-rose-200 dark:border-rose-900/70 hover:border-brand-primary dark:hover:border-rose-400"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="bg-light-surface dark:bg-dark-surface border border-rose-200/80 dark:border-rose-900/60 rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-6 shadow-xs"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-primary dark:text-rose-400">
                    <FolderGit2 className="w-4 h-4 text-brand-secondary dark:text-amber-400" />
                    <span>{project.category}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-rose-800/70 dark:text-rose-200/70">
                    <Layers className="w-3.5 h-3.5" />
                    <span>{project.stack.length} tools</span>
                  </span>
                </div>

                <div className="space-y-2">
                  <h2 className="text-xl font-bold text-rose-950 dark:text-white">
                    {project.title}
                  </h2>
                  <p className="text-sm text-rose-900/80 dark:text-rose-200/80 leading-relaxed">
                    {project.summary}
                  </p>
                </div>

                <ul className="space-y-1.5 pt-1">
                  {project.highlights.map((point) => (
                    <li
                      key={point}
                      className="text-xs sm:text-sm text-rose-900/85 dark:text-rose-100/85 flex items-start gap-2"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-brand-secondary dark:bg-amber-400 shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Stack Badges */}
              <ul
                aria-label={`${project.title} technologies`}
                className="flex flex-wrap gap-2 pt-4 border-t border-rose-100 dark:border-rose-900/50"
              >
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="text-xs font-medium px-2.5 py-1 rounded-md bg-light-bg dark:bg-dark-bg text-rose-900 dark:text-rose-100 border border-rose-200/80 dark:border-rose-900/60"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* Bottom Navigation */}
        <div className="flex flex-wrap items-center gap-3.5 pt-2">
          <Link
            to="/experience"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-primary hover:opacity-90 text-white font-semibold text-sm transition-opacity"
          >
            <span>View Experience</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-light-surface dark:bg-dark-surface text-rose-950 dark:text-rose-100 border border-rose-200 dark:border-rose-900/70 hover:border-brand-primary dark:hover:border-rose-400 font-semibold text-sm transition-colors"
          >
            <Mail className="w-4 h-4 text-brand-secondary dark:text-amber-400" />
            <span>Get in Touch</span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ProjectsPage;