import { ArrowUp, ArrowUpRight, FileText } from 'lucide-react'
import { VerticalCutReveal } from '@/components/motion/VerticalCutReveal'
import { SwissGridGuides } from '@/components/ui/SwissGridGuides'
import { PROFILE, SOCIALS } from '@/data/profile'
import { CHAPTERS, CV_BUTTON_LABEL, SECTION_COPY } from '@/data/site'

interface ContactSectionProps {
  onOpenResume: () => void
}

export function ContactSection({ onOpenResume }: ContactSectionProps) {
  return (
    <section
      id="contact"
      tabIndex={-1}
      aria-labelledby="contact-heading"
      className="relative border-t border-[#0D0E11]/10 bg-[#FAFAFA] pt-24 pb-24 text-[#0D0E11] sm:pt-32"
    >
      <SwissGridGuides />
      <div className="swiss-frame relative z-10">
        <div className="swiss-grid gap-y-8">
          <div className="col-span-4 lg:col-span-3">
            <p className="tabular-nums-mono text-xs text-ink-muted">
              {CHAPTERS.contact.number} / {CHAPTERS.contact.label}
            </p>
          </div>

          <div className="col-span-4 lg:col-span-8 lg:col-start-5">
            <h2 id="contact-heading" className="display-section">
              <VerticalCutReveal splitBy="words" staggerDuration={0.06} triggerOnView>
                {SECTION_COPY.contact.heading}
              </VerticalCutReveal>
            </h2>
            <p className="mt-5 max-w-[56ch] text-base leading-relaxed text-[#525660] sm:text-lg">
              {SECTION_COPY.contact.intro}
            </p>

            <div className="contact-links mt-10 grid grid-cols-4 gap-y-3">
              {[SOCIALS.linkedin, SOCIALS.telegram, SOCIALS.github].map((social) => (
                <div key={social.label} className="contact-link col-span-4 min-w-0 sm:col-span-2">
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-labelledby={`contact-${social.label}-label contact-${social.label}-handle`}
                    aria-describedby={`contact-${social.label}-description`}
                    className="group flex h-full flex-col justify-between border border-[#0D0E11]/12 bg-white p-4 transition-colors hover:border-[#0D0E11]"
                  >
                    <span id={`contact-${social.label}-label`} className="flex items-center justify-between gap-2 text-base font-medium">
                      {social.label}
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-[#525660] transition-colors group-hover:text-[#1D4ED8]"
                        aria-hidden="true"
                      />
                    </span>
                    <span id={`contact-${social.label}-handle`} className="tabular-nums-mono mt-5 break-all text-xs text-[#525660]">
                      {social.handle}
                    </span>
                    <span id={`contact-${social.label}-description`} className="sr-only">
                      {social.accessibleLabel}
                    </span>
                  </a>
                </div>
              ))}
            </div>

            <div className="contact-actions mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenResume}
                aria-label={CV_BUTTON_LABEL}
                aria-haspopup="dialog"
                className="inline-flex h-12 cursor-pointer items-center gap-2 bg-[#0D0E11] px-5 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8]"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                View CV
              </button>
              <a
                href="#top"
                className="inline-flex h-12 items-center gap-2 border border-[#0D0E11]/15 bg-white px-5 text-sm font-medium text-[#0D0E11] transition-colors hover:border-[#0D0E11]"
              >
                <ArrowUp className="h-4 w-4" aria-hidden="true" />
                Back to top
              </a>
            </div>
          </div>
        </div>

        <footer className="mt-20 border-t border-[#0D0E11]/10 pt-8 text-xs text-ink-muted">
          <p className="tabular-nums-mono">
            © {new Date().getFullYear()} {PROFILE.fullName} · {PROFILE.currentCity}
          </p>
        </footer>
      </div>
    </section>
  )
}
