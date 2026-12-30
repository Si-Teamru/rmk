'use client'
/**
 * Конструктор тарифа «Соберите защиту клиники»: desktop 3279:3139, mobile 3279:3576, первый заход — 3280:4436,
 * 3280:4667. Абонемент — радиокнопки, услуги — переключатели (<input> внутри <label>, карточка и строка
 * нажимаются целиком), расчёт считает lib/tariff.ts.
 * Plan Card 3167:404 / Plan Row 3167:405: меньше 768 раскрыт только выбранный абонемент, остальные — строки.
 * Service Row 3167:447, Switch 3166:300, Filter Chip 3202:2335.
 * От 1280 расчёт справа от услуг; ниже — под ними, и внизу экрана закреплена полоса с суммой (sticky, в пределах
 * секции): нажатие на сумму прокручивает к расчёту — в макете действие не описано, предложение.
 */
import { useEffect, useId, useRef, useState } from 'react'
import { flushSync } from 'react-dom'

// Только типы: данные приходят со страницы, иначе в браузер уедут тексты всей главной.
import type { home, Service } from '@/data/home'
import { calculate, from, rub } from '@/lib/tariff'

import { ButtonPrimary, ButtonSmall, Collapse, collapse, Icon, Rich } from '../ui'

type TariffData = (typeof home)['tariff']
type Plan = TariffData['plans'][number]

const filters = [
  { value: 'all', label: 'Все услуги' },
  { value: 'monthly', label: 'Ежемесячные' },
  { value: 'once', label: 'Разовые' },
  { value: 'request', label: 'По\u00a0запросу' },
] as const

const periods = { monthly: 'каждый месяц', once: 'разово', request: 'рассчитаем в\u00a0заявке' }

/**
 * Карточка не видна целиком между шапкой и полосой с суммой — плавно поставить её по центру.
 * Не помещается (телефон боком) — по низу: там кнопка «Выбран».
 */
function center(card: HTMLElement) {
  const { scrollPaddingTop, scrollPaddingBottom } = getComputedStyle(document.documentElement)
  const from = parseFloat(scrollPaddingTop)
  const to = innerHeight - parseFloat(scrollPaddingBottom)
  const { top, bottom, height } = card.getBoundingClientRect()
  if (top < from || bottom > to)
    card.scrollIntoView({ block: height > to - from ? 'end' : 'center' })
}

