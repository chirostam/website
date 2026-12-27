export function slugify(input: string, allowedChars: string = 'a-zA-Z0-9_'): string {
  const punctuation = new RegExp(`(?![-_${allowedChars}])[\\p{P}\\p{S}]`, 'gu')
  const disallowed = new RegExp(`[^${allowedChars}]+`, 'g')

  return input
    .normalize('NFKD')
    .replace(/\p{M}/gu, '')
    .replace(punctuation, '')
    .replace(disallowed, '-')
    .toLowerCase()
    .replace(/[-_]{2,}/g, '-')
    .replace(/^[-_]+|[-_]+$/g, '')
}
