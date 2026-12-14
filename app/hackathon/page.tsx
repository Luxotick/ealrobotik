import type { Metadata } from 'next'
import { HackathonLanguageRedirect } from './language-redirect'

export const metadata: Metadata = {
  title: { absolute: 'EAL Robotics AI Hackathon 2027' },
  alternates: { canonical: '/hackathon' },
  robots: { index: false, follow: true },
}

export default function HackathonEntry() {
  return <HackathonLanguageRedirect />
}
