"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects } from "@/data/projects";
import { ExternalLink, Github, Folder } from "lucide-react";
import { cn } from "@/lib/utils";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function ProjectsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray(".project-card");
      
      cards.forEach((card: any, index) => {
        gsap.fromTo(
          card,
          {
            opacity: 0,
            y: 80,
            rotateX: -15,
          },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [showAll]);

  const visibleProjects = showAll ? projects : projects.slice(0, 2);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-8 bg-skin-button-muted/20"
    >
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-8 sm:mb-12 md:mb-16 hover-grad-text text-center"
        >
          Projects
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {visibleProjects.map((project, index) => (
            <motion.div
              key={index}
              className="project-card group"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="relative h-full min-h-[300px] sm:min-h-[350px] md:min-h-[400px] rounded-xl md:rounded-2xl bg-skin-button-muted/50 p-4 sm:p-5 md:p-6 border border-skin-muted hover:border-skin-hue transition-all duration-300 hover:shadow-2xl hover:shadow-skin-hue/20 overflow-hidden">
                {/* Animated background gradient on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-skin-hue/0 via-skin-hue/5 to-skin-hue/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative z-10 h-full flex flex-col">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 sm:gap-4 mb-4">
                    <div className="flex items-center gap-2 sm:gap-3">
                      <Folder className="w-5 h-5 sm:w-6 sm:h-6 text-skin-hue flex-shrink-0" strokeWidth={1.5} />
                      <motion.h3
                        whileHover={{ x: 5 }}
                        className="text-xl sm:text-2xl font-bold text-skin-base"
                      >
                        {project.name}
                      </motion.h3>
                    </div>
                    <div className="flex gap-2">
                      {project.github && (
                        <motion.a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.2, rotate: 5 }}
                          whileTap={{ scale: 0.9 }}
                          className="p-2 rounded-lg bg-skin-muted hover:bg-skin-hue text-skin-base hover:text-skin-inverted transition-colors"
                        >
                          <Github className="w-5 h-5" />
                        </motion.a>
                      )}
                      {project.isActive && (
                        <motion.a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.2, rotate: -5 }}
                          whileTap={{ scale: 0.9 }}
                          className="p-2 rounded-lg bg-skin-muted hover:bg-skin-hue text-skin-base hover:text-skin-inverted transition-colors"
                        >
                          <ExternalLink className="w-5 h-5" />
                        </motion.a>
                      )}
                    </div>
                  </div>

                  <p className="text-sm sm:text-base text-skin-muted mb-4 leading-relaxed flex-grow">
                    {project.description}
                  </p>

                  <ul className="space-y-2 mb-6">
                    {project.highlights.map((highlight, idx) => (
                      <motion.li
                        key={idx}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.05 }}
                        className="text-sm text-skin-base flex items-center gap-2"
                      >
                        <span className="text-skin-hue">▹</span>
                        {highlight}
                      </motion.li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5 sm:gap-2 mt-auto">
                    {Object.entries(project.stack).slice(0, 4).map(([tech, icon], idx) => (
                      <motion.span
                        key={idx}
                        whileHover={{ scale: 1.1, y: -2 }}
                        className={cn(
                          "px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-xs font-medium",
                          "bg-skin-muted text-skin-base",
                          "border border-skin-hue/30",
                          "hover:bg-skin-hue hover:text-skin-inverted",
                          "transition-all duration-300"
                        )}
                      >
                        {tech}
                      </motion.span>
                    ))}
                    {Object.keys(project.stack).length > 4 && (
                      <span className="px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-xs font-medium bg-skin-muted text-skin-muted">
                        +{Object.keys(project.stack).length - 4} more
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {projects.length > 2 && (
          <motion.button
            onClick={() => setShowAll(!showAll)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="mt-6 sm:mt-8 mx-auto block px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-skin-button-accent text-skin-inverted font-semibold hover:bg-skin-button-accent-hover transition-colors text-sm sm:text-base"
          >
            {showAll ? "Show Less" : `Show More (${projects.length - 2} more)`}
          </motion.button>
        )}
      </div>
    </section>
  );
}
