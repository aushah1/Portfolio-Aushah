import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Name from "./Name";
import Pill from "./Pill";
import RotatingText from "./RotatingText";
import CircularText from "./CircularText";

// const photoVariants = {
//   hidden: { scale: 0 },
//   visible: { scale: 1, transition: { type: "spring", stiffness: 100 } },
// };
const About = () => {
  const { scrollYProgress } = useScroll();
  // const photoScale = useTransform(scrollYProgress, [0, 0.5], [0.8, 1.2]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.02], [0, 1]);

  return (
    <motion.div
      id="about"
      className="flex w-full text-white lg:flex-row gap-10 flex-col justify-center items-center py-5 px-10 mt-32 overflow-hidden relative"
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.1 } },
      }}>
      {/* Left Column */}
      <motion.div
        className="intro flex flex-col gap-6 mt-10"
        variants={{
          hidden: { x: -100 },
          visible: {
            x: 0,
            transition: { type: "spring", stiffness: 50 },
          },
        }}>
        <motion.h1
          className="md:text-7xl text-4xl font-bold text-center"
          variants={{
            hidden: { scale: 0.5 },
            visible: { scale: 1 },
          }}>
          HEY, I'M
        </motion.h1>

        <motion.div
          className="overflow-hidden text-center flex items-center justify-center"
          whileHover={{ scale: 1.05 }}>
          <RotatingText
            texts={["WEB DEVELOPER", "REACT DEVELOPER", "MERN STACK DEVELOPER"]}
            mainClassName="md:text-6xl text-3xl text-center flex items-center justify-center text-[#ffe81f] "
            staggerFrom="last"
            staggerDuration={0.02}
            transition={{ type: "spring", damping: 20, stiffness: 200 }}
          />
        </motion.div>

        <motion.div
          className="relative text-center flex items-center justify-center"
          whileHover={{ scale: 1.02 }}>
          <Name
            colors={["#ffe81f", "#fff6b0", "#f2b600", "#ffe81f"]}
            animationSpeed={2}
            className="starwars md:text-7xl text-4xl text-center px-2">
            aushah gowhar
          </Name>
        </motion.div>

        <motion.div
          className="info space-y-8 max-w-3xl mt-10 px-3"
          style={{ opacity: window.innerWidth < 768 ? 1 : textOpacity }}>
          <motion.p className="md:text-xl sm:text-base text-xs font-medium leading-relaxed text-gray-200 p-2">
            I’m Aushah, a full stack developer who enjoys building responsive,
            accessible, and user friendly web applications. I turn ideas and
            designs into fast, interactive products using HTML, CSS, JavaScript,
            React, Tailwind CSS, Node.js, Express, and MongoDB.
          </motion.p>

          <div className="space-y-4 bg-zinc-900/40 p-6 rounded-xl border border-zinc-800">
            <motion.p className="md:text-lg  sm:text-base text-sm font-semibold text-[#ffe81f]">
              Do you know what the #1 hack top brands use?
            </motion.p>

            <motion.ul className="list-disc md:pl-8 sm:pl-4 pl-1 space-y-2 md:text-base  sm:text-sm text-xs  font-medium">
              <li className="flex items-start">
                <span className="mr-2 text-[#ffe81f]">•</span>
                <span>
                  Apple doesn't sell phones — it sells
                  <span className="text-[#ffe81f]"> status</span>
                </span>
              </li>
              <li className="flex items-start">
                <span className="mr-2 text-[#ffe81f]">•</span>
                <span>
                  Nike doesn't sell footwear — it sells
                  <span className="text-[#ffe81f]"> emotion</span>
                </span>
              </li>
            </motion.ul>

            <div className="space-y-2 pt-2">
              <motion.p className="md:text-lg  sm:text-base text-sm font-semibold text-gray-300">
                And where do they create that experience?
              </motion.p>

              <motion.p className="md:text-lg  sm:text-base text-sm leading-relaxed">
                Through digital products that make people want to explore,
                trust, and click “Buy Now.”{" "}
              </motion.p>
            </div>
          </div>

          <motion.p className="md:text-xl  sm:text-base text-sm font-medium leading-relaxed bg-[#ffe81f]/5 p-6 rounded-xl border border-[#ffe81f]/30">
            That’s what good development can do — and that’s what I’m dedicated
            to building: products that don’t just work, but actually make an
            impact.
          </motion.p>
        </motion.div>
        <div className="flex flex-col gap-4">
          <p className="text-base text-gray-400 uppercase tracking-wide px-4">
            Connect with me
          </p>

          <motion.div
            className="flex gap-6 p-6"
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { delay: 0.5 } },
            }}>
            <Pill
              img="/github-icon.webp"
              link="https://github.com/aushah1"
              hoverEffect="jump"
              name="Github"
            />
            <Pill
              img="/linkedin-icon.webp"
              link="https://www.linkedin.com/in/aushahgw"
              hoverEffect="jump"
              name="Linkedin"
            />
            <Pill
              img="/resume-icon.webp"
              link="https://drive.google.com/file/d/1wJEfsSgbri8D6bMxQGU2fjiLFTehiK40/view?usp=sharing"
              hoverEffect="jump"
              name="Resume"
            />
          </motion.div>
        </div>
      </motion.div>

      {/* Right Column */}
      {/* <motion.div
        className="relative flex items-center justify-center w-[400px] h-[480px]"
        style={{ scale: photoScale }}> */}
      {/* <motion.div
          className="photo w-80 h-80 md:w-96 md:h-96 overflow-hidden"
          variants={photoVariants}>
          <div className="octagon-mask w-full h-full">
            <img
              className="w-full h-full object-cover"
              src="/photo2.webp"
              alt="Profile"
            />
          </div>
        </motion.div> */}

      {/* <motion.button
          onClick={() => (window.location.href = "mailto:aushah.gw@gmail.com")}
          className="absolute z-10 -bottom-8 -right-8"
          whileHover={{ scale: 1.1, rotate: 360 }}
          whileTap={{ scale: 0.9 }}>
          <CircularText
            text="HIRE ME • BUILD YOUR VISION • "
            spinDuration={15}
            className="text-[#ffe81f] hover:text-blue-400 transition-colors"
            characterStyle={{ fontWeight: 700 }}
          />
        </motion.button> */}

      {/* Floating Particles */}
      {/* <div className="absolute inset-0 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-cyan-400 rounded-full"
              initial={{
                x: Math.random() * 400 - 200,
                y: Math.random() * 400 - 200,
                scale: 0,
              }}
              animate={{
                scale: [0, 1, 0],
                opacity: [0, 0.8, 0],
                transition: {
                  duration: 2 + Math.random() * 3,
                  repeat: Infinity,
                  delay: Math.random() * 2,
                },
              }}
            />
          ))}
        </div> */}
      {/* </motion.div> */}
    </motion.div>
  );
};

export default About;
