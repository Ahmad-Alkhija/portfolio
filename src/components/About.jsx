import { useState } from 'react';
import { motion } from 'framer-motion';
import { HiAcademicCap, HiCode, HiLightBulb } from 'react-icons/hi';
import SectionTitle from './SectionTitle';
import { personalInfo, timeline } from '../constants/data';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { useParallax } from '../hooks/useParallax';
import DataStream from './canvas/DataStream';

function TimelineItem({ item, index }) {
  const { ref, isInView } = useScrollAnimation({ threshold: 0.2 });

  return (
    <div
      ref={ref}
      className="relative pl-8 md:pl-10 pb-12 last:pb-0"
    >
      {/* Timeline line */}
      <div className="absolute left-[7px] md:left-[9px] top-2 bottom-0 w-[1px] bg-slate/30">
        <motion.div
          initial={{ scaleY: 0 }}
          animate={isInView ? { scaleY: 1 } : { scaleY: 0 }}
          transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
          className="h-full w-full bg-gradient-to-b from-teal to-electric-blue origin-top"
        />
      </div>

      {/* Dot */}
      <motion.div
        initial={{ scale: 0 }}
        animate={isInView ? { scale: 1 } : { scale: 0 }}
        whileHover={{ scale: 1.5, boxShadow: '0 0 20px rgba(20, 184, 166, 0.6)' }}
        transition={{ duration: 0.4, delay: 0.2 }}
        className="absolute left-0 top-1.5 w-[15px] h-[15px] md:w-[19px] md:h-[19px] rounded-full bg-almost-black border-2 border-teal z-10 cursor-pointer"
      />

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <span className="text-teal text-sm font-mono">{item.year}</span>
        <h3 className="text-lg md:text-xl font-display font-semibold text-fg mt-1">{item.title}</h3>
        <p className="text-light-gray text-sm md:text-base mt-1">{item.subtitle}</p>
        <p className="text-muted-gray text-sm mt-2 leading-relaxed">{item.description}</p>
      </motion.div>
    </div>
  );
}

export default function About() {
  const { ref: bioRef, isInView: bioInView } = useScrollAnimation();
  const orb1Ref = useParallax(-0.15, 8);
  const orb2Ref = useParallax(-0.25, 14);
  const [portraitError, setPortraitError] = useState(false);

  return (
    <motion.section
      id="about"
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
        className="absolute -top-32 -right-32 w-[500px] h-[500px] bg-gradient-to-bl from-teal/[0.04] to-transparent rounded-full blur-3xl pointer-events-none"
      />
      <div
        ref={orb2Ref}
        className="absolute -bottom-40 -left-32 w-[400px] h-[400px] bg-gradient-to-tr from-electric-blue/[0.03] to-transparent rounded-full blur-3xl pointer-events-none"
      />

      <div className="max-w-6xl mx-auto relative z-10">
        <SectionTitle
          number="01"
          title="About Me"
          subtitle="Who I Am"
        />

        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Bio */}
          <div className="lg:col-span-3">
            <motion.div
              ref={bioRef}
              initial={{ opacity: 0, y: 20 }}
              animate={bioInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-lg md:text-xl text-fg font-display font-medium leading-relaxed mb-6">
                I engineer intelligent systems that bridge the gap between cutting-edge AI research and practical applications.
              </p>
              <p className="text-muted-gray leading-relaxed mb-6">
                With expertise spanning deep learning, computer vision, and generative AI, I transform complex problems into elegant, scalable solutions. My work focuses on building systems that don't just work — they push boundaries.
              </p>
              <p className="text-muted-gray leading-relaxed mb-8">
                I believe in engineering over buzzwords, depth over marketing, and technical excellence over fancy claims. Every project is an opportunity to solve something meaningful.
              </p>

              {/* Philosophy cards */}
              <div className="grid sm:grid-cols-3 gap-4">
                {[
                  { icon: HiAcademicCap, title: 'Research', description: 'Published work on diffusion models and generative AI' },
                  { icon: HiCode, title: 'Engineering', description: 'Production ML systems serving millions of requests' },
                  { icon: HiLightBulb, title: 'Innovation', description: 'Building the next generation of AI applications' },
                ].map((item) => (
                  <div key={item.title} className="glass rounded-xl p-4 transition-all duration-300 hover:bg-overlay/5 hover:-translate-y-0.5">
                    <item.icon className="w-5 h-5 text-teal mb-2" />
                    <h4 className="text-fg font-medium text-sm mb-1">{item.title}</h4>
                    <p className="text-muted-gray text-xs leading-relaxed">{item.description}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Photo placeholder & Timeline */}
          <div className="lg:col-span-2">
            {/* Photo placeholder */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass rounded-2xl p-6 mb-8 text-center"
            >
              <div className="relative w-40 h-40 mx-auto rounded-2xl overflow-hidden mb-4 ring-1 ring-border/10 bg-gradient-to-br from-teal/20 to-electric-blue/20 flex items-center justify-center">
                {portraitError ? (
                  <span className="text-3xl">👤</span>
                ) : (
                  <img
                    src={personalInfo.portraitPlaceholder}
                    alt={`Portrait of ${personalInfo.name}`}
                    loading="lazy"
                    className="w-full h-full object-cover"
                    onError={() => setPortraitError(true)}
                  />
                )}
              </div>
              <p className="text-xs text-muted-gray leading-relaxed">Professional portrait</p>
            </motion.div>

            {/* Timeline */}
            <div>
              <h3 className="text-sm font-mono text-muted-gray mb-6 tracking-wider uppercase">Journey</h3>
              {timeline.map((item, i) => (
                <TimelineItem key={item.year} item={item} index={i} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
