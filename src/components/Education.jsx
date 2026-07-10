import { motion } from 'framer-motion';
import { HiAcademicCap } from 'react-icons/hi';
import SectionTitle from './SectionTitle';
import { education } from '../constants/data';
import { useParallax } from '../hooks/useParallax';
import DataStream from './canvas/DataStream';

function EducationCard({ item, index }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
      }}
      className="group glass rounded-2xl p-6 md:p-8 transition-all duration-500 hover:bg-overlay/[0.03] hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(20,184,166,0.08)]"
      style={{
        transformStyle: 'preserve-3d',
      }}
    >
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-teal/20 to-electric-blue/20 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300 group-hover:shadow-[0_0_20px_rgba(20,184,166,0.2)]">
          <HiAcademicCap className="w-6 h-6 text-teal" />
        </div>
        <div className="min-w-0">
          <h3 className="text-lg font-display font-semibold text-fg mb-1 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-teal group-hover:to-electric-blue transition-all duration-300">{item.degree}</h3>
          <p className="text-teal text-sm font-medium mb-2">{item.institution}</p>
          <p className="text-xs text-muted-gray font-mono mb-3">{item.period}</p>
          <p className="text-sm text-muted-gray leading-relaxed mb-3">{item.description}</p>
          <ul className="space-y-1.5">
            {item.highlights.map((h, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-light-gray group-hover:text-fg/80 transition-colors duration-300">
                <span className="w-1.5 h-1.5 rounded-full bg-electric-blue/60 mt-1.5 shrink-0 group-hover:bg-teal transition-colors duration-300" />
                {h}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
}

function EducationDecorOrbs() {
  const orb1Ref = useParallax(-0.1, 6);
  const orb2Ref = useParallax(-0.2, 12);

  return (
    <>
      <div
        ref={orb1Ref}
        className="absolute top-0 right-0 w-[400px] h-[400px] bg-gradient-to-bl from-electric-blue/[0.03] to-transparent rounded-full blur-3xl pointer-events-none"
      />
      <div
        ref={orb2Ref}
        className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-gradient-to-tr from-teal/[0.03] to-transparent rounded-full blur-3xl pointer-events-none"
      />
    </>
  );
}

export default function Education() {
  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.15 } },
  };

  return (
    <motion.section
      id="education"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="py-24 md:py-32 section-padding relative overflow-hidden"
    >
      {/* Background — semi-transparent to show 3D brain behind */}
      <div className="absolute inset-0 bg-gradient-to-b from-almost-black/40 via-deep-navy/[0.04] to-almost-black/40 pointer-events-none" />

      {/* AI data stream background */}
      <DataStream />

      {/* Parallax decorative orbs */}
      <EducationDecorOrbs />

      <div className="max-w-4xl mx-auto relative z-10">
        <SectionTitle
          number="05"
          title="Education"
          subtitle="My Learning Path"
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="space-y-6"
        >
          {education.map((item, i) => (
            <EducationCard key={item.id} item={item} index={i} />
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
}
