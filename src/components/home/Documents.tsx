/**
 * «Документальная защищённость»: desktop 3279:2912, mobile 3279:3452, раскрытый пакет — 3280:4866, 3280:4925.
 * Package Row 3167:345: число документов раскрывает список — родной <details>, работает без JS.
 * Button / Package 3166:295: «Скачать» (файл сразу) / «Заказать» (форма); меньше 768 — только иконка 44 × 44.
 * Номер и кнопка — по центру первой строки названия, при раскрытии не двигаются: рамка номера = высоте кнопки,
 * у текста сверху (высота кнопки − строка 20) / 2.
 * Две колонки — от 1024. Меньше 768 видно 6 пакетов, остальные и сноску открывает PackageList.
 */
import { home } from '@/data/home'
import { plural } from '@/lib/plural'

import { ButtonPrimary, Icon, outline, Rich } from '../ui'
import { PackageList } from './PackageList'

const { title, subtitle, packages, footnote, total, cta } = home.documents

const VISIBLE = 6
const hidden = packages.length - VISIBLE
const half = Math.ceil(packages.length / 2)

function Row({ index }: { index: number }) {
  const p = packages[index]
  return (
    <li
      className={`relative flex items-start gap-2 pt-2 pb-4 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-text-primary/16 md:gap-4 md:pt-2.5 ${
        index === packages.length - 1 ? 'after:hidden' : index === half - 1 ? 'lg:after:hidden' : ''
      } ${index === VISIBLE - 1 ? 'max-md:group-not-data-open/list:after:hidden' : ''} ${index >= VISIBLE ? 'package-more max-md:group-not-data-open/list:hidden max-md:group-data-open/list:animate-reveal' : ''}`}
    >
      <span className="flex h-11 w-8 shrink-0 items-center type-step-number text-accent-blue md:h-10">
        {String(index + 1).padStart(2, '0')}
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-1 pt-3 md:pt-2.5">
        <h3 className="type-card-title text-pretty">{p.title}</h3>
        <details className="group/details">
          {/* after — зона нажатия 44 при высоте строки 16–20 */}
          <summary className="relative flex w-fit cursor-pointer list-none items-center gap-1 rounded-4 type-body-s transition-colors duration-150 ease-out after:absolute after:inset-x-0 after:-inset-y-3 hover:text-accent-blue [&::-webkit-details-marker]:hidden">
            <span className="opacity-75">{p.count}</span>
            <span className="sr-only">: {p.title}</span>
            <Icon
              name="chevron-down"
              className="opacity-75 transition-transform duration-250 ease-out group-open/details:rotate-180 motion-reduce:transition-none"
            />
          </summary>
          <ul className="flex flex-col gap-2 type-body-s opacity-90">
            {p.documents.map((d) => (
              <li key={d} className="first:pt-3">
                {d}
              </li>
            ))}
          </ul>
        </details>
      </div>
      <a
        href={p.href}
        className={`flex size-11 shrink-0 items-center justify-center gap-2 rounded-8 type-button-s transition-colors duration-150 ease-out md:h-10 md:w-32 ${outline}`}
      >
        <Icon name={p.free ? 'download' : 'file-plus'} />
        <span className="max-md:sr-only">{p.free ? 'Скачать' : 'Заказать'}</span>
        <span className="sr-only">: {p.title}</span>
      </a>
    </li>
  )
}

export function Documents() {
  const indexes = packages.map((_, i) => i)
  return (
    <section
      id="documents"
      className="mx-auto flex max-w-page flex-col gap-block-gap px-container-padding py-section-gap"
    >
      <div className="flex flex-col gap-3 md:items-center md:gap-4 md:text-center">
        <h2 className="type-display uppercase md:max-w-276">
          <Rich text={title} accent="text-accent-blue" />
        </h2>
        <p className="type-lead">{subtitle}</p>
      </div>

      <div className="flex flex-col gap-4 md:gap-6">
        <PackageList
          moreLabel={`Показать ещё ${hidden} ${plural(hidden, 'пакет', 'пакета', 'пакетов')}`}
          footnote={footnote}
        >
          {[indexes.slice(0, half), indexes.slice(half)].map((column) => (
            <ul key={column[0]} className="min-w-0 lg:flex-1">
              {column.map((i) => (
                <Row key={i} index={i} />
              ))}
            </ul>
          ))}
        </PackageList>

        <div className="flex flex-col gap-4 rounded-24 bg-accent-yellow p-4 md:flex-row md:items-center md:justify-between md:p-6">
          <p>
            <span className="block type-stat-l">{total.value}</span>
            <span className="block type-card-title">{total.caption}</span>
          </p>
          <ButtonPrimary href={cta.href} look="navy" className="w-full md:w-fit">
            {cta.label}
          </ButtonPrimary>
        </div>
      </div>
    </section>
  )
}
