"use client";

import { useEffect, useRef, useState } from "react";

const badgeAccents = [
  "bg-sage-100 text-sage-700 ring-sage-200/80",
  "bg-tan-100 text-tan-700 ring-tan-300/80",
  "bg-emerald-50 text-emerald-800 ring-emerald-200/80",
  "bg-amber-50 text-amber-800 ring-amber-200/80",
  "bg-sky-50 text-sky-800 ring-sky-200/80",
  "bg-violet-50 text-violet-800 ring-violet-200/80",
] as const;

const skillCategories = [
  {
    title: "Frontend",
    icon: "monitor",
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
    ],
  },
  {
    title: "Backend",
    icon: "server",
    skills: [
      "Spring Boot",
      "Java",
      "REST APIs",
      "Node.js",
      "Express.js",
      "JWT Authentication",
    ],
  },
  {
    title: "Mobile",
    icon: "smartphone",
    skills: [
      "Flutter",
      "Dart",
      "Responsive Mobile UI",
      "Android Development",
    ],
  },
  {
    title: "Database & Tools",
    icon: "database",
    skills: [
      "MySQL",
      "SQLite",
      "Git",
      "GitHub",
      "VS Code",
      "Cursor",
      "Postman",
      "Figma",
    ],
  },
] as const;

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

function CategoryIcon({ type }: { type: string }) {
  const iconClass =
    "h-6 w-6 text-sage-700 transition-transform duration-300 group-hover:scale-110 group-hover:-translate-y-0.5";

  switch (type) {
    case "monitor":
      return (
        <svg
          className={iconClass}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="2" y="3" width="20" height="14" rx="2" />
          <path d="M8 21h8M12 17v4" />
        </svg>
      );
    case "server":
      return (
        <svg
          className={iconClass}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="2" y="2" width="20" height="8" rx="2" />
          <rect x="2" y="14" width="20" height="8" rx="2" />
          <path d="M6 6h.01M6 18h.01" />
        </svg>
      );
    case "smartphone":
      return (
        <svg
          className={iconClass}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="5" y="2" width="14" height="20" rx="2" />
          <path d="M12 18h.01" />
        </svg>
      );
    case "database":
      return (
        <svg
          className={iconClass}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <ellipse cx="12" cy="5" rx="9" ry="3" />
          <path d="M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5" />
          <path d="M3 12c0 1.66 4.03 3 9 3s9-1.34 9-3" />
        </svg>
      );
    default:
      return null;
  }
}

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden border-t border-sage-200/80 bg-tan-50/50 px-4 py-24 sm:px-6 sm:py-28 lg:px-8 lg:py-32"
    >
      {/* Gradient background */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_30%_20%,rgba(156,175,136,0.15),transparent)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-0 bottom-0 h-80 w-80 translate-x-1/4 rounded-full bg-tan-200/30 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-1/2 left-0 h-64 w-64 -translate-x-1/3 rounded-full bg-sage-200/20 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl">
        <FadeIn>
          <p className="mb-3 text-sm font-medium tracking-[0.2em] text-sage-600 uppercase">
            What I work with
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-sage-900 sm:text-4xl">
            Skills &amp; Technologies
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-sage-700/85">
            I enjoy building modern web, mobile, and backend applications using
            technologies that emphasize performance, scalability, and great user
            experiences.
          </p>
        </FadeIn>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2">
          {skillCategories.map((category, index) => (
            <FadeIn key={category.title} delay={80 + index * 80}>
              <article className="group relative h-full overflow-hidden rounded-2xl border border-sage-200/60 bg-tan-50/50 p-6 shadow-sm shadow-sage-900/5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:border-tan-300/70 hover:bg-tan-50/80 hover:shadow-lg hover:shadow-sage-700/10 sm:p-8">
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-br from-sage-100/40 via-transparent to-tan-100/30 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  aria-hidden="true"
                />

                <div className="relative">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sage-100/80 ring-1 ring-sage-200/60 transition-all duration-300 group-hover:bg-sage-200/80 group-hover:ring-sage-300/60">
                      <CategoryIcon type={category.icon} />
                    </div>
                    <h3 className="text-xl font-semibold tracking-tight text-sage-900">
                      {category.title}
                    </h3>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {category.skills.map((skill, skillIndex) => (
                      <span
                        key={skill}
                        className={`inline-flex rounded-full px-3 py-1.5 text-xs font-medium ring-1 ring-inset transition-transform duration-200 hover:scale-105 sm:text-sm ${badgeAccents[skillIndex % badgeAccents.length]}`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div
                  className="pointer-events-none absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-sage-500 to-tan-400 transition-all duration-300 group-hover:w-full"
                  aria-hidden="true"
                />
              </article>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={450} className="mt-14 text-center">
          <p className="mx-auto max-w-xl text-base leading-relaxed text-sage-700/80 italic sm:text-lg">
            Always learning new technologies and continuously improving my
            skills.
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
