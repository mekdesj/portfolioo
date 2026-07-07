"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const badgeAccents = [
  "bg-sage-100 text-sage-700 ring-sage-200/80",
  "bg-tan-100 text-tan-700 ring-tan-300/80",
  "bg-emerald-50 text-emerald-800 ring-emerald-200/80",
  "bg-amber-50 text-amber-800 ring-amber-200/80",
  "bg-sky-50 text-sky-800 ring-sky-200/80",
  "bg-violet-50 text-violet-800 ring-violet-200/80",
] as const;

type Project = {
  title: string;
  description: string;
  technologies: readonly string[];
  githubUrl: string;
  video?: string;
};

const projects: Project[] = [
  {
    title: "E-Voting System",
    description:
      "A secure Flutter application that allows students to vote digitally with an admin dashboard for managing candidates and elections.",
    technologies: ["Flutter", "Dart", "SQLite"],
    githubUrl: "https://github.com/mekdesj",
    video: "/evoting.mp4",
  },
  {
    title: "Employee Management API",
    description:
      "A RESTful backend built with Spring Boot featuring CRUD operations, validation, DTOs, pagination, and authentication.",
    technologies: ["Spring Boot", "Java", "MySQL"],
    githubUrl: "https://github.com/mekdesj",
  },
  {
    title: "Next.js Portfolio",
    description:
      "A modern developer portfolio built with Next.js, Tailwind CSS, and responsive UI principles.",
    technologies: ["Next.js", "React", "Tailwind CSS"],
    githubUrl: "https://github.com/mekdesj",
  },
  {
    title: "Telegram Medical Warehouse Scraper",
    description:
      "A Python-based project for collecting and organizing medical warehouse information from Telegram channels for data analysis.",
    technologies: ["Python", "Telegram API"],
    githubUrl: "https://github.com/mekdesj",
  },
  {
    title: "Task Manager",
    description:
      "A productivity application with authentication, task organization, and responsive design.",
    technologies: ["React", "Node.js", "MongoDB"],
    githubUrl: "https://github.com/mekdesj",
  },
  {
    title: "Weather Dashboard",
    description:
      "A responsive weather application with search, location detection, and forecast visualization.",
    technologies: ["Next.js", "OpenWeather API"],
    githubUrl: "https://github.com/mekdesj",
  },
];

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

function GitHubIcon() {
  return (
    <svg
      className="h-4 w-4"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-1.005-.54-1.98-.375-2.445-.255-.96.375-1.875 1.23-1.875 2.475 0 .81.285 1.485.735 1.905-.24.015-.465-.015-.72-.06-2.04-.375-3.45-1.875-3.45-3.96 0-.87.315-1.59.825-2.145-.075-.195-.36-.99.075-2.055 0 0 .675-.21 2.205.81.645-.18 1.335-.27 2.025-.27.69 0 1.38.09 2.025.27 1.53-1.035 2.205-.81 2.205-.81.435 1.065.15 1.86.075 2.055.51.555.825 1.275.825 2.145 0 2.085-1.41 3.585-3.45 3.96.27.225.495.66.495 1.335 0 .96-.015 1.74-.015 1.98 0 .315.225.69.825.57A8.996 8.996 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-sage-200/60 bg-tan-50/40 shadow-sm shadow-sage-900/5 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-tan-300/70 hover:bg-tan-50/70 hover:shadow-xl hover:shadow-sage-700/10">
      {project.video ? (
        <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden rounded-t-2xl bg-sage-900/5">
          <video
            src={project.video}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            aria-label={`${project.title} preview`}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-sage-900/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        </div>
      ) : (
        <div
          className="h-1 w-full shrink-0 bg-gradient-to-r from-sage-400 via-tan-300 to-sage-500 opacity-60 transition-opacity duration-300 group-hover:opacity-100"
          aria-hidden="true"
        />
      )}

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="text-xl font-semibold tracking-tight text-sage-900">
          {project.title}
        </h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-sage-700/85 sm:text-base">
          {project.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.technologies.map((tech, techIndex) => (
            <span
              key={tech}
              className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${badgeAccents[techIndex % badgeAccents.length]}`}
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-auto pt-6">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-full border border-sage-300/80 bg-white/60 px-5 text-sm font-medium text-sage-800 transition-all duration-200 hover:-translate-y-0.5 hover:border-sage-400 hover:bg-white hover:shadow-md sm:w-auto"
          >
            <GitHubIcon />
            GitHub
          </a>
        </div>
      </div>
    </article>
  );
}

export default function FeaturedProjects() {
  return (
    <section
      id="projects"
      className="relative overflow-hidden border-t border-sage-200/80 px-4 py-24 sm:px-6 sm:py-28 lg:px-8 lg:py-32"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(156,175,136,0.12),transparent)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-0 bottom-0 h-96 w-96 translate-x-1/4 rounded-full bg-tan-200/25 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-1/2 left-0 h-72 w-72 -translate-x-1/3 rounded-full bg-sage-200/20 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl">
        <FadeIn>
          <p className="mb-3 text-sm font-medium tracking-[0.2em] text-sage-600 uppercase">
            My work
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-sage-900 sm:text-4xl">
            Featured Projects
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-sage-700/85">
            Here are some of the projects I&apos;ve built to improve my skills
            and solve real-world problems.
          </p>
        </FadeIn>

        <div className="mt-14 grid grid-cols-1 items-stretch gap-8 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, index) => (
            <FadeIn key={project.title} delay={80 + index * 60} className="h-full">
              <ProjectCard project={project} />
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={500} className="mt-14 text-center">
          <Link
            href="https://github.com/mekdesj"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center justify-center rounded-full border border-tan-300 bg-tan-50/80 px-8 text-sm font-medium text-sage-800 backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-tan-400 hover:bg-tan-100"
          >
            View All Projects
          </Link>
        </FadeIn>
      </div>
    </section>
  );
}
