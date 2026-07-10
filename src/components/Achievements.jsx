import { motion } from 'framer-motion';
import SectionTitle from './SectionTitle';
import { achievements } from '../constants/data';
import { useParallax } from '../hooks/useParallax';
import DataStream from './canvas/DataStream';

export default function Achievements() {
  const orb1Ref = useParallax(-0.12, 8);
  const orb2Ref = useParallax(-0.22, 14);

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.07 } },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
  };

  return (
    <motion.section
      id="achievements"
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
        className="absolute top-1/4 -right-32 w-[350px] h-[350px] bg-gradient-to-bl from-teal/[0.04] to-transparent rounded-full blur-3xl pointer-events-none"
      />
      <div
        ref={orb2Ref}
        className="absolute bottom-1/3 -left-24 w-[250px] h-[250px] bg-gradient-to-tr from-electric-blue/[0.03] to-transparent rounded-full blur-3xl pointer-events-none"
      />

      <div className="max-w-5xl mx-auto relative z-10">
        <SectionTitle
          number="07"
          title="Achievements"
          subtitle="Milestones"
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-4 md:gap-6"
        >
          {achievements.map((achievement) => (
            <motion.div
              key={achievement.id}
              variants={cardVariants}
              whileHover={{ scale: 1.02 }}
              className="group glass rounded-2xl p-6 transition-all duration-500 hover:bg-overlay/[0.03] hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(20,184,166,0.06)]"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal/20 to-electric-blue/20 flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(20,184,166,0.2)] transition-all duration-300">
                  <achievement.icon className="w-5 h-5 text-teal group-hover:text-electric-blue transition-colors duration-300" />
                </div>
                <div>
                  <h3 className="text-base font-display font-semibold text-fg mb-1 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-teal group-hover:to-electric-blue transition-all duration-300">{achievement.title}</h3>
                  <p className="text-xs text-muted-gray font-mono mb-2 group-hover:text-teal/70 transition-colors duration-300">{achievement.organization}</p>
                  <p className="text-sm text-muted-gray leading-relaxed group-hover:text-light-gray transition-colors duration-300">{achievement.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
}
