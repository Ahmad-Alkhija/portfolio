import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiTwitter, FiHeart } from 'react-icons/fi';
import { personalInfo } from '../constants/data';
import { useParallax } from '../hooks/useParallax';

const socialLinks = [
  { icon: FiGithub, href: personalInfo.social.github, label: 'GitHub' },
  { icon: FiLinkedin, href: personalInfo.social.linkedin, label: 'LinkedIn' },
  { icon: FiTwitter, href: personalInfo.social.twitter, label: 'Twitter' },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const orbRef = useParallax(-0.15, 8);

  return (
    <motion.footer
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="border-t border-border/5 section-padding relative overflow-hidden"
    >
      {/* Parallax decorative orb */}
      <div
        ref={orbRef}
        className="absolute -bottom-20 -right-20 w-[300px] h-[300px] bg-gradient-to-bl from-teal/[0.03] to-transparent rounded-full blur-3xl pointer-events-none"
      />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <button
            onClick={scrollToTop}
            className="text-xl font-display font-bold text-fg hover:text-teal transition-colors duration-300"
          >
            AA<span className="text-teal">.</span>
          </button>

          {/* Social */}
          <div className="flex items-center gap-4">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-gray hover:text-teal transition-colors duration-200"
                aria-label={link.label}
              >
                <link.icon className="w-5 h-5" />
              </a>
            ))}
          </div>

          {/* Copyright */}
          <p className="text-sm text-muted-gray flex items-center gap-1">
            &copy; {new Date().getFullYear()} {personalInfo.name}. Built with
            <FiHeart className="w-3.5 h-3.5 text-teal mx-0.5" />
            for intelligent systems.
          </p>
        </div>
      </div>
    </motion.footer>
  );
}
