import { Link, useLocation, useNavigate } from "react-router-dom";
import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";

const GITHUB_URL = "https://github.com/hanahassan-dev";
const WHATSAPP_URL =
  "https://wa.me/252633265565?text=Hello%20Hana%2C%20I%20would%20like%20to%20connect.";

interface FooterLinkItem {
  label: string;
  sectionId: string;
  routePath: string;
}

const FOOTER_LINKS: FooterLinkItem[] = [
  { label: "Home", sectionId: "home", routePath: "/" },
  { label: "About", sectionId: "about", routePath: "/about" },
  { label: "Skills", sectionId: "skills", routePath: "/skills" },
  { label: "Projects", sectionId: "projects", routePath: "/projects" },
  { label: "Experience", sectionId: "experience", routePath: "/experience" },
  { label: "Education", sectionId: "education", routePath: "/education" },
  { label: "Contact", sectionId: "contact", routePath: "/contact" },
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

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLinkClick = (item: FooterLinkItem) => {
    if (location.pathname === "/") {
      const target = document.getElementById(item.sectionId);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }

    if (item.sectionId === "home") {
      navigate("/");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    navigate(item.routePath);
  };

  return (
    <footer className="border-t border-rose-200/80 dark:border-rose-900/60 bg-light-bg dark:bg-dark-bg text-rose-950 dark:text-rose-50 mt-auto transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Brand, Summary & Social Links */}
          <div className="md:col-span-5 space-y-4">
            <Link
              to="/"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="inline-block text-xl font-extrabold tracking-tight text-rose-950 dark:text-white hover:text-brand-primary dark:hover:text-rose-400 transition-colors"
            >
              Hana Hassan
              <span className="text-brand-secondary dark:text-amber-400">.</span>
            </Link>
            <p className="text-sm text-rose-900/75 dark:text-rose-200/75 leading-relaxed max-w-md">
              Full-Stack Developer building responsive web applications with HTML,
              CSS, JavaScript, Tailwind CSS, TypeScript, React, Node.js,
              PostgreSQL, and MongoDB.
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-light-surface dark:bg-dark-surface text-rose-950 dark:text-rose-100 border border-rose-200 dark:border-rose-900/70 hover:border-brand-primary dark:hover:border-rose-400 text-xs font-semibold transition-colors"
              >
                <GitHubIcon className="w-4 h-4 text-brand-primary dark:text-rose-400" />
                <span>GitHub</span>
              </a>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-light-surface dark:bg-dark-surface text-rose-950 dark:text-rose-100 border border-rose-200 dark:border-rose-900/70 hover:border-brand-primary dark:hover:border-rose-400 text-xs font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-brand-secondary dark:text-amber-400" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-4 space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-brand-primary dark:text-rose-400">
              Navigation
            </p>
            <nav
              aria-label="Footer navigation"
              className="grid grid-cols-2 gap-x-4 gap-y-2"
            >
              {FOOTER_LINKS.map((item) => (
                <button
                  key={item.sectionId}
                  type="button"
                  onClick={() => handleLinkClick(item)}
                  className="text-left text-sm font-medium text-rose-900/80 dark:text-rose-200/80 hover:text-brand-primary dark:hover:text-rose-400 transition-colors cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Contact Details */}
          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-brand-primary dark:text-rose-400">
              Contact
            </p>
            <div className="space-y-2.5 text-sm text-rose-900/80 dark:text-rose-200/80">
              <a
                href="mailto:hanahassan5565@gmail.com"
                className="flex items-center gap-2 hover:text-brand-primary dark:hover:text-rose-400 transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-brand-secondary dark:text-amber-400 shrink-0" />
                <span>hanahassan5565@gmail.com</span>
              </a>

              <a
                href="tel:+252633265565"
                className="flex items-center gap-2 hover:text-brand-primary dark:hover:text-rose-400 transition-colors"
              >
                <Phone className="w-4 h-4 text-brand-secondary dark:text-amber-400 shrink-0" />
                <span>+252-63-3265565</span>
              </a>

              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-brand-secondary dark:text-amber-400 shrink-0" />
                <span>Hargeisa, Somaliland</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="border-t border-rose-200/70 dark:border-rose-900/50 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-rose-900/65 dark:text-rose-200/65">
          <p>© {currentYear} Hana Hassan Yusuf. All rights reserved.</p>
          <p className="text-xs">React, TypeScript &amp; Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;