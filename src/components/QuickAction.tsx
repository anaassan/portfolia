import { useEffect, useState } from "react";
import { ArrowUp, MessageCircle } from "lucide-react";

const WHATSAPP_NUMBER = "252633265565";
const DEFAULT_WHATSAPP_MESSAGE = encodeURIComponent(
  "Hello Hana, I visited your portfolio and would like to connect."
);

const QuickActions = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 260);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${DEFAULT_WHATSAPP_MESSAGE}`;

  return (
    <div
      aria-label="Quick actions"
      className="fixed bottom-5 right-5 z-40 flex flex-col items-center gap-3"
    >
      {showScrollTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll to top"
          title="Scroll to top"
          className="w-11 h-11 rounded-full bg-light-surface dark:bg-dark-surface text-rose-950 dark:text-rose-100 border border-rose-200 dark:border-rose-900/70 hover:border-brand-primary dark:hover:border-rose-400 shadow-lg flex items-center justify-center transition-all cursor-pointer"
        >
          <ArrowUp className="w-4 h-4 text-brand-primary dark:text-rose-400" />
        </button>
      )}

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
        className="w-12 h-12 rounded-full bg-brand-primary hover:opacity-90 text-white shadow-xl flex items-center justify-center transition-opacity"
      >
        <MessageCircle className="w-5 h-5" />
      </a>
    </div>
  );
};

export default QuickActions;