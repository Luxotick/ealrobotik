import { getHackathonMetadata, HackathonPage } from '../event-page'

export const metadata = getHackathonMetadata('en')

export default function EnglishHackathon() {
  return <HackathonPage locale="en" />
}
