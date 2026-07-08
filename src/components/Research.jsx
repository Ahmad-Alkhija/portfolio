import { motion } from 'framer-motion';
import SectionTitle from './SectionTitle';
import { researchInterests } from '../constants/data';
import { useParallax } from '../hooks/useParallax';
import DataStream from './canvas/DataStream';

export default function Research() {
  const orbRef = useParallax(-0.18, 10);

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.06 } },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
  };

  return (
    <motion.section
      id="research"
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
        className="absolute bottom-1/4 -left-32 w-[450px] h-[450px] bg-gradient-to-tr from-violet-500/[0.03] to-transparent rounded-full blur-3xl pointer-events-none"
      />

      <div className="max-w-6xl mx-auto relative z-10">
        <SectionTitle
          number="06"
          title="Research Interests"
          subtitle="What I Explore"
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6"
        >
          {researchInterests.map((interest) => (
            <motion.div
              key={interest.title}
              variants={cardVariants}
              className="group relative glass rounded-2xl p-6 overflow-hidden transition-all duration-300 hover:bg-overlay/[0.03] hover:-translate-y-0.5"
            >
              {/* Gradient accent */}
              <div
                className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${interest.gradient} opacity-60`}
              />

              <div className="relative z-10">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${interest.gradient} bg-opacity-10 flex items-center justify-center mb-4`}>
                  <interest.icon className="w-5 h-5 text-fg" />
                </div>
                <h3 className="text-lg font-display font-semibold text-fg mb-2">{interest.title}</h3>
                <p className="text-sm text-muted-gray leading-relaxed">{interest.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
}
