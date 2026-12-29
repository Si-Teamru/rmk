/**
 * «Как обезопасить владельцев медбизнеса»: desktop 3279:3116, mobile 3279:3553. Белая секция со скруглением
 * снизу поверх тёмного конструктора. Risk Card 3277:662 (r24 = номер r8 + поле 16) — не ссылка.
 * 4 в ряд — от 1280, 2 × 2 — от 768, ниже столбиком с номером слева.
 */
import { home } from '@/data/home'

import { ButtonPrimary, Rich } from '../ui'

const { title, items, cta } = home.risks

export function Risks() {
  return (
    <section id="risks" className="rounded-b-48 bg-bg-white">
      <div className="mx-auto flex max-w-page flex-col items-center gap-block-gap px-container-padding py-section-gap">
        <h2 className="w-full type-display uppercase md:max-w-240 md:text-center">
          <Rich text={title} accent="text-accent-blue" />
        </h2>
        <ol className="grid w-full gap-4 md:grid-cols-2 xl:grid-cols-4">
          {items.map((item, i) => (
            <li
              key={item}
              className="flex items-center gap-4 rounded-24 bg-bg-soft-light p-4 shadow-card md:flex-col md:items-start md:gap-8"
            >
              <span className="flex size-12 shrink-0 items-center justify-center rounded-8 bg-accent-blue type-h3 text-text-inverse">
                {String(i + 1).padStart(2, '0')}
              </span>
              <p className="type-lead">{item}</p>
            </li>
          ))}
        </ol>
        <ButtonPrimary href={cta.href} look="navy" className="w-full md:w-fit">
          {cta.label}
        </ButtonPrimary>
      </div>
    </section>
  )
}
