import { lazy, startTransition, Suspense, useEffect, useState } from "react";
import "./App.css";
import About from "./components/About";
import { Nav } from "./components/Nav";
import Stars from "./components/Stars";
import Lenis from "@studio-freight/lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Decorative effects are loaded after the content has appeared.
const Particles = lazy(() => import("./components/Particles"));
const Cursor = lazy(() => import("./components/Cursor"));

// Sections below the first screen are built one at a time, so the browser
// never freezes while building the whole page at once.
const loaders = [
  () => import("./components/Skills"),
  () => import("./components/Projects"),
  () => import("./components/Contact"),
  () => import("./components/Footer"),
];
const [Skills, Projects, Contact, Footer] = loaders.map((load) => lazy(load));

// Phones get the CSS stars; computers with a mouse get the 3D ones.
const isDesktop = window.matchMedia(
  "(min-width: 768px) and (pointer: fine)"
).matches;

function App() {
  const [effects, setEffects] = useState(false);
  const [sections, setSections] = useState(0);
  // Phones build the lower sections on the first touch or scroll (or after
  // 8 seconds), which keeps the first load light.
  const [wanted, setWanted] = useState(
    () => isDesktop || window.location.hash !== ""
  );

  useEffect(() => {
    if (wanted) return;
    const events = ["pointerdown", "keydown", "scroll", "touchstart", "wheel"];
    const want = () => setWanted(true);
    const timer = setTimeout(want, 8000);
    events.forEach((e) => window.addEventListener(e, want, { passive: true }));
    return () => {
      clearTimeout(timer);
      events.forEach((e) => window.removeEventListener(e, want));
    };
  }, [wanted]);

  // A menu link may be tapped before its section exists: go there once built.
  useEffect(() => {
    if (sections < loaders.length) return;
    // Everything exists now, so measure the scroll animations again.
    ScrollTrigger.refresh();
    if (window.location.hash)
      document.querySelector(window.location.hash)?.scrollIntoView();
  }, [sections]);

  useEffect(() => {
    if (!wanted || sections >= loaders.length) return;
    let cancelled = false;
    let timer;
    loaders[sections]().then(() => {
      if (cancelled) return;
      timer = setTimeout(
        () => startTransition(() => setSections((n) => n + 1)),
        60
      );
    });
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [wanted, sections]);

  useEffect(() => {
    let timer;
    const start = () => (timer = setTimeout(() => setEffects(true), 300));
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      window.removeEventListener("load", start);
      clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    // Smooth scrolling is for mouse wheels. Touch screens scroll natively.
    if (!isDesktop) return;
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
    });
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    // The page grows as sections are added. Without this, smooth scrolling
    // keeps the old height and stops before the end.
    const observer = new ResizeObserver(() => lenis.resize());
    observer.observe(document.getElementById("root"));

    return () => {
      observer.disconnect();
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);
  const navItems = [
    {
      id: 1,
      name: "About",
      link: "#about",
      icon: "/about.gif",
    },
    {
      id: 2,
      name: "Skills",
      link: "#main",
      icon: "/skill.gif",
    },
    {
      id: 3,
      name: "Projects",
      link: "#projects",
      icon: "/project.gif",
    },
    {
      id: 4,
      name: "Contact",
      link: "#contact",
      icon: "/chat.gif",
    },
  ];

  return (
    <div style={{ width: "100%", minHeight: "100vh" , overflowX: "hidden" }}>
      {!isDesktop && <Stars />}
      {effects && isDesktop && (
        <Suspense fallback={null}>
          <Particles
            particleColors={["#ffffff", "#ffffff"]}
            particleCount={300}
            particleSpread={20}
            speed={0.3}
            particleBaseSize={300}
            moveParticlesOnHover={true}
            particleHoverFactor={2}
            alphaParticles={true}
            disableRotation={false}
            className="z-0"
          />
        </Suspense>
      )}

      <div className="relative z-10">
        {effects && isDesktop && (
          <Suspense fallback={null}>
            <Cursor />
          </Suspense>
        )}
        <Nav navItems={navItems} />
        <main>
          <About />
          <Suspense fallback={null}>
            {sections > 0 && <Skills />}
          </Suspense>
          <Suspense fallback={null}>
            {sections > 1 && <Projects />}
          </Suspense>
          <Suspense fallback={null}>
            {sections > 2 && <Contact />}
          </Suspense>
        </main>
        <Suspense fallback={null}>
          {sections > 3 && <Footer />}
        </Suspense>
      </div>
    </div>
  );
}

export default App;
