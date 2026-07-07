"use client";

import { FormEvent, useEffect, useRef, useState } from "react";

type FormData = {
  fullName: string;
  email: string;
  subject: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormData, string>>;

const initialForm: FormData = {
  fullName: "",
  email: "",
  subject: "",
  message: "",
};

function FadeIn({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${className} ${
        visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

function validateForm(data: FormData): FormErrors {
  const errors: FormErrors = {};

  if (!data.fullName.trim()) {
    errors.fullName = "Full name is required.";
  } else if (data.fullName.trim().length < 2) {
    errors.fullName = "Please enter at least 2 characters.";
  }

  if (!data.email.trim()) {
    errors.email = "Email address is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!data.subject.trim()) {
    errors.subject = "Subject is required.";
  }

  if (!data.message.trim()) {
    errors.message = "Message is required.";
  } else if (data.message.trim().length < 10) {
    errors.message = "Message must be at least 10 characters.";
  }

  return errors;
}

function GitHubIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-1.005-.54-1.98-.375-2.445-.255-.96.375-1.875 1.23-1.875 2.475 0 .81.285 1.485.735 1.905-.24.015-.465-.015-.72-.06-2.04-.375-3.45-1.875-3.45-3.96 0-.87.315-1.59.825-2.145-.075-.195-.36-.99.075-2.055 0 0 .675-.21 2.205.81.645-.18 1.335-.27 2.025-.27.69 0 1.38.09 2.025.27 1.53-1.035 2.205-.81 2.205-.81.435 1.065.15 1.86.075 2.055.51.555.825 1.275.825 2.145 0 2.085-1.41 3.585-3.45 3.96.27.225.495.66.495 1.335 0 .96-.015 1.74-.015 1.98 0 .315.225.69.825.57A8.996 8.996 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

function LinkedInIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 114.126 0 2.063 2.063 0 01-2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function MailIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="M22 7l-10 7L2 7" />
    </svg>
  );
}

function LocationIcon() {
  return (
    <svg
      className="h-5 w-5 shrink-0 text-sage-600"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 21s7-4.5 7-11a7 7 0 10-14 0c0 6.5 7 11 7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

const inputClass =
  "w-full rounded-xl border border-sage-200/80 bg-white/60 px-4 py-3 text-sm text-sage-900 placeholder:text-sage-400 transition-all duration-200 outline-none focus:border-sage-400 focus:bg-white focus:ring-2 focus:ring-sage-300/40 sm:text-base";

const contactInfo = {
  email: "mekdesmerga19@gmail.com",
  linkedin: "https://www.linkedin.com/in/mekdes-merga-634489335",
  github: "https://github.com/mekdesj",
} as const;

const socialLinks = [
  { label: "GitHub", href: contactInfo.github, icon: GitHubIcon, external: true },
  { label: "LinkedIn", href: contactInfo.linkedin, icon: LinkedInIcon, external: true },
  { label: "Email", href: `mailto:${contactInfo.email}`, icon: MailIcon, external: false },
] as const;

export default function Contact() {
  const [form, setForm] = useState<FormData>(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (field: keyof FormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitted) setSubmitted(false);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateForm(form);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitted(true);
    setForm(initialForm);
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-sage-200/80 px-4 py-24 sm:px-6 sm:py-28 lg:px-8 lg:py-32"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_70%_0%,rgba(156,175,136,0.12),transparent)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 left-0 h-96 w-96 -translate-x-1/3 rounded-full bg-tan-200/25 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-1/3 right-0 h-72 w-72 translate-x-1/4 rounded-full bg-sage-200/20 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl">
        <FadeIn>
          <p className="mb-3 text-sm font-medium tracking-[0.2em] text-sage-600 uppercase">
            Get in touch
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-sage-900 sm:text-4xl">
            Let&apos;s Build Something Together
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-sage-700/85">
            I&apos;m always interested in internship opportunities, freelance
            projects, open-source contributions, and collaborating on exciting
            ideas. If you&apos;d like to work together or simply connect,
            I&apos;d love to hear from you.
          </p>
        </FadeIn>

        <div className="mt-14 grid items-start gap-8 lg:grid-cols-5 lg:gap-10 xl:gap-12">
          {/* Contact info card */}
          <FadeIn delay={100} className="lg:col-span-2">
            <aside className="group relative overflow-hidden rounded-2xl border border-sage-200/60 bg-tan-50/50 p-7 shadow-sm shadow-sage-900/5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-tan-300/70 hover:bg-tan-50/80 hover:shadow-lg hover:shadow-sage-700/10 sm:p-8">
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-br from-sage-100/40 via-transparent to-tan-100/30 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                aria-hidden="true"
              />

              <div className="relative space-y-6">
                <div>
                  <h3 className="text-xl font-semibold tracking-tight text-sage-900">
                    Mekdes Merga
                  </h3>
                  <p className="mt-1 text-sm font-medium text-sage-600">
                    Full-Stack &amp; Mobile Developer
                  </p>
                </div>

                <ul className="space-y-4">
                  <li className="flex items-start gap-3 text-sm text-sage-700/90 sm:text-base">
                    <LocationIcon />
                    <span>Ethiopia</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-sage-700/90 sm:text-base">
                    <MailIcon className="h-5 w-5 shrink-0 text-sage-600" />
                    <a
                      href={`mailto:${contactInfo.email}`}
                      className="break-all transition-colors duration-200 hover:text-sage-900"
                    >
                      {contactInfo.email}
                    </a>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-sage-700/90 sm:text-base">
                    <LinkedInIcon className="h-5 w-5 shrink-0 text-sage-600" />
                    <a
                      href={contactInfo.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors duration-200 hover:text-sage-900"
                    >
                      linkedin.com/in/mekdes-merga-634489335
                    </a>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-sage-700/90 sm:text-base">
                    <GitHubIcon className="h-5 w-5 shrink-0 text-sage-600" />
                    <a
                      href={contactInfo.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors duration-200 hover:text-sage-900"
                    >
                      github.com/mekdesj
                    </a>
                  </li>
                </ul>

                <p className="text-sm leading-relaxed text-sage-700/90">
                  Open to internships, collaborations, and junior software
                  engineering opportunities.
                </p>

                <p className="border-t border-sage-200/60 pt-5 text-sm leading-relaxed text-sage-600/90">
                  I typically respond within 24–48 hours.
                </p>
              </div>
            </aside>
          </FadeIn>

          {/* Contact form */}
          <FadeIn delay={200} className="lg:col-span-3">
            <div className="rounded-2xl border border-sage-200/60 bg-tan-50/40 p-7 shadow-sm shadow-sage-900/5 backdrop-blur-md sm:p-8">
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="mb-2 block text-sm font-medium text-sage-800"
                    >
                      Full Name
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      value={form.fullName}
                      onChange={(e) => handleChange("fullName", e.target.value)}
                      className={`${inputClass} ${errors.fullName ? "border-red-300 focus:border-red-400 focus:ring-red-200/50" : ""}`}
                      placeholder="Your name"
                      aria-invalid={!!errors.fullName}
                      aria-describedby={errors.fullName ? "fullName-error" : undefined}
                    />
                    {errors.fullName && (
                      <p id="fullName-error" className="mt-1.5 text-xs text-red-600">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="mb-2 block text-sm font-medium text-sage-800"
                    >
                      Email Address
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      className={`${inputClass} ${errors.email ? "border-red-300 focus:border-red-400 focus:ring-red-200/50" : ""}`}
                      placeholder="you@example.com"
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? "email-error" : undefined}
                    />
                    {errors.email && (
                      <p id="email-error" className="mt-1.5 text-xs text-red-600">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="mb-2 block text-sm font-medium text-sage-800"
                  >
                    Subject
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    value={form.subject}
                    onChange={(e) => handleChange("subject", e.target.value)}
                    className={`${inputClass} ${errors.subject ? "border-red-300 focus:border-red-400 focus:ring-red-200/50" : ""}`}
                    placeholder="What's this about?"
                    aria-invalid={!!errors.subject}
                    aria-describedby={errors.subject ? "subject-error" : undefined}
                  />
                  {errors.subject && (
                    <p id="subject-error" className="mt-1.5 text-xs text-red-600">
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-sm font-medium text-sage-800"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={(e) => handleChange("message", e.target.value)}
                    className={`${inputClass} resize-y min-h-[120px] ${errors.message ? "border-red-300 focus:border-red-400 focus:ring-red-200/50" : ""}`}
                    placeholder="Tell me about your project or opportunity..."
                    aria-invalid={!!errors.message}
                    aria-describedby={errors.message ? "message-error" : undefined}
                  />
                  {errors.message && (
                    <p id="message-error" className="mt-1.5 text-xs text-red-600">
                      {errors.message}
                    </p>
                  )}
                </div>

                {submitted && (
                  <p
                    role="status"
                    className="rounded-xl border border-sage-200/80 bg-sage-100/60 px-4 py-3 text-sm text-sage-800"
                  >
                    Thank you! Your message has been validated and is ready to
                    send. Connect a backend or email service to deliver it.
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full rounded-xl bg-gradient-to-r from-sage-700 via-sage-600 to-tan-500 px-6 py-3.5 text-sm font-medium text-tan-50 shadow-lg shadow-sage-700/20 transition-all duration-200 hover:-translate-y-0.5 hover:from-sage-800 hover:via-sage-700 hover:to-tan-600 hover:shadow-xl sm:text-base"
                >
                  Send Message
                </button>
              </form>

              <div className="mt-8 flex items-center justify-center gap-4">
                {socialLinks.map(({ label, href, icon: Icon, external }) => (
                  <a
                    key={label}
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    aria-label={label}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-sage-200/80 bg-white/60 text-sage-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-tan-300 hover:bg-tan-50 hover:text-sage-900 hover:shadow-md"
                  >
                    <Icon />
                  </a>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={350} className="mt-14 text-center">
          <p className="mx-auto max-w-2xl text-base leading-relaxed text-sage-700/80 sm:text-lg">
            Thank you for visiting my portfolio. Whether you have an
            opportunity, a question, or just want to connect, I&apos;d be happy
            to hear from you.
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
