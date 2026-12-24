const collectText = (value: unknown): string => {
  if (typeof value === 'string') return value
  if (value && typeof value === 'object') return Object.values(value).map(collectText).join('')
  return ''
}

/** 渡した文章と半角の英数字・記号を、重なりなく並べた文字列。Web フォントに含める文字を決めるのに使う。 */
export const glyphsOf = (texts: unknown): string => {
  const ascii = Array.from({ length: 95 }, (_, i) => String.fromCharCode(32 + i)).join('')
  return [...new Set(ascii + collectText(texts))].sort().join('')
}
