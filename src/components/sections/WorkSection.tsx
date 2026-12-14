import { useEffect, useRef, useState, type PointerEvent } from 'react'
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useSpring,
} from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Github,
  X,
} from 'lucide-react'
import { PROJECTS, type ProjectItem } from '@/data/projects'
import { CHAPTERS, SECTION_COPY } from '@/data/site'
import { ModalDialog } from '@/components/ui/ModalDialog'
import { SwissGridGuides } from '@/components/ui/SwissGridGuides'
import { VerticalCutReveal } from '@/components/motion/VerticalCutReveal'
import { RevealFrame } from '@/components/motion/RevealFrame'

const PREVIEW_WIDTH = 288
const PREVIEW_HEIGHT = 214
const PREVIEW_OFFSET = 20
const VIEWPORT_INSET = 12

const formatNumber = (number: number) => String(number).padStart(2, '0')

export function WorkSection() {
  const [hoveredProject, setHoveredProject] = useState<ProjectItem | null>(null)
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)
  const shouldReduceMotion = useReducedMotion()

  const previewX = useSpring(0, { stiffness: 300, damping: 35 })
  const previewY = useSpring(0, { stiffness: 300, damping: 35 })

  const flagshipProjects = PROJECTS.slice(0, 2)
  const modalContent = useRef<HTMLDivElement>(null)

  useEffect(() => {
    modalContent.current?.scrollTo({ top: 0, behavior: 'instant' })
  }, [selectedProject])

  const positionPreview = (event: PointerEvent<HTMLDivElement>, immediate = false) => {
    const { clientX, clientY } = event
    const viewportWidth = document.documentElement.clientWidth
    const right = clientX + PREVIEW_OFFSET
    const x = right + PREVIEW_WIDTH + VIEWPORT_INSET <= viewportWidth
      ? right
      : Math.max(VIEWPORT_INSET, clientX - PREVIEW_WIDTH - PREVIEW_OFFSET)
    const y = Math.max(
      VIEWPORT_INSET,
      Math.min(clientY - 100, window.innerHeight - PREVIEW_HEIGHT - VIEWPORT_INSET),
    )

    if (immediate || shouldReduceMotion) {
      previewX.jump(x)
      previewY.jump(y)
    } else {
      previewX.set(x)
      previewY.set(y)
    }
  }

  const navigateProject = (direction: -1 | 1) => {
    if (!selectedProject) return
    const idx = PROJECTS.findIndex((p) => p.id === selectedProject.id)
    const next = PROJECTS[(idx + direction + PROJECTS.length) % PROJECTS.length]
    setSelectedProject(next)
  }

  return (
    <section
      id="work"
      tabIndex={-1}
      aria-labelledby="work-heading"
      className="relative border-t border-[#0D0E11]/10 bg-[#FAFAFA] py-24 text-[#0D0E11] sm:py-32"
    >
      <SwissGridGuides variant="light" />

      <div className="relative z-10 swiss-frame">
        {/* Section header aligned to architectural columns */}
        <div className="swiss-grid gap-y-6">
          <div className="col-span-4 lg:col-span-3">
            <p className="tabular-nums-mono text-xs text-ink-muted">
              {CHAPTERS.work.number} / {CHAPTERS.work.label}
            </p>
          </div>
          <div className="col-span-4 lg:col-span-8 lg:col-start-5">
            <h2 id="work-heading" className="display-section text-[#0D0E11]">
              <span className="min-[25rem]:hidden">
                <VerticalCutReveal splitBy="words" staggerDuration={0.055} triggerOnView>
                  {SECTION_COPY.work.shortHeading}
                </VerticalCutReveal>
              </span>
              <span className="hidden min-[25rem]:inline">
                <VerticalCutReveal splitBy="words" staggerDuration={0.055} triggerOnView>
                  {SECTION_COPY.work.heading}
                </VerticalCutReveal>
              </span>
            </h2>
          </div>
        </div>

        {/* Flagship visual pairing (inspired by onur.design crisp side-by-side frames) */}
        <div className="swiss-grid mt-16 gap-y-10 lg:mt-20">
          {flagshipProjects.map((project, idx) => (
            <RevealFrame
              key={project.id}
              delay={idx * 0.08}
              className="col-span-4 lg:col-span-6 lg:pr-5"
            >
              <article className="group flex h-full flex-col">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="block w-full cursor-pointer overflow-hidden rounded-2xl border border-[#0D0E11]/10 bg-white text-left transition-colors hover:border-[#0D0E11]/30"
                  aria-haspopup="dialog"
                  aria-label={`View details for ${project.title}`}
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-white">
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                    />
                  </div>
                </button>

                <div className="mt-5 flex flex-1 flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-baseline justify-between gap-4">
                      <h3>
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          aria-haspopup="dialog"
                          className="cursor-pointer text-left text-2xl font-medium tracking-[-0.025em] text-[#0D0E11] transition-colors group-hover:text-[#1D4ED8] sm:text-3xl"
                        >
                          {project.title}
                        </button>
                      </h3>
                      <span className="tabular-nums-mono shrink-0 text-xs text-ink-muted">
                        {project.category}
                      </span>
                    </div>
                    <p className="mt-2 max-w-[54ch] text-sm leading-relaxed text-[#525660] sm:text-base">
                      {project.summary}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#0D0E11]/10 pt-4">
                    <p className="tabular-nums-mono text-xs text-[#525660]">
                      {project.tech.join(' · ')}
                    </p>
                    <div className="flex items-center gap-4 text-xs font-medium">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        aria-haspopup="dialog"
                        aria-label={`View details for ${project.title}`}
                        className="cursor-pointer text-[#0D0E11] underline decoration-[#0D0E11]/30 underline-offset-4 hover:decoration-[#0D0E11]"
                      >
                        Details
                      </button>
                      {project.website && (
                        <a
                          href={project.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Visit site for ${project.title}`}
                          className="inline-flex items-center gap-1 text-[#1D4ED8] hover:underline"
                        >
                          Visit site
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${project.title} on GitHub`}
                        className="inline-flex items-center gap-1 text-[#525660] hover:text-[#0D0E11]"
                      >
                        GitHub
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            </RevealFrame>
          ))}
        </div>

        {/* Complete interactive project roster with cursor-following preview */}
        <div className="mt-24 lg:mt-28">
          <div className="swiss-grid items-end gap-y-5 border-b border-[#0D0E11]/15 pb-5">
            <div className="col-span-4 sm:col-span-2 sm:pr-5 lg:col-span-12">
              <h3 className="text-xl font-medium tracking-[-0.02em] text-[#0D0E11] sm:text-2xl">
                All projects
              </h3>
              <p className="mt-1 text-sm text-[#525660]">
                Pick a project to see what I worked on and read the code.
              </p>
            </div>
          </div>

          <p role="status" className="sr-only">
            Showing all {PROJECTS.length} projects
          </p>
          <div
            onPointerLeave={() => setHoveredProject(null)}
            className="relative divide-y divide-[#0D0E11]/10"
          >
            {PROJECTS.map((project) => (
              <div
                key={project.id}
                onPointerEnter={(event) => {
                  if (event.pointerType !== 'mouse' || !window.matchMedia('(min-width: 64rem)').matches) return
                  positionPreview(event, !hoveredProject)
                  setHoveredProject(project)
                }}
                onPointerMove={(event) => {
                  if (event.pointerType === 'mouse' && hoveredProject) positionPreview(event)
                }}
                className="project-row swiss-grid group items-center transition-colors hover:bg-white/80"
              >
                <span className="project-number tabular-nums-mono text-xs text-ink-muted">
                  {formatNumber(PROJECTS.indexOf(project) + 1)}
                </span>
                <div className="project-title min-w-0 pr-3">
                  <button
                    type="button"
                    onClick={() => {
                      setHoveredProject(null)
                      setSelectedProject(project)
                    }}
                    aria-haspopup="dialog"
                    className="cursor-pointer text-left text-xl leading-tight font-medium tracking-[-0.02em] text-[#0D0E11] transition-colors group-hover:text-[#1D4ED8] sm:text-2xl"
                  >
                    {project.title}
                  </button>
                </div>
                <div className="project-summary min-w-0 pr-4">
                  <p className="text-sm leading-snug text-[#525660]">
                    {project.tagline}
                  </p>
                </div>
                <div className="project-stack min-w-0 pr-2">
                  <p className="tabular-nums-mono text-xs leading-snug text-ink-muted">
                    {project.tech.slice(0, 3).join(' · ')}
                  </p>
                </div>
                <div className="project-actions flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setHoveredProject(null)
                      setSelectedProject(project)
                    }}
                    className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-[#0D0E11] transition-colors hover:text-[#1D4ED8]"
                    aria-haspopup="dialog"
                    aria-label={`View details for ${project.title}`}
                  >
                    Details
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${project.title} on GitHub`}
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#0D0E11]/12 text-[#525660] transition-colors hover:border-[#0D0E11] hover:text-[#0D0E11]"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {hoveredProject && !selectedProject && (
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.15 }}
            style={{ x: previewX, y: previewY, width: PREVIEW_WIDTH, height: PREVIEW_HEIGHT }}
            className="project-hover-preview pointer-events-none fixed top-0 left-0 z-30 hidden flex-col overflow-hidden rounded-xl border border-[#0D0E11]/15 bg-white shadow-2xl lg:flex"
          >
            <div className="min-h-0 flex-1 overflow-hidden bg-[#F1F1EE]">
              <img
                src={hoveredProject.image}
                alt=""
                className="h-full w-full object-cover object-top"
              />
            </div>
            <div className="flex h-8 shrink-0 items-center justify-between bg-[#0D0E11] px-3.5 text-white">
              <span className="text-xs font-medium">{hoveredProject.title}</span>
              <span className="tabular-nums-mono text-[10px] text-white/65">
                {hoveredProject.category}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Editorial Case Study Modal (inspired by onur.design lead typography + clean media showcase) */}
      <AnimatePresence>
        {selectedProject && (
          <ModalDialog
            aria-labelledby="case-study-title"
            onDismiss={() => setSelectedProject(null)}
            backdropClassName="bg-[#090A0C]/70"
            className="no-print p-3 sm:p-6"
            onKeyDown={(event) => {
              if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
                event.preventDefault()
                navigateProject(event.key === 'ArrowLeft' ? -1 : 1)
              }
            }}
          >
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 flex max-h-[92dvh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white text-[#0D0E11] shadow-2xl"
            >
              {/* Top modal bar */}
              <div className="flex items-center justify-between gap-2 border-b border-[#0D0E11]/10 px-4 py-4 sm:px-8">
                <span aria-live="polite" aria-atomic="true" className="tabular-nums-mono text-xs text-ink-muted">
                  Project {formatNumber(PROJECTS.indexOf(selectedProject) + 1)} of {formatNumber(PROJECTS.length)} · {selectedProject.category}
                  <span className="sr-only">, {selectedProject.title}</span>
                </span>
                <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
                  <button
                    type="button"
                    onClick={() => navigateProject(-1)}
                    aria-label="Previous project"
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#0D0E11]/12 text-[#0D0E11] hover:bg-[#F1F1EE]"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateProject(1)}
                    aria-label="Next project"
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#0D0E11]/12 text-[#0D0E11] hover:bg-[#F1F1EE]"
                  >
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    data-dialog-focus
                    aria-label="Close project details"
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#0D0E11] text-white hover:bg-[#1D4ED8]"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Scrollable editorial case study */}
              <div ref={modalContent} className="overflow-y-auto overscroll-contain px-5 py-8 sm:px-10 sm:py-10">
                <h3
                  id="case-study-title"
                  className="text-3xl font-medium tracking-[-0.035em] text-[#0D0E11] sm:text-5xl"
                >
                  {selectedProject.title}
                </h3>

                <p className="editorial-lead mt-6 text-[#0D0E11]">
                  {selectedProject.summary}
                </p>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-y border-[#0D0E11]/10 py-4 text-xs">
                  <span className="font-medium text-[#0D0E11]">
                    {selectedProject.role}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tech.map((item) => (
                      <span
                        key={item}
                        className="tabular-nums-mono bg-[#F1F1EE] px-2.5 py-1 text-[#0D0E11]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 overflow-hidden rounded-xl border border-[#0D0E11]/10 bg-[#FAFAFA]">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.imageAlt}
                    className="block h-auto w-full"
                  />
                </div>

                <div className="mt-8 space-y-3">
                  <h4 className="tabular-nums-mono text-xs text-ink-muted">
                    How it works
                  </h4>
                  <ol className="space-y-3">
                    {selectedProject.engineeringNotes.map((note, idx) => (
                      <li
                        key={idx}
                        className="flex gap-3 text-sm leading-relaxed text-[#525660] sm:text-base"
                      >
                        <span aria-hidden="true" className="tabular-nums-mono mt-0.5 text-xs text-ink-muted">
                          {formatNumber(idx + 1)}
                        </span>
                        <span>{note}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#0D0E11]/10 pt-6">
                  {selectedProject.website && (
                    <a
                      href={selectedProject.website}
                      aria-label={`Visit site for ${selectedProject.title}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 items-center gap-2 bg-[#0D0E11] px-5 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8]"
                    >
                      Visit site
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                  <a
                    href={selectedProject.github}
                    aria-label={`View on GitHub · ${selectedProject.title}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center gap-2 border border-[#0D0E11]/18 bg-white px-5 text-sm font-medium text-[#0D0E11] transition-colors hover:border-[#0D0E11]"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    View on GitHub
                  </a>
                </div>
              </div>
            </motion.div>
          </ModalDialog>
        )}
      </AnimatePresence>
    </section>
  )
}
