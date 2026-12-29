'use client'
/**
 * Список пакетов: меньше 768 часть строк и сноска скрыты до «Показать ещё…» (Button / Show More 3277:617).
 * Скрытое помечено классом package-more в Documents. Сноска в мобильном макете внутри панели, здесь — под ней на всех ширинах
 * (один DOM). После открытия кнопка исчезает — фокус уходит на первый открытый пакет.
 */
import { type ReactNode, useRef, useState } from 'react'
import { flushSync } from 'react-dom'

import { Icon } from '../ui'

export function PackageList({
  moreLabel,
  footnote,
  children,
}: {
  moreLabel: string
  footnote: string
  children: ReactNode
}) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  return (
    <div
      ref={ref}
      data-open={open || undefined}
      className="group/list flex flex-col gap-4 md:gap-6"
    >
      <div className="flex flex-col rounded-24 bg-bg-soft p-4 lg:flex-row lg:gap-12 lg:px-6 lg:py-2">
        {children}
        {!open && (
          <button
            type="button"
            onClick={() => {
              flushSync(() => setOpen(true))
              ref.current?.querySelector<HTMLElement>('.package-more summary')?.focus()
            }}
            className="mt-2 flex h-12 cursor-pointer items-center justify-center gap-2 rounded-8 bg-bg-white type-button-s text-accent-blue transition-colors duration-150 ease-out hover:text-accent-blue-pressed md:hidden"
          >
            {moreLabel}
            <Icon name="chevron-down" />
          </button>
        )}
      </div>
      <p className={`type-caption text-text-secondary ${open ? '' : 'max-md:hidden'}`}>
        {footnote}
      </p>
    </div>
  )
}
