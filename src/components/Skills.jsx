import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Card from "./Card";
import FuzzyText from "./FuzzyText";
import html from "../assets/icons/html.svg";
import css from "../assets/icons/css.svg";
import javascript from "../assets/icons/javascript.svg";
import react from "../assets/icons/react.svg";
import tailwind from "../assets/icons/tailwind.svg";
import nodejs from "../assets/icons/nodejs.svg";
import mongodb from "../assets/icons/mongodb.svg";
import git from "../assets/icons/git.svg";
import github from "../assets/icons/github.svg";
import canva from "../assets/icons/canva.svg";

gsap.registerPlugin(ScrollTrigger);

const techStack = [
  { name: "HTML", icon: html },
  { name: "CSS", icon: css },
  { name: "JavaScript", icon: javascript },
  { name: "React", icon: react },
  { name: "Tailwind CSS", icon: tailwind },
  { name: "Node.js", icon: nodejs },
  { name: "MongoDB", icon: mongodb },
  { name: "Git", icon: git },
  { name: "GitHub", icon: github },
  { name: "Canva", icon: canva },
];

// Tech Stack and Skills, combined into one section.
const Skills = () => {
  const sectionRef = useRef(null);
  const spinnerRef = useRef(null);

  useEffect(() => {
    // Everything is scoped to this section, so it cannot touch project cards.
    const context = gsap.context(() => {
      const isMobile = window.innerWidth < 768;

      gsap.set(".fuzzyText", { opacity: 0, scale: 0.8 });
      gsap.set(".content", { yPercent: 100 });
      gsap.set(".skill-card", {
        opacity: 0,
        y: isMobile ? 20 : 40,
        rotation: isMobile ? -6 : -15,
        scale: 0.9,
      });

      gsap
        .timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: isMobile ? "top 75%" : "top top",
            end: isMobile ? "top top" : "+=150%",
            scrub: 1,
            pin: !isMobile,
            // Measure this pin before the Projects pin further down the page.
            refreshPriority: 1,
          },
        })
        .to("#top", { yPercent: -100, ease: "power2.inOut" }, 0)
        .to("#bottom", { yPercent: 100, ease: "power2.inOut" }, 0)
        .to(".content", { yPercent: 0, ease: "power2.out" }, 0.2)
        .to(".fuzzyText", { opacity: 1, scale: 1, ease: "back.out(2.5)", duration: 0.8 }, 0.3)
        .to(
          ".skill-card",
          {
            opacity: 1,
            y: 0,
            rotation: 0,
            scale: 1,
            stagger: { amount: isMobile ? 0.6 : 1.5, from: "center" },
            ease: "power4.out",
            duration: 0.8,
          },
          0.7
        );

      // The star spins as the page scrolls.
      gsap.to(spinnerRef.current, {
        rotation: 720,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "+=300%",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => context.revert();
  }, []);

  return (
    <div ref={sectionRef} id="main" className="relative w-full h-screen min-h-[640px] overflow-hidden">
      <img
        ref={spinnerRef}
        src="/spinner.webp"
        srcSet="/spinner-240.webp 240w, /spinner.webp 384w"
        sizes="(min-width: 768px) 288px, 96px"
        alt=""
        loading="lazy"
        className="absolute -top-24 -left-20 w-48 md:w-72 opacity-30 md:opacity-60"
      />
      <div
        id="top"
        className="absolute top-0 w-full h-1/2 opacity-80 bg-[#050505] flex items-end justify-center overflow-hidden z-[9] pointer-events-none">
        <h2 className="starwars text-[#ffe81f] text-6xl md:text-[10rem] leading-none relative translate-y-1/2">
          skills
        </h2>
      </div>

      <div className="content relative z-[1] h-full flex flex-col gap-5 md:gap-8 items-center justify-center text-white px-4">
        <div className="fuzzyText max-w-full [&>canvas]:max-w-full">
          <FuzzyText
            fontFamily="'Star Jedi'"
            fontWeight={400}
            fontSize="clamp(2rem, 5vw, 4rem)"
            color="#ffe81f"
            baseIntensity={0.14}
            hoverIntensity={0.4}>
            my tech stack
          </FuzzyText>
        </div>
        <p className="text-center max-w-2xl text-sm md:text-lg text-gray-300">
          Tools and technologies I use to build fast, clean, and scalable web
          experiences.
        </p>
        <div className="flex flex-wrap justify-center gap-3 md:gap-8 w-full max-w-4xl">
          {techStack.map((tech, index) => (
            <div key={tech.name} className="skill-card">
              <div className="float-card" style={{ animationDelay: `${index * 0.2}s` }}>
                <Card name={tech.name} icon={tech.icon} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div
        id="bottom"
        className="absolute bottom-0 opacity-85 bg-[#050505] w-full h-1/2 flex items-start justify-center overflow-hidden z-[9] pointer-events-none">
        <h2 className="starwars text-[#ffe81f] text-6xl md:text-[10rem] leading-none relative -translate-y-1/2">
          skills
        </h2>
      </div>
    </div>
  );
};

export default Skills;
