import { motion, useSpring } from "framer-motion";

const springValues = { damping: 30, stiffness: 100, mass: 2 };
const rotateAmplitude = 12;

// Tilted card: leans towards the mouse and grows on hover.
export default function Card({ name, icon }) {
  const rotateX = useSpring(0, springValues);
  const rotateY = useSpring(0, springValues);
  const scale = useSpring(1, springValues);

  function handleMouse(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    const offsetX = e.clientX - rect.left - rect.width / 2;
    const offsetY = e.clientY - rect.top - rect.height / 2;
    rotateX.set((offsetY / (rect.height / 2)) * -rotateAmplitude);
    rotateY.set((offsetX / (rect.width / 2)) * rotateAmplitude);
  }

  function handleMouseLeave() {
    scale.set(1);
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <figure
      className="[perspective:800px] w-[92px] h-[96px] md:w-[130px] md:h-[130px]"
      onMouseMove={handleMouse}
      onMouseEnter={() => scale.set(1.15)}
      onMouseLeave={handleMouseLeave}>
      <motion.div
        className="w-full h-full [transform-style:preserve-3d] flex flex-col items-center justify-center gap-2 rounded-md bg-gradient-to-br from-zinc-600 via-zinc-900 to-black shadow-md shadow-white/40"
        style={{ rotateX, rotateY, scale }}>
        <img src={icon} alt="" className="w-10 h-10 md:w-14 md:h-14 [transform:translateZ(30px)]" />
        <figcaption className="text-[11px] md:text-sm font-semibold uppercase [transform:translateZ(30px)]">
          {name}
        </figcaption>
      </motion.div>
    </figure>
  );
}
