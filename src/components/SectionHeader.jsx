import { motion } from 'framer-motion';

export default function SectionHeader({ eyebrow, title, accent, description, align = 'left' }) {
  const alignClasses =
    align === 'center' ? 'text-center items-center mx-auto max-w-2xl' : 'text-left items-start max-w-2xl';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`flex flex-col gap-3 mb-12 md:mb-16 ${alignClasses}`}
    >
      <div className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
        <span className="h-[1px] w-6 bg-gradient-to-r from-[#8B5CF6] to-[#22D3EE]" aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight text-white leading-[1.1]">
        {title}{' '}
        {accent && <span className="text-gradient">{accent}</span>}
      </h2>
      {description && (
        <p className="text-sm sm:text-base text-slate-400 leading-relaxed mt-1">
          {description}
        </p>
      )}
    </motion.div>
  );
}
