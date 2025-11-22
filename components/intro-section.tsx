"use client";

import Image from "next/image";
import { useEffect } from "react";
import AOS from "aos";

export default function IntroSection() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  return (
    <section className="relative py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Main intro text */}
        <div className="mb-16 text-center" data-aos="fade-up">
          <h2 className="mb-8 bg-linear-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-5xl font-bold text-transparent">
            About Mankind Research Labs Sandton
          </h2>
          
          <div className="space-y-6 font-[family-name:var(--font-gt-pressura)] text-lg leading-relaxed text-gray-300">
            <p>
              Mankind Research Labs Sandton is a private artificial intelligence research lab and organisation 
              headquartered in Sandton, South Africa. The organisation is built on a foundation of long-term 
              scientific exploration, focusing exclusively on the development of advanced artificial intelligence 
              architectures, new computational paradigms, and the next evolution of intelligent systems.
            </p>
            
            <p>
              Mankind Research Labs Sandton pursues research that is unconstrained by short product cycles or 
              commercial pressure. Its work is driven by a belief that major breakthroughs arise only from deep 
              investigation, original theoretical thinking, and relentless experimentation across multiple layers 
              of computation, mathematics, and machine intelligence.
            </p>
            
            <p>
              The organisation maintains a research culture defined by precision, independence, and intellectual rigor. 
              Researchers operate with complete freedom to explore frontier ideas in high-performance computing, 
              large-scale model design, intelligent algorithms, and novel frameworks that challenge the limitations 
              of conventional technology. The goal is not to follow global trends, but to redefine the foundations 
              upon which future artificial intelligence systems will be built.
            </p>
            
            <p>
              Mankind Research Labs Sandton is committed to building technologies that shift entire paradigms, 
              elevate scientific understanding, and open pathways for new generations of researchers, engineers, 
              and visionaries across the African continent and the world.
            </p>
          </div>
        </div>

        {/* GIF showcases with text - Left aligned */}
        <div className="space-y-16">
          <div className="flex flex-col md:flex-row items-center gap-8" data-aos="fade-right">
            <div className="md:w-1/3">
              <Image
                src="/images/gifs/Synthesizingbbccxx.gif"
                alt="Advanced Modeling"
                width={400}
                height={400}
                className="rounded-2xl shadow-2xl"
                unoptimized
              />
            </div>
            <div className="md:w-2/3">
              <h3 className="mb-4 text-3xl font-bold text-cyan-400">
                Advanced Modeling & Deep Learning
              </h3>
              <p className="font-[family-name:var(--font-gt-pressura)] text-lg leading-relaxed text-gray-300">
                Our lab specializes in developing cutting-edge neural architectures, transformer models, 
                and deep learning systems that push the boundaries of what's possible in artificial intelligence. 
                We focus on creating models that not only perform exceptionally but also offer interpretability 
                and efficiency.
              </p>
            </div>
          </div>

          {/* Right aligned */}
          <div className="flex flex-col md:flex-row-reverse items-center gap-8" data-aos="fade-left">
            <div className="md:w-1/3">
              <Image
                src="/images/gifs/Synthetic_Chrome_Representing_Synthetic_Data_Generation_DIVISION.gif"
                alt="Synthetic Data Generation"
                width={400}
                height={400}
                className="rounded-2xl shadow-2xl"
                unoptimized
              />
            </div>
            <div className="md:w-2/3">
              <h3 className="mb-4 text-3xl font-bold text-purple-400">
                Synthetic Data Generation
              </h3>
              <p className="font-[family-name:var(--font-gt-pressura)] text-lg leading-relaxed text-gray-300">
                We pioneer synthetic data generation techniques that enable training robust AI models while 
                maintaining privacy and overcoming data scarcity challenges. Our synthetic data division creates 
                high-fidelity datasets that mirror real-world complexity.
              </p>
            </div>
          </div>

          {/* Left aligned */}
          <div className="flex flex-col md:flex-row items-center gap-8" data-aos="fade-right">
            <div className="md:w-1/3">
              <Image
                src="/images/gifs/superassembly_gitcloning.gif"
                alt="Large Language Models"
                width={400}
                height={400}
                className="rounded-2xl shadow-2xl"
                unoptimized
              />
            </div>
            <div className="md:w-2/3">
              <h3 className="mb-4 text-3xl font-bold text-pink-400">
                Large Language Models & NLP
              </h3>
              <p className="font-[family-name:var(--font-gt-pressura)] text-lg leading-relaxed text-gray-300">
                Our research in natural language processing and large language models focuses on building 
                multilingual systems, contextual understanding, and advanced reasoning capabilities. We develop 
                LLMs that understand nuance, context, and complex linguistic structures across multiple African 
                and global languages.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
