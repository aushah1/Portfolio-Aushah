import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(SplitText);

// Text slides up into view, split into lines, words or letters.
const TextReveal = ({ children, splitBy = "lines", delay = 0, ease = "power3.out" }) => {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      SplitText.create(ref.current.firstElementChild, {
        // Letters stay grouped in words, so a word never breaks in the middle.
        type: splitBy === "chars" ? "words,chars" : splitBy,
        autoSplit: true,
        onSplit: (split) =>
          gsap.from(split[splitBy], {
            yPercent: 110,
            duration: 0.67,
            stagger: 0.085,
            delay,
            ease,
          }),
      });
    }, ref);
    return () => context.revert();
  }, [splitBy, delay, ease]);

  return (
    <div ref={ref} className="overflow-hidden">
      {children}
    </div>
  );
};

export default TextReveal;
