import type { Description } from 'payload'

export const mergeDescriptions = (
  descriptions: Description[],
  separator: string = ' ',
): Description => {
  const result: Description = {}

  for (const desc of descriptions) {
    const descRecord = desc as Record<string, string>
    for (const key of Object.keys(descRecord)) {
      if (result[key]) {
        result[key] += separator + descRecord[key]!
      } else {
        result[key] = descRecord[key]!
      }
    }
  }

  return result
}
