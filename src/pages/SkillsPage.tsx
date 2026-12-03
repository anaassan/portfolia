import { Link } from "react-router-dom";
import {
  ArrowRight,
  Code2,
  Server,
  Database,
  Users,
  CheckCircle2,
} from "lucide-react";

interface SkillGroup {
  title: string;
  subtitle: string;
  icon: typeof Code2;
  skills: string[];
}

const TECHNICAL_GROUPS: SkillGroup[] = [
  {
    title: "Frontend Development",
    subtitle: "Responsive interfaces, component architecture, and styling",
    icon: Code2,
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "TypeScript",
      "React",
      "Tailwind CSS",
    ],
  },
  {
    title: "Backend & APIs",
    subtitle: "Server-side logic, REST endpoints, and application workflows",
    icon: Server,
    skills: ["Node.js", "Express", "RESTful APIs", "Authentication & Validation"],
  },
  {
    title: "Databases & Data Handling",
    subtitle: "Relational and document data modeling, queries, and reporting",
    icon: Database,
    skills: [
      "PostgreSQL",
      "MongoDB",
      "Schema Design",
      "Data Entry & Reporting",
    ],
  },
];

const PROFESSIONAL_SKILLS = [
  "Communication & Public Speaking",
  "Analytical & Problem-Solving Skills",
  "Financial Record Accuracy",
  "Data Collection & Reporting",
  "Team Collaboration & Leadership",
  "Community & Youth Engagement",
  "Adaptability & Time Management",
];

const SkillsPage = () => {
  return (
    <section
      id="skills"
      className="py-12 sm:py-16 lg:py-24 bg-light-bg dark:bg-dark-bg text-rose-950 dark:text-rose-50 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Heading */}
        <div className="max-w-3xl space-y-3">
          <p className="text-sm font-semibold tracking-wide text-brand-primary dark:text-rose-400">
            Skills
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-rose-950 dark:text-white">
            Technical Stack &amp; Core Strengths
          </h1>
          <p className="text-base sm:text-lg text-rose-900/80 dark:text-rose-200/80 leading-relaxed">
            Full-stack web technologies paired with practical organizational,
            analytical, and communication skills built across roles in
            Hargeisa.
          </p>
        </div>

        {/* Technical Skill Groups */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TECHNICAL_GROUPS.map((group) => {
            const IconComponent = group.icon;
            return (
              <div
                key={group.title}
                className="bg-light-surface dark:bg-dark-surface border border-rose-200/80 dark:border-rose-900/60 rounded-2xl p-6 sm:p-7 space-y-5 shadow-xs"
              >
                <div className="space-y-2">
                  <div className="w-10 h-10 rounded-xl bg-rose-100/80 dark:bg-dark-bg border border-rose-200/70 dark:border-rose-900/60 flex items-center justify-center">
                    <IconComponent className="w-5 h-5 text-brand-primary dark:text-rose-400" />
                  </div>
                  <h2 className="text-lg font-bold text-rose-950 dark:text-white">
                    {group.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-rose-900/75 dark:text-rose-200/75 leading-relaxed">
                    {group.subtitle}
                  </p>
                </div>

                <ul className="flex flex-wrap gap-2 pt-1">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="text-xs font-medium px-3 py-1.5 rounded-md bg-light-bg dark:bg-dark-bg text-rose-900 dark:text-rose-100 border border-rose-200/80 dark:border-rose-900/60"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Professional & Transferable Skills */}
        <div className="bg-light-surface dark:bg-dark-surface border border-rose-200/80 dark:border-rose-900/60 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex items-center gap-2.5">
            <Users className="w-5 h-5 text-brand-secondary dark:text-amber-400" />
            <h2 className="text-xl font-bold text-rose-950 dark:text-white">
              Professional &amp; Analytical Skills
            </h2>
          </div>

          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {PROFESSIONAL_SKILLS.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2.5 rounded-xl bg-light-bg dark:bg-dark-bg border border-rose-200/70 dark:border-rose-900/50 px-4 py-3 text-sm font-medium text-rose-950 dark:text-rose-100"
              >
                <CheckCircle2 className="w-4 h-4 text-brand-primary dark:text-rose-400 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Navigation Links */}
        <div className="flex flex-wrap items-center gap-3.5">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-primary hover:opacity-90 text-white font-semibold text-sm transition-opacity"
          >
            <span>View Projects</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <Link
            to="/experience"
            className="inline-flex items-center justify-center px-5 py-3 rounded-xl bg-light-surface dark:bg-dark-surface text-rose-950 dark:text-rose-100 border border-rose-200 dark:border-rose-900/70 hover:border-brand-primary dark:hover:border-rose-400 font-semibold text-sm transition-colors"
          >
            View Experience
          </Link>
        </div>
      </div>
    </section>
  );
};

export default SkillsPage;