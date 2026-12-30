import { gsap } from "gsap";

const STRIP_COUNT = 12;
let busy = false;

// Vertical strips cover the screen, the page is swapped, then they slide away.
export const viewTransition = (onCovered) => {
  if (busy) return;
  busy = true;

  const overlay = document.createElement("div");
  overlay.style.cssText = "position:fixed;inset:0;z-index:9999;display:flex;";
  const strips = Array.from({ length: STRIP_COUNT }, () => {
    const strip = document.createElement("div");
    strip.style.cssText =
      "flex:1;height:100%;background:#141414;transform:scaleY(0);transform-origin:bottom;";
    overlay.appendChild(strip);
    return strip;
  });
  document.body.appendChild(overlay);

  gsap.to(strips, {
    scaleY: 1,
    duration: 0.58,
    ease: "power3.inOut",
    stagger: { each: 0.06, from: "end" },
    onComplete: () => {
      onCovered();
      gsap.to(strips, {
        scaleY: 0,
        duration: 0.7,
        ease: "power3.inOut",
        delay: 0.12,
        stagger: { each: 0.06, from: "start" },
        onComplete: () => {
          overlay.remove();
          busy = false;
        },
      });
    },
  });
};
