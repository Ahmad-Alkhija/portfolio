import { motion } from 'framer-motion';
import { HiAcademicCap } from 'react-icons/hi';
import SectionTitle from './SectionTitle';
import { education } from '../constants/data';
import { useParallax } from '../hooks/useParallax';
import DataStream from './canvas/DataStream';

function EducationCard({ item }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
      }}
      className="glass rounded-2xl p-6 md:p-8 transition-all duration-300 hover:bg-overlay/[0.03] hover:-translate-y-0.5"
    >
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-teal/20 to-electric-blue/20 flex items-center justify-center shrink-0">
          <HiAcademicCap className="w-6 h-6 text-teal" />
        </div>
        <div className="min-w-0">
          <h3 className="text-lg font-display font-semibold text-fg mb-1">{item.degree}</h3>
          <p className="text-teal text-sm font-medium mb-2">{item.institution}</p>
          <p className="text-xs text-muted-gray font-mono mb-3">{item.period}</p>
          <p className="text-sm text-muted-gray leading-relaxed mb-3">{item.description}</p>
          <ul className="space-y-1.5">
            {item.highlights.map((h, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-light-gray">
                <span className="w-1.5 h-1.5 rounded-full bg-electric-blue/60 mt-1.5 shrink-0" />
                {h}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
}

export default function Education() {
  const orb1Ref = useParallax(-0.1, 6);
  const orb2Ref = useParallax(-0.2, 12);

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } },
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
      <div
        ref={orb1Ref}
        className="absolute top-0 right-0 w-[400px] h-[400px] bg-gradient-to-bl from-electric-blue/[0.03] to-transparent rounded-full blur-3xl pointer-events-none"
      />
      <div
        ref={orb2Ref}
        className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-gradient-to-tr from-teal/[0.03] to-transparent rounded-full blur-3xl pointer-events-none"
      />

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
          {education.map((item) => (
            <EducationCard key={item.id} item={item} />
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
}
