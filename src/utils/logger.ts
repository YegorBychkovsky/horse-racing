const PREFIX = '[HorseRacing]'

const isDev = import.meta.env.DEV

export const logger = {
  log(...args: unknown[]) {
    if (isDev) console.log(PREFIX, ...args)
  },
  warn(...args: unknown[]) {
    console.warn(PREFIX, ...args)
  },
  error(...args: unknown[]) {
    console.error(PREFIX, ...args)
  },
  table(data: unknown) {
    if (isDev) console.table(data)
  },
}
