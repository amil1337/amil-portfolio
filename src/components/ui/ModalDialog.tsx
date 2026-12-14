import type { ComponentPropsWithoutRef } from 'react'
import { motion } from 'framer-motion'
import { useModalDialog } from '@/lib/useModalDialog'

interface ModalDialogProps extends ComponentPropsWithoutRef<'dialog'> {
  onDismiss: () => void
  backdropClassName: string
}

export function ModalDialog({
  children,
  onDismiss,
  backdropClassName,
  className,
  ...props
}: ModalDialogProps) {
  const dialogRef = useModalDialog()

  return (
    <dialog
      {...props}
      ref={dialogRef}
      onCancel={(event) => {
        event.preventDefault()
        onDismiss()
      }}
      className={'fixed inset-0 m-0 flex h-[100dvh] max-h-none w-full max-w-none items-center justify-center overflow-hidden bg-transparent backdrop:bg-transparent ' + className}
    >
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onDismiss}
        className={'no-print absolute inset-0 backdrop-blur-sm ' + backdropClassName}
      />
      {children}
    </dialog>
  )
}
