/** Расчёт конструктора тарифа: месячные и разовые суммы отдельно, «по запросу» в сумму не входит. */
import type { Service } from '@/data/home'

type Priced = Extract<Service, { price: number }>

const NBSP = '\u00a0'
const number = new Intl.NumberFormat('ru-RU')

/** 70900 → «70 900 ₽» с неразрывными пробелами. */
export const rub = (n: number) => `${number.format(n).replace(/\s/g, NBSP)}${NBSP}₽`
export const from = (n: number) => `от${NBSP}${rub(n)}`

const sum = (items: Priced[]) => items.reduce((total, s) => total + s.price, 0)

export function calculate(planPrice: number, chosen: Service[]) {
  const monthly = chosen.filter((s): s is Priced => s.kind === 'monthly')
  const once = chosen.filter((s): s is Priced => s.kind === 'once')
  const month = planPrice + sum(monthly)
  return {
    monthly,
    once,
    request: chosen.filter((s) => s.kind === 'request'),
    // Цены услуг — «от», поэтому и сумма с ними — «от»
    monthlySum: monthly.length ? from(month) : rub(month),
    /** Только когда есть разовые услуги: без них совпадает с месячной суммой. */
    firstMonthSum: once.length ? from(month + sum(once)) : null,
  }
}
