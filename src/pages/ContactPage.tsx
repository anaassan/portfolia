import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  ArrowLeft,
  Clock,
} from "lucide-react";

interface ContactFormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const INITIAL_FORM: ContactFormState = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const ContactPage = () => {
  const [form, setForm] = useState<ContactFormState>(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      return;
    }

    const mailSubject = encodeURIComponent(
      form.subject.trim() || `Portfolio Inquiry from ${form.name.trim()}`
    );
    const mailBody = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
    );

    window.location.href = `mailto:hanahassan5565@gmail.com?subject=${mailSubject}&body=${mailBody}`;
    setSubmitted(true);
    setForm(INITIAL_FORM);
  };

  return (
    <section
      id="contact"
      className="py-12 sm:py-16 lg:py-24 bg-light-bg dark:bg-dark-bg text-rose-950 dark:text-rose-50 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Heading */}
        <div className="max-w-3xl space-y-3">
          <p className="text-sm font-semibold tracking-wide text-brand-primary dark:text-rose-400">
            Contact
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-rose-950 dark:text-white">
            Get in Touch
          </h1>
          <p className="text-base sm:text-lg text-rose-900/80 dark:text-rose-200/80 leading-relaxed">
            Available for full-stack web development projects, collaboration,
            and administrative or data reporting roles in Hargeisa and
            remotely.
          </p>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Direct Contact Details */}
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-light-surface dark:bg-dark-surface border border-rose-200/80 dark:border-rose-900/60 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xs">
              <div className="space-y-1.5">
                <h2 className="text-lg font-bold text-rose-950 dark:text-white">
                  Direct Contact Details
                </h2>
                <p className="text-xs sm:text-sm text-rose-900/75 dark:text-rose-200/75">
                  Reach out directly via email or phone, or send a message using
                  the form.
                </p>
              </div>

              <div className="space-y-4">
                <a
                  href="mailto:hanahassan5565@gmail.com"
                  className="flex items-start gap-3.5 p-3.5 rounded-xl bg-light-bg dark:bg-dark-bg border border-rose-200/70 dark:border-rose-900/50 hover:border-brand-primary dark:hover:border-rose-400 transition-colors"
                >
                  <div className="w-9 h-9 rounded-lg bg-rose-100/80 dark:bg-dark-surface flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4 text-brand-primary dark:text-rose-400" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-rose-800/70 dark:text-rose-200/70">
                      Email
                    </p>
                    <p className="text-sm font-bold text-rose-950 dark:text-rose-100 break-all">
                      hanahassan5565@gmail.com
                    </p>
                  </div>
                </a>

                <a
                  href="tel:+252633265565"
                  className="flex items-start gap-3.5 p-3.5 rounded-xl bg-light-bg dark:bg-dark-bg border border-rose-200/70 dark:border-rose-900/50 hover:border-brand-primary dark:hover:border-rose-400 transition-colors"
                >
                  <div className="w-9 h-9 rounded-lg bg-rose-100/80 dark:bg-dark-surface flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4 text-brand-secondary dark:text-amber-400" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-rose-800/70 dark:text-rose-200/70">
                      Phone / WhatsApp
                    </p>
                    <p className="text-sm font-bold text-rose-950 dark:text-rose-100">
                      +252-63-3265565
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-light-bg dark:bg-dark-bg border border-rose-200/70 dark:border-rose-900/50">
                  <div className="w-9 h-9 rounded-lg bg-rose-100/80 dark:bg-dark-surface flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4 text-brand-primary dark:text-rose-400" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-rose-800/70 dark:text-rose-200/70">
                      Location
                    </p>
                    <p className="text-sm font-bold text-rose-950 dark:text-rose-100">
                      Hargeisa, Somaliland
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-light-bg dark:bg-dark-bg border border-rose-200/70 dark:border-rose-900/50">
                  <div className="w-9 h-9 rounded-lg bg-rose-100/80 dark:bg-dark-surface flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4 text-brand-secondary dark:text-amber-400" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-rose-800/70 dark:text-rose-200/70">
                      Languages
                    </p>
                    <p className="text-sm font-bold text-rose-950 dark:text-rose-100">
                      Somali, Arabic, English &amp; Turkish
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-rose-900/80 dark:text-rose-200/80 hover:text-brand-primary dark:hover:text-rose-400 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Home</span>
            </Link>
          </div>

          {/* Right: Interactive Message Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="bg-light-surface dark:bg-dark-surface border border-rose-200/80 dark:border-rose-900/60 rounded-2xl p-6 sm:p-8 space-y-5 shadow-xs"
            >
              <div className="space-y-1">
                <h2 className="text-lg font-bold text-rose-950 dark:text-white">
                  Send a Message
                </h2>
                <p className="text-xs sm:text-sm text-rose-900/75 dark:text-rose-200/75">
                  Fill in your details below to open a pre-filled email to
                  Hana.
                </p>
              </div>

              {submitted && (
                <div
                  role="status"
                  className="flex items-center gap-2.5 rounded-xl bg-rose-50 dark:bg-dark-bg border border-brand-primary/40 px-4 py-3 text-xs sm:text-sm font-medium text-rose-950 dark:text-rose-100"
                >
                  <CheckCircle2 className="w-4 h-4 text-brand-primary dark:text-rose-400 shrink-0" />
                  <span>
                    Your email client has been opened with your message ready to
                    send.
                  </span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-rose-950 dark:text-rose-100"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, name: e.target.value }))
                    }
                    placeholder="e.g. Amina Mohamed"
                    className="w-full rounded-xl bg-light-bg dark:bg-dark-bg border border-rose-200 dark:border-rose-900/70 px-4 py-2.5 text-sm text-rose-950 dark:text-white placeholder:text-rose-900/40 dark:placeholder:text-rose-200/40 focus:outline-none focus:border-brand-primary dark:focus:border-rose-400 transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-rose-950 dark:text-rose-100"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, email: e.target.value }))
                    }
                    placeholder="you@example.com"
                    className="w-full rounded-xl bg-light-bg dark:bg-dark-bg border border-rose-200 dark:border-rose-900/70 px-4 py-2.5 text-sm text-rose-950 dark:text-white placeholder:text-rose-900/40 dark:placeholder:text-rose-200/40 focus:outline-none focus:border-brand-primary dark:focus:border-rose-400 transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold text-rose-950 dark:text-rose-100"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, subject: e.target.value }))
                  }
                  placeholder="Project inquiry, collaboration, or opportunity"
                  className="w-full rounded-xl bg-light-bg dark:bg-dark-bg border border-rose-200 dark:border-rose-900/70 px-4 py-2.5 text-sm text-rose-950 dark:text-white placeholder:text-rose-900/40 dark:placeholder:text-rose-200/40 focus:outline-none focus:border-brand-primary dark:focus:border-rose-400 transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-rose-950 dark:text-rose-100"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, message: e.target.value }))
                  }
                  placeholder="Write your message here..."
                  className="w-full rounded-xl bg-light-bg dark:bg-dark-bg border border-rose-200 dark:border-rose-900/70 px-4 py-3 text-sm text-rose-950 dark:text-white placeholder:text-rose-900/40 dark:placeholder:text-rose-200/40 focus:outline-none focus:border-brand-primary dark:focus:border-rose-400 transition-colors resize-y"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-brand-primary hover:opacity-90 text-white font-semibold text-sm transition-opacity cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Send Message</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactPage;