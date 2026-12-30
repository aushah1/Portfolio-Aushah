import {
  lazy,
  startTransition,
  Suspense,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import "./App.css";
import About from "./components/About";
import { Nav } from "./components/Nav";
import Stars from "./components/Stars";
import { projects } from "./data/projects";
import { viewTransition } from "./lib/viewTransition";
import Lenis from "@studio-freight/lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Decorative effects are loaded after the content has appeared.
const Particles = lazy(() => import("./components/Particles"));
const Cursor = lazy(() => import("./components/Cursor"));
const loadProjectPage = () => import("./components/ProjectPage");
const ProjectPage = lazy(loadProjectPage);

// Sections below the first screen are built one at a time, so the browser
// never freezes while building the whole page at once.
const loaders = [
  () => import("./components/Skills"),
  () => import("./components/Projects"),
  () => import("./components/Achievements"),
  () => import("./components/Contact"),
  () => import("./components/Footer"),
];
const [Skills, Projects, Achievements, Contact, Footer] = loaders.map((load) => lazy(load));

// Phones get the CSS stars; computers with a mouse get the 3D ones.
const isDesktop = window.matchMedia(
  "(min-width: 768px) and (pointer: fine)"
).matches;

// Project pages have their own address: #/project/<name>
const slugFromHash = () => {
  const slug = window.location.hash.match(/^#\/project\/([\w-]+)/)?.[1];
  return projects.some((p) => p.slug === slug) ? slug : null;
};
const sectionFromHash = () =>
  /^#[\w-]+$/.test(window.location.hash)
    ? document.querySelector(window.location.hash)
    : null;

const ProjectDetails = ({ slug, onNext, onBack }) => {
  const i = projects.findIndex((p) => p.slug === slug);
  const next = projects[(i + 1) % projects.length];
  return (
    <ProjectPage
      key={slug}
      project={projects[i]}
      number={String(i + 1).padStart(2, "0")}
      nextProject={next}
      onNext={() => onNext(next.slug)}
      onBack={onBack}
    />
  );
};

function App() {
  const [slug, setSlug] = useState(slugFromHash);
  const lenisRef = useRef(null);
  // Where to scroll after the page changes.
  const scrollTarget = useRef(null);
  const shownSlug = useRef(slug);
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
    sectionFromHash()?.scrollIntoView();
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

  const scrollNow = useCallback((top) => {
    lenisRef.current?.resize();
    if (lenisRef.current)
      lenisRef.current.scrollTo(top, { immediate: true, force: true });
    else window.scrollTo(0, top);
  }, []);

  // The browser's own Back and Forward buttons.
  useEffect(() => {
    const onPop = () => {
      const next = slugFromHash();
      if (!next && shownSlug.current) {
        scrollTarget.current ??= window.history.state?.y ?? null;
        setWanted(true);
      }
      setSlug(next);
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  // After switching between the home page and a project, set the scroll.
  useEffect(() => {
    shownSlug.current = slug;
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => {
        const target = scrollTarget.current;
        if (slug) return scrollNow(0);
        if (target === null) return;
        ScrollTrigger.refresh();
        if (target === "projects") {
          const section = document.getElementById("projects");
          if (!section) return;
          scrollNow(section.getBoundingClientRect().top + window.scrollY);
        } else scrollNow(target);
        scrollTarget.current = null;
      });
    });
    return () => cancelAnimationFrame(frame);
  }, [slug, sections, scrollNow]);

  const openProject = useCallback((next) => {
    loadProjectPage().then(() =>
      viewTransition(() => {
        // Remember the spot on the home page, so Back returns to it.
        window.history.scrollRestoration = "manual";
        window.history.replaceState({ y: window.scrollY }, "");
        window.history.pushState({ fromHome: true }, "", `#/project/${next}`);
        setSlug(next);
      })
    );
  }, []);

  const nextProject = useCallback((next) => {
    viewTransition(() => {
      window.history.replaceState(window.history.state, "", `#/project/${next}`);
      setSlug(next);
    });
  }, []);

  const goBack = useCallback(() => {
    viewTransition(() => {
      if (window.history.state?.fromHome) return window.history.back();
      // Opened directly from a link: go to the projects on the home page.
      window.history.replaceState(null, "", window.location.pathname);
      scrollTarget.current = "projects";
      setWanted(true);
      setSlug(null);
    });
  }, []);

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
    lenisRef.current = lenis;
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
      lenisRef.current = null;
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
      id: 5,
      name: "Achievements",
      link: "#achievements",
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
        {slug ? (
          <Suspense fallback={null}>
            <ProjectDetails slug={slug} onNext={nextProject} onBack={goBack} />
          </Suspense>
        ) : (
          // One wrapper, so scroll pinning cannot confuse React on removal.
          <div>
            <Nav navItems={navItems} />
            <main>
              <About />
              <Suspense fallback={null}>
                {sections > 0 && <Skills />}
              </Suspense>
              <Suspense fallback={null}>
                {sections > 1 && <Projects onOpen={openProject} />}
              </Suspense>
              <Suspense fallback={null}>
                {sections > 2 && <Achievements />}
              </Suspense>
              <Suspense fallback={null}>
                {sections > 3 && <Contact />}
              </Suspense>
            </main>
            <Suspense fallback={null}>
              {sections > 4 && <Footer />}
            </Suspense>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
