import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const Projects = () => {
  const stickySectionRef = useRef(null);
  const countContainerRef = useRef(null);
  const observerRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    let totalCards = 5;
    const stickyHeight = window.innerHeight * totalCards;
    const cards = Array.from(document.querySelectorAll(".project-card"));

    const scrollTrigger = ScrollTrigger.create({
      trigger: stickySectionRef.current,
      start: "top top",
      end: `+=${stickyHeight}px`,
      pin: true,
      pinSpacing: true,
      onUpdate: (self) => {
        positionCards(self.progress);
      },
    });

    positionCards(0);

    observerRef.current = new IntersectionObserver(handleIntersection, {
      root: null,
      rootMargin: "0% 0%",
      threshold: 0.5,
    });

    cards.forEach((card) => observerRef.current.observe(card));

    const resizeHandler = () => positionCards(0);
    window.addEventListener("resize", resizeHandler);

    return () => {
      scrollTrigger.kill();
      observerRef.current.disconnect();
      window.removeEventListener("resize", resizeHandler);
    };
  }, []);

  const getRadius = () => {
    if (window.innerWidth < 768) return window.innerWidth * 6.5;
    if (window.innerWidth < 1200) return window.innerWidth * 3.5;
    return window.innerWidth * 3.5;
  };

  const positionCards = (progress = 0) => {
    const totalCards = document.querySelectorAll(".project-card").length;
    const radius = getRadius();
    let arcAngle;
    if (window.innerWidth >= 1200) {
      arcAngle = Math.PI * 0.4;
    } else if (window.innerWidth < 768) {
      arcAngle = Math.PI * 0.35; // Tighter angle for mobile
    } else {
      arcAngle = Math.PI * 0.4;
    }
    const startAngle = Math.PI / 2 - arcAngle / 2;
    // Start with the first card nearly in view, so there is no empty scrolling.
    const adjustedProgress = progress - 0.4;

    document.querySelectorAll(".project-card").forEach((card, i) => {
      const normalizedProgress = (totalCards - 1 - i) / totalCards;
      const cardProgress = normalizedProgress + adjustedProgress;
      const angle = startAngle + arcAngle * cardProgress;
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius;
      const rotation = (angle - Math.PI / 2) * (180 / Math.PI);

      gsap.set(card, {
        x: x,
        y: -y + radius,
        rotation: -rotation,
        transformOrigin: "center center",
      });
    });
  };

  const handleIntersection = (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const currentCardIndex = Array.from(
          document.querySelectorAll(".project-card"),
        ).indexOf(entry.target);
        const targetY =
          -(currentCardIndex + 1) * (window.innerWidth < 768 ? 90 : 150);

        gsap.to(document.querySelector(".count-container"), {
          y: targetY,
          duration: 0.3,
          ease: "power1.out",
          overwrite: true,
        });
      }
    });
  };

  const projectsData = [
    {
      image: "project1.webp",
      name: "Capstone",
      description:
        "A browser based cloud development environment inspired by modern IDEs. It features an AI powered chat assistant, integrated terminal, file explorer, code editor, and live preview, allowing developers to write, execute, and manage projects seamlessly from a single workspace.",
      demoLink: "#",
      githubLink: "https://github.com/aushah1/capstone",
    },
    {
      image: "project2.webp",
      name: "AI Combat",
      description:
        "An interactive AI comparison platform where users submit a single prompt and two different AI models generate responses simultaneously. A third AI model then acts as an impartial judge, evaluating both responses for accuracy, reasoning, clarity, and relevance. It assigns detailed scores to each model, declares the winner, and helps users compare the strengths and weaknesses of different AI models in a fair and engaging way.",
      demoLink: "https://ai-combat-battle.onrender.com/",
      githubLink: "https://github.com/aushah1/Ai-battle-arena",
    },
    {
      image: "project3.webp",
      name: "Patreon",
      description:
        "A full stack creator support platform where fans can financially support their favorite creators through secure contributions. It includes user authentication, creator profiles, supporter management, and a clean dashboard for tracking donations and engagement.",
      demoLink: "#",
      githubLink: "https://github.com/aushah1/FundAura",
    },
    {
      image: "project4.webp",
      name: "Secukey",
      description:
        "A secure password manager built to safely store and organize login credentials in one place. It provides encrypted password storage, quick search functionality, an intuitive interface, and easy access to saved credentials while prioritizing user security and convenience.",
      demoLink: "https://secu-key.vercel.app",
      githubLink: "https://github.com/aushah1/SecuKey",
    },
    {
      image: "project5.webp",
      name: "Chess",
      description:
        "A real time multiplayer chess application that allows players to compete online with synchronized gameplay and smooth interactions. It features live move updates, game state synchronization, responsive design, and an engaging interface for a seamless multiplayer chess experience.",
      demoLink: "https://chess-gameplay.vercel.app",
      githubLink: "https://github.com/aushah1/Chess-game",
    },
  ];

  return (
    <section
      id="projects"
      className="steps relative w-full h-screen overflow-hidden"
      ref={stickySectionRef}>
      <div className="step-counter absolute flex flex-col my-8 mx-3 md:mx-8">
        <div className="counter-title relative w-[1200px] h-[90px] md:h-[150px] clip-path-polygon overflow-hidden">
          <h1 className="relative starwars text-[#ffe81f] text-[52px] md:text-[110px] leading-none will-change-transform">
            project
          </h1>
        </div>
        <div className="count relative top-0 w-[1200px] h-[90px] md:h-[150px] clip-path-polygon overflow-hidden">
          <div className="count-container relative" ref={countContainerRef}>
            <h1 className="empty h-[90px] md:h-[150px] flex items-center text-white uppercase font-black text-[90px] md:text-[150px] leading-none tracking-tighter opacity-50">
              00
            </h1>
            {[1, 2, 3, 4, 5].map((num) => (
              <h1
                key={num}
                className="h-[90px] md:h-[150px] flex items-center text-white uppercase font-black text-[90px] md:text-[150px] leading-none tracking-tighter">
                {num.toString().padStart(2, "0")}
              </h1>
            ))}
          </div>
        </div>
      </div>

      <div className="cards absolute lg:top-[10%] top-[30%] md:top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150vw] h-[600px] will-change-transform">
        {projectsData.map((project, i) => (
          <div
            key={i}
            className="project-card absolute w-[86vw] h-[440px] -ml-[43vw] sm:w-[600px] sm:h-[400px] sm:-ml-[300px] md:w-[650px] md:h-[480px] md:-ml-[325px] lg:w-[741px] lg:h-[550px] lg:-ml-[370px] top-[60%] left-1/2 flex flex-col justify-center items-center gap-4 will-change-transform">
            <div className="card-img outline outline-1 outline-white outline-offset-[10px] relative overflow-hidden rounded-lg group">
              <img
                src={project.image}
                srcSet={`${project.image.replace(".webp", "-640.webp")} 640w, ${project.image} 1280w`}
                sizes="(min-width: 1024px) 741px, (min-width: 768px) 650px, 86vw"
                alt={project.name}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover transition-all duration-500 ease-custom rounded-xl"
              />
              <div className="card-overlay hidden absolute inset-0 lg:flex items-center justify-center bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="button-container flex flex-col gap-2 items-center p-5 text-center">
                  <div className="flex gap-6 mt-3">
                    {project.demoLink && project.demoLink !== "#" ? (
                      <a
                        href={project.demoLink}
                        className="demo-btn px-6 py-4 rounded-full font-semibold text-white backdrop-blur-sm border-2 border-[#ffe81f]/50 transition-all duration-400 scale-90 opacity-0 group-hover:scale-100 group-hover:opacity-100 hover:scale-105 hover:shadow-gold">
                        View Site
                      </a>
                    ) : (
                      <span className="text-sm cursor-not-allowed px-6 py-4 rounded-full font-semibold text-white border-2 border-[#ffe81f]/50 bg-black/30 scale-90 opacity-0 group-hover:scale-100 group-hover:opacity-100">
                        No Live Demo
                      </span>
                    )}
                    <a
                      href={project.githubLink}
                      className="github-btn px-6 py-4 rounded-full font-semibold text-white backdrop-blur-sm border-2 border-[#ffe81f]/50 transition-all duration-400 scale-90 opacity-0 group-hover:scale-100 group-hover:opacity-100 hover:scale-105 hover:shadow-gold">
                      GitHub
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="details flex text-white flex-col gap-5 justify-center items-center">
              <h2 className="text-white text-xl font-bold">{project.name}</h2>
              <p className="text-sm text-gray-300 text-center line-clamp-5 md:line-clamp-none">
                {project.description}
              </p>
              <div className="button-container flex flex-col gap-2 items-center lg:hidden ">
                <div className="flex gap-6 mt-3">
                  {project.demoLink && project.demoLink !== "#" ? (
                    <a
                      href={project.demoLink}
                      target="_blank"
                      className="demo-btn px-6 py-3 md:px-10 md:py-4 rounded-full font-semibold text-white backdrop-blur-sm border-2 border-[#ffe81f]/50 transition-all duration-400 hover:scale-105 hover:shadow-gold">
                      View Site
                    </a>
                  ) : (
                    <span className="text-sm cursor-not-allowed  px-6 py-3 md:px-10 md:py-4 rounded-full font-semibold text-white border-2 border-[#ffe81f]/50 bg-black/30">
                      No Live Demo
                    </span>
                  )}
                  <a
                    href={project.githubLink}
                    className="github-btn px-6 py-3 md:px-10 md:py-4 rounded-full font-semibold text-white backdrop-blur-sm border-2 border-[#ffe81f]/50 transition-all duration-400 hover:scale-105 hover:shadow-gold">
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}
        <div className="card-empty"></div>
        <div className="card-empty"></div>
      </div>
    </section>
  );
};

export default Projects;