function PlanOption({
  plan,
  checked,
  onSelect,
}: {
  plan: Plan
  checked: boolean
  onSelect: () => void
}) {
  const id = useId()

  const select = (radio: HTMLInputElement) => {
    const card = radio.closest('label')!
    flushSync(onSelect)
    // Меньше 768 карточки меняют высоту — прокручивать, когда они встали на место
    const resizing = card
      .parentElement!.getAnimations({ subtree: true })
      .filter((a) => a instanceof CSSTransition && a.transitionProperty === 'grid-template-rows')
    Promise.allSettled(resizing.map((a) => a.finished)).then(() => radio.checked && center(card))
  }

  return (
    <label
      className={`group relative flex cursor-pointer flex-col bg-bg-white text-text-primary transition-[border-radius] duration-250 ease-out has-focus-visible:focus-ring motion-reduce:transition-none md:min-h-96 md:rounded-24 ${checked ? 'rounded-24' : 'rounded-16'}`}
    >
      {/* Невидимое поле накрывает карточку, а не sr-only: к скрытому вверху браузер при нажатии рывком прокручивал страницу */}
      <input
        type="radio"
        name="plan"
        value={plan.id}
        checked={checked}
        onChange={(e) => select(e.currentTarget)}
        aria-labelledby={`${id}-name ${id}-price`}
        aria-describedby={`${id}-terms ${id}-features`}
        className="absolute inset-0 z-1 size-full cursor-pointer appearance-none opacity-0"
      />

      <span className={`md:hidden ${collapse(!checked)}`}>
        <span className="min-h-0 overflow-hidden">
          <span className="flex items-center gap-3 p-4">
            <span className="size-6 shrink-0 rounded-full border-2 border-accent-blue" />
            <span className="flex flex-1 flex-col gap-1">
              <span className="type-h4">{plan.name}</span>
              <span className="type-body-s">{plan.hours}</span>
            </span>
            <span className="type-h4 whitespace-nowrap">{rub(plan.price)}</span>
          </span>
        </span>
      </span>

      <span
        className={`md:visible md:flex-1 md:grid-rows-[1fr] md:opacity-100 ${collapse(checked)}`}
      >
        <span className="flex min-h-0 flex-col overflow-hidden">
          <span className="flex flex-1 flex-col gap-4 p-4 md:p-6 xl:max-[1400px]:px-5">
            <span className="flex flex-col gap-1">
              <span id={`${id}-name`} className="type-h3">
                {plan.name}
              </span>
              <span id={`${id}-terms`} className="type-body-s">
                {plan.hours} · {plan.term}
              </span>
            </span>
            <span id={`${id}-features`} className="flex flex-1 flex-col gap-2">
              {plan.features.map((f) => (
                <span key={f} className="flex gap-2 type-body-m">
                  <Icon name="check" className="text-accent-blue" />
                  {f}
                </span>
              ))}
            </span>
            <span id={`${id}-price`} className="flex items-baseline gap-2 whitespace-nowrap">
              <span className="type-price">{rub(plan.price)}</span>
              <span className="type-body-m">/ мес.</span>
            </span>
            <span
              aria-hidden
              className={`flex h-11 items-center justify-center gap-2 rounded-8 border type-button-s transition-colors duration-150 ease-out md:h-10 ${
                checked
                  ? 'border-bg-navy bg-bg-navy text-text-inverse'
                  : 'border-text-primary group-hover:bg-bg-navy group-hover:text-text-inverse'
              }`}
            >
              {checked && <Icon name="check" />}
              {checked ? 'Выбран' : 'Выбрать'}
            </span>
          </span>
        </span>
      </span>
    </label>
  )
}

function ServiceRow({
  service: s,
  checked,
  onToggle,
}: {
  service: Service
  checked: boolean
  onToggle: () => void
}) {
  const id = useId()
  return (
    <label
      className={`grid cursor-pointer grid-cols-[1fr_auto] gap-x-3 gap-y-2 rounded-8 p-4 transition-colors duration-150 ease-out has-focus-visible:focus-ring md:grid-cols-[auto_1fr_auto] md:gap-x-4 md:gap-y-1 ${
        checked ? 'bg-bg-soft' : 'hover:bg-bg-soft-light'
      }`}
    >
      {/* Кольцо фокуса — вокруг строки, поэтому у самого поля его нет. scroll-mb: на мобильном поле вверху строки, а прокрутить надо всю */}
      <input
        type="checkbox"
        role="switch"
        value={s.id}
        checked={checked}
        onChange={onToggle}
        aria-labelledby={`${id}-title`}
        aria-describedby={`${id}-text ${id}-cost`}
        className="relative col-start-2 row-start-1 h-7 w-12 cursor-pointer appearance-none self-center rounded-full bg-border-subtle transition-colors duration-150 ease-out before:absolute before:top-1 before:left-1 before:size-5 before:rounded-full before:bg-bg-white before:transition-transform before:duration-150 before:ease-out checked:bg-accent-blue checked:before:translate-x-5 focus-visible:shadow-none motion-reduce:before:transition-none max-md:scroll-mb-32 md:col-start-1 md:row-span-2"
      />
      <span
        id={`${id}-title`}
        className="col-start-1 row-start-1 self-center type-card-title md:col-start-2"
      >
        {s.title}
      </span>
      <span
        id={`${id}-text`}
        className="col-span-2 type-body-s text-text-secondary md:col-span-1 md:col-start-2 md:row-start-2"
      >
        {s.text}
      </span>
      <span
        id={`${id}-cost`}
        className="col-span-2 flex items-center gap-2 whitespace-nowrap md:col-span-1 md:col-start-3 md:row-span-2 md:row-start-1 md:w-38 md:flex-col md:items-end md:justify-center md:gap-1"
      >
        <span className="type-h4">{s.kind === 'request' ? 'По\u00a0запросу' : from(s.price)}</span>
        <span className="type-body-s text-text-secondary">{periods[s.kind]}</span>
      </span>
    </label>
  )
}

