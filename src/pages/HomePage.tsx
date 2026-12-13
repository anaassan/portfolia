import { Link } from "react-router-dom";
import { ArrowRight, MapPin, Mail, User, Download } from "lucide-react";
import hanaPortrait from "../assets/hana-portrait.jpeg";

const GITHUB_URL = "https://github.com/anaassan";

const CORE_STACK = [
  "HTML",
  "CSS",
  "JavaScript",
  "Tailwind CSS",
  "TypeScript",
  "React",
  "Node.js",
  "PostgreSQL",
  "MongoDB",
];

const QUICK_SUMMARY = [
  {
    label: "Role",
    value: "Full-Stack Web Developer",
  },
  {
    label: "Background",
    value: "Finance, Data Reporting & Community Advocacy",
  },
  {
    label: "Languages",
    value: "Somali, Arabic, English & Turkish",
  },
];

const GitHubIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
    />
  </svg>
);

const HomePage = () => {
  return (
    <div className="bg-light-bg dark:bg-dark-bg text-rose-950 dark:text-rose-50 transition-colors">
      {/* Hero Section */}
      <section
        id="home"
        className="py-12 sm:py-16 lg:py-24 border-b border-rose-200/70 dark:border-rose-900/50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left: Name, Bio, Unstoppable Stack Motion & Actions */}
            <div className="lg:col-span-7 space-y-6 min-w-0">
              <p className="text-sm font-semibold tracking-wide text-brand-primary dark:text-rose-400">
                Full-Stack Developer
              </p>

              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.12] text-rose-950 dark:text-white">
                Hana Hassan Yusuf
              </h1>

              <p className="text-base sm:text-lg text-rose-900/80 dark:text-rose-200/80 leading-relaxed max-w-2xl">
                I build web applications across the frontend and backend using
                HTML, CSS, JavaScript, Tailwind CSS, TypeScript, React, Node.js,
                PostgreSQL, and MongoDB. Based in Hargeisa, I bring practical
                experience in finance, data reporting, and community work into
                clear, dependable software.
              </p>

              {/* Continuous Looping Tech Stack List */}
              <div
                aria-label="Core technologies"
                className="relative overflow-hidden py-1 max-w-2xl"
              >
                <ul className="animate-stack-marquee gap-2.5">
                  {[...CORE_STACK, ...CORE_STACK].map((tech, index) => (
                    <li
                      key={`${tech}-${index}`}
                      aria-hidden={index >= CORE_STACK.length}
                      className="shrink-0 text-xs font-medium px-3.5 py-1.5 rounded-md bg-light-surface dark:bg-dark-surface text-rose-900 dark:text-rose-100 border border-rose-200 dark:border-rose-900/60 hover:border-brand-primary dark:hover:border-rose-400 transition-colors"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              {/* React Router Navigation & External GitHub Actions */}
              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-primary hover:opacity-90 text-white font-semibold text-sm transition-opacity"
                >
                  <span>View Projects</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
    href="/Hana_Hassan_Yusuf_CV.pdf"
    download="Hana_Hassan_Yusuf_CV.pdf"
    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-light-surface dark:bg-dark-surface text-rose-950 dark:text-rose-100 border border-rose-200 dark:border-rose-900/70 hover:border-brand-primary dark:hover:border-rose-400 font-semibold text-sm transition-colors"
  >
    <Download className="w-4 h-4 text-brand-secondary dark:text-amber-400" />
    <span>Download CV</span>
  </a>

                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-light-surface dark:bg-dark-surface text-rose-950 dark:text-rose-100 border border-rose-200 dark:border-rose-900/70 hover:border-brand-primary dark:hover:border-rose-400 font-semibold text-sm transition-colors"
                >
                  <User className="w-4 h-4 text-brand-primary dark:text-rose-400" />
                  <span>About Me</span>
                </Link>

                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-light-surface dark:bg-dark-surface text-rose-950 dark:text-rose-100 border border-rose-200 dark:border-rose-900/70 hover:border-brand-primary dark:hover:border-rose-400 font-semibold text-sm transition-colors"
                >
                  <GitHubIcon className="w-4 h-4 text-brand-primary dark:text-rose-400" />
                  <span>GitHub</span>
                </a>

                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-light-surface dark:bg-dark-surface text-rose-950 dark:text-rose-100 border border-rose-200 dark:border-rose-900/70 hover:border-brand-primary dark:hover:border-rose-400 font-semibold text-sm transition-colors"
                >
                  <Mail className="w-4 h-4 text-brand-secondary dark:text-amber-400" />
                  <span>Contact</span>
                </Link>
              </div>
            </div>

            {/* Right: Portrait Card with Continuous Animated Circle */}
            <div className="lg:col-span-5">
              <div className="bg-light-surface dark:bg-dark-surface border border-rose-200/80 dark:border-rose-900/60 rounded-3xl p-6 sm:p-8 shadow-lg dark:shadow-2xl space-y-5">
                <div className="relative aspect-square w-full max-w-[340px] mx-auto flex items-center justify-center">
                  <div
                    aria-hidden="true"
                    className="animate-slow-orbit absolute inset-0 rounded-full bg-gradient-to-tr from-brand-primary via-amber-400/70 to-rose-300/30 dark:from-rose-500 dark:via-amber-400/80 dark:to-rose-900/30 p-[3px]"
                  >
                    <div className="w-full h-full rounded-full bg-light-surface dark:bg-dark-surface" />
                  </div>

                  <div className="relative w-[calc(100%-14px)] h-[calc(100%-14px)] rounded-full overflow-hidden bg-rose-100 dark:bg-dark-bg border border-rose-200/60 dark:border-rose-900/50">
                    <img
                      src={hanaPortrait}
                      alt="Hana Hassan Yusuf"
                      className="w-full h-full object-cover object-[50%_24%] scale-[1.32]"
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-rose-100 dark:border-rose-900/50 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-bold text-rose-950 dark:text-rose-50">
                      Hana Hassan Yusuf
                    </p>
                    <p className="text-xs text-rose-800/75 dark:text-rose-200/75 mt-0.5">
                      Full-Stack Developer
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-secondary dark:text-amber-400 shrink-0">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Hargeisa</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brief Overview Strip Leading to Dedicated Pages */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {QUICK_SUMMARY.map((item) => (
              <div
                key={item.label}
                className="bg-light-surface dark:bg-dark-surface border border-rose-200/80 dark:border-rose-900/60 rounded-2xl p-6 space-y-1.5"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-brand-primary dark:text-rose-400">
                  {item.label}
                </p>
                <p className="text-sm sm:text-base font-bold text-rose-950 dark:text-rose-100">
                  {item.value}
                </p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 bg-light-surface dark:bg-dark-surface border border-rose-200/80 dark:border-rose-900/60 rounded-2xl p-6">
            <div className="space-y-1">
              <p className="text-base font-bold text-rose-950 dark:text-white">
                Explore Hana&apos;s background, skills, and work history
              </p>
              <p className="text-sm text-rose-900/75 dark:text-rose-200/75">
                Read more about her studies in Hargeisa, full-stack stack, and
                professional roles.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-primary hover:opacity-90 text-white text-sm font-semibold transition-opacity"
              >
                <span>Read About</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/experience"
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-light-bg dark:bg-dark-bg text-rose-950 dark:text-rose-100 border border-rose-200 dark:border-rose-900/70 hover:border-brand-primary dark:hover:border-rose-400 text-sm font-semibold transition-colors"
              >
                <span>View Experience</span>
              </Link>
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-light-bg dark:bg-dark-bg text-rose-950 dark:text-rose-100 border border-rose-200 dark:border-rose-900/70 hover:border-brand-primary dark:hover:border-rose-400 text-sm font-semibold transition-colors"
              >
                <GitHubIcon className="w-4 h-4 text-brand-primary dark:text-rose-400" />
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;