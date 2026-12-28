const TIME_24_PATTERN = /^(\d{2}):(\d{2})$/

export function validateTime24(value: string | undefined): true | string {
  if (!value) return true

  const match = TIME_24_PATTERN.exec(value)
  if (!match) {
    return 'Use HH:mm format (e.g. 09:00)'
  }

  const hours = Number(match[1])
  const minutes = Number(match[2])

  if (hours < 0 || hours > 23 || minutes < 0 || minutes > 59) {
    return 'Enter a valid 24-hour time between 00:00 and 23:59'
  }

  return true
}
