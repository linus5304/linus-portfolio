"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { config } from "@/data/config";
import { ArrowDown } from "lucide-react";
import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { FaX } from "react-icons/fa6";

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const titleRef = useRef<HTMLParagraphElement>(null);
  const [imageLoaded, setImageLoaded] = useState(false);
  
  // Get initials from name (first letter of each word)
  const getInitials = () => {
    return config.name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase();
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate name
      gsap.fromTo(
        nameRef.current,
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1, ease: "power3.out" }
      );

      // Animate title
      gsap.fromTo(
        titleRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1, delay: 0.3, ease: "power3.out" }
      );

      // Floating animation for profile image
      gsap.to(".profile-image", {
        y: -10,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut",
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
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
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 md:px-8 py-16 sm:py-20 md:py-24 overflow-hidden"
    >
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-skin-hue/10 via-transparent to-skin-hue/5 animate-pulse" />
      
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-7xl w-full grid md:grid-cols-2 gap-8 md:gap-12 items-center z-10"
      >
        <div className="space-y-4 md:space-y-6 text-center md:text-left">
          <motion.h1
            ref={nameRef}
            variants={itemVariants}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-bold hover-grad-text"
          >
            {config.name}
          </motion.h1>
          
          <motion.p
            ref={titleRef}
            variants={itemVariants}
            className="text-xl sm:text-2xl md:text-3xl text-skin-muted font-medium"
          >
            {config.title}
          </motion.p>

          <motion.p
            variants={itemVariants}
            className="text-base sm:text-lg text-skin-muted max-w-2xl mx-auto md:mx-0 leading-relaxed"
          >
            {config.description}
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-wrap gap-3 md:gap-4 mt-6 md:mt-8 justify-center md:justify-start"
          >
            {config.profiles.map((profile, index) => {
              const getIcon = () => {
                switch (profile.network) {
                  case "GitHub":
                    return <FiGithub size={24} strokeWidth={1.5} />;
                  case "LinkedIn":
                    return <FiLinkedin size={24} strokeWidth={1.5} />;
                  case "Twitter":
                    return <FaX size={24} strokeWidth={1.5} />;
                  case "Email":
                    return <FiMail size={24} strokeWidth={1.5} />;
                  default:
                    return null;
                }
              };

              return (
                <motion.a
                  key={profile.network}
                  href={profile.url}
                  target={profile.network === "Email" ? undefined : "_blank"}
                  rel={profile.network === "Email" ? undefined : "noopener noreferrer"}
                  whileHover={{ scale: 1.1, y: -5, rotate: 5 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-2.5 md:p-3 rounded-full bg-skin-button-muted transition-colors duration-300 flex items-center justify-center text-skin-hue border border-skin-hue/30 hover:border-skin-hue"
                  aria-label={profile.network}
                >
                  {getIcon()}
                </motion.a>
              );
            })}
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="mt-8 md:mt-12"
          >
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 px-6 md:px-8 py-3 md:py-4 bg-skin-button-accent text-skin-inverted rounded-full font-semibold hover:bg-skin-button-accent-hover transition-colors duration-300 text-sm md:text-base"
            >
              View My Projects
              <ArrowDown className="w-4 h-4 md:w-5 md:h-5 animate-bounce" />
            </motion.a>
          </motion.div>
        </div>

        <motion.div
          variants={itemVariants}
          className="flex justify-center items-center mt-8 md:mt-0"
        >
          <motion.div
            className="relative"
            whileHover={{ scale: 1.05, rotate: 5 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-skin-hue to-skin-button-accent rounded-full blur-2xl opacity-50 animate-pulse" />
            <div className="relative profile-image">
              <div className="w-[200px] h-[200px] sm:w-[250px] sm:h-[250px] md:w-[300px] md:h-[300px] lg:w-[400px] lg:h-[400px] rounded-full border-2 md:border-4 border-skin-hue shadow-2xl bg-skin-button-muted flex items-center justify-center overflow-hidden">
                {imageLoaded ? (
                  <img
                    src="/profile.png"
                    alt={config.name}
                    className="rounded-full object-cover w-full h-full"
                  />
                ) : (
                  <>
                    <div className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-skin-hue">
                      {getInitials()}
                    </div>
                    {/* Try to load image in background */}
                    <img
                      src="/profile.png"
                      alt=""
                      className="hidden"
                      onLoad={() => setImageLoaded(true)}
                      onError={() => {
                        // Image doesn't exist, keep showing initials
                        setImageLoaded(false);
                      }}
                    />
                  </>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ArrowDown className="w-6 h-6 text-skin-muted" />
      </motion.div>
    </section>
  );
}
