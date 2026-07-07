import Link from "next/link";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
] as const;

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/mekdesj",
    external: true,
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-1.005-.54-1.98-.375-2.445-.255-.96.375-1.875 1.23-1.875 2.475 0 .81.285 1.485.735 1.905-.24.015-.465-.015-.72-.06-2.04-.375-3.45-1.875-3.45-3.96 0-.87.315-1.59.825-2.145-.075-.195-.36-.99.075-2.055 0 0 .675-.21 2.205.81.645-.18 1.335-.27 2.025-.27.69 0 1.38.09 2.025.27 1.53-1.035 2.205-.81 2.205-.81.435 1.065.15 1.86.075 2.055.51.555.825 1.275.825 2.145 0 2.085-1.41 3.585-3.45 3.96.27.225.495.66.495 1.335 0 .96-.015 1.74-.015 1.98 0 .315.225.69.825.57A8.996 8.996 0 0024 12c0-6.63-5.37-12-12-12z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/mekdes-merga-634489335",
    external: true,
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 114.126 0 2.063 2.063 0 01-2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: "Email",
    href: "mailto:mekdesmerga19@gmail.com",
    external: false,
    icon: (
      <svg
        className="h-5 w-5"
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
    ),
  },
] as const;

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-sage-800/40 bg-sage-900 text-tan-100">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="flex flex-col items-center gap-10 text-center md:flex-row md:items-start md:justify-between md:gap-8 md:text-left">
          {/* Brand */}
          <div className="md:max-w-xs">
            <Link
              href="#home"
              className="text-lg font-semibold tracking-tight text-tan-50 transition-opacity duration-200 hover:opacity-80"
            >
              Mekdes Merga
            </Link>
            <p className="mt-2 text-sm text-sage-300">
              Full-Stack &amp; Mobile Developer
            </p>
          </div>

          {/* Navigation */}
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 md:justify-center">
              {navLinks.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm font-medium text-sage-300 transition-colors duration-200 hover:text-tan-200"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social */}
          <div className="flex items-center justify-center gap-3 md:justify-end">
            {socialLinks.map(({ label, href, external, icon }) => (
              <a
                key={label}
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-sage-700/80 bg-sage-800/60 text-sage-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-tan-400/50 hover:bg-sage-800 hover:text-tan-200 hover:shadow-md hover:shadow-black/20"
              >
                {icon}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-12 border-t border-sage-800/60 pt-8 text-center">
          <p className="text-sm text-sage-400">
            &copy; 2026 Mekdes Merga. All rights reserved.
          </p>
          <p className="mt-3 text-sm text-sage-500">
            Built with ❤️ using Next.js, React, Tailwind CSS, and TypeScript.
          </p>
        </div>
      </div>
    </footer>
  );
}
