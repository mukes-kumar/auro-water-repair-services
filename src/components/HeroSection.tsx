import {motion} from 'framer-motion';
import {ArrowDown, ArrowRight, Phone} from 'lucide-react';
import {Link} from 'react-router-dom';
import {siteImages} from '../data/images';
import {buildTelUrl} from '../utils/links';
import {ParallaxMedia, StaggerHeadline} from './MotionPrimitives';
import {SafeImage} from './SafeImage';

export function HeroSection() {
  return (
    <section className="surface-canvas relative overflow-hidden pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28">
      {/* Subtle water-inspired architectural linework */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 600"
        fill="none"
        className="animate-water-ripple pointer-events-none absolute -top-12 right-0 h-[520px] w-[760px] text-[#bfe5ee] opacity-80 dark:text-[#143554] dark:opacity-55"
      >
        <path
          d="M180 70C420 120 560 10 820 90C1020 150 1120 70 1200 50"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path
          d="M120 175C400 225 560 115 840 195C1030 250 1130 175 1200 155"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path
          d="M210 285C470 330 610 225 890 305C1060 355 1140 295 1200 270"
          stroke="currentColor"
          strokeWidth="1.2"
        />
      </svg>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-stretch gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left editorial copy column */}
          <div className="flex flex-col justify-center lg:col-span-6 lg:pr-4">
            <motion.p
              initial={{opacity: 0, y: 10}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
              className="mb-5 text-[13.5px] font-semibold tracking-[0.005em] text-[#0891b2] dark:text-[#22d3ee]"
            >
              RO Repair, Installation &amp; Water Purifier Servicing
            </motion.p>

            <StaggerHeadline
              text="Pure Water. Reliable Service. Peace of Mind."
              className="text-[clamp(2.35rem,4.45vw,3.85rem)] font-extrabold leading-[1.06] tracking-[-0.032em] text-[#082036] dark:text-white"
            />

            <motion.p
              initial={{opacity: 0, y: 14}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.55, delay: 0.25, ease: [0.16, 1, 0.3, 1]}}
              className="mt-6 max-w-[52ch] text-[16.5px] leading-[1.65] text-[#3f586e] sm:text-[17.5px] dark:text-[#b0c8d9]"
            >
              From RO water purifier repairs to filter replacement and regular maintenance, get reliable service to
              keep your water purification system working efficiently.
            </motion.p>

            <motion.div
              initial={{opacity: 0, y: 14}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.5, delay: 0.35, ease: [0.16, 1, 0.3, 1]}}
              className="mt-9 flex flex-wrap items-center gap-3.5"
            >
              <Link
                to="/book-service"
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-lg bg-[#082036] px-6 text-[14.5px] font-semibold text-white transition-colors hover:bg-[#0f3658] dark:bg-[#22d3ee] dark:text-[#051320] dark:hover:bg-[#67e8f9] whitespace-nowrap"
              >
                Book a Service
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={buildTelUrl()}
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-lg border border-[#c6dce6] bg-white px-6 text-[14.5px] font-semibold text-[#082036] transition-colors hover:border-[#082036] hover:bg-[#f2f8fa] dark:border-[#1f4566] dark:bg-transparent dark:text-white dark:hover:border-[#22d3ee] dark:hover:bg-[#0d2740] whitespace-nowrap"
              >
                <Phone className="h-4 w-4 text-[#0891b2] dark:text-[#22d3ee]" aria-hidden="true" />
                Call Our Experts
              </a>
            </motion.div>

            <motion.p
              initial={{opacity: 0}}
              animate={{opacity: 1}}
              transition={{duration: 0.5, delay: 0.45}}
              className="mt-9 border-t border-[#d6e6ed] pt-5 text-[13.5px] font-medium text-[#5a748a] dark:border-[#1a3b59] dark:text-[#84a4bc]"
            >
              RO Repair &bull; Filter Replacement &bull; Installation &bull; Maintenance
            </motion.p>
          </div>

          {/* Right asymmetric hero photograph */}
          <motion.div
            initial={{opacity: 0, scale: 0.97}}
            animate={{opacity: 1, scale: 1}}
            transition={{duration: 0.65, delay: 0.12, ease: [0.16, 1, 0.3, 1]}}
            className="relative flex items-stretch lg:col-span-6"
          >
            <div className="hero-water-mask relative w-full overflow-hidden border border-[#d6e6ed] bg-[#def2f7] dark:border-[#1a3b59] dark:bg-[#0d2740]">
              <ParallaxMedia className="aspect-[4/3] h-full w-full lg:aspect-auto lg:min-h-[470px]">
                <SafeImage
                  src={siteImages.heroTechnician.src}
                  alt={siteImages.heroTechnician.alt}
                  priority
                  className="h-[108%] w-full -translate-y-[4%] object-cover object-center"
                  containerClassName="h-full w-full"
                />
              </ParallaxMedia>

              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#051320]/70 via-[#051320]/25 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                <span className="rounded-lg bg-white/95 px-3.5 py-2 text-[12.5px] font-semibold text-[#082036] shadow-sm backdrop-blur-xs dark:bg-[#051320]/90 dark:text-white">
                  RO Water Purifier Care
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mt-10 hidden items-center gap-2 text-xs font-medium text-[#5a748a] lg:flex dark:text-[#84a4bc]">
          <a href="#services" className="inline-flex items-center gap-2 transition-colors hover:text-[#082036] dark:hover:text-white">
            <ArrowDown className="animate-scroll-cue h-3.5 w-3.5" aria-hidden="true" />
            Scroll to explore water purifier services
          </a>
        </div>
      </div>
    </section>
  );
}
