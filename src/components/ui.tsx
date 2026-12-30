/**
 * Общие элементы кита (Figma EcKBc3G43tWwM3XtI2hZwi, страница «UI-kit»): иконки 3011:1037–1043, 3019:499,
 * 3166:271–280, 3175:1762, Button / Primary 3034:334, Button / Small 3277:521, Button / More 3034:352, разбор выделений `**…**` из src/data.
 * Иконки — пути скачанных SVG инлайном, цвет из currentColor (меняется в состояниях).
 */
import type { ComponentProps, ReactNode } from 'react'

const icons = {
  'arrow-right': { size: [24, 24], stroke: 2, d: 'M3 12H21M14 19L21 12L14 5' },
  'arrow-up-right': { size: [16, 16], stroke: 1.65, d: 'M3 13L13 3M13 11.5V3H4.5' },
  check: { size: [16, 16], stroke: 1.75, d: 'M3 8.5L6.5 12L13 4.5' },
  'chevron-down': { size: [16, 16], stroke: 1.75, d: 'M4 6L8 10L12 6' },
  'chevron-right': { size: [16, 16], stroke: 1.65, d: 'M4.5 1L11.5 8L4.5 15' },
  download: {
    size: [16, 16],
    stroke: 1.75,
    d: 'M8 2.5V10M4.75 7L8 10.25L11.25 7M3 13.25H13',
  },
  'file-plus': {
    size: [16, 16],
    stroke: 1.5,
    d: 'M13.25 6L9 1.75H4C3.66848 1.75 3.35054 1.8817 3.11612 2.11612C2.8817 2.35054 2.75 2.66848 2.75 3V13C2.75 13.3315 2.8817 13.6495 3.11612 13.8839C3.35054 14.1183 3.66848 14.25 4 14.25H12C12.3315 14.25 12.6495 14.1183 12.8839 13.8839C13.1183 13.6495 13.25 13.3315 13.25 13V6ZM9 1.75V6H13.25M8 8.25V10.25M8 10.25V12.25M8 10.25H6M8 10.25H10',
  },
  menu: { size: [24, 24], stroke: 2, d: 'M4 6H20M4 12H20M4 18H20' },
} as const

export function Icon({ name, className }: { name: keyof typeof icons; className?: string }) {
  const {
    size: [w, h],
    stroke,
    d,
  } = icons[name]
  return (
    <svg
      width={w}
      height={h}
      viewBox={`0 0 ${w} ${h}`}
      fill="none"
      aria-hidden
      className={`shrink-0 ${className ?? ''}`}
    >
      <path
        d={d}
        stroke="currentColor"
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/** `**…**` → <span className={accent}>. Без markdown-библиотеки: другой разметки в текстах нет. */
export function Rich({ text, accent }: { text: string; accent: string }) {
  return text.split('**').map((part, i) =>
    i % 2 ? (
      <span key={i} className={accent}>
        {part}
      </span>
    ) : (
      part
    ),
  )
}

/**
 * Плавное появление и скрытие по высоте: строка сетки 0fr ↔ 1fr, работает во всех браузерах. Содержимому нужны
 * min-h-0 и overflow-hidden, а отступы — внутри него: иначе не сожмётся до 0. Скрытое недоступно и с клавиатуры.
 */
export const collapse = (open: boolean) =>
  `grid transition-[grid-template-rows,margin,opacity,visibility] duration-250 ease-out motion-reduce:transition-none ${
    open ? 'grid-rows-[1fr]' : 'invisible grid-rows-[0fr] opacity-0'
  }`

export function Collapse({ open, children }: { open: boolean; children: ReactNode }) {
  return (
    <div className={`grid-cols-[minmax(0,1fr)] ${collapse(open)}`}>
      {/* Поле 4 — место для кольца фокуса, его режет overflow */}
      <div className="-m-1 min-h-0 overflow-hidden p-1">{children}</div>
    </div>
  )
}

type LinkProps = ComponentProps<'a'> & { children: ReactNode }

const yellow =
  'bg-accent-yellow text-text-primary hover:bg-accent-yellow-hover active:bg-accent-yellow-pressed'

/** Обводка: Primary Outline, Button / Package. */
export const outline =
  'border border-text-primary text-text-primary hover:border-bg-navy hover:bg-bg-navy hover:text-text-inverse active:border-accent-blue-pressed active:bg-accent-blue-pressed active:text-text-inverse'

/** Style в ките. У Outline поля на 1 px меньше: обводка в Figma ширину кнопки не меняет. */
const primaryLooks = {
  yellow: `${yellow} pr-6 pl-8`,
  navy: 'bg-bg-navy pr-6 pl-8 text-text-inverse hover:bg-accent-blue active:bg-accent-blue-pressed',
  outline: `${outline} pr-5.75 pl-7.75`,
}

/** Жёлтая кнопка без стрелки: Button / Small и закреплённая полоса расчёта. Размер и поля — снаружи. */
export function ButtonSmall({ className = '', children, ...props }: LinkProps) {
  return (
    <a
      {...props}
      className={`flex items-center justify-center rounded-8 whitespace-nowrap transition-colors duration-150 ease-out ${yellow} ${className}`}
    >
      {children}
    </a>
  )
}

/** Главная кнопка: высота 48, r8; hover — цвет и стрелка на 4 вправо (DESIGN.md §5). */
export function ButtonPrimary({
  look = 'yellow',
  className = '',
  children,
  ...props
}: LinkProps & { look?: keyof typeof primaryLooks }) {
  return (
    <a
      {...props}
      className={`group inline-flex h-12 items-center justify-center gap-4 rounded-8 type-button whitespace-nowrap transition-colors duration-150 ease-out ${primaryLooks[look]} ${className}`}
    >
      {children}
      <Icon
        name="arrow-right"
        className="transition-transform duration-150 ease-out group-hover:translate-x-1 motion-reduce:group-hover:translate-x-0"
      />
    </a>
  )
}

/** «Подробнее» в карточке кейса: полоса + круг, вся кнопка — одна ссылка. */
export function ButtonMore({ className = '', children, ...props }: LinkProps) {
  const part =
    'bg-bg-navy transition-colors duration-150 ease-out group-hover:bg-accent-blue group-active:bg-accent-blue-pressed'
  return (
    <a
      {...props}
      className={`group flex h-10 rounded-8 type-button-s text-text-inverse ${className}`}
    >
      <span className={`flex flex-1 items-center justify-center rounded-8 ${part}`}>
        {children}
      </span>
      <span className={`flex size-10 items-center justify-center rounded-full ${part}`}>
        <Icon name="chevron-right" />
      </span>
    </a>
  )
}
