import { ArrowUpRight } from 'lucide-react'
import { COURSES, EDUCATION, INTERNSHIP_COURSE_LABEL, PROFILE, SCHOLARSHIPS, SKILL_GROUPS } from '@/data/profile'
import { CHAPTERS, SECTION_COPY } from '@/data/site'
import { SwissGridGuides } from '@/components/ui/SwissGridGuides'
import { VerticalCutReveal } from '@/components/motion/VerticalCutReveal'
import { RevealFrame } from '@/components/motion/RevealFrame'

const courseCodes = new RegExp('(' + Object.keys(COURSES).join('|') + ')', 'g')

export function StorySection() {
  return (
    <section
      id="story"
      tabIndex={-1}
      aria-labelledby="story-heading"
      className="relative border-t border-[#0D0E11]/10 bg-white py-24 text-[#0D0E11] sm:py-32"
    >
      <SwissGridGuides variant="light" />

      <div className="relative z-10 swiss-frame">
        {/* Heading aligned to Swiss grid */}
        <div className="swiss-grid gap-y-6">
          <div className="col-span-4 lg:col-span-3">
            <p className="tabular-nums-mono text-xs text-ink-muted">
              {CHAPTERS.story.number} / {CHAPTERS.story.label}
            </p>
          </div>
          <div className="col-span-4 lg:col-span-8 lg:col-start-5">
            <h2 id="story-heading" className="display-section text-[#0D0E11]">
              <VerticalCutReveal
                splitBy="words"
                staggerDuration={0.055}
                triggerOnView
              >
                {SECTION_COPY.story.heading}
              </VerticalCutReveal>
            </h2>
          </div>
        </div>

        {/* Narrative + Portrait asymmetric layout */}
        <div className="mt-14 swiss-grid gap-y-12 lg:mt-20">
          <div className="col-span-4 lg:col-span-4">
            <div className="overflow-hidden bg-[#F1F1EE]">
              <img
                src={PROFILE.portrait}
                alt="White cars parked outside a house with an orange cat in the foreground."
                loading="lazy"
                className="block aspect-[4/4.6] w-full object-cover object-top"
              />
            </div>
          </div>

          <div className="col-span-4 space-y-6 lg:col-span-7 lg:col-start-6">
            {PROFILE.bio.paragraphs.map((paragraph) => (
              <p key={paragraph} className="max-w-[64ch] text-base leading-[1.72] text-[#525660] sm:text-lg">
                {paragraph.split(courseCodes).map((part, index) => {
                  if (!Object.hasOwn(COURSES, part)) return part
                  const course = COURSES[part as keyof typeof COURSES]
                  return (
                    <a
                      key={index}
                      href={course.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={course.label === 'CS299' ? INTERNSHIP_COURSE_LABEL : undefined}
                      className="text-[#1D4ED8] underline decoration-[#1D4ED8]/40 underline-offset-4 hover:decoration-[#1D4ED8]"
                    >
                      {course.label}
                    </a>
                  )
                })}
              </p>
            ))}

            {/* Education & Recognition archival ledger */}
            <div className="mt-14 pt-6">
              <h3 className="tabular-nums-mono text-xs text-ink-muted">
                Education
              </h3>
              <ol className="mt-4 divide-y divide-[#0D0E11]/10 border-y border-[#0D0E11]/10">
                {EDUCATION.map((edu, index) => (
                  <li
                    key={edu.id}
                    className="story-timeline-row grid grid-cols-[44px_minmax(0,1fr)] gap-5 py-6 sm:grid-cols-[28px_48px_minmax(0,1fr)]"
                  >
                    <span className="tabular-nums-mono hidden pt-1 text-xs text-ink-muted sm:block">
                      0{index + 1}
                    </span>
                    <div className="flex h-11 w-11 items-center justify-center sm:h-12 sm:w-12">
                      <img
                        src={edu.logo}
                        alt=""
                        width={48}
                        height={48}
                        loading="lazy"
                        className={edu.id === 'fritl'
                          ? 'h-full w-full object-contain fritl-logo'
                          : 'h-full w-full object-contain'}
                      />
                    </div>
                    <div>
                      <div className="grid gap-y-1.5 lg:grid-cols-5 lg:items-baseline">
                        <div className="min-w-0 lg:col-span-3 lg:pr-4">
                          <h4 className="text-base font-medium text-[#0D0E11] sm:text-lg">
                            {edu.institution}
                          </h4>
                          <p className="mt-0.5 text-sm text-[#525660]">{edu.degree}</p>
                        </div>
                        <span className="tabular-nums-mono text-xs text-ink-muted lg:col-span-2">
                          {edu.location} · {edu.period}
                        </span>
                      </div>
                      <p className="mt-2.5 max-w-[56ch] text-sm leading-relaxed text-[#525660]">
                        {edu.details}
                      </p>
                      {edu.courseLinks && (
                        <div className="mt-3 flex flex-wrap gap-3">
                          {edu.courseLinks.map((code) => (
                            <a
                              key={code}
                              href={COURSES[code].url}
                              aria-label={code === 'CS299' ? INTERNSHIP_COURSE_LABEL : undefined}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="tabular-nums-mono inline-flex items-center gap-0.5 text-xs text-[#1D4ED8] hover:underline"
                            >
                              {code}
                              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="pt-4">
              <h3 className="tabular-nums-mono text-xs text-ink-muted">
                Scholarships
              </h3>
              <ol className="mt-4 divide-y divide-[#0D0E11]/10 border-y border-[#0D0E11]/10">
                {SCHOLARSHIPS.map((award, index) => (
                  <li
                    key={award.id}
                    className="story-timeline-row grid grid-cols-[44px_minmax(0,1fr)] gap-5 py-6 sm:grid-cols-[28px_48px_minmax(0,1fr)]"
                  >
                    <span className="tabular-nums-mono hidden pt-1 text-xs text-ink-muted sm:block">
                      0{index + 1}
                    </span>
                    <div
                      className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-lg sm:h-12 sm:w-12"
                      style={
                        award.accentBg
                          ? { backgroundColor: award.accentBg }
                          : undefined
                      }
                    >
                      <img
                        src={award.logo}
                        alt=""
                        width={48}
                        height={48}
                        loading="lazy"
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div>
                      <h4 className="text-base font-medium text-[#0D0E11] sm:text-lg">
                        {award.title}
                      </h4>
                      <p className="mt-0.5 text-sm text-[#525660]">
                        {award.organization}
                      </p>
                      <p className="mt-2.5 max-w-[56ch] text-sm leading-relaxed text-[#525660]">
                        {award.summary}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>

        {/* Skills groups share the editorial grid */}
        <RevealFrame className="mt-20 border-t border-[#0D0E11]/15 pt-14 lg:mt-28">
          <div className="swiss-grid gap-y-8">
            <div className="col-span-4 lg:col-span-3">
              <h3 className="text-xl font-medium tracking-[-0.02em] text-[#0D0E11]">
                Languages &amp; tools
              </h3>
              <p className="mt-2 max-w-[26ch] text-sm leading-relaxed text-[#525660]">
                {SECTION_COPY.story.skillsIntro}
              </p>
            </div>

            <div className="col-span-4 grid grid-cols-1 gap-y-8 sm:grid-cols-2 lg:col-span-8 lg:col-start-5">
              {SKILL_GROUPS.map((group) => (
                <div
                  key={group.category}
                  className="border-t border-[#0D0E11]/12 pt-4 sm:pr-5"
                >
                  <h4 className="text-base font-medium text-[#0D0E11]">
                    {group.category}
                  </h4>
                  <ul className="mt-3.5 flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <li
                        key={skill}
                        className="bg-[#F1F1EE] px-2.5 py-1 text-xs font-medium text-[#0D0E11]"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </RevealFrame>
      </div>
    </section>
  )
}
