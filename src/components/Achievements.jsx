import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import { FaTrophy, FaHandsHelping } from "react-icons/fa";
import { IoClose } from "react-icons/io5";
import Text from "./Text";

const achievements = [
  {
    badge: "Winner",
    title: "Hackathon Winner",
    Icon: FaTrophy,
    description:
      "Designed, engineered, and demoed a working full-stack product under a strict sprint deadline, taking home the winning spot for execution and usability.",
    image: "/certificate-winner.webp",
    pdf: "/certificate-winner.pdf",
    highlighted: true,
  },
  {
    badge: "Volunteer",
    title: "Hackathon Volunteer",
    Icon: FaHandsHelping,
    description:
      "Helped organize and support builders on the ground—assisting teams with debugging, deployments, and keeping the event running smoothly.",
    image: "/certificate-volunteer.webp",
  },
];

const CertificateModal = ({ achievement, onClose }) => {
  const closeRef = useRef(null);

  useEffect(() => {
    const previousFocus = document.activeElement;
    closeRef.current.focus();
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      previousFocus?.focus({ preventScroll: true });
    };
  }, [onClose]);

  return createPortal(
    <div
      data-lenis-prevent
      className="fixed inset-0 z-[6000] flex items-center justify-center bg-black/90 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${achievement.title} certificate`}>
      <div
        className="relative flex max-h-[90vh] w-full max-w-4xl flex-col gap-4 rounded-2xl border border-[#ffe81f]/50 bg-[#050505] p-4 text-white"
        onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between gap-4">
          <h3 className="text-lg font-semibold">{achievement.title}</h3>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close certificate"
            className="text-2xl text-[#ffe81f] hover:opacity-80">
            <IoClose />
          </button>
        </div>
        <div className="overflow-auto">
          <img
            src={achievement.image}
            alt={`${achievement.title} certificate`}
            className="mx-auto max-h-[70vh] w-auto max-w-full rounded-lg object-contain"
          />
        </div>
        {achievement.pdf && (
          <a
            href={achievement.pdf}
            target="_blank"
            rel="noopener noreferrer"
            className="self-center text-sm text-[#ffe81f] underline underline-offset-4">
            Open original PDF
          </a>
        )}
      </div>
    </div>,
    document.body
  );
};

const Achievements = () => {
  const [selected, setSelected] = useState(null);
  const [close] = useState(() => () => setSelected(null));

  return (
    <section id="achievements" className="container mx-auto text-white px-4 py-20">
      <div className="relative h-[100px]">
        <Text text="achievements" flex={false} textColor="#ffe81f" />
      </div>
      <p className="text-center text-sm md:text-lg text-gray-300 max-w-2xl mx-auto">
        Building under pressure and giving back to the developer community.
      </p>

      <div className="grid gap-6 md:grid-cols-2 max-w-5xl mx-auto mt-10">
        {achievements.map((achievement, i) => (
          <motion.button
            type="button"
            key={achievement.title}
            onClick={() => setSelected(achievement)}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -6 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            className="group flex flex-col items-start gap-4 rounded-2xl border border-[#ffe81f]/30 bg-black/60 p-6 text-left hover:border-[#ffe81f] hover:shadow-gold">
            <span className="flex w-full items-center justify-between">
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider ${
                  achievement.highlighted
                    ? "bg-[#ffe81f] text-black"
                    : "border border-[#ffe81f]/50 text-[#ffe81f]"
                }`}>
                {achievement.badge}
              </span>
              <achievement.Icon className="text-2xl text-[#ffe81f]" aria-hidden="true" />
            </span>
            <span className="block text-2xl md:text-3xl font-bold">{achievement.title}</span>
            <span className="block text-sm md:text-base leading-relaxed text-gray-300">
              {achievement.description}
            </span>
            <span className="mt-auto text-sm font-semibold text-[#ffe81f]">
              View certificate <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
            </span>
          </motion.button>
        ))}
      </div>

      {selected && <CertificateModal achievement={selected} onClose={close} />}
    </section>
  );
};

export default Achievements;
