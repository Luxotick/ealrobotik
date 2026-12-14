export const hackathonPaths = { tr: '/hackathon/tr', en: '/hackathon/en' } as const

export type HackathonLocale = keyof typeof hackathonPaths

export function hackathonLocaleForPath(pathname: string) {
  const path = pathname.replace(/\/$/, '')
  if (path === hackathonPaths.tr) return 'tr'
  if (path === hackathonPaths.en) return 'en'
}
