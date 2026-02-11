"use client";

import { motion } from "framer-motion";
import { config } from "@/data/config";
import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { FaX } from "react-icons/fa6";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const getIcon = (network: string) => {
    switch (network) {
      case "GitHub":
        return <FiGithub size={20} strokeWidth={1.5} />;
      case "LinkedIn":
        return <FiLinkedin size={20} strokeWidth={1.5} />;
      case "Twitter":
        return <FaX size={20} strokeWidth={1.5} />;
      case "Email":
        return <FiMail size={20} strokeWidth={1.5} />;
      default:
        return null;
    }
  };

  return (
    <footer className="py-8 sm:py-10 md:py-12 px-4 sm:px-6 md:px-8 bg-skin-button-muted/30 border-t border-skin-muted">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-skin-muted text-center md:text-left"
          >
            © {currentYear} {config.name}. All rights reserved.
          </motion.p>

          <div className="flex items-center gap-2 sm:gap-3 md:gap-4">
            {config.profiles.map((profile, index) => (
              <motion.a
                key={profile.network}
                href={profile.url}
                target={profile.network === "Email" ? undefined : "_blank"}
                rel={profile.network === "Email" ? undefined : "noopener noreferrer"}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.2, y: -5, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                className="p-2 sm:p-2.5 md:p-3 rounded-full bg-skin-button-muted text-skin-hue transition-colors flex items-center justify-center border border-skin-hue/30 hover:border-skin-hue"
                aria-label={profile.network}
              >
                {getIcon(profile.network)}
              </motion.a>
            ))}
          </div>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-center text-skin-muted text-xs sm:text-sm mt-6 sm:mt-8"
        >
          Built with Next.js, Framer Motion, and GSAP
        </motion.p>
      </div>
    </footer>
  );
}
