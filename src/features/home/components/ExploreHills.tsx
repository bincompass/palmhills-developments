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

const events = [
  {
    date: "27 November,  2025",
    title: "Mouratoglou Grand Opening",
    image:
      "https://assets-us-01.kc-usercontent.com:443/4ebdfa77-20fc-0050-ef4c-ef193bceaeb5/0c5a489b-3a49-4976-807c-b4a8b924a77e/PHSC_Mouratoglou%20500x640.jpg",
  },
  {
    date: "17 October,  2025",
    title: "Funlympics",
    image:
      "https://assets-us-01.kc-usercontent.com:443/4ebdfa77-20fc-0050-ef4c-ef193bceaeb5/dfb94740-7167-444f-850b-65525b481d99/PHSC_Funlympics%20420x300%20C.jpg",
  },
  {
    date: "17 August,  2025",
    title: "Palm Hills X Fundamental Hospitality",
    image:
      "https://assets-us-01.kc-usercontent.com:443/4ebdfa77-20fc-0050-ef4c-ef193bceaeb5/0ac0dc63-4be2-41a1-b373-0b7741180d61/500X640.jpg",
  },
  {
    date: "22 May,  2025",
    title: "Champions Crowned at the Palm Hills Squash Open 2025",
    image:
      "https://assets-us-01.kc-usercontent.com:443/4ebdfa77-20fc-0050-ef4c-ef193bceaeb5/8b0c4f1e-4c5b-45fa-a778-4bdedd39beed/830-X-450-3.jpg",
  },
  {
    date: "10 May,  2025",
    title: "PHSC East Now Open in New Cairo. A New Era of Sports & Community.",
    image:
      "https://assets-us-01.kc-usercontent.com:443/4ebdfa77-20fc-0050-ef4c-ef193bceaeb5/68a19dd3-0e1f-4c23-bf2f-2cfd38aff987/830-X-450-3.jpg",
  },
  {
    date: "15 March,  2025",
    title: "PHSC Champions Face-Off in East and West Cairo",
    image:
      "https://assets-us-01.kc-usercontent.com:443/4ebdfa77-20fc-0050-ef4c-ef193bceaeb5/f1c13bbc-b45d-45a9-b9e6-dd57541b900e/830X450-1.jpg",
  },
  {
    date: "10 April,  2025",
    title: "Badya Ramadan Padel Tournament",
    image:
      "https://assets-us-01.kc-usercontent.com:443/4ebdfa77-20fc-0050-ef4c-ef193bceaeb5/4b9c9c02-b94f-4058-b2c5-492970673314/520x800%2016.jpg",
  },
];

export default function ExploreHills() {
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
        slides: { perView: 3.5, spacing: 25 },
      },
    },
  });

  return (
    <section
      id="stats"
      className="relative py-20 lg:py-32 bg-white overflow-hidden scroll-mt-20"
    >
      <div className="container max-w-7xl mx-auto px-4 md:px-8">
        <StaggerContainer staggerDelay={0.15} initialDelay={0.2}>
          {/* Header */}
          <StaggerItem direction="up">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold uppercase tracking-tight">
                HILLS <span className="text-primary">TODAY</span>
              </h2>
            </div>
          </StaggerItem>

          <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
            {/* Left Side: Featured Image & Nav */}
            <StaggerItem direction="left" className="w-full lg:w-1/2 relative">
              {/* Navigation Controls - Left Edge */}
              <div className="hidden lg:flex flex-col gap-4 absolute -left-12 top-1/2 -translate-y-1/2 z-20">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    instanceRef.current?.prev();
                  }}
                  className="transition-transform hover:scale-110 active:scale-95"
                  aria-label="Previous slide"
                >
                  <Image
                    src="/assets/images/spotlight-prev.svg"
                    alt="Previous"
                    width={32}
                    height={32}
                    className="w-8 h-8 opacity-40 hover:opacity-100 transition-opacity brightness-0"
                  />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    instanceRef.current?.next();
                  }}
                  className="transition-transform hover:scale-110 active:scale-95"
                  aria-label="Next slide"
                >
                  <Image
                    src="/assets/images/spotlight-next.svg"
                    alt="Next"
                    width={32}
                    height={32}
                    className="w-8 h-8 opacity-40 hover:opacity-100 transition-opacity brightness-0"
                  />
                </button>
              </div>

              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm shadow-xl">
                <Image
                  src="/assets/images/explore.jpg"
                  alt="Christmas at the hills"
                  fill
                  className="object-cover"
                />
              </div>
            </StaggerItem>

            {/* Right Side: Event Details & Slider */}
            <div className="w-full lg:w-1/2 flex flex-col justify-between">
              <StaggerItem direction="right" className="space-y-6 mb-12">
                <div className="space-y-2">
                  <span className="text-xs md:text-sm font-bold text-gray-400 uppercase tracking-widest">
                    15 December, 2025
                  </span>
                  <h3 className="text-2xl md:text-3xl font-bold uppercase leading-tight">
                    Christmas at the hills
                  </h3>
                </div>
                <p className="text-gray-500 text-sm md:text-base leading-relaxed font-medium">
                  Christmas at The Hills was a grand seasonal celebration that
                  brought the world to Palm Hills. Launched on the 16th of
                  December, the event transformed The Hill into a vibrant
                  festive destination filled with games, ice skating,
                  go-karting, AFCON screenings, food outlets and global
                  entertainment, creating unforgettable moments for families and
                  friends.
                </p>
              </StaggerItem>

              {/* Mini Slider */}
              <StaggerItem direction="up" className="relative">
                <div ref={sliderRef} className="keen-slider">
                  {events.map((event, idx) => (
                    <div
                      key={idx}
                      className="keen-slider__slide cursor-pointer group"
                      onClick={() => instanceRef.current?.moveToIdx(idx)}
                    >
                      <div className="relative aspect-square w-full overflow-hidden rounded-sm mb-4">
                        <Image
                          src={event.image}
                          alt={event.title}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                      </div>
                      <div className="space-y-1">
                        <span className="text-[10px] font-bold text-gray-400 uppercase">
                          {event.date}
                        </span>
                        <h4 className="text-[11px] font-bold uppercase leading-tight line-clamp-2">
                          {event.title}
                        </h4>
                      </div>
                    </div>
                  ))}
                </div>
              </StaggerItem>
            </div>
          </div>
        </StaggerContainer>
      </div>
    </section>
  );
}
