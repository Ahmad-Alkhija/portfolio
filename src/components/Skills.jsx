import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import SectionTitle from './SectionTitle';
import { skillCategories } from '../constants/data';
import { useParallax } from '../hooks/useParallax';
import DataStream from './canvas/DataStream';

function SkillBar({ name, level, icon: Icon, index }) {
  const [isHovered, setIsHovered] = useState(false);
  const [barProgress, setBarProgress] = useState(0);
  const barRef = useRef(null);

  useEffect(() => {
    const element = barRef.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Animate the bar filling up
          let start = 0;
          const duration = 1200;
          const step = level / (duration / 16);
          const timer = setInterval(() => {
            start += step;
            if (start >= level) {
              setBarProgress(level);
              clearInterval(timer);
            } else {
              setBarProgress(start);
            }
          }, 16);
          observer.unobserve(element);
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [level]);

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      ref={barRef}
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          {Icon && (
            <div className={`relative transition-all duration-300 ${isHovered ? 'scale-110' : ''}`}>
              <Icon className={`w-4 h-4 transition-all duration-300 ${
                isHovered ? 'text-teal drop-shadow-[0_0_6px_rgba(20,184,166,0.6)]' : 'text-muted-gray'
              }`} />
            </div>
          )}
          <span className="text-sm text-light-gray group-hover:text-fg transition-colors duration-300">{name}</span>
        </div>
        <motion.span
          className="text-xs font-mono text-muted-gray tabular-nums"
          animate={{ opacity: isHovered ? 1 : 0.6 }}
        >
          {Math.round(barProgress)}%
        </motion.span>
      </div>
      <div className="h-[3px] bg-slate/20 rounded-full overflow-hidden relative">
        {/* Shimmer effect on hover */}
        {isHovered && (
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: '400%' }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-0 w-1/4 bg-gradient-to-r from-transparent via-white/20 to-transparent"
          />
        )}
        <motion.div
          className="h-full bg-gradient-to-r from-teal to-electric-blue rounded-full transition-shadow duration-300"
          animate={{
            width: `${barProgress}%`,
            boxShadow: isHovered
              ? '0 0 8px rgba(20,184,166,0.5), 0 0 16px rgba(20,184,166,0.2)'
              : '0 0 0px rgba(20,184,166,0)',
          }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
        />
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const decorativeRef = useParallax(-0.2, 10);
  const orbRef = useParallax(-0.1, 6);

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.08 } },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
  };

  return (
    <motion.section
      id="skills"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="py-24 md:py-32 section-padding relative overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-almost-black/40 via-deep-navy/10 to-almost-black/40 pointer-events-none" />

      {/* AI data stream background */}
      <DataStream />

      {/* Parallax decorative elements */}
      <div
        ref={decorativeRef}
        className="absolute top-1/3 right-0 w-96 h-96 bg-gradient-to-bl from-teal/5 to-transparent rounded-full blur-3xl pointer-events-none"
      />
      <div
        ref={orbRef}
        className="absolute bottom-1/4 -left-24 w-[300px] h-[300px] bg-gradient-to-tr from-electric-blue/[0.04] to-transparent rounded-full blur-3xl pointer-events-none"
      />

      <div className="max-w-6xl mx-auto relative z-10">
        <SectionTitle
          number="02"
          title="Skills & Expertise"
          subtitle="What I Know"
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {skillCategories.map((category) => (
            <motion.div
              key={category.title}
              variants={cardVariants}
              className="glass rounded-2xl p-6 transition-all duration-300 hover:bg-overlay/[0.03] hover:-translate-y-0.5"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal/20 to-electric-blue/20 flex items-center justify-center">
                  <category.icon className="w-5 h-5 text-teal" />
                </div>
                <h3 className="text-lg font-display font-semibold text-fg">
                  {category.title}
                </h3>
              </div>

              <div className="space-y-4">
                {category.skills.map((skill, i) => (
                  <SkillBar
                    key={skill.name}
                    name={skill.name}
                    level={skill.level}
                    icon={skill.icon}
                    index={i}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
}
