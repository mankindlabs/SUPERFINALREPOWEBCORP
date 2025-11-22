import Link from "next/link";

export default function HeroMankind() {
  return (
    <section className="relative">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Hero content */}
        <div className="py-12 md:py-20">
          {/* Section header */}
          <div className="pb-12 text-center md:pb-16">
            <h1
              className="animate-[gradient_6s_linear_infinite] bg-[linear-gradient(to_right,var(--color-cyan-400),var(--color-purple-400),var(--color-pink-400),var(--color-cyan-400))] bg-[length:200%_auto] bg-clip-text pb-5 font-[family-name:var(--font-gt-maru)] text-5xl font-light tracking-tight text-transparent md:text-7xl"
              data-aos="fade-up"
            >
              Mankind Research Labs Sandton
            </h1>
            <div className="mx-auto max-w-3xl">
              <p
                className="mb-8 text-xl text-cyan-200/80 font-[family-name:var(--font-gt-pressura)] font-light"
                data-aos="fade-up"
                data-aos-delay={200}
              >
                Redefining Intelligence. Advancing Research. Translating Innovation.
              </p>
              <div className="mx-auto max-w-xs sm:flex sm:max-w-none sm:justify-center gap-4">
                <div data-aos="fade-up" data-aos-delay={400}>
                  <Link
                    className="btn group mb-4 w-full bg-linear-to-t from-cyan-600 to-cyan-500 bg-[length:100%_100%] bg-[bottom] text-white shadow-[inset_0px_1px_0px_0px_--theme(--color-white/.16)] hover:bg-[length:100%_150%] sm:mb-0 sm:w-auto transition-all duration-300 hover:shadow-[0_0_30px_rgba(6,182,212,0.6)] relative before:absolute before:inset-0 before:rounded-[inherit] before:border before:border-transparent before:[background:linear-gradient(to_right,var(--color-cyan-400),var(--color-purple-400),var(--color-cyan-400))_border-box] before:[mask-composite:exclude_!important] before:[mask:linear-gradient(white_0_0)_padding-box,_linear-gradient(white_0_0)] before:opacity-0 hover:before:opacity-100 before:transition-opacity"
                    href="/research-arm"
                  >
                    <span className="relative inline-flex items-center font-[family-name:var(--font-gt-pressura)]">
                      Explore Research
                      <span className="ml-1 tracking-normal text-white/70 transition-transform group-hover:translate-x-0.5">
                        →
                      </span>
                    </span>
                  </Link>
                </div>
                <div data-aos="fade-up" data-aos-delay={600}>
                  <Link
                    className="btn relative w-full bg-linear-to-b from-gray-800 to-gray-800/60 bg-[length:100%_100%] bg-[bottom] text-gray-300 before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:border before:border-transparent before:[background:linear-gradient(to_right,var(--color-gray-700),var(--color-gray-600),var(--color-gray-700))_border-box] before:[mask-composite:exclude_!important] before:[mask:linear-gradient(white_0_0)_padding-box,_linear-gradient(white_0_0)] hover:bg-[length:100%_150%] sm:w-auto hover:text-cyan-300 transition-all duration-300"
                    href="/lab-arm"
                  >
                    <span className="relative inline-flex items-center font-[family-name:var(--font-gt-pressura)]">
                      Explore Innovation
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Hero image */}
          <div
            className="relative mx-auto max-w-4xl"
            data-aos="fade-up"
            data-aos-delay={800}
          >
            <div className="relative rounded-2xl bg-gradient-to-br from-gray-800/50 to-gray-900/50 p-1 before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:border before:border-transparent before:[background:linear-gradient(135deg,var(--color-cyan-500),var(--color-purple-500),var(--color-pink-500))_border-box] before:[mask-composite:exclude_!important] before:[mask:linear-gradient(white_0_0)_padding-box,_linear-gradient(white_0_0)] after:absolute after:inset-0 after:rounded-[inherit] after:bg-gradient-to-br after:from-cyan-500/10 after:to-purple-500/10 after:-z-10">
              <img
                src="/images/hq/OUR_HQ_WITH_LOGO_OUTSIDE.webp"
                alt="Mankind Research Labs Headquarters"
                className="w-full rounded-xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
