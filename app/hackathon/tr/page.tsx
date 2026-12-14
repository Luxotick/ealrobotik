import { getHackathonMetadata, HackathonPage } from '../event-page'

export const metadata = getHackathonMetadata('tr')

export default function TurkishHackathon() {
  return <HackathonPage locale="tr" />
}
