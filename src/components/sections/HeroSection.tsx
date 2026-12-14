import { motion, useReducedMotion, type Transition } from 'framer-motion'
import { ArrowDown, FileText } from 'lucide-react'
import { PROFILE } from '@/data/profile'
import { PROJECTS } from '@/data/projects'
import { CV_BUTTON_LABEL } from '@/data/site'
import { SwissGridGuides } from '@/components/ui/SwissGridGuides'
import { VerticalCutReveal } from '@/components/motion/VerticalCutReveal'

interface HeroSectionProps {
  onOpenResume: () => void
}

const HERO_REVEAL: Transition = {
  duration: 1.02,
  ease: [0.22, 1, 0.36, 1],
}

export function HeroSection({ onOpenResume }: HeroSectionProps) {
  const shouldReduceMotion = useReducedMotion()
  const whenceUrl = PROJECTS.find((project) => project.id === 'whence')?.website

  return (
    <section
      id="top"
      tabIndex={-1}
      aria-label="Introduction"
      className="hero-section relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#FAFAFA] pt-24 pb-24 text-[#0D0E11] sm:pt-28"
    >
      <SwissGridGuides variant="light" />

      {/* Main asymmetric hero composition (inspired by evasanchez.info grid discipline) */}
      <div className="hero-content relative z-10 swiss-frame my-auto py-10 lg:py-16">
        <div className="hero-grid swiss-grid items-end gap-y-10">
          {/* Left architectural column — restrained portrait & origin note */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, transform: 'translateY(18px)' }}
            animate={{ opacity: 1, transform: 'translateY(0px)' }}
            transition={{ ...HERO_REVEAL, duration: 0.98, delay: 0.48 }}
            className="order-2 col-span-4 flex flex-col gap-4 lg:order-1 lg:col-span-3 lg:pb-2"
          >
            <div className="w-28 overflow-hidden bg-[#ECECE8] sm:w-36 lg:w-44">
              <img
                src={PROFILE.heroPortrait}
                alt={PROFILE.fullName}
                width={320}
                height={320}
                className="block aspect-[4/4.3] w-full object-cover object-top grayscale-[12%] transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>
          </motion.div>

          {/* Right/center monumental display block starting on column 5 */}
          <div className="order-1 col-span-4 lg:order-2 lg:col-span-8 lg:col-start-5">
            <h1 aria-label={PROFILE.fullName} className="display-hero text-[#0D0E11]">
              <span className="hero-name-line block">
                <VerticalCutReveal
                  splitBy="characters"
                  staggerDuration={0.048}
                  delay={0.09}
                  transition={HERO_REVEAL}
                >
                  {PROFILE.firstName}
                </VerticalCutReveal>
              </span>
              <span className="hero-name-surname block">
                <VerticalCutReveal
                  splitBy="characters"
                  staggerDuration={0.043}
                  delay={0.29}
                  transition={HERO_REVEAL}
                >
                  {PROFILE.lastName}
                </VerticalCutReveal>
              </span>
            </h1>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, transform: 'translateY(14px)' }}
              animate={{ opacity: 1, transform: 'translateY(0px)' }}
              transition={{ ...HERO_REVEAL, duration: 0.96, delay: 0.65 }}
              className="hero-intro mt-8 grid grid-cols-1 gap-y-6 sm:mt-10 sm:grid-cols-2"
            >
              <div className="space-y-1 sm:pr-5">
                <p className="text-base font-medium leading-snug text-[#0D0E11] sm:text-lg">
                  {PROFILE.hero.role}
                </p>
                <p className="text-sm leading-relaxed text-[#525660] sm:text-base">
                  {PROFILE.hero.intro}
                  {' '}
                  {PROFILE.hero.projectIntroBeforeLink}
                  <a
                    href={whenceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open Whence, my internship tracking app"
                    className="cursor-pointer text-[#1D4ED8] underline decoration-[#1D4ED8]/40 underline-offset-4 hover:decoration-[#1D4ED8]"
                  >
                    program
                  </a>
                  {PROFILE.hero.projectIntroAfterLink}
                </p>
              </div>
              <div className="flex flex-col gap-4 sm:items-start">
                <div className="hero-actions flex w-full flex-wrap items-center gap-y-3 gap-x-2">
                  <a
                    href="#work"
                    className="inline-flex h-11 items-center gap-2 whitespace-nowrap bg-[#0D0E11] px-3 sm:px-4 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8]"
                  >
                    See projects
                    <ArrowDown className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={onOpenResume}
                    aria-label={CV_BUTTON_LABEL}
                    aria-haspopup="dialog"
                    className="inline-flex h-11 cursor-pointer items-center gap-2 whitespace-nowrap border border-[#0D0E11]/18 bg-white px-3 sm:px-4 text-sm font-medium text-[#0D0E11] transition-colors hover:border-[#0D0E11]"
                  >
                    <FileText className="h-4 w-4 text-[#525660]" aria-hidden="true" />
                    View CV
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
