import { useEffect, useState } from "react";
import { Menu, X, Sun, Moon } from "lucide-react";

export interface PortfolioNavItem {
  label: string;
  sectionId: string;
}

const THEME_STORAGE_KEY = "hana-portfolio-theme";

export const HANA_NAV_LINKS: PortfolioNavItem[] = [
  { label: "Home", sectionId: "home" },
  { label: "About", sectionId: "about" },
  { label: "Skills", sectionId: "skills" },
  { label: "Projects", sectionId: "projects" },
  { label: "Experience", sectionId: "experience" },
  { label: "Education", sectionId: "education" },
  { label: "Contact", sectionId: "contact" },
];

const getInitialDarkMode = (): boolean => {
  if (typeof window === "undefined") return false;
  const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
  if (saved === "dark") return true;
  if (saved === "light") return false;
  return false;
};

interface NavbarProps {
  onSelectSection?: (sectionId: string) => void;
  avatarSrc?: string;
}

const Navbar = ({ onSelectSection, avatarSrc }: NavbarProps) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState<boolean>(getInitialDarkMode);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", isDark);
    window.localStorage.setItem(THEME_STORAGE_KEY, isDark ? "dark" : "light");
  }, [isDark]);

  const handleLinkClick = (sectionId: string) => {
    setMobileMenuOpen(false);

    if (onSelectSection) {
      onSelectSection(sectionId);
      return;
    }

    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-light-bg/95 dark:bg-dark-bg/95 backdrop-blur-md border-b border-rose-200/80 dark:border-rose-900/60 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo with Circular Profile Avatar + Hana Hassan */}
        <button
          type="button"
          onClick={() => handleLinkClick("home")}
          className="inline-flex items-center gap-2.5 text-base sm:text-xl font-extrabold tracking-tight text-rose-950 dark:text-white hover:text-brand-primary dark:hover:text-rose-400 transition-colors cursor-pointer text-left shrink-0"
        >
          <span className="w-9 h-9 rounded-full overflow-hidden border-2 border-brand-primary/70 dark:border-rose-400/70 bg-rose-100 dark:bg-dark-surface flex items-center justify-center shrink-0 shadow-2xs">
            {avatarSrc ? (
              <img
                src={avatarSrc}
                alt="Hana Hassan"
                className="w-full h-full object-cover object-[50%_22%]"
              />
            ) : (
              <span className="text-xs font-extrabold text-brand-primary dark:text-rose-300">
                HH
              </span>
            )}
          </span>
          <span>
            Hana Hassan
            <span className="text-brand-secondary dark:text-amber-400">.</span>
          </span>
        </button>

        {/* Desktop Nav Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-5 lg:gap-7"
        >
          {HANA_NAV_LINKS.map((item) => (
            <button
              key={item.sectionId}
              type="button"
              onClick={() => handleLinkClick(item.sectionId)}
              className="text-sm font-medium text-rose-900/75 dark:text-rose-200/75 hover:text-brand-primary dark:hover:text-rose-400 transition-colors cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Right Controls: Theme Toggle + Mobile Menu Button */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setIsDark((prev) => !prev)}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            title={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-light-surface dark:bg-dark-surface text-rose-950 dark:text-rose-100 border border-rose-200 dark:border-rose-900/70 hover:border-brand-primary dark:hover:border-rose-400 text-xs font-semibold transition-colors cursor-pointer"
          >
            {isDark ? (
              <>
                <Moon className="w-4 h-4 text-rose-400" />
                <span className="hidden sm:inline">Dark</span>
              </>
            ) : (
              <>
                <Sun className="w-4 h-4 text-brand-secondary" />
                <span className="hidden sm:inline">Light</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            className="md:hidden p-2 rounded-xl bg-light-surface dark:bg-dark-surface border border-rose-200 dark:border-rose-900/70 text-rose-950 dark:text-rose-100 hover:border-brand-primary dark:hover:border-rose-400 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Collapsible Nav Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden bg-light-surface dark:bg-dark-surface border-b border-rose-200/80 dark:border-rose-900/60 px-4 py-3 space-y-1.5"
        >
          {HANA_NAV_LINKS.map((item) => (
            <button
              key={item.sectionId}
              type="button"
              onClick={() => handleLinkClick(item.sectionId)}
              className="block w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-medium text-rose-900 dark:text-rose-100 hover:text-brand-primary dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-dark-bg transition-colors cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </nav>
      )}
    </header>
  );
};

export default Navbar;