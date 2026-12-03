import { Link, useLocation, useNavigate } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";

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
          {/* Brand & Summary */}
          <div className="md:col-span-5 space-y-3">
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