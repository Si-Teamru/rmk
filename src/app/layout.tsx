import type { Metadata, Viewport } from 'next'
import React from 'react'

import { bounded, hauora } from './fonts'
import './globals.css'

export const metadata: Metadata = {
  title: 'РМК — Росмедконсалтинг',
  // Витрина на GitHub Pages — для клиента, не для поиска.
  ...(process.env.STATIC_EXPORT === '1' ? { robots: { index: false, follow: false } } : {}),
}

// Тёмной темы в макете нет: формы и полосы прокрутки браузера — светлые.
export const viewport: Viewport = { colorScheme: 'light' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="ru"
      // Плавная прокрутка (globals.css) — для ссылок внутри страницы, переход между страницами — сразу
      data-scroll-behavior="smooth"
      // Сверху — закреплённая шапка, снизу до 1280 — полоса с суммой тарифа (72): фокус не прячется под ними
      className={`${hauora.variable} ${bounded.variable} scroll-pt-16 scroll-pb-24 xl:scroll-pt-19 xl:scroll-pb-0`}
    >
      <body>{children}</body>
    </html>
  )
}
