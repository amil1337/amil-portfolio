import { useLayoutEffect, useRef } from 'react'

export function useModalDialog() {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useLayoutEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    const opener = document.activeElement
    const root = document.documentElement
    dialog.showModal()
    root.setAttribute('data-dialog-open', '')
    dialog.querySelector<HTMLElement>('[data-dialog-focus]')?.focus({ preventScroll: true })

    return () => {
      dialog.close()
      if (!document.querySelector('dialog:modal')) root.removeAttribute('data-dialog-open')
      if (opener instanceof HTMLElement && opener.isConnected) {
        opener.focus({ preventScroll: true })
      }
    }
  }, [])

  return dialogRef
}
