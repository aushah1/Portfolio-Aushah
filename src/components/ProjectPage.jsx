import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import TextReveal from "./TextReveal";

const linkArrow =
  "inline-block transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1";
const smallCaps = "block text-[0.85rem] tracking-[0.16em] uppercase text-[#f4f2ee]/70";

// Backgrounds are see-through, so the stars behind the site show here too.
const ProjectPage = ({ project, number, nextProject, onNext, onBack }) => {
  const containerRef = useRef(null);
  const imageRef = useRef(null);

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      gsap.to(imageRef.current, {
        clipPath: "inset(0 0 0% 0)",
        scale: 1,
        duration: 1.6,
        ease: "expo.out",
        delay: 0.7,
      });
      gsap.from(".back-btn", { y: -12, opacity: 0, duration: 0.8, ease: "power2.out", delay: 0.4 });
    }, containerRef);
    return () => context.revert();
  }, []);

  return (
    <main ref={containerRef} className="text-[#f4f2ee]">
      <section className="relative min-h-screen w-full overflow-x-hidden">
        <button
          type="button"
          onClick={onBack}
          className="back-btn fixed top-4 left-4 md:top-8 md:left-12 z-50 group flex items-center gap-2 text-[0.75rem] md:text-[0.85rem] tracking-[0.14em] uppercase bg-[#050505]/70 backdrop-blur-sm px-3 md:px-4 py-2 rounded-full hover:bg-[#050505] transition-colors duration-300 cursor-pointer">
          <span className="inline-block transition-transform duration-300 group-hover:-translate-x-1">
            ←
          </span>
          Back to Work
        </button>

        <div className="min-h-screen w-full flex flex-col md:flex-row gap-8 md:gap-0 pt-20 md:pt-28 pb-12 md:pb-16 px-5 sm:px-8 md:px-12">
          <div className="w-full md:w-[10%]">
            <TextReveal>
              <h3 className="text-[1.5rem] md:text-[2rem] text-[#f4f2ee]/60">{number}</h3>
            </TextReveal>
          </div>

          <div className="h-[40vh] min-h-[220px] max-h-[440px] md:h-auto md:min-h-0 md:max-h-none w-full md:w-[30%] md:relative">
            <div className="overflow-hidden h-full w-full rounded-sm md:absolute md:inset-0 md:h-[90%]">
              <img
                ref={imageRef}
                style={{ clipPath: "inset(0 0 100% 0)" }}
                className="h-full w-full scale-[1.7] object-cover [filter:grayscale(0.15)]"
                src={project.image}
                alt={project.name}
              />
            </div>
          </div>

          <div className="w-full md:w-[60%] md:pl-16 lg:pl-32 flex flex-col justify-end">
            <TextReveal splitBy="chars" delay={0.8} ease="power4.out">
              <h1 className="text-[clamp(2.75rem,8vw,5rem)] leading-[1.05] font-medium tracking-[-0.03em] break-words">
                {project.name}
              </h1>
            </TextReveal>

            <div className="flex flex-wrap gap-x-8 gap-y-2 mt-6">
              {[...project.tags, project.year].filter(Boolean).map((tag) => (
                <TextReveal key={tag} splitBy="words" delay={0.85}>
                  <span className={smallCaps}>{tag}</span>
                </TextReveal>
              ))}
            </div>

            <div className="mt-6 md:mt-8 w-full lg:w-[75%] text-balance">
              <TextReveal delay={0.85}>
                <p className="text-[1.1rem] sm:text-[1.25rem] md:text-[1.5rem] leading-[1.35] text-[#f4f2ee]/85">
                  {project.longDescription}
                </p>
              </TextReveal>
            </div>

            <div className="flex flex-wrap items-center gap-4 mt-8 md:mt-10">
              {project.demoLink && (
                <a
                  href={project.demoLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2 text-[0.8rem] tracking-[0.14em] uppercase text-[#050505] bg-[#f4f2ee] px-5 py-3 rounded-full hover:bg-[#f4f2ee]/85 transition-colors duration-300">
                  Live Site <span className={linkArrow}>↗</span>
                </a>
              )}
              <a
                href={project.githubLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2 text-[0.8rem] tracking-[0.14em] uppercase border border-[#f4f2ee]/40 px-5 py-3 rounded-full hover:border-[#f4f2ee] hover:bg-[#f4f2ee]/10 transition-colors duration-300">
                GitHub Repo <span className={linkArrow}>↗</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <button
        type="button"
        onClick={onNext}
        className="group relative min-h-[70vh] md:min-h-screen flex flex-col items-center justify-center w-full border-t border-white/10 px-5 text-center cursor-pointer overflow-hidden">
        <span className="text-[0.85rem] tracking-[0.2em] uppercase text-[#f4f2ee]/50 mb-4">
          Next Project
        </span>
        <span className="block text-[clamp(2.5rem,10vw,6rem)] leading-none font-medium tracking-[-0.03em] break-words transition-transform duration-500 ease-out group-hover:scale-[1.03]">
          {nextProject.name}
        </span>
        <span className="mt-6 text-[0.85rem] tracking-[0.14em] uppercase text-[#f4f2ee]/60 flex items-center gap-2 transition-all duration-300 group-hover:gap-4 group-hover:text-[#f4f2ee]">
          View Project <span>→</span>
        </span>
      </button>
    </main>
  );
};

export default ProjectPage;
