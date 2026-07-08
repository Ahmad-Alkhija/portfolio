import { motion } from 'framer-motion';
import { HiBriefcase, HiLocationMarker, HiCalendar } from 'react-icons/hi';
import SectionTitle from './SectionTitle';
import { experiences } from '../constants/data';
import { useParallax } from '../hooks/useParallax';
import DataStream from './canvas/DataStream';

const experienceChildVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

const lineVariants = {
  hidden: { scaleY: 0 },
  visible: { scaleY: 1, transition: { duration: 1, ease: [0.25, 0.1, 0.25, 1], delay: 0 } },
};

const dotVariants = {
  hidden: { scale: 0 },
  visible: { scale: 1, transition: { duration: 0.3, ease: 'easeOut', delay: 0.25 } },
};

const cardVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: 'easeOut', delay: 0.45 } },
};

function ExperienceCard({ experience }) {
  return (
    <motion.div
      variants={experienceChildVariants}
      className="relative pl-8 md:pl-10 pb-12 last:pb-0"
    >
      {/* Timeline line */}
      <div className="absolute left-[7px] md:left-[9px] top-2 bottom-0 w-[1px] bg-slate/20">
        <motion.div
          variants={lineVariants}
          className="h-full w-full bg-gradient-to-b from-teal to-electric-blue origin-top"
        />
      </div>

      {/* Dot */}
      <motion.div
        variants={dotVariants}
        whileHover={{ scale: 1.5, boxShadow: '0 0 20px rgba(20, 184, 166, 0.6)' }}
        className="absolute left-0 top-1.5 w-[15px] h-[15px] md:w-[19px] md:h-[19px] rounded-full bg-almost-black border-2 border-teal z-10 cursor-pointer"
      />

      {/* Card */}
      <motion.div
        variants={cardVariants}
        className="glass rounded-2xl p-6 transition-all duration-300 hover:bg-overlay/[0.03] hover:-translate-y-0.5"
      >
        <div className="flex flex-wrap items-center gap-2 mb-1">
          <HiBriefcase className="w-4 h-4 text-teal" />
          <h3 className="text-lg font-display font-semibold text-fg">{experience.role}</h3>
        </div>

        <p className="text-light-gray font-medium mb-3">{experience.company}</p>

        <div className="flex flex-wrap items-center gap-3 mb-4 text-xs text-muted-gray">
          <span className="flex items-center gap-1">
            <HiCalendar className="w-3.5 h-3.5" />
            {experience.period}
          </span>
          <span className="flex items-center gap-1">
            <HiLocationMarker className="w-3.5 h-3.5" />
            {experience.location}
          </span>
        </div>

        <p className="text-sm text-muted-gray leading-relaxed mb-4">{experience.description}</p>

        <ul className="space-y-2">
          {experience.highlights.map((highlight, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-light-gray">
              <span className="w-1.5 h-1.5 rounded-full bg-teal/60 mt-1.5 shrink-0" />
              {highlight}
            </li>
          ))}
        </ul>
      </motion.div>
    </motion.div>
  );
}

export default function Experience() {
  const orbRef = useParallax(-0.2, 10);

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } },
  };

  return (
    <motion.section
      id="experience"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="py-24 md:py-32 section-padding relative overflow-hidden"
    >
      {/* Parallax background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-almost-black/40 via-deep-navy/10 to-almost-black/40 pointer-events-none" />

      {/* AI data stream background */}
      <DataStream />

      {/* Parallax decorative orb */}
      <div
        ref={orbRef}
        className="absolute top-1/3 right-0 w-[350px] h-[350px] bg-gradient-to-bl from-teal/[0.04] to-transparent rounded-full blur-3xl pointer-events-none"
      />

      <div className="max-w-4xl mx-auto relative z-10">
        <SectionTitle
          number="04"
          title="Experience"
          subtitle="Where I've Worked"
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {experiences.map((exp) => (
            <ExperienceCard key={exp.id} experience={exp} />
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
}
