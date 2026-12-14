import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'AI Hackathon',
  alternates: { canonical: '/hackathon' },
  robots: { index: false, follow: true },
}

export default function OldHackathonPage() {
  return (
    <section className="missing-page">
      <meta httpEquiv="refresh" content="0;url=/hackathon" />
      <h1>AI Hackathon</h1>
      <p>Etkinlik sayfasına yönlendiriliyorsunuz.</p>
      <a className="site-button site-button-primary" href="/hackathon">Etkinlik sayfasına git</a>
    </section>
  )
}
