import { useEffect, useState } from 'react'
import { TopBar } from '@/components/sections/TopBar'
import { HeroSection } from '@/components/sections/HeroSection'
import { WorkSection } from '@/components/sections/WorkSection'
import { StorySection } from '@/components/sections/StorySection'
import { PhotographySection } from '@/components/sections/PhotographySection'
import { BooksSection } from '@/components/sections/BooksSection'
import { ContactSection } from '@/components/sections/ContactSection'
import { FloatingChapterDock } from '@/components/ui/FloatingChapterDock'
import { ResumeModal } from '@/components/ui/ResumeModal'
import { usePageScroll } from '@/lib/usePageScroll'
import { CHAPTER_LIST } from '@/data/site'

export function App() {
  const [resumeOpen, setResumeOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeChapter, setActiveChapter] = useState('top')
  const [scrollPercent, setScrollPercent] = useState(0)
  const [isDarkZone, setIsDarkZone] = useState(false)
  const jumpToChapter = usePageScroll()

  useEffect(() => {
    const header = document.querySelector('header')

    const handleScroll = () => {
      const scrollY = window.scrollY
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0
      setScrollPercent(Math.round(pct))

      // Read the chapter at the upper part of the viewport for the dock.
      const viewportMid = window.innerHeight * 0.35
      let current = 'top'
      for (const chapter of CHAPTER_LIST) {
        const el = document.getElementById(chapter.id)
        if (!el) continue
        const rect = el.getBoundingClientRect()
        if (rect.top <= viewportMid) {
          current = chapter.id
        }
      }
      const atBottom = docHeight > 0 && docHeight - scrollY <= 2
      setActiveChapter(atBottom ? CHAPTER_LIST[CHAPTER_LIST.length - 1].id : current)

      // Match the header theme to the section immediately beneath it.
      const headerEdge = (header?.getBoundingClientRect().bottom ?? 64) + 1
      setIsDarkZone(CHAPTER_LIST.some((chapter) => {
        if (!('tone' in chapter) || chapter.tone !== 'dark') return false
        const rect = document.getElementById(chapter.id)?.getBoundingClientRect()
        return !!rect && rect.top <= headerEdge && rect.bottom > headerEdge
      }))
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll, { passive: true })
    const pageSize = new ResizeObserver(handleScroll)
    pageSize.observe(document.body)

    // On a cold load the browser can look for the target before React mounts it.
    const initialChapter = CHAPTER_LIST.find(({ id }) => window.location.hash === `#${id}`)
    const anchorFrame = initialChapter && window.requestAnimationFrame(() => {
      if (window.scrollY === 0) {
        document.getElementById(initialChapter.id)?.scrollIntoView({ behavior: 'instant' })
      }
    })

    return () => {
      if (anchorFrame !== undefined) window.cancelAnimationFrame(anchorFrame)
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
      pageSize.disconnect()
    }
  }, [])

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#0D0E11]">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <TopBar
        onOpenResume={() => setResumeOpen(true)}
        isDarkZone={isDarkZone}
        activeId={activeChapter}
        mobileOpen={mobileMenuOpen}
        onMobileOpenChange={setMobileMenuOpen}
      />

      <main id="main-content" tabIndex={-1} inert={mobileMenuOpen}>
        <HeroSection onOpenResume={() => setResumeOpen(true)} />
        <WorkSection />
        <StorySection />
        <PhotographySection />
        <BooksSection scrollToPosition={jumpToChapter} />
        <ContactSection onOpenResume={() => setResumeOpen(true)} />
      </main>

      <FloatingChapterDock
        chapters={CHAPTER_LIST}
        activeId={activeChapter}
        scrollPercent={scrollPercent}
        onJump={jumpToChapter}
        inert={mobileMenuOpen}
      />

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  )
}

export default App
