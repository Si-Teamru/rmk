import { describe, expect, it } from 'vitest'

import { home } from '@/data/home'

import { calculate } from './tariff'

const plain = (s: string | null) => s?.replace(/\u00a0/g, ' ')
const pick = (...ids: string[]) => home.tariff.services.filter((s) => ids.includes(s.id))

describe('calculate', () => {
  it('пример из макета: «Стандарт» + On-call + пакет документов + аудит', () => {
    const r = calculate(70_900, pick('on-call', 'documents', 'audit'))
    expect(plain(r.monthlySum)).toBe('от 80 900 ₽')
    expect(plain(r.firstMonthSum)).toBe('от 125 900 ₽')
    expect(r.request.map((s) => s.id)).toEqual(['audit'])
  })

  it('без услуг — точная цена абонемента', () => {
    const r = calculate(70_900, [])
    expect(plain(r.monthlySum)).toBe('70 900 ₽')
    expect(r.firstMonthSum).toBeNull()
  })

  it('«по запросу» сумму не меняет', () => {
    expect(plain(calculate(29_900, pick('seminar', 'hours')).monthlySum)).toBe('29 900 ₽')
  })
})

describe('home.documents', () => {
  it('всего документов — как в макете', () => {
    expect(home.documents.total.value).toBe('252')
    expect(plain(home.documents.total.caption)).toBe('документа в 14 пакетах')
  })
})
