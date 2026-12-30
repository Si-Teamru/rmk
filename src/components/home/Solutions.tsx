/**
 * «Найдите решение» + плашка «Не нашли задачу?»: desktop 3016:1176, mobile 3021:613.
 * Direction Card 3014:304 (r24 = пункт r8 + поле 16), Direction Item 3014:300 — «зебра» у чётного пункта.
 * От 1024 пункты трёх карточек стоят на общих линиях (subgrid): шапка + 3 пункта = 4 строки сетки.
 * shortcut: ровно 3 карточки по 3 пункта (4-й пункт ляжет на 3-й), переделать при подключении CMS.
 * Hover пунктов в ките не нарисован — только кольцо фокуса.
 */
import { home } from '@/data/home'

import { ButtonPrimary, Icon, Rich } from '../ui'

const { title, subtitle, directions, cta } = home.solutions

export function Solutions() {
  return (
    <section className="relative rounded-t-48 bg-bg-white pt-section-gap pb-10">
      <div className="mx-auto flex max-w-page flex-col gap-section-gap px-wide-padding">
        <div className="flex flex-col gap-block-gap px-panel-padding">
          <div className="flex flex-col gap-2 md:items-center md:text-center">
            <h2 className="type-display uppercase">
              <Rich text={title} accent="text-accent-blue" />
            </h2>
            <p className="type-lead md:max-w-195">
              <Rich text={subtitle} accent="font-semibold" />
            </p>
          </div>

          <div className="grid gap-grid-gutter lg:grid-cols-3 lg:gap-x-8 lg:gap-y-0">
            {directions.map((d) => (
              // Низ фона — цвета списка: иначе тёмный просвечивает по кромке нижних скруглений
              <article
                key={d.title}
                className="flex flex-col overflow-clip rounded-24 bg-linear-to-b from-bg-navy from-50% to-bg-soft to-50% shadow-card lg:row-span-4 lg:grid lg:grid-rows-subgrid"
              >
                <div className="flex flex-col gap-2 p-6 text-text-inverse">
                  <h3 className="type-h3">{d.title}</h3>
                  <p className="type-body-s-medium">{d.text}</p>
                </div>
                <ul className="flex flex-1 flex-col rounded-24 bg-bg-soft p-4 lg:row-span-3 lg:grid lg:grid-rows-subgrid">
                  {d.items.map((item, i) => (
                    <li key={item.title}>
                      <a
                        href={item.href}
                        className={`flex h-full items-start gap-2 rounded-8 px-2 py-4 ${i % 2 ? 'bg-bg-glass' : ''}`}
                      >
                        <span className="w-8 shrink-0 type-step-number text-accent-blue">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span className="flex flex-1 flex-col gap-1">
                          <span className="type-h4">{item.title}</span>
                          <span className="type-body-s text-text-secondary">{item.text}</span>
                        </span>
                        <Icon name="arrow-up-right" className="text-accent-blue" />
                      </a>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3 rounded-24 bg-bg-navy px-panel-padding pt-6 pb-4 text-text-inverse lg:flex-row lg:items-center lg:gap-6 lg:rounded-16 lg:py-2 lg:pr-2">
          <p className="type-h3 lg:whitespace-nowrap">{cta.title}</p>
          <p className="flex-1 type-body-s-medium">{cta.text}</p>
          <ButtonPrimary href={cta.button.href} className="w-full md:w-fit">
            {cta.button.label}
          </ButtonPrimary>
        </div>
      </div>
    </section>
  )
}
