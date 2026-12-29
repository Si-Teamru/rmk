const rules = new Intl.PluralRules('ru')

/** Слово к числу: plural(n, 'пакет', 'пакета', 'пакетов') — 1 пакет, 4 пакета, 8 пакетов. */
export const plural = (n: number, one: string, few: string, many: string) =>
  ({ one, few })[rules.select(n) as string] ?? many
