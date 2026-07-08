import { useState } from 'react';
import { motion } from 'framer-motion';
import SectionTitle from './SectionTitle';
import { skillCategories } from '../constants/data';
import { useParallax } from '../hooks/useParallax';
import DataStream from './canvas/DataStream';

function SkillBar({ name, level, icon: Icon, index }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          {Icon && <Icon className="w-4 h-4 text-muted-gray group-hover:text-teal transition-colors duration-300" />}
          <span className="text-sm text-light-gray group-hover:text-fg transition-colors duration-300">{name}</span>
        </div>
        <span className="text-xs font-mono text-muted-gray">{level}%</span>
      </div>
      <div className="h-[3px] bg-slate/20 rounded-full overflow-hidden">
        <motion.div
          key={isHovered ? `hover-${index}` : `idle-${index}`}
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{
            duration: 0.8,
            delay: isHovered ? 0 : index * 0.05 + 0.2,
            ease: [0.25, 0.1, 0.25, 1],
          }}
          className={`h-full bg-gradient-to-r from-teal to-electric-blue rounded-full transition-shadow duration-300 ${
            isHovered ? 'shadow-[0_0_8px_rgba(20,184,166,0.5)]' : ''
          }`}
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
