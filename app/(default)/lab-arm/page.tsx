export const metadata = {
  title: "Lab and Corporate Innovation Arm - Mankind Research Labs",
  description: "Applied AI system design, product development, and strategic corporate partnerships.",
};

import PageIllustration from "@/components/page-illustration";
import Image from "next/image";
import Link from "next/link";

export default function LabArm() {
  return (
    <>
      <PageIllustration />
      <section className="relative">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="py-12 md:py-20">
            {/* Hero */}
            <div className="pb-12 text-center md:pb-20">
              <div className="inline-block mb-6" data-aos="fade-up">
                <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 mx-auto">
                  <Image
                    src="/images/branding/LOGO_NOLETTERS.png"
                    alt="Lab Arm"
                    width={40}
                    height={40}
                    className="opacity-90"
                  />
                </div>
              </div>
              <h1
                className="animate-[gradient_6s_linear_infinite] bg-[linear-gradient(to_right,var(--color-cyan-400),var(--color-blue-400),var(--color-cyan-400))] bg-[length:200%_auto] bg-clip-text pb-5 font-[family-name:var(--font-gt-maru)] text-4xl font-light tracking-tight text-transparent md:text-6xl"
                data-aos="fade-up"
              >
                Lab and Corporate Innovation Arm
              </h1>
              <div className="mx-auto max-w-3xl">
                <p
                  className="text-xl text-cyan-200/80 font-[family-name:var(--font-gt-pressura)] font-light"
                  data-aos="fade-up"
                  data-aos-delay={200}
                >
                  Applied technologies and profit-driven innovation. Translating research into market-ready systems with precision and commercial impact.
                </p>
              </div>
            </div>

            {/* Focus Areas */}
            <div className="pb-12 md:pb-20">
              <div className="text-center pb-12">
                <h2 className="font-[family-name:var(--font-gt-maru)] text-3xl font-light text-gray-200 md:text-4xl" data-aos="fade-up">
                  Focus Areas
                </h2>
              </div>

              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {[
                  {
                    title: "Applied AI System Design",
                    description: "End-to-end artificial intelligence system architecture, deployment strategies, and production-grade implementation for enterprise environments."
                  },
                  {
                    title: "Product Development Pipelines",
                    description: "Intelligent solution engineering with rapid prototyping, iterative refinement, and market-focused delivery frameworks."
                  },
                  {
                    title: "Strategic Corporate Partnerships",
                    description: "Industry collaboration for commercial impact, co-development initiatives, and investor-aligned technology programs."
                  },
                  {
                    title: "Innovation Incubation",
                    description: "Technology venture scaling, startup methodology application, and commercialization pathway development for intelligent systems."
                  },
                  {
                    title: "Applied Language Technologies",
                    description: "Automatic speech recognition systems, natural language processing deployment, and multilingual AI implementation for production use."
                  },
                  {
                    title: "Enterprise AI Integration",
                    description: "Advisory services for corporate AI adoption, strategic technology consulting, and intelligent system deployment across business operations."
                  }
                ].map((area, index) => (
                  <div
                    key={index}
                    className="group relative rounded-2xl bg-gradient-to-br from-gray-800/40 to-gray-900/40 p-6 border border-cyan-500/10 hover:border-cyan-500/30 transition-all duration-300"
                    data-aos="fade-up"
                    data-aos-delay={index * 100}
                  >
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20">
                      <Image
                        src="/images/branding/TINY.png"
                        alt=""
                        width={20}
                        height={20}
                        className="opacity-80"
                      />
                    </div>
                    <h3 className="mb-3 font-[family-name:var(--font-gt-maru)] text-lg font-light text-gray-200">
                      {area.title}
                    </h3>
                    <p className="text-sm text-gray-400 font-[family-name:var(--font-gt-pressura)] font-light leading-relaxed">
                      {area.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Corporate Partnerships Section */}
            <div className="pb-12 md:pb-20" data-aos="fade-up">
              <div className="relative rounded-3xl bg-gradient-to-br from-cyan-500/5 to-blue-500/5 p-1 border border-cyan-500/20">
                <div className="rounded-[calc(1.5rem-1px)] bg-gray-900 p-8 md:p-12">
                  <h2 className="mb-6 font-[family-name:var(--font-gt-maru)] text-3xl font-light text-gray-200">
                    Corporate Partnerships
                  </h2>
                  <p className="mb-6 text-lg text-gray-300 font-[family-name:var(--font-gt-pressura)] font-light leading-relaxed">
                    The Lab and Corporate Innovation Arm engages with industry and corporate partners to co-develop technologies for commercial impact. All collaboration is profit-aligned and strategic.
                  </p>
                  <ul className="space-y-4">
                    {[
                      "Develop market-ready, revenue-generating technologies with measurable business outcomes",
                      "Accelerate adoption of advanced AI solutions in industrial and enterprise environments",
                      "Support strategic investment initiatives and corporate innovation projects with clear ROI",
                      "Enable joint innovation with explicit commercial objectives and accountability frameworks"
                    ].map((item, index) => (
                      <li key={index} className="flex items-start">
                        <Image
                          src="/images/branding/TINY.png"
                          alt=""
                          width={18}
                          height={18}
                          className="mr-3 mt-1 opacity-70"
                        />
                        <span className="text-gray-300 font-[family-name:var(--font-gt-pressura)] font-light">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Operational Philosophy */}
            <div className="pb-12 md:pb-20" data-aos="fade-up">
              <div className="relative rounded-3xl bg-gradient-to-br from-gray-800/40 to-gray-900/40 p-1 border border-gray-700/50">
                <div className="rounded-[calc(1.5rem-1px)] bg-gray-900 p-8 md:p-12">
                  <h2 className="mb-6 font-[family-name:var(--font-gt-maru)] text-3xl font-light text-gray-200">
                    Operational Philosophy
                  </h2>
                  <div className="grid gap-6 md:grid-cols-3">
                    {[
                      {
                        title: "Independence",
                        description: "The Lab arm operates independently of the collaborative research arm with autonomous decision-making and execution authority."
                      },
                      {
                        title: "Outcome Focus",
                        description: "Measurable results drive all initiatives. Applied research with concrete deliverables and quantifiable commercial impact."
                      },
                      {
                        title: "Corporate Rigor",
                        description: "Structured project management, investment oversight, and technology deployment following enterprise standards and accountability."
                      }
                    ].map((item, index) => (
                      <div key={index}>
                        <h3 className="mb-2 font-[family-name:var(--font-gt-maru)] text-lg font-light text-cyan-300">
                          {item.title}
                        </h3>
                        <p className="text-sm text-gray-400 font-[family-name:var(--font-gt-pressura)] font-light leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Technologies We Build */}
            <div className="pb-12 md:pb-20">
              <div className="text-center pb-12">
                <h2 className="font-[family-name:var(--font-gt-maru)] text-3xl font-light text-gray-200 md:text-4xl" data-aos="fade-up">
                  Technologies We Build
                </h2>
              </div>

              <div className="grid gap-8 md:grid-cols-2">
                <div className="relative rounded-3xl bg-gradient-to-br from-cyan-500/5 to-blue-500/5 p-1 border border-cyan-500/20" data-aos="fade-right">
                  <div className="rounded-[calc(1.5rem-1px)] bg-gray-900 p-6">
                    <Image
                      src="/images/gifs/Synthesizingbbccxx.gif"
                      alt="Advanced Modeling"
                      width={500}
                      height={500}
                      className="rounded-xl mb-4"
                      unoptimized
                    />
                    <h3 className="mb-3 font-[family-name:var(--font-gt-maru)] text-xl font-light text-cyan-300">
                      Advanced Modeling & AI Systems
                    </h3>
                    <p className="text-gray-400 font-[family-name:var(--font-gt-pressura)] font-light leading-relaxed">
                      Deep learning architectures, neural network design, and production-grade AI systems for enterprise deployment.
                    </p>
                  </div>
                </div>

                <div className="relative rounded-3xl bg-gradient-to-br from-purple-500/5 to-pink-500/5 p-1 border border-purple-500/20" data-aos="fade-left">
                  <div className="rounded-[calc(1.5rem-1px)] bg-gray-900 p-6">
                    <Image
                      src="/images/gifs/Synthetic_Chrome_Representing_Synthetic_Data_Generation_DIVISION.gif"
                      alt="Synthetic Data"
                      width={500}
                      height={500}
                      className="rounded-xl mb-4"
                      unoptimized
                    />
                    <h3 className="mb-3 font-[family-name:var(--font-gt-maru)] text-xl font-light text-purple-300">
                      Synthetic Data Generation
                    </h3>
                    <p className="text-gray-400 font-[family-name:var(--font-gt-pressura)] font-light leading-relaxed">
                      High-fidelity synthetic datasets, privacy-preserving data generation, and training data augmentation systems.
                    </p>
                  </div>
                </div>

                <div className="relative rounded-3xl bg-gradient-to-br from-blue-500/5 to-cyan-500/5 p-1 border border-blue-500/20" data-aos="fade-right">
                  <div className="rounded-[calc(1.5rem-1px)] bg-gray-900 p-6">
                    <Image
                      src="/images/gifs/superassembly_gitcloning.gif"
                      alt="System Assembly"
                      width={500}
                      height={500}
                      className="rounded-xl mb-4"
                      unoptimized
                    />
                    <h3 className="mb-3 font-[family-name:var(--font-gt-maru)] text-xl font-light text-blue-300">
                      Intelligent System Assembly
                    </h3>
                    <p className="text-gray-400 font-[family-name:var(--font-gt-pressura)] font-light leading-relaxed">
                      End-to-end system integration, automated deployment pipelines, and scalable infrastructure for AI applications.
                    </p>
                  </div>
                </div>

                <div className="relative rounded-3xl bg-gradient-to-br from-pink-500/5 to-purple-500/5 p-1 border border-pink-500/20" data-aos="fade-left">
                  <div className="rounded-[calc(1.5rem-1px)] bg-gray-900 p-6 flex flex-col items-center justify-center">
                    <Image
                      src="/images/gifs/POTAIN_SYBOLIZES THAT WE LOVE TO BUILD.png"
                      alt="We Build"
                      width={400}
                      height={400}
                      className="mb-4 opacity-90"
                      unoptimized
                    />
                    <h3 className="mb-3 font-[family-name:var(--font-gt-maru)] text-2xl font-light text-pink-300 text-center">
                      We Build
                    </h3>
                    <p className="text-gray-400 font-[family-name:var(--font-gt-pressura)] font-light leading-relaxed text-center">
                      From concept to deployment, we construct intelligent systems that transform industries and create measurable value.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact CTA */}
            <div className="text-center" data-aos="fade-up">
              <div className="inline-block rounded-2xl bg-gradient-to-br from-gray-800/50 to-gray-900/50 px-8 py-6 border border-gray-700/50">
                <p className="text-sm text-gray-400 font-[family-name:var(--font-gt-pressura)] font-light mb-4">
                  For corporate and innovation enquiries
                </p>
                <p className="text-lg text-cyan-300 font-[family-name:var(--font-gt-maru)] font-light mb-4">
                  lab@mankindresearch.org
                </p>
                <p className="text-sm text-gray-500 font-[family-name:var(--font-gt-pressura)] font-light">
                  Sandton, South Africa
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
