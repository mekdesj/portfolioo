import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      {/* Background layers */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_20%_20%,rgba(156,175,136,0.25),transparent)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_85%_60%,rgba(196,167,125,0.2),transparent)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-1/2 right-1/4 h-[520px] w-[520px] -translate-y-1/2 rounded-full bg-sage-200/30 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,transparent,rgba(250,247,242,0.7))]"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-12 xl:gap-16">
        {/* Profile image — prominent, centered in its column */}
        <div className="order-1 flex justify-center lg:order-2">
          <div className="group relative">
            <div
              className="absolute -inset-6 rounded-full bg-gradient-to-br from-sage-300/50 via-tan-200/40 to-sage-400/40 opacity-90 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
              aria-hidden="true"
            />
            <div className="relative rounded-full bg-gradient-to-br from-sage-200 to-tan-200 p-1.5 shadow-xl shadow-sage-600/10 ring-1 ring-sage-300/60 ring-offset-4 ring-offset-tan-50 transition-all duration-500 group-hover:scale-[1.02] group-hover:shadow-2xl group-hover:shadow-tan-400/25">
              <div className="relative h-72 w-72 overflow-hidden rounded-full sm:h-80 sm:w-80 lg:h-[22rem] lg:w-[22rem] xl:h-96 xl:w-96">
                <Image
                  src="/me.jpg"
                  alt="Mekdes Merga"
                  fill
                  priority
                  sizes="(max-width: 640px) 288px, (max-width: 1024px) 320px, 384px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Text content */}
        <div className="order-2 text-center lg:order-1 lg:text-left">
          <p className="mb-4 text-sm font-medium tracking-[0.2em] text-sage-600 uppercase">
            Full-Stack &amp; Mobile Developer
          </p>

          <h1 className="text-4xl font-semibold tracking-tight text-sage-900 sm:text-5xl lg:text-6xl">
            Mekdes Merga
          </h1>

          <p className="mx-auto mt-6 max-w-lg text-lg leading-relaxed text-sage-700/80 sm:text-xl lg:mx-0">
            I build scalable web apps, mobile apps, and backend systems.
          </p>

          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row lg:justify-start">
            <Link
              href="#projects"
              className="inline-flex h-12 min-w-[160px] items-center justify-center rounded-full bg-sage-700 px-7 text-sm font-medium text-tan-50 shadow-lg shadow-sage-700/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-sage-800 hover:shadow-xl"
            >
              View Projects
            </Link>
            <Link
              href="#contact"
              className="inline-flex h-12 min-w-[160px] items-center justify-center rounded-full border border-tan-300 bg-tan-50/80 px-7 text-sm font-medium text-sage-800 backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-tan-400 hover:bg-tan-100"
            >
              Contact Me
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
