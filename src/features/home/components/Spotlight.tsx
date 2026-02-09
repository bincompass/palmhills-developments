"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";
import { motion } from "framer-motion";
import StaggerContainer, {
  StaggerItem,
} from "@/components/shared/StaggerContainer";

const spotlightProjects = [
  {
    location: "West Cairo",
    name: "Badya",
    description:
      "A city of new worlds. Egypt's first sustainable and smart city, strategically connecting East and West Cairo.",
    image:
      "https://assets-us-01.kc-usercontent.com:443/4ebdfa77-20fc-0050-ef4c-ef193bceaeb5/1d60a3e2-a4a1-45d0-b2d9-d0c17b0f5617/thumbnail.jpg",
  },
  {
    location: "West Cairo",
    name: "P/X",
    description:
      "The New Perspective. Built on the highest hill of 6th of October City, offering exquisite views and modern designs.",
    image:
      "https://assets-us-01.kc-usercontent.com:443/4ebdfa77-20fc-0050-ef4c-ef193bceaeb5/68993edd-6afe-400c-b19a-5277a1dc66fb/35%20400x520.jpg",
  },
  {
    location: "North Coast",
    name: "Hacienda Heneish",
    description:
      "The Chosen Shore. A pristine destination where luxury meets the Mediterranean's most beautiful beaches.",
    image:
      "https://assets-us-01.kc-usercontent.com:443/4ebdfa77-20fc-0050-ef4c-ef193bceaeb5/349fc316-1b0b-4404-9c83-2bf8a4258f68/Thumbnail.webp?w=500&h=510&fit=clip&rect=70,0,510,520",
  },
  {
    location: "North Coast",
    name: "Hacienda Waters",
    description:
      "A new story is unfolding. Featuring one of the biggest water parks and arcades on the North Coast.",
    image:
      "https://assets-us-01.kc-usercontent.com:443/4ebdfa77-20fc-0050-ef4c-ef193bceaeb5/7d1321dc-bdb9-4f4e-b9b8-3d0c6ad556e1/thumb%20alex%201.png",
  },
  {
    location: "East Cairo",
    name: "Palm Hills New Cairo",
    description:
      "Our 500 feddan fully-integrated flagship. A hallmark of community, design and blended lives on the East.",
    image:
      "https://assets-us-01.kc-usercontent.com:443/4ebdfa77-20fc-0050-ef4c-ef193bceaeb5/c2330520-6503-4861-b75e-e8cab377a50f/PHNC.jpg?w=1000&h=800&fit=clip&rect=143,0,1066,853",
  },
  {
    location: "Alexandria",
    name: "Palm Hills Alexandria",
    description:
      "Where life is done right within the Alexandrian beauty. The first gated community of Alexandria.",
    image:
      "https://assets-us-01.kc-usercontent.com:443/4ebdfa77-20fc-0050-ef4c-ef193bceaeb5/67d6c402-9234-45b3-b047-c3a8c22979a5/new%20Crown%20Thumbnail.jpg",
  },
];

export default function Spotlight() {
  const [sliderRef, instanceRef] = useKeenSlider<HTMLDivElement>({
    initial: 0,
    loop: false,
    mode: "free-snap",
    slides: {
      perView: 1.3,
      spacing: 15,
    },
    breakpoints: {
      "(min-width: 640px)": {
        slides: { perView: 2.5, spacing: 20 },
      },
      "(min-width: 1024px)": {
        slides: { perView: 4.5, spacing: 30 },
      },
    },
  });

  return (
    <section
      id="projects"
      className="relative py-20 overflow-hidden scroll-mt-20"
      style={{
        background: "linear-gradient(180deg, white 42%, #181818 42%)",
      }}
    >
      <div className="container-fluid px-4 md:px-8 lg:px-12">
        <StaggerContainer staggerDelay={0.15} initialDelay={0.2}>
          {/* Header */}
          <StaggerItem direction="up">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold uppercase tracking-tight">
                In the <span className="text-primary">spotlight</span>
              </h2>
            </div>
          </StaggerItem>

          <StaggerItem
            direction="up"
            className="relative flex flex-col lg:flex-row items-center gap-8"
          >
            {/* Navigation Controls - Left Side */}
            <div className="flex lg:flex-col gap-4 z-20 lg:absolute lg:left-0 lg:top-[43.9%] lg:-translate-y-1/2">
              <button
                onClick={(e: React.MouseEvent) => {
                  e.stopPropagation();
                  instanceRef.current?.prev();
                }}
                className="transition-transform hover:scale-110 active:scale-95"
                aria-label="Previous slide"
              >
                <Image
                  src="/assets/images/spotlight-prev.svg"
                  alt="Previous"
                  width={42}
                  height={42}
                  className="w-8 h-8 md:w-10 md:h-9 brightness-0"
                />
              </button>
              <button
                onClick={(e: React.MouseEvent) => {
                  e.stopPropagation();
                  instanceRef.current?.next();
                }}
                className="transition-transform hover:scale-110 active:scale-95"
                aria-label="Next slide"
              >
                <Image
                  src="/assets/images/spotlight-next.svg"
                  alt="Next"
                  width={42}
                  height={42}
                  className="w-8 h-8 md:w-10 md:h-9 brightness-0 invert"
                />
              </button>
            </div>

            {/* Slider Container */}
            <div ref={sliderRef} className="keen-slider w-full lg:ml-20">
              {spotlightProjects.map((project, idx) => (
                <div key={idx} className="keen-slider__slide flex flex-col">
                  {/* Image Container */}
                  <div className="relative aspect-4/5 rounded-sm overflow-hidden mb-6 group">
                    <Image
                      src={project.image}
                      alt={project.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>

                  {/* Content Container */}
                  <div className="text-white space-y-2 pr-4">
                    <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-gray-400">
                      {project.location}
                    </span>
                    <h3 className="text-lg md:text-xl font-bold uppercase leading-tight">
                      {project.name}
                    </h3>
                    <p className="text-xs md:text-sm text-gray-400 leading-relaxed line-clamp-3">
                      {project.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </StaggerItem>

          {/* Explore Projects Circular Link */}
          <StaggerItem direction="up" className="mt-20 flex justify-center">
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
              {/* Circular Text */}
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
                    id="spotlightCirclePath"
                    d="M 100, 100 m -80, 0 a 80,80 0 1,1 160,0 a 80,80 0 1,1 -160,0"
                    fill="none"
                  />
                  <text className="fill-white group-hover:fill-primary transition-colors duration-300 text-[14px] font-medium tracking-[0.2em] uppercase">
                    <textPath href="#spotlightCirclePath">
                      THE.PRIDE.OF.AN.ADDRESS.THE.PRIDE.OF.AN.ADDRESS.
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
                    className="w-12 h-7 md:w-16 md:h-10 object-contain brightness-0 invert"
                  />
                </motion.div>
              </div>
            </Link>
          </StaggerItem>
        </StaggerContainer>
      </div>
    </section>
  );
}
