'use client'

import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import { cn } from '@/lib/utils'

export function Modal({
  open,
  onClose,
  label,
  children,
  className,
}: {
  open: boolean
  onClose: () => void
  label: string
  children: React.ReactNode
  className?: string
}) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      aria-label={label}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
      className={cn(
        'm-auto w-[min(56rem,calc(100%-2rem))] max-h-[90dvh] overflow-y-auto rounded-md bg-card p-0 text-card-foreground',
        className,
      )}
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute top-3 right-3 z-10 flex size-10 items-center justify-center rounded-full bg-ink text-paper transition-colors hover:bg-primary"
      >
        <X className="size-5" />
        <span className="sr-only">Close</span>
      </button>
      {open ? children : null}
    </dialog>
  )
}
