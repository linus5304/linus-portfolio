"use client";

import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { skills, skillCategories } from "@/data/skills";
import { cn } from "@/lib/utils";
import * as ReactIconsFa from "react-icons/fa";
import * as ReactIconsSi from "react-icons/si";
import * as ReactIconsHi from "react-icons/hi";
import * as ReactIconsMd from "react-icons/md";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// Icon mapping function
const getIcon = (iconName?: string) => {
  if (!iconName) return null;
  
  // Try to find icon in different icon sets
  const iconSets = [
    ReactIconsFa,
    ReactIconsSi,
    ReactIconsHi,
    ReactIconsMd,
  ];
  
  for (const iconSet of iconSets) {
    if (iconName in iconSet) {
      const IconComponent = (iconSet as any)[iconName];
      return <IconComponent className="w-5 h-5" />;
    }
  }
  
  return null;
};

export default function SkillsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const skillItems = gsap.utils.toArray(".skill-item");
      
      skillItems.forEach((item: any, index) => {
        gsap.fromTo(
          item,
          {
            opacity: 0,
            scale: 0.5,
            rotation: -180,
          },
          {
            opacity: 1,
            scale: 1,
            rotation: 0,
            duration: 0.5,
            ease: "back.out(1.7)",
            scrollTrigger: {
              trigger: item,
              start: "top 90%",
              toggleActions: "play none none reverse",
            },
            delay: (index % 20) * 0.02,
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const groupedSkills = skillCategories.map((category) => ({
    category,
    skills: skills.filter((skill) => skill.category === category),
  }));

  return (
    <section
      ref={sectionRef}
      id="skills"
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
          Skills
        </motion.h2>

        <div className="space-y-8 sm:space-y-10 md:space-y-12">
          {groupedSkills.map((group, groupIndex) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: groupIndex * 0.1 }}
              className="space-y-3 sm:space-y-4"
            >
              <h3 className="text-xl sm:text-2xl font-bold text-skin-base mb-4 sm:mb-6">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2 sm:gap-3">
                {group.skills.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    className="skill-item"
                    whileHover={{ 
                      scale: 1.1, 
                      y: -5,
                      rotate: [0, -5, 5, -5, 0],
                    }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <div
                      className={cn(
                        "px-3 sm:px-4 py-2 sm:py-2.5 rounded-full",
                        "bg-skin-button-muted text-skin-base",
                        "border border-skin-muted",
                        "hover:bg-skin-hue hover:text-skin-inverted",
                        "hover:border-skin-hue",
                        "hover:shadow-lg hover:shadow-skin-hue/30",
                        "transition-all duration-300",
                        "cursor-pointer",
                        "font-medium text-sm sm:text-base",
                        "flex items-center gap-1.5 sm:gap-2"
                      )}
                    >
                      {skill.icon && (
                        <span className="flex-shrink-0">
                          {getIcon(skill.icon)}
                        </span>
                      )}
                      <span>{skill.name}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
