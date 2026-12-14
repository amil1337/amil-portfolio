import { useId, useState } from 'react'
import { ArrowLeft, ArrowRight, X } from 'lucide-react'
import { PHOTO_UI, type PhotoFrame } from '@/data/photography'
import { useModalDialog } from '@/lib/useModalDialog'

interface PhotoLightboxProps {
  photos: PhotoFrame[]
  index: number
  onChange: (index: number) => void
  onClose: () => void
}

function LightboxImage({ photo }: { photo: PhotoFrame }) {
  const [failed, setFailed] = useState(false)

  return failed ? (
    <p role="status" className="px-4 py-12 text-center text-sm">{PHOTO_UI.error}</p>
  ) : (
    <img
      src={photo.src}
      alt={photo.alt}
      onError={() => setFailed(true)}
      className="mx-auto block max-h-[64dvh] max-w-full object-contain"
    />
  )
}

export function PhotoLightbox({ photos, index, onChange, onClose }: PhotoLightboxProps) {
  const dialogRef = useModalDialog()
  const titleId = useId()
  const hintId = useId()
  const photo = photos[index]
  const hasMultiple = photos.length > 1

  const step = (direction: -1 | 1) => {
    dialogRef.current?.scrollTo({ top: 0, behavior: 'instant' })
    onChange((index + direction + photos.length) % photos.length)
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      aria-describedby={hintId}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
      onKeyDown={(event) => {
        if (hasMultiple && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) {
          event.preventDefault()
          step(event.key === 'ArrowLeft' ? -1 : 1)
        }
      }}
      className="photo-lightbox fixed inset-0 m-auto max-h-[92dvh] w-[calc(100%-2rem)] max-w-5xl overflow-auto overscroll-contain border border-white/15 bg-[#13151A] p-0 text-[#F4F4F0]"
    >
      <div className="flex items-center justify-between gap-2 border-b border-white/15 px-3 py-2 sm:px-5">
        <span className="tabular-nums-mono text-xs text-[#F4F4F0]/65">
          {String(index + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
        </span>
        <div className="flex gap-1.5">
          {hasMultiple && (
            <>
              <button type="button" aria-label="Previous photo" onClick={() => step(-1)} className="photo-lightbox-control">
                <ArrowLeft size={18} aria-hidden="true" />
              </button>
              <button type="button" aria-label="Next photo" onClick={() => step(1)} className="photo-lightbox-control">
                <ArrowRight size={18} aria-hidden="true" />
              </button>
            </>
          )}
          <button type="button" data-dialog-focus aria-label="Close photo" onClick={onClose} className="photo-lightbox-control">
            <X size={18} aria-hidden="true" />
          </button>
        </div>
      </div>
      <figure className="bg-[#090A0C]">
        <LightboxImage key={photo.id} photo={photo} />
        <figcaption className="border-t border-white/15 bg-[#13151A] px-4 py-3 sm:px-5">
          <div aria-live="polite" aria-atomic="true">
            <h3 id={titleId} className="font-serif text-3xl">{photo.title}</h3>
            <p className="tabular-nums-mono mt-1 text-xs text-[#F4F4F0]/65">{photo.location}</p>
            <p className="mt-2 max-w-prose text-sm text-[#F4F4F0]/85">{photo.caption}</p>
            <p className="sr-only">Photo {index + 1} of {photos.length}.</p>
          </div>
          <p id={hintId} className="mt-2 text-xs text-[#F4F4F0]/65">
            {hasMultiple ? 'Use the arrow keys to browse. Press Esc to close.' : 'Press Esc to close.'}
          </p>
        </figcaption>
      </figure>
    </dialog>
  )
}
