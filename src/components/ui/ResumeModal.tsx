import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Download, X } from 'lucide-react'
import { ModalDialog } from '@/components/ui/ModalDialog'

const CV_PDF_URL = `${import.meta.env.BASE_URL}cv.pdf`

interface ResumeModalProps {
  open: boolean
  onClose: () => void
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <AnimatePresence>
      {open && (
        <ModalDialog
          aria-labelledby="resume-sheet-title"
          onDismiss={onClose}
          backdropClassName="bg-[#090A0C]/65"
          className="p-3 sm:p-6"
        >
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-[min(90dvh,58rem)] w-full max-w-5xl flex-col overflow-hidden bg-white text-ink shadow-2xl"
          >
            <header className="flex shrink-0 items-center justify-between border-b border-[#0D0E11]/10 bg-canvas px-4 py-3 sm:px-6">
              <h2 id="resume-sheet-title" className="text-lg font-medium">CV</h2>
              <button
                type="button"
                onClick={onClose}
                data-dialog-focus
                aria-label="Close CV"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center border border-[#0D0E11]/15 bg-white hover:border-ink"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </header>

            <iframe
              src={`${CV_PDF_URL}#view=FitH`}
              title="Amil Ibrahimli's CV (PDF)"
              className="min-h-0 w-full flex-1 border-0 bg-[#333333]"
            />

            <footer className="flex shrink-0 flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-[#0D0E11]/10 bg-canvas px-4 py-3 text-sm sm:px-6">
              <a
                href={CV_PDF_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-9 items-center gap-1.5 text-cobalt hover:underline"
              >
                Open PDF in a new tab
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={CV_PDF_URL}
                download="Amil-Ibrahimli-CV.pdf"
                className="inline-flex h-9 items-center gap-1.5 bg-ink px-3.5 text-xs font-medium text-white hover:bg-cobalt"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                Download PDF
              </a>
            </footer>
          </motion.div>
        </ModalDialog>
      )}
    </AnimatePresence>
  )
}
