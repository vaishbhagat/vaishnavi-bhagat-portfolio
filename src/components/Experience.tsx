import { motion } from 'framer-motion';
import { experience, type Experience as Role } from '../data/portfolio';
import { EASE, SectionHeading } from './fx';

/** Work history set like closing credits: company in lights, results beside it. */
export default function Experience() {
  return (
    <>
      <SectionHeading kicker="In production" title="Experience" />
      <ol className="gutter">
        {experience.map((role) => (
          <Credit key={role.company} role={role} />
        ))}
      </ol>
    </>
  );
}

function Credit({ role }: { role: Role }) {
  return (
    <motion.li
      className="relative grid gap-x-14 gap-y-8 border-t border-white/12 py-10 last:border-b sm:py-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-12% 0px' }}
      transition={{ duration: 0.9, ease: EASE }}
    >
      <motion.span
        aria-hidden
        className="absolute -top-px inset-x-0 h-px origin-left"
        style={{ background: role.accent }}
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.6, ease: EASE }}
      />
      <div>
        <p className="text-sm font-medium text-mist">
          {role.period} · {role.place}
        </p>
        <h3 className="mt-3 font-display text-[clamp(2.6rem,5.6vw,5rem)] leading-[0.88] tracking-wide text-bone">{role.company}</h3>
        <p className="mt-3 text-base font-semibold" style={{ color: role.accent }}>
          {role.role}
        </p>
        <p className="mt-4 max-w-md font-serif text-2xl italic leading-snug text-bone/90">{role.summary}</p>
        <p className="mt-6 text-sm text-mist">{role.stack.join(' / ')}</p>
      </div>
      <div>
        <dl className="grid grid-cols-2 gap-x-8 gap-y-7">
          {role.metrics.map((m, i) => (
            <motion.div
              key={m.label}
              className="flex flex-col-reverse justify-end"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-8% 0px' }}
              transition={{ duration: 0.7, delay: 0.15 + i * 0.08, ease: EASE }}
            >
              <dt className="mt-1 text-sm leading-snug text-mist">{m.label}</dt>
              <dd className="font-display text-6xl leading-none text-bone sm:text-7xl">{m.value}</dd>
            </motion.div>
          ))}
        </dl>
        <ul className="mt-9 space-y-3">
          {role.points.map((p) => (
            <li key={p} className="flex gap-3 text-[15px] leading-relaxed text-bone/80">
              <span aria-hidden className="mt-[0.7em] h-px w-4 shrink-0" style={{ background: role.accent }} />
              {p}
            </li>
          ))}
        </ul>
      </div>
    </motion.li>
  );
}
