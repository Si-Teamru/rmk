import { expect, it } from 'vitest'

import { plural } from './plural'

it('слово согласуется с числом', () => {
  const packs = (n: number) => plural(n, 'пакет', 'пакета', 'пакетов')
  expect([1, 4, 8, 11, 21, 22].map(packs)).toEqual([
    'пакет',
    'пакета',
    'пакетов',
    'пакетов',
    'пакет',
    'пакета',
  ])
})
