"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import StaggerContainer, {
  StaggerItem,
} from "@/components/shared/StaggerContainer";

export default function Badya() {
  return (
    <section
      id="properties"
      className="relative bg-white py-20 lg:py-32 overflow-hidden scroll-mt-20"
    >
      <div className="container max-w-6xl">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Left Side: Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
            className="w-full lg:w-[48%] relative aspect-[4/5] shadow-xl overflow-hidden rounded-sm"
          >
            <Image
              src="/assets/images/badya.jpg"
              alt="Badya City"
              fill
              className="object-cover"
              priority
            />
          </motion.div>

          {/* Right Side: Content */}
          <div className="w-full lg:w-[52%] flex flex-col items-start">
            <StaggerContainer
              staggerDelay={0.15}
              initialDelay={0.3}
              className="max-w-xl space-y-8"
            >
              <StaggerItem direction="up">
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight uppercase leading-[1.1]">
                  <span className="text-[#1a1a1a]">Badya </span>
                  <span className="text-primary">A City</span>
                  <br />
                  <span className="text-primary">Of New</span>
                  <br />
                  <span className="text-primary">Worlds</span>
                </h2>
              </StaggerItem>

              <StaggerItem direction="up">
                <p className="text-gray-600 text-sm md:text-base leading-relaxed font-semibold max-w-lg">
                  Badya marks the largest Palm Hills
                  <br />
                  Developments venture, spreading over 3000
                  <br />
                  acres. The city is considered Egypt&apos;s first
                  <br />
                  sustainable and smart city that is located in the
                  <br />
                  heart of new 6th of October, strategically
                  <br />
                  connecting East and West Cairo.
                </p>
              </StaggerItem>

              <StaggerItem direction="up">
                {/* Explore Projects Circular Link */}
                <div className="mt-8 relative z-20">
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
                      className="relative w-24 h-24 md:w-32 md:h-32 flex items-center justify-center cursor-pointer"
                    >
                      <svg viewBox="0 0 200 200" className="w-full h-full">
                        <path
                          id="badyaCirclePath"
                          d="M 100, 100 m -80, 0 a 80,80 0 1,1 160,0 a 80,80 0 1,1 -160,0"
                          fill="none"
                        />
                        <text className="fill-[#1a1a1a] group-hover:fill-primary transition-colors duration-300 text-[18px] font-medium tracking-[0.15em] uppercase">
                          <textPath href="#badyaCirclePath">
                            EXPLORE.PROJECTS.EXPLORE.PROJECTS.
                          </textPath>
                        </text>
                      </svg>
                    </motion.div>

                    {/* Arrow Icon in center */}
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
                          className="w-12 h-7 md:w-16 md:h-10 object-contain brightness-0"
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
