/**
 * «Кто будет работать с вами»: desktop 3279:3347, mobile 3279:3749. Team Card 3278:572 (r24 = фото r8 + поле 16):
 * меньше 768 — фото 112 и имя, ниже направления и кнопки; от 768 — фото 176 слева, кнопки прижаты к низу.
 * 2 в ряд — от 1280. Фото — экспорт Team Photo 3278:526 (фон внутри), без фото — плашка bg-navy.
 */
import Image from 'next/image'

import { home } from '@/data/home'
import { asset } from '@/lib/asset'

import { ButtonSmall, Icon } from '../ui'

const { title, items, experience, contact } = home.specialists

const photo = 'size-28 rounded-8 bg-bg-navy md:row-span-3 md:size-44'

export function Specialists() {
  return (
    <section
      id="specialists"
      className="mx-auto flex max-w-page flex-col gap-block-gap px-container-padding py-section-gap"
    >
      <h2 className="type-display uppercase md:text-center">{title}</h2>
      <ul className="grid gap-6 md:gap-8 xl:grid-cols-2">
        {items.map((s) => (
          <li
            key={s.name}
            className="grid grid-cols-[auto_1fr] gap-4 rounded-24 bg-bg-soft p-4 shadow-card md:grid-rows-[auto_auto_1fr] md:gap-y-0"
          >
            {s.photo ? (
              <Image
                src={asset(s.photo)}
                alt=""
                width={352}
                height={352}
                quality={90}
                loading="lazy"
                sizes="(width < 768px) 112px, 176px"
                className={photo}
              />
            ) : (
              <div className={photo} />
            )}
            <div className="flex flex-col gap-2 md:gap-1">
              <h3 className="type-person-name">{s.name}</h3>
              <p className="type-caption text-accent-blue">{s.role}</p>
            </div>
            <p className="type-body-s-medium max-md:col-span-2 md:mt-3">
              {/* Косая черта держится за предыдущее слово, название из двух слов не рвётся */}
              {s.practice.map((p) => p.replace(/^(\S+) (\S+)$/, '$1\u00a0$2')).join('\u00a0/ ')}
            </p>
            <div className="flex gap-2 max-md:col-span-2 md:items-end md:justify-between md:pt-4">
              <a
                href={experience.href}
                className="group flex h-11 items-center gap-2 rounded-8 bg-bg-white pr-2 pl-3 type-body-s-medium whitespace-nowrap transition-colors duration-150 ease-out hover:text-accent-blue md:h-10"
              >
                {experience.label}
                <span className="sr-only">: {s.name}</span>
                <span className="flex size-6 items-center justify-center rounded-full bg-bg-soft text-accent-blue transition-colors duration-150 ease-out group-hover:bg-accent-blue group-hover:text-text-inverse">
                  <Icon name="arrow-up-right" />
                </span>
              </a>
              <ButtonSmall
                href={contact.href}
                className="h-11 type-button-s max-md:flex-1 md:h-10 md:px-6"
              >
                {contact.label}
                <span className="sr-only">: {s.name}</span>
              </ButtonSmall>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