/** Строка расчёта. Невыбранные услуги тоже в разметке, но сжаты до 0 — чтобы появлялись плавно. */
function Line({ label, value, open = true }: { label: string; value: string; open?: boolean }) {
  return (
    <div className={`grid-cols-[1fr_auto] gap-x-4 ${collapse(open)} ${open ? 'mt-2' : ''}`}>
      <dt className="min-h-0 overflow-hidden type-body-m">{label}</dt>
      <dd className="min-h-0 overflow-hidden type-card-title whitespace-nowrap">{value}</dd>
    </div>
  )
}

/** Группа расчёта «Разово» / «По запросу» — с линией сверху. */
function Group<S extends Service>({
  title,
  items,
  selected,
  value,
}: {
  title: string
  items: S[]
  selected: string[]
  value: (s: S) => string
}) {
  return (
    <Collapse open={items.some((s) => selected.includes(s.id))}>
      <hr className="mt-4 mb-4 h-px border-0 bg-bg-white/30" />
      <h4 className="type-card-title">{title}</h4>
      <dl>
        {items.map((s) => (
          <Line key={s.id} label={s.title} value={value(s)} open={selected.includes(s.id)} />
        ))}
      </dl>
    </Collapse>
  )
}

export function Tariff({ data }: { data: TariffData }) {
  const { title, plansCaption, defaultPlan, plans, servicesCaption, services, calculation, cta } =
    data
  const [planId, setPlanId] = useState(defaultPlan)
  const [selected, setSelected] = useState<string[]>([])
  const [filter, setFilter] = useState<(typeof filters)[number]['value']>('all')
  const section = useRef<HTMLElement>(null)

  // Отметить абонемент и услуги можно ещё до загрузки скриптов (и Firefox возвращает отметки после
  // обновления страницы) — React об этом не узнаёт, и сумма расходилась с выбором.
  useEffect(() => {
    const values = (type: string) =>
      [...section.current!.querySelectorAll<HTMLInputElement>(`input[type=${type}]:checked`)].map(
        (i) => i.value,
      )
    const [checkedPlan] = values('radio')
    if (checkedPlan) setPlanId(checkedPlan)
    setSelected(values('checkbox'))
  }, [])

  const plan = plans.find((p) => p.id === planId)!
  const chosen = services.filter((s) => selected.includes(s.id))
  const { monthlySum, firstMonthSum } = calculate(plan.price, chosen)
  const groups = calculate(0, services)

  const toggle = (id: string) =>
    setSelected((ids) => (ids.includes(id) ? ids.filter((i) => i !== id) : [...ids, id]))

  return (
    <section ref={section} id="tariff" className="text-text-inverse">
      <div className="mx-auto flex max-w-page flex-col gap-block-gap px-container-padding py-section-gap">
        <h2 className="type-display uppercase md:text-center">
          <Rich text={title} accent="text-accent-yellow" />
        </h2>

        <fieldset className="min-w-0">
          <legend className="mb-4 type-body-m">{plansCaption}</legend>
          <div className="grid gap-2 md:grid-cols-2 md:gap-4 xl:grid-cols-4">
            {plans.map((p) => (
              <PlanOption
                key={p.id}
                plan={p}
                checked={p.id === planId}
                onSelect={() => setPlanId(p.id)}
              />
            ))}
          </div>
        </fieldset>

        {/* Подпись — над всем рядом: услуги и расчёт начинаются на одной линии */}
        <div className="flex flex-col gap-4">
          <h3 id="tariff-services" className="type-body-m">
            {servicesCaption}
          </h3>
          <div className="flex flex-col gap-8 xl:flex-row">
            <div
              role="group"
              aria-labelledby="tariff-services"
              className="flex min-w-0 flex-1 flex-col gap-1 rounded-24 bg-bg-white p-4 text-text-primary md:gap-2"
            >
              <div
                role="group"
                aria-label="Показать услуги"
                className="flex flex-wrap gap-2 pb-3 md:pb-2"
              >
                {filters.map((f) => (
                  <button
                    key={f.value}
                    type="button"
                    aria-pressed={f.value === filter}
                    onClick={() => setFilter(f.value)}
                    // after — зона нажатия 44 на мобильном
                    className="relative flex h-10 cursor-pointer items-center rounded-8 border border-border-subtle px-4 type-button-s transition-colors duration-150 ease-out after:absolute after:inset-x-0 after:-inset-y-0.75 hover:border-accent-blue hover:text-accent-blue aria-pressed:border-transparent aria-pressed:bg-bg-navy aria-pressed:text-text-inverse md:h-8"
                  >
                    {f.label}
                  </button>
                ))}
              </div>
              {/* Промежуток — внутри строки, чтобы скрытая фильтром не оставляла пустого места */}
              <div className="-mb-1 md:-mb-2">
                {services.map((s) => (
                  <Collapse key={s.id} open={filter === 'all' || s.kind === filter}>
                    <div className="pb-1 md:pb-2">
                      <ServiceRow
                        service={s}
                        checked={selected.includes(s.id)}
                        onToggle={() => toggle(s.id)}
                      />
                    </div>
                  </Collapse>
                ))}
              </div>
            </div>

            <div
              id="tariff-calculation"
              className="flex scroll-mt-6 flex-col justify-between gap-4 rounded-24 bg-accent-blue p-4 md:p-6 xl:w-100 xl:shrink-0"
            >
              <div>
                <h3 className="mb-4 type-h3">{calculation.title}</h3>
                <p aria-live="polite" aria-atomic className="flex flex-col gap-2">
                  <span className="type-card-title">Каждый месяц</span>
                  <span className="type-price text-accent-yellow">{monthlySum}</span>
                </p>
                <dl>
                  <Line label={`Абонемент ${plan.name}`} value={rub(plan.price)} />
                  {groups.monthly.map((s) => (
                    <Line
                      key={s.id}
                      label={s.title}
                      value={from(s.price)}
                      open={selected.includes(s.id)}
                    />
                  ))}
                </dl>
                <Group
                  title="Разово"
                  items={groups.once}
                  selected={selected}
                  value={(s) => from(s.price)}
                />
                <Group
                  title={'По\u00a0запросу, в\u00a0сумму не\u00a0входит'}
                  items={groups.request}
                  selected={selected}
                  value={() => 'рассчитаем'}
                />
                <Collapse open={!!firstMonthSum}>
                  <hr className="mt-4 mb-2 h-px border-0 bg-bg-white/30" />
                  <dl>
                    <Line label={'Всего в\u00a0первый месяц'} value={firstMonthSum ?? ''} />
                  </dl>
                </Collapse>
                <Collapse open={!chosen.length}>
                  <p className="pt-4 type-body-m">{calculation.hint}</p>
                </Collapse>
              </div>
              <div className="flex flex-col gap-3">
                <ButtonPrimary href={calculation.cta.href} className="w-full">
                  {calculation.cta.label}
                </ButtonPrimary>
                <p className="type-caption">{calculation.note}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 rounded-24 bg-bg-white p-4 text-text-primary xl:flex-row xl:items-center xl:gap-6 xl:rounded-16 xl:py-2 xl:pr-2 xl:pl-6">
          <h3 className="type-h3 xl:whitespace-nowrap">{cta.title}</h3>
          <div className="flex-1">
            <p className="type-body-s-medium xl:max-w-100">{cta.text}</p>
          </div>
          <ButtonPrimary href={cta.button.href} look="outline" className="w-full md:w-fit">
            {cta.button.label}
          </ButtonPrimary>
        </div>
      </div>

      <div className="sticky bottom-0 z-10 flex items-center justify-between gap-3 rounded-t-16 bg-accent-blue px-container-padding py-3 xl:hidden">
        <a href="#tariff-calculation" className="flex flex-col rounded-4">
          <span className="flex items-center gap-1 type-body-s">
            Каждый месяц
            <Icon name="chevron-down" className="rotate-180" />
          </span>
          <span className="type-h3 whitespace-nowrap text-accent-yellow">{monthlySum}</span>
        </a>
        <ButtonSmall href={calculation.cta.href} className="h-12 px-6 type-button">
          {calculation.cta.label}
        </ButtonSmall>
      </div>
    </section>
  )
}
