"use client";

import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { config } from "@/data/config";
import { MapPin, Mail } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".about-content",
        {
          opacity: 0,
          x: -100,
        },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".about-content",
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-8 bg-skin-button-muted/20"
    >
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-8 sm:mb-10 md:mb-12 hover-grad-text text-center"
        >
          About Me
        </motion.h2>

        <motion.div
          className="about-content space-y-4 sm:space-y-6 text-base sm:text-lg text-skin-base leading-relaxed"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p>
            Hi, I'm <span className="font-bold text-skin-hue">{config.name}</span>, an AI Full-Stack Web Developer with rich experience in web development, based in Universal City, Texas, USA.
          </p>
          
          <p>
            I'm deeply familiar with both backend and frontend development, with extensive experience in the blockchain industry. Currently, I'm researching the newest AI tools like OpenClaw and staying at the forefront of technological innovation.
          </p>

          <p>
            I'm a fast learner who can tackle any challenge. From building scalable applications to implementing cutting-edge AI solutions, I bring expertise and passion to every project.
          </p>

          <div className="mt-6 sm:mt-8 p-4 sm:p-6 rounded-xl md:rounded-2xl bg-skin-button-muted border border-skin-muted">
            <h3 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4 text-skin-base">Location</h3>
            <div className="flex items-center gap-2 text-sm sm:text-base text-skin-muted">
              <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-skin-hue flex-shrink-0" strokeWidth={1.5} />
              <span>Universal City, Texas, USA</span>
            </div>
            <div className="flex items-center gap-2 text-sm sm:text-base text-skin-muted mt-2">
              <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-skin-hue flex-shrink-0" strokeWidth={1.5} />
              <span>{config.email}</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
