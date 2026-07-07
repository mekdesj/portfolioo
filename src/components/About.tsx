"use client";

import { useEffect, useRef, useState } from "react";

const quickFacts = [
  "Based in Ethiopia 🇪🇹",
  "Full-Stack & Mobile Developer",
  "Currently expanding my skills in modern web technologies",
  "Open to internships and collaborative projects",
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
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${className} ${
        visible
          ? "translate-y-0 opacity-100"
          : "translate-y-6 opacity-0"
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden border-t border-sage-200/80 bg-tan-50/50 px-4 py-24 sm:px-6 sm:py-28 lg:px-8 lg:py-32"
    >
      {/* Decorative background */}
      <div
        className="pointer-events-none absolute top-0 left-1/4 h-96 w-96 -translate-x-1/2 rounded-full bg-sage-200/25 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-0 bottom-0 h-80 w-80 translate-x-1/3 rounded-full bg-tan-200/30 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl">
        <FadeIn>
          <p className="mb-3 text-sm font-medium tracking-[0.2em] text-sage-600 uppercase">
            Get to know me
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-sage-900 sm:text-4xl">
            About Me
          </h2>
        </FadeIn>

        <div className="mt-12 grid items-start gap-10 lg:grid-cols-5 lg:gap-14 xl:gap-16">
          {/* Main content */}
          <div className="lg:col-span-3">
            <FadeIn delay={100}>
              <p className="text-lg leading-relaxed text-sage-800/90 sm:text-xl">
                I&apos;m Mekdes Merga, a software developer passionate about
                building modern web applications, mobile apps, and backend
                systems. I enjoy solving real-world problems through clean,
                user-friendly technology.
              </p>
            </FadeIn>

            <FadeIn delay={200}>
              <div className="mt-8 space-y-5 text-base leading-relaxed text-sage-700/85 sm:text-lg">
                <p>
                  My journey into software development started with curiosity
                  and has grown into a passion for creating meaningful digital
                  experiences. I enjoy learning new technologies and
                  continuously improving my skills through personal projects and
                  hands-on development.
                </p>
                <p>
                  I&apos;ve worked with React, Next.js, Spring Boot, Flutter,
                  MySQL, and Tailwind CSS, and I&apos;m always excited to
                  explore new tools and frameworks. My goal is to build software
                  that is fast, scalable, and provides a great user experience.
                </p>
              </div>
            </FadeIn>

            <FadeIn delay={300}>
              <a
                href="/resume.pdf"
                download
                className="group mt-10 inline-flex h-12 items-center justify-center rounded-full border border-sage-300/80 bg-sage-700 px-8 text-sm font-medium text-tan-50 shadow-lg shadow-sage-700/15 transition-all duration-200 hover:-translate-y-0.5 hover:bg-sage-800 hover:shadow-xl"
              >
                Download Resume
                <svg
                  className="ml-2 h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 3v12M7 11l5 5 5-5M5 21h14" />
                </svg>
              </a>
            </FadeIn>
          </div>

          {/* Quick Facts card */}
          <FadeIn delay={150} className="lg:col-span-2">
            <aside className="group relative overflow-hidden rounded-2xl border border-sage-200/60 bg-tan-50/60 p-7 shadow-sm shadow-sage-900/5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-tan-300/70 hover:bg-tan-50/80 hover:shadow-lg hover:shadow-sage-700/10 sm:p-8">
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-br from-sage-100/50 via-transparent to-tan-100/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                aria-hidden="true"
              />
              <div className="relative">
                <h3 className="text-lg font-semibold tracking-tight text-sage-900">
                  Quick Facts
                </h3>
                <ul className="mt-6 space-y-4">
                  {quickFacts.map((fact) => (
                    <li
                      key={fact}
                      className="flex items-start gap-3 text-sm leading-relaxed text-sage-700/90 sm:text-base"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-tan-400"
                        aria-hidden="true"
                      />
                      {fact}
                    </li>
                  ))}
                </ul>
              </div>
              <div
                className="pointer-events-none absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-sage-500 to-tan-400 transition-all duration-300 group-hover:w-full"
                aria-hidden="true"
              />
            </aside>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
