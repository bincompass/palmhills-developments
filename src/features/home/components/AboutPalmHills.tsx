"use client";

import React, { useEffect, useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView, useSpring, useTransform } from "framer-motion";
import StaggerContainer, {
  StaggerItem,
} from "@/components/shared/StaggerContainer";

function Counter({ value, suffix = "" }: { value: string; suffix?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  // Extract number from string (e.g., "37.8" from "37.8 M")
  const numericValue = parseFloat(value.replace(/[^0-9.]/g, ""));
  const springValue = useSpring(0, {
    stiffness: 100,
    damping: 30,
    duration: 2,
  });

  const displayValue = useTransform(springValue, (latest) => {
    if (value.includes(".")) {
      return latest.toFixed(1) + suffix;
    }
    return Math.floor(latest) + suffix;
  });

  const [current, setCurrent] = useState(value.includes(".") ? "0.0" : "0");

  useEffect(() => {
    if (isInView) {
      springValue.set(numericValue);
    }
  }, [isInView, springValue, numericValue]);

  useEffect(() => {
    return displayValue.on("change", (latest) => {
      setCurrent(latest);
    });
  }, [displayValue]);

  return <span ref={ref}>{current}</span>;
}

const stats = [
  { value: "37.8", suffix: " M", label: "SQM Land Bank" },
  { value: "48", label: "Projects" },
  { value: "80", suffix: " K", label: "Growing Families" },
  { value: "1997", label: "Founded in" },
  { value: "13", label: "Projects Under Construction" },
  { value: "9", label: "Global Awards" },
];

export default function AboutPalmHills() {
  return (
    <section
      id="about-us"
      className="relative bg-[#111111] py-20 lg:py-32 overflow-hidden text-white scroll-mt-20"
    >
      <div className="container max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          {/* Left Side: Arched Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="relative aspect-[4/5] w-full max-w-md mx-auto overflow-hidden rounded-t-[200px] border border-primary/20 shadow-2xl">
              <Image
                src="/assets/images/about.webp"
                alt="About Palm Hills"
                fill
                className="object-cover"
                priority
              />
            </div>
          </motion.div>

          {/* Right Side: Content & Stats */}
          <div className="w-full lg:w-1/2 flex flex-col items-start">
            <StaggerContainer
              staggerDelay={0.1}
              initialDelay={0.2}
              className="w-full space-y-12"
            >
              <StaggerItem direction="up">
                <h2 className="text-4xl md:text-5xl font-bold uppercase tracking-tight leading-tight">
                  ABOUT <span className="text-primary">PALM HILLS</span>
                </h2>
              </StaggerItem>

              <StaggerItem direction="up">
                <p className="text-gray-400 text-sm md:text-base leading-relaxed font-medium max-w-2xl">
                  Palm Hills Developments is Egypt&apos;s leading real estate
                  developer, primarily focused on integrated residential,
                  commercial real estate as well as resort projects. We strive
                  to create self-sufficient, diverse communities, offering
                  unmatched spaces and facilities that cater to all needs, with
                  a diversified portfolio of 48 projects spanning across East &
                  West Cairo, Alexandria, the North Coast & Red Sea.
                </p>
              </StaggerItem>

              <StaggerItem direction="up" className="w-full">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-y-12 gap-x-8">
                  {stats.map((stat, idx) => (
                    <div key={idx} className="flex flex-col gap-2">
                      <div className="text-2xl md:text-3xl font-bold text-white flex items-baseline">
                        <Counter value={stat.value} suffix={stat.suffix} />
                      </div>
                      <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-gray-500">
                        {stat.label}
                      </span>
                    </div>
                  ))}
                </div>
              </StaggerItem>

              <StaggerItem direction="up">
                {/* Explore Projects Circular Link */}
                <div className="relative mt-4">
                  <Link
                    href="/#stats"
                    onClick={(e) => {
                      const element = document.getElementById("stats");
                      if (element) {
                        e.preventDefault();
                        element.scrollIntoView({ behavior: "smooth" });
                      }
                    }}
                    className="relative flex items-center justify-center group w-fit cursor-pointer"
                  >
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{
                        duration: 25,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      whileHover={{
                        rotate: 360,
                        transition: {
                          duration: 5,
                          repeat: Infinity,
                          ease: "linear",
                        },
                      }}
                      className="relative w-24 h-24 md:w-28 md:h-28 flex items-center justify-center cursor-pointer"
                    >
                      <svg viewBox="0 0 200 200" className="w-full h-full">
                        <path
                          id="aboutCirclePath"
                          d="M 100, 100 m -80, 0 a 80,80 0 1,1 160,0 a 80,80 0 1,1 -160,0"
                          fill="none"
                        />
                        <text className="fill-white group-hover:fill-primary transition-colors duration-300 text-[16px] font-medium tracking-[0.2em] uppercase">
                          <textPath href="#aboutCirclePath">
                            EXPLORE.PROJECTS.EXPLORE.PROJECTS.
                          </textPath>
                        </text>
                      </svg>
                    </motion.div>

                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <motion.div
                        whileHover={{ x: 6 }}
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 10,
                        }}
                      >
                        <Image
                          src="/assets/images/arrow-right.svg"
                          alt="Arrow"
                          width={72}
                          height={42}
                          className="w-10 h-6 md:w-12 md:h-8 object-contain brightness-0 invert"
                        />
                      </motion.div>
                    </div>
                  </Link>
                </div>
              </StaggerItem>
            </StaggerContainer>
          </div>
        </div>
      </div>
    </section>
  );
}
