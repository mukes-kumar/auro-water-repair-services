import {motion} from 'framer-motion';
import {useState} from 'react';
import {RevealSection} from './MotionPrimitives';

const stages = [
  {
    id: 'sediment',
    step: '01',
    name: 'Sediment Filter',
    role: 'Captures visible grit, sand, rust particles, and silt entering from the raw water pipe to protect downstream cartridges.',
    watchFor: 'Brownish silt buildup, sudden pressure drop, or slow initial flow.',
  },
  {
    id: 'pre-carbon',
    step: '02',
    name: 'Pre-Carbon Filter',
    role: 'Adsorbs chlorine, organic odour, and chemical taste compounds before water reaches the delicate RO membrane.',
    watchFor: 'Chemical smell, chlorine taste, or premature membrane scaling.',
  },
  {
    id: 'pump',
    step: '03',
    name: 'Booster Pump & SV',
    role: 'Raises water pressure to push feed water through the RO membrane while the solenoid valve controls inlet flow safely.',
    watchFor: 'Low tank fill speed, loud humming, buzzing, or continuous drain water.',
  },
  {
    id: 'membrane',
    step: '04',
    name: 'RO Membrane',
    role: 'Core semi-permeable barrier that reduces dissolved salts and sends concentrate water out through the reject drain line.',
    watchFor: 'Slow output, salty/altered taste, or elevated dissolved solids readings.',
  },
  {
    id: 'uv-uf',
    step: '05',
    name: 'UV / UF Stage',
    role: 'Included on compatible models to add ultraviolet disinfection or ultrafiltration polishing after primary filtration.',
    watchFor: 'UV lamp warning LED, intermittent buzzer, or failed lamp continuity.',
  },
  {
    id: 'post-carbon',
    step: '06',
    name: 'Post-Carbon & Cut-Off',
    role: 'Polishes drinking water taste before storage while the float/auto-cut switch stops the purifier cleanly once full.',
    watchFor: 'Flat/unusual taste or tank overflowing without auto-shutoff.',
  },
];

export function RoComponentsDiagram() {
  const [activeId, setActiveId] = useState(stages[0].id);
  const activeStage = stages.find((s) => s.id === activeId) ?? stages[0];

  return (
    <section className="surface-subtle border-t border-b border-[#d6e6ed] py-20 sm:py-24 dark:border-[#1a3b59]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <RevealSection className="max-w-2xl">
          <p className="text-[13px] font-semibold text-[#0891b2] dark:text-[#22d3ee]">Inside Your Purifier</p>
          <h2 className="mt-2.5 text-[clamp(1.8rem,3vw,2.45rem)] font-bold tracking-[-0.025em] text-[#082036] dark:text-white">
            How key RO purifier stages work together.
          </h2>
          <p className="mt-3 text-[15.5px] leading-relaxed text-[#3f586e] dark:text-[#b0c8d9]">
            Select any stage below to see its role and the signs technicians look for during inspection.
          </p>
        </RevealSection>

        {/* Interactive Schematic Flow */}
        <div className="mt-10 rounded-3xl border border-[#d6e6ed] bg-white p-6 sm:p-8 dark:border-[#1a3b59] dark:bg-[#0d2740]">
          <div className="relative flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            {stages.map((stage, idx) => {
              const isActive = stage.id === activeId;
              return (
                <div key={stage.id} className="flex flex-1 items-center">
                  <button
                    type="button"
                    onClick={() => setActiveId(stage.id)}
                    className={`w-full rounded-xl border px-3.5 py-4 text-left transition-colors ${
                      isActive
                        ? 'border-[#0891b2] bg-[#f0f9fb] text-[#082036] dark:border-[#22d3ee] dark:bg-[#143857] dark:text-white'
                        : 'border-[#d6e6ed] bg-white text-[#3f586e] hover:border-[#89c4d6] dark:border-[#1a3b59] dark:bg-[#091d30] dark:text-[#b0c8d9]'
                    }`}
                  >
                    <span className={`tabular-nums text-xs font-semibold ${isActive ? 'text-[#0891b2] dark:text-[#22d3ee]' : 'text-[#5a748a] dark:text-[#84a4bc]'}`}>
                      {stage.step}
                    </span>
                    <span className="mt-1 block text-sm font-bold leading-snug">{stage.name}</span>
                  </button>
                  {idx < stages.length - 1 && (
                    <span className="hidden px-1.5 text-[#89c4d6] lg:inline dark:text-[#2e5f85]" aria-hidden="true">
                      →
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          <motion.div
            key={activeStage.id}
            initial={{opacity: 0, y: 8}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.22, ease: [0.16, 1, 0.3, 1]}}
            className="mt-8 grid gap-6 border-t border-[#d6e6ed] pt-7 md:grid-cols-12 dark:border-[#1a3b59]"
          >
            <div className="md:col-span-7">
              <p className="tabular-nums text-xs font-semibold text-[#0891b2] dark:text-[#22d3ee]">
                Stage {activeStage.step} · {activeStage.name}
              </p>
              <p className="mt-2 max-w-[60ch] text-[16px] leading-relaxed text-[#082036] dark:text-[#edf6fa]">
                {activeStage.role}
              </p>
            </div>
            <div className="md:col-span-5 md:border-l md:border-[#d6e6ed] md:pl-7 dark:md:border-[#1a3b59]">
              <p className="text-xs font-semibold text-[#5a748a] dark:text-[#84a4bc]">Typical signs to watch for</p>
              <p className="mt-2 text-[14.5px] leading-relaxed text-[#3f586e] dark:text-[#b0c8d9]">
                {activeStage.watchFor}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
