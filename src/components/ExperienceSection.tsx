"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { experiences } from "@/data/experiences";
import { ArrowUpRight, ChevronDown, ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function ExperienceSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [showAll, setShowAll] = useState(false);
  const defaultVisibleCount = 2;

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray(".experience-card");
      
      cards.forEach((card: any, index) => {
        gsap.fromTo(
          card,
          {
            opacity: 0,
            y: 100,
            scale: 0.9,
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 80%",
              end: "top 20%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [showAll]);

  const visibleExperiences = showAll ? experiences : experiences.slice(0, defaultVisibleCount);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-8 bg-skin-fill"
    >
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-8 sm:mb-12 md:mb-16 hover-grad-text text-center"
        >
          Experience
        </motion.h2>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="space-y-8"
        >
          {visibleExperiences.map((exp, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className="experience-card group relative"
            >
              <div className="relative overflow-hidden rounded-xl md:rounded-2xl bg-skin-button-muted/50 p-4 sm:p-6 md:p-8 border border-skin-muted hover:border-skin-hue transition-all duration-300 hover:shadow-2xl hover:shadow-skin-hue/20">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 sm:gap-4 mb-4 sm:mb-6">
                  <div className="flex-1">
                    <motion.h3
                      whileHover={{ x: 5 }}
                      className="text-xl sm:text-2xl font-bold text-skin-base mb-2"
                    >
                      {exp.position}
                    </motion.h3>
                    <motion.a
                      href={exp.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      className="inline-flex items-center gap-2 text-base sm:text-lg text-skin-hue hover:text-skin-button-accent-hover transition-colors break-words"
                    >
                      {exp.company}
                      <ArrowUpRight className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
                    </motion.a>
                  </div>
                  <div className="text-left md:text-right">
                    <p className="text-sm sm:text-base text-skin-muted font-medium">{exp.duration}</p>
                  </div>
                </div>

                <ul className="space-y-2 sm:space-y-3 mb-4 sm:mb-6">
                  {exp.responsibilities.map((responsibility, idx) => (
                    <motion.li
                      key={idx}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.1 }}
                      className="flex items-start gap-2 sm:gap-3 text-sm sm:text-base text-skin-base"
                    >
                      <span className="text-skin-hue mt-1 flex-shrink-0">▹</span>
                      <span className="leading-relaxed">{responsibility}</span>
                    </motion.li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5 sm:gap-2 mt-4 sm:mt-6">
                  {exp.technologies.map((tech, idx) => (
                    <motion.span
                      key={idx}
                      whileHover={{ scale: 1.1, y: -2 }}
                      className={cn(
                        "px-2 sm:px-3 md:px-4 py-1 sm:py-1.5 md:py-2 rounded-full text-xs sm:text-sm font-medium",
                        "bg-skin-muted text-skin-base",
                        "border border-skin-hue/30",
                        "hover:bg-skin-hue hover:text-skin-inverted",
                        "transition-all duration-300"
                      )}
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>

                {/* Hover effect gradient */}
                <div className="absolute inset-0 bg-gradient-to-r from-skin-hue/0 via-skin-hue/5 to-skin-hue/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {experiences.length > defaultVisibleCount && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex justify-center mt-8"
          >
            <motion.button
              onClick={() => setShowAll(!showAll)}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className={cn(
                "inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full",
                "bg-skin-button-accent text-skin-inverted",
                "hover:bg-skin-button-accent-hover",
                "font-semibold transition-all duration-300",
                "shadow-md hover:shadow-lg",
                "text-sm sm:text-base"
              )}
            >
              {showAll ? (
                <>
                  Show Less
                  <ChevronUp className="w-5 h-5" />
                </>
              ) : (
                <>
                  Show More ({experiences.length - defaultVisibleCount} more)
                  <ChevronDown className="w-5 h-5" />
                </>
              )}
            </motion.button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
