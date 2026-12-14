import { ArrowUpRight } from 'lucide-react'
import { contact } from '@/data/girls'

const YEAR = 2026

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-shell footer-inner">
        <p><strong>Girls of Innovation</strong> <span>{contact.school} · {YEAR}</span></p>
        <a className="text-link" href={contact.mainSite} target="_blank" rel="noopener noreferrer">
          An EAL Robotik initiative <ArrowUpRight aria-hidden="true" />
        </a>
        <a className="text-link" href="https://github.com/yamanist0" target="_blank" rel="noopener noreferrer" aria-label="Yamanist0 on GitHub">
          @Yamanist0 <ArrowUpRight aria-hidden="true" />
        </a>
      </div>
    </footer>
  )
}
