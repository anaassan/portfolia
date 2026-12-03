import { Link } from "react-router-dom";
import {
  ArrowRight,
  GraduationCap,
  Award,
  BookOpen,
  Calendar,
  MapPin,
  Mail,
} from "lucide-react";

interface EducationItem {
  id: string;
  program: string;
  institution: string;
  location: string;
  period: string;
  category: string;
  details: string;
  focusAreas: string[];
}

const EDUCATION_RECORDS: EducationItem[] = [
  {
    id: "university-of-hargeisa",
    program: "Accounting & Finance with Business Administration",
    institution: "University of Hargeisa",
    location: "Hargeisa, Somaliland",
    period: "Degree Program",
    category: "University Studies",
    details:
      "Focused on financial accounting, organizational management, reporting standards, and structured quantitative analysis.",
    focusAreas: [
      "Financial Accounting & Reporting",
      "Business Administration",
      "Budgeting & Reconciliation",
    ],
  },
  {
    id: "shaafi-medical-university",
    program: "Medical Health Studies",
    institution: "Shaafi Medical University",
    location: "Hargeisa, Somaliland",
    period: "Academic Program",
    category: "Health Sciences",
    details:
      "Built strong foundations in healthcare operations, patient record accuracy, and disciplined clinical documentation.",
    focusAreas: [
      "Healthcare Fundamentals",
      "Clinical Record Accuracy",
      "Community Health Awareness",
    ],
  },
  {
    id: "halgan-public-speaking",
    program: "Public Speaking & Leadership Training",
    institution: "Halgan Development and Consultance",
    location: "Hargeisa, Somaliland",
    period: "Professional Certificate",
    category: "Communication & Leadership",
    details:
      "Completed practical training in structured presentation delivery, audience engagement, and community facilitation.",
    focusAreas: [
      "Public Speaking & Presentation",
      "Workshop Facilitation",
      "Leadership Communication",
    ],
  },
  {
    id: "fullstack-web-training",
    program: "Full-Stack Web Development",
    institution: "Modern Web Engineering Track",
    location: "Hargeisa, Somaliland",
    period: "Technical Specialization",
    category: "Software Engineering",
    details:
      "Hands-on development across frontend interfaces, typed JavaScript applications, REST APIs, and relational/document databases.",
    focusAreas: [
      "HTML, CSS, Tailwind CSS & React",
      "JavaScript & TypeScript",
      "Node.js, PostgreSQL & MongoDB",
    ],
  },
];

const EducationPage = () => {
  return (
    <section
      id="education"
      className="py-12 sm:py-16 lg:py-24 bg-light-bg dark:bg-dark-bg text-rose-950 dark:text-rose-50 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Heading */}
        <div className="max-w-3xl space-y-3">
          <p className="text-sm font-semibold tracking-wide text-brand-primary dark:text-rose-400">
            Education
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-rose-950 dark:text-white">
            Academic Background &amp; Training
          </h1>
          <p className="text-base sm:text-lg text-rose-900/80 dark:text-rose-200/80 leading-relaxed">
            Interdisciplinary studies in accounting, business administration,
            medical health, public speaking, and full-stack software
            development.
          </p>
        </div>

        {/* Education Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {EDUCATION_RECORDS.map((edu) => (
            <article
              key={edu.id}
              className="bg-light-surface dark:bg-dark-surface border border-rose-200/80 dark:border-rose-900/60 rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6 shadow-xs"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-primary dark:text-rose-400">
                    <GraduationCap className="w-4 h-4 text-brand-secondary dark:text-amber-400" />
                    <span>{edu.category}</span>
                  </span>

                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-light-bg dark:bg-dark-bg text-rose-900 dark:text-rose-100 border border-rose-200/80 dark:border-rose-900/60">
                    <Calendar className="w-3.5 h-3.5 text-brand-secondary dark:text-amber-400" />
                    <span>{edu.period}</span>
                  </span>
                </div>

                <div className="space-y-1.5">
                  <h2 className="text-xl font-bold text-rose-950 dark:text-white leading-snug">
                    {edu.program}
                  </h2>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-rose-900/80 dark:text-rose-200/80">
                    <span className="inline-flex items-center gap-1.5 font-semibold">
                      <BookOpen className="w-4 h-4 text-brand-secondary dark:text-amber-400" />
                      <span>{edu.institution}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-brand-primary dark:text-rose-400" />
                      <span>{edu.location}</span>
                    </span>
                  </div>
                </div>

                <p className="text-sm text-rose-900/80 dark:text-rose-200/80 leading-relaxed">
                  {edu.details}
                </p>
              </div>

              <div className="pt-4 border-t border-rose-100 dark:border-rose-900/50 space-y-2.5">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-rose-900/75 dark:text-rose-200/75">
                  <Award className="w-3.5 h-3.5 text-brand-secondary dark:text-amber-400" />
                  <span>Key Focus Areas</span>
                </div>
                <ul className="flex flex-wrap gap-2">
                  {edu.focusAreas.map((area) => (
                    <li
                      key={area}
                      className="text-xs font-medium px-2.5 py-1 rounded-md bg-light-bg dark:bg-dark-bg text-rose-900 dark:text-rose-100 border border-rose-200/80 dark:border-rose-900/60"
                    >
                      {area}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        {/* Navigation Links */}
        <div className="flex flex-wrap items-center gap-3.5 pt-2">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-primary hover:opacity-90 text-white font-semibold text-sm transition-opacity"
          >
            <Mail className="w-4 h-4" />
            <span>Contact Hana</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <Link
            to="/skills"
            className="inline-flex items-center justify-center px-5 py-3 rounded-xl bg-light-surface dark:bg-dark-surface text-rose-950 dark:text-rose-100 border border-rose-200 dark:border-rose-900/70 hover:border-brand-primary dark:hover:border-rose-400 font-semibold text-sm transition-colors"
          >
            Explore Skills
          </Link>
        </div>
      </div>
    </section>
  );
};

export default EducationPage;