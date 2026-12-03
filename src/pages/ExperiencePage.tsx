import { Link } from "react-router-dom";
import {
  ArrowRight,
  Briefcase,
  Building2,
  Calendar,
  MapPin,
  GraduationCap,
} from "lucide-react";

interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  type: string;
  summary: string;
  responsibilities: string[];
}

const EXPERIENCES: ExperienceItem[] = [
  {
    id: "sidra-hospital",
    role: "Finance & Administrative Officer",
    organization: "Sidra Hospital",
    location: "Hargeisa, Somaliland",
    period: "2023 – Present",
    type: "Finance & Operations",
    summary:
      "Managing daily billing records, financial reconciliation, and structured administrative reporting across hospital departments.",
    responsibilities: [
      "Maintained accurate daily revenue logs, patient billing entries, and expense records",
      "Prepared clear financial summaries and monthly reconciliation reports for management",
      "Coordinated across clinical and administrative staff to keep record workflows consistent",
    ],
  },
  {
    id: "shaqodoon-org",
    role: "Data Collector & Field Enumerator",
    organization: "Shaqodoon Organization",
    location: "Hargeisa, Somaliland",
    period: "2022 – 2023",
    type: "Data & Research",
    summary:
      "Conducted structured field surveys, verified participant datasets, and compiled accurate program monitoring reports.",
    responsibilities: [
      "Collected and validated quantitative and qualitative survey data using digital forms",
      "Checked records for completeness and consistency before submitting analytical reports",
      "Communicated clearly with community participants and program coordinators",
    ],
  },
  {
    id: "hiraal-youth",
    role: "Community Trainer & Youth Advocate",
    organization: "Hiraal Youth Center",
    location: "Hargeisa, Somaliland",
    period: "2021 – 2023",
    type: "Training & Leadership",
    summary:
      "Facilitated youth workshops, public speaking sessions, and community outreach programs focused on skill building.",
    responsibilities: [
      "Led group workshops on communication, leadership, and career readiness",
      "Organized community awareness events and coordinated volunteer teams",
      "Mentored young participants and tracked workshop attendance and outcomes",
    ],
  },
  {
    id: "manchester-so",
    role: "Sales & Customer Relations Representative",
    organization: "Manchester Company & SO Company",
    location: "Hargeisa, Somaliland",
    period: "2020 – 2022",
    type: "Sales & Client Support",
    summary:
      "Supported customer onboarding, daily sales tracking, and inventory reporting in fast-paced commercial environments.",
    responsibilities: [
      "Handled client inquiries, product recommendations, and order follow-ups",
      "Recorded daily sales transactions and assisted with stock inventory checks",
      "Built lasting customer relationships through clear, responsive communication",
    ],
  },
];

const ExperiencePage = () => {
  return (
    <section
      id="experience"
      className="py-12 sm:py-16 lg:py-24 bg-light-bg dark:bg-dark-bg text-rose-950 dark:text-rose-50 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Heading */}
        <div className="max-w-3xl space-y-3">
          <p className="text-sm font-semibold tracking-wide text-brand-primary dark:text-rose-400">
            Experience
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-rose-950 dark:text-white">
            Professional Experience
          </h1>
          <p className="text-base sm:text-lg text-rose-900/80 dark:text-rose-200/80 leading-relaxed">
            Roles across finance, structured data reporting, sales, and
            community leadership in Hargeisa that inform how I design and build
            reliable web applications.
          </p>
        </div>

        {/* Experience Timeline Cards */}
        <div className="space-y-6">
          {EXPERIENCES.map((item) => (
            <article
              key={item.id}
              className="bg-light-surface dark:bg-dark-surface border border-rose-200/80 dark:border-rose-900/60 rounded-2xl p-6 sm:p-8 shadow-xs space-y-5"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold text-brand-primary dark:text-rose-400">
                    <Briefcase className="w-3.5 h-3.5 text-brand-secondary dark:text-amber-400" />
                    <span>{item.type}</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-rose-950 dark:text-white">
                    {item.role}
                  </h2>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-rose-900/80 dark:text-rose-200/80">
                    <span className="inline-flex items-center gap-1.5 font-semibold">
                      <Building2 className="w-4 h-4 text-brand-secondary dark:text-amber-400" />
                      <span>{item.organization}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-brand-primary dark:text-rose-400" />
                      <span>{item.location}</span>
                    </span>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 self-start text-xs font-semibold px-3.5 py-1.5 rounded-full bg-light-bg dark:bg-dark-bg text-rose-900 dark:text-rose-100 border border-rose-200/80 dark:border-rose-900/60 shrink-0">
                  <Calendar className="w-3.5 h-3.5 text-brand-secondary dark:text-amber-400" />
                  <span>{item.period}</span>
                </span>
              </div>

              <p className="text-sm sm:text-base text-rose-900/80 dark:text-rose-200/80 leading-relaxed">
                {item.summary}
              </p>

              <ul className="space-y-2 pt-2 border-t border-rose-100 dark:border-rose-900/50">
                {item.responsibilities.map((point) => (
                  <li
                    key={point}
                    className="text-xs sm:text-sm text-rose-900/85 dark:text-rose-100/85 flex items-start gap-2.5"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-brand-primary dark:bg-rose-400 shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* Navigation Links */}
        <div className="flex flex-wrap items-center gap-3.5 pt-2">
          <Link
            to="/education"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-primary hover:opacity-90 text-white font-semibold text-sm transition-opacity"
          >
            <GraduationCap className="w-4 h-4" />
            <span>View Education</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <Link
            to="/projects"
            className="inline-flex items-center justify-center px-5 py-3 rounded-xl bg-light-surface dark:bg-dark-surface text-rose-950 dark:text-rose-100 border border-rose-200 dark:border-rose-900/70 hover:border-brand-primary dark:hover:border-rose-400 font-semibold text-sm transition-colors"
          >
            View Projects
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ExperiencePage;