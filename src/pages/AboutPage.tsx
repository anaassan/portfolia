import { Link } from "react-router-dom";
import {
  ArrowRight,
  MapPin,
  Languages,
  GraduationCap,
  Briefcase,
  Download,
} from "lucide-react";
import hanaPortrait from "../assets/hana-portrait.jpeg";

const FULLSTACK_PILLS = [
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

const LANGUAGES = [
  { name: "Somali", level: "Fluent" },
  { name: "Arabic", level: "Fluent" },
  { name: "English", level: "Fluent" },
  { name: "Turkish", level: "Intermediate" },
];

const HIGHLIGHTS = [
  {
    icon: Briefcase,
    label: "Background",
    value: "Finance, Data Reporting & Community Advocacy",
  },
  {
    icon: GraduationCap,
    label: "Studies",
    value: "Accounting & Finance, Medical Health & Public Speaking",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Hargeisa, Somaliland",
  },
];

const AboutPage = () => {
  return (
    <section
      id="about"
      className="py-12 sm:py-16 lg:py-24 bg-light-bg dark:bg-dark-bg text-rose-950 dark:text-rose-50 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Heading */}
        <div className="max-w-3xl space-y-3">
          <p className="text-sm font-semibold tracking-wide text-brand-primary dark:text-rose-400">
            About
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-rose-950 dark:text-white">
            Hana Hassan Yusuf
          </h1>
          <p className="text-base sm:text-lg text-rose-900/80 dark:text-rose-200/80 leading-relaxed">
            Full-Stack Developer based in Hargeisa building responsive web
            applications with HTML, CSS, JavaScript, Tailwind CSS, TypeScript,
            React, Node.js, PostgreSQL, and MongoDB. Her practical background
            in financial records, data reporting, and youth/community work
            shapes a careful, clear approach to building software.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-8">
            <div className="bg-light-surface dark:bg-dark-surface border border-rose-200/80 dark:border-rose-900/60 rounded-2xl p-6 sm:p-8 space-y-4">
              <p className="text-sm sm:text-base text-rose-900/85 dark:text-rose-100/85 leading-relaxed">
                Across roles in finance, sales, data collection, and community
                training in Hargeisa including work with Sidra Hospital,
                Shaqodoon Organization, Hiraal Youth Center, Manchester Company,
                and SO Company Hana developed strong habits around accuracy,
                clear reporting, and working with diverse teams.
              </p>
              <p className="text-sm sm:text-base text-rose-900/85 dark:text-rose-100/85 leading-relaxed">
                Alongside her academic studies in Accounting &amp; Finance with
                Business Administration at the University of Hargeisa, Medical
                Health at Shaafi Medical University, and Public Speaking at
                Halgan Development and Consultance, she brings disciplined
                problem-solving into full-stack web development.
              </p>
            </div>

            {/* Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {HIGHLIGHTS.map((item) => {
                const IconComponent = item.icon;
                return (
                  <div
                    key={item.label}
                    className="bg-light-surface dark:bg-dark-surface border border-rose-200/80 dark:border-rose-900/60 rounded-2xl p-4 space-y-2"
                  >
                    <div className="inline-flex items-center gap-2 text-xs font-semibold text-brand-primary dark:text-rose-400">
                      <IconComponent className="w-4 h-4 text-brand-secondary dark:text-amber-400" />
                      <span>{item.label}</span>
                    </div>
                    <p className="text-xs sm:text-sm font-medium text-rose-950 dark:text-rose-100 leading-snug">
                      {item.value}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Languages */}
            <div className="bg-light-surface dark:bg-dark-surface border border-rose-200/80 dark:border-rose-900/60 rounded-2xl p-6 space-y-4">
              <div className="flex items-center gap-2 text-sm font-bold text-rose-950 dark:text-rose-50">
                <Languages className="w-4 h-4 text-brand-secondary dark:text-amber-400" />
                <span>Languages</span>
              </div>
              <ul className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {LANGUAGES.map((lang) => (
                  <li
                    key={lang.name}
                    className="rounded-xl bg-light-bg dark:bg-dark-bg border border-rose-200/70 dark:border-rose-900/50 px-3.5 py-2.5"
                  >
                    <p className="text-sm font-bold text-rose-950 dark:text-rose-100">
                      {lang.name}
                    </p>
                    <p className="text-xs text-rose-800/70 dark:text-rose-200/70 mt-0.5">
                      {lang.level}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            {/* Router Links */}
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
                to="/experience"
                className="inline-flex items-center justify-center px-5 py-3 rounded-xl bg-light-surface dark:bg-dark-surface text-rose-950 dark:text-rose-100 border border-rose-200 dark:border-rose-900/70 hover:border-brand-primary dark:hover:border-rose-400 font-semibold text-sm transition-colors"
              >
                Experience &amp; Education
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-5 py-3 rounded-xl bg-light-surface dark:bg-dark-surface text-rose-950 dark:text-rose-100 border border-rose-200 dark:border-rose-900/70 hover:border-brand-primary dark:hover:border-rose-400 font-semibold text-sm transition-colors"
              >
                Contact
              </Link>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-5">
            <div className="bg-light-surface dark:bg-dark-surface border border-rose-200/80 dark:border-rose-900/60 rounded-3xl p-6 shadow-lg dark:shadow-2xl space-y-5">
              <div className="relative aspect-square w-full max-w-[320px] mx-auto flex items-center justify-center">
                <div
                  aria-hidden="true"
                  className="animate-slow-orbit absolute inset-0 rounded-full bg-gradient-to-tr from-brand-primary via-brand-secondary to-rose-300/40 dark:from-rose-500 dark:via-amber-400 dark:to-rose-900/40 p-[3px]"
                >
                  <div className="w-full h-full rounded-full bg-light-surface dark:bg-dark-surface" />
                </div>

                <div className="relative w-[calc(100%-14px)] h-[calc(100%-14px)] rounded-full overflow-hidden bg-rose-100 dark:bg-dark-bg border border-rose-200/70 dark:border-rose-900/50">
                  <img
                    src={hanaPortrait}
                    alt="Hana Hassan Yusuf"
                    className="w-full h-full object-cover object-[50%_24%] scale-[1.32]"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-rose-100 dark:border-rose-900/50 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-sm font-bold text-rose-950 dark:text-rose-50">
                      Hana Hassan Yusuf
                    </p>
                    <p className="text-xs text-rose-800/75 dark:text-rose-200/75">
                      Full-Stack Developer
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-brand-secondary dark:text-amber-400">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Hargeisa</span>
                  </span>
                </div>

                <ul
                  aria-label="Full-stack technologies"
                  className="flex flex-wrap gap-1.5 pt-1"
                >
                  {FULLSTACK_PILLS.map((tech) => (
                    <li
                      key={tech}
                      className="text-xs font-medium px-2.5 py-1 rounded-md bg-light-bg dark:bg-dark-bg text-rose-900 dark:text-rose-100 border border-rose-200/80 dark:border-rose-900/60"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutPage;