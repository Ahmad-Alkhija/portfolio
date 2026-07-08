import { motion } from 'framer-motion';

export default function SectionTitle({ number, title, subtitle }) {
  return (
    <div className="mb-16 md:mb-20">
      <motion.span
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-teal font-mono text-sm tracking-widest uppercase block mb-2"
      >
        {number && <span className="text-muted-gray mr-2">// {number}</span>}
        {subtitle}
      </motion.span>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-fg"
      >
        {title}
      </motion.h2>
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="h-1 w-20 bg-gradient-to-r from-teal to-electric-blue mt-4 rounded-full origin-left"
      />
    </div>
  );
}
