"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative h-[90vh] lg:h-[92vh] w-full flex flex-col justify-center items-center overflow-hidden font-sans scroll-mt-20"
    >
      {/* Background Image */}
      <motion.div
        initial={{ scale: 1.2, opacity: 0 }}
        animate={{ scale: 1.1, opacity: 1 }}
        transition={{ duration: 1.5, ease: [0.25, 0.1, 0.25, 1] }}
        className="absolute inset-0 -z-10 h-full w-full overflow-hidden"
      >
        <Image
          src="/assets/images/heros/hero.jpg"
          alt="Hero Background"
          fill
          priority
          className="object-cover object-top"
        />
        {/* Sophisticated overlay: subtle base darkening only to ensure full coverage without borders */}
        <div className="absolute inset-0 bg-black/50 h-full w-full" />
      </motion.div>

      {/* Central Content */}
      <div className="relative container z-10 flex flex-col items-start justify-center">
        <h1 className="flex flex-col items-start gap-4">
          <motion.span
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.3,
              ease: [0.25, 0.1, 0.25, 1],
            }}
            className="text-white text-4xl sm:text-6xl md:text-7xl font-bold tracking-wider uppercase leading-[0.9]"
          >
            The Pride of an
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              duration: 0.8,
              delay: 0.6,
              ease: [0.25, 0.1, 0.25, 1],
            }}
            className="text-primary text-5xl sm:text-7xl font-bold tracking-wider uppercase leading-[0.8]"
          >
            Address
          </motion.span>
        </h1>

        {/* Scroll Indicator - Now under the text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 1 }}
          className="mt-16 flex flex-col items-start relative z-20"
        >
          <div className="relative flex items-center justify-center w-48 h-48 rounded-full border-2 border-primary/30">
            {/* Vertical line */}
            <div className="absolute w-[1.5px] h-28 bg-primary/40" />

            {/* Animated Icon */}
            <motion.div
              animate={{
                y: [-40, 40, -40],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="z-10"
            >
              <Image
                src="/assets/images/scroll-indicator.svg"
                alt="Scroll"
                width={40}
                height={40}
                className="object-contain"
              />
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Explore Projects Circular Link */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute right-8 md:right-16 bottom-12 md:bottom-24 z-20"
      >
        <Link
          href="/#stats"
          onClick={(e) => {
            const element = document.getElementById("stats");
            if (element) {
              e.preventDefault();
              element.scrollIntoView({ behavior: "smooth" });
            }
          }}
          className="relative flex items-center justify-center group cursor-pointer"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            whileHover={{
              rotate: 360,
              transition: { duration: 5, repeat: Infinity, ease: "linear" },
            }}
            className="relative w-24 h-24 md:w-32 md:h-32 flex items-center justify-center cursor-pointer"
          >
            <svg viewBox="0 0 200 200" className="w-full h-full">
              <path
                id="circlePath"
                d="M 100, 100 m -80, 0 a 80,80 0 1,1 160,0 a 80,80 0 1,1 -160,0"
                fill="none"
              />
              <text className="fill-white group-hover:fill-primary transition-colors duration-300 text-[18px] font-medium tracking-[0.15em] uppercase">
                <textPath href="#circlePath">
                  EXPLORE.PROJECTS.EXPLORE.PROJECTS.
                </textPath>
              </text>
            </svg>
          </motion.div>

          {/* Arrow Icon in center */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <motion.div
              whileHover={{ x: 6 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              <Image
                src="/assets/images/arrow-right.svg"
                alt="Arrow"
                width={72}
                height={42}
                className="w-12 h-7 md:w-16 md:h-10 object-contain"
              />
            </motion.div>
          </div>
        </Link>
      </motion.div>
    </section>
  );
}
