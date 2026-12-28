import type { ReactNode } from 'react';
import type { Palette, Project } from '../data/portfolio';

/**
 * Generated "key art" for thumbnails — layered gradients, light falloff and a motif.
 * No stock imagery: every card is art-directed from its palette.
 */
export function PosterBackdrop({ palette, children, className = '' }: { palette: Palette; children?: ReactNode; className?: string }) {
  return (
    <div
      className={`absolute inset-0 overflow-hidden ${className}`}
      style={{
        background: `radial-gradient(120% 90% at 85% 10%, ${palette.via} 0%, transparent 60%),
          radial-gradient(90% 80% at 0% 100%, ${palette.from} 0%, transparent 70%),
          linear-gradient(160deg, ${palette.from} 0%, ${palette.to} 100%)`,
      }}
    >
      <div
        aria-hidden
        className="absolute -right-1/4 -top-1/3 h-[140%] w-[70%] rotate-[18deg] opacity-40 blur-2xl"
        style={{ background: `linear-gradient(90deg, transparent, ${palette.accent}55, transparent)` }}
      />
      <div aria-hidden className="absolute inset-0 opacity-[0.18] [background-image:repeating-linear-gradient(0deg,rgba(255,255,255,0.06)_0px,rgba(255,255,255,0.06)_1px,transparent_1px,transparent_4px)]" />
      {children}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
    </div>
  );
}

/** Motif illustration for each Original, drawn from what the project does. */
export function ProjectArt({ project, className = '' }: { project: Project; className?: string }) {
  const a = project.palette.accent;
  return (
    <PosterBackdrop palette={project.palette} className={className}>
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMin slice" className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <radialGradient id={`g-${project.id}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={a} stopOpacity="0.55" />
            <stop offset="100%" stopColor={a} stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="290" cy="120" r="130" fill={`url(#g-${project.id})`} />
        {/* pulled in from the edge so nothing clips on squarer cards */}
        <g transform="translate(14 -8) scale(0.86)">
        {project.motif === 'resume' && (
          <g fill="none" stroke={a} strokeLinecap="round">
            <path d="M212 34 h84 l28 28 v134 h-112 z" strokeWidth="2" strokeLinejoin="round" />
            <path d="M296 34 v28 h28" strokeWidth="2" strokeLinejoin="round" />
            <circle cx="236" cy="66" r="11" strokeWidth="2" />
            {[92, 108, 124, 148, 164].map((y, i) => (
              <line key={y} x1="228" x2={[306, 290, 300, 306, 274][i]} y1={y} y2={y} strokeWidth="4" strokeOpacity={i % 2 ? 0.35 : 0.65} />
            ))}
            <line className="scan-line" x1="198" x2="338" y1="84" y2="84" strokeWidth="2" />
            <path d="M352 96 l5 14 l14 5 l-14 5 l-5 14 l-5 -14 l-14 -5 l14 -5 z" fill={a} stroke="none" />
          </g>
        )}
        {project.motif === 'traffic' && (
          <g fill="none" stroke={a}>
            <path d="M262 20 v62 h-92 M318 20 v62 h92 M262 220 v-76 h-92 M318 220 v-76 h92" strokeWidth="2" strokeOpacity="0.8" />
            <path d="M290 20 v58 M290 220 v-72 M170 113 h88 M410 113 h-88" strokeWidth="2" strokeOpacity="0.4" strokeDasharray="10 9" />
            {[
              [268, 34, 16, 26],
              [296, 164, 16, 26],
              [184, 90, 28, 16],
              [220, 90, 28, 16],
              [352, 120, 28, 16],
            ].map(([x, y, w, h]) => (
              <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} rx="3" fill={a} fillOpacity="0.28" strokeWidth="1.5" />
            ))}
            <g transform="translate(336 28)" stroke="none">
              <rect width="22" height="54" rx="6" fill="#0a0806" stroke={a} strokeWidth="1.5" />
              <circle className="signal signal-1" cx="11" cy="11" r="5.5" fill="#ff3d5a" />
              <circle className="signal signal-2" cx="11" cy="27" r="5.5" fill="#ffb547" />
              <circle className="signal signal-3" cx="11" cy="43" r="5.5" fill="#46e3a8" />
            </g>
          </g>
        )}
        {project.motif === 'demand' && (
          <g fill="none" stroke={a} strokeLinecap="round" strokeLinejoin="round">
            {[38, 56, 46, 82, 104, 92, 126, 74].map((h, i) => (
              <rect key={i} x={186 + i * 24} y={196 - h} width="14" height={h} rx="2" fill={a} fillOpacity={0.12 + i * 0.05} strokeOpacity="0.35" />
            ))}
            <path d="M193 150 L217 132 L241 140 L265 104 L289 84 L313 94 L337 58 L361 40" strokeWidth="3" />
            <path d="M172 196 h208" strokeWidth="2" strokeOpacity="0.6" />
            <path d="M232 34 l-20 32 h16 l-6 26 l24 -34 h-16 z" fill={a} stroke="none" />
          </g>
        )}
        </g>
      </svg>
    </PosterBackdrop>
  );
}

/** Small fictional platform mark used in the nav and on cards. */
export function SeriesMark({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 ${className}`}>
      <svg viewBox="0 0 24 32" className="h-[1.1em] w-auto" aria-hidden>
        <path d="M4 5 L12 27 L20 5" fill="none" stroke="#e5132b" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="font-sans text-[0.62em] font-bold tracking-[0.36em] text-mist">SERIES</span>
    </span>
  );
}
