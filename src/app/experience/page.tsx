import type { Metadata } from 'next'
import Link from 'next/link'
import Arrow from '@/components/Arrow'
import Wordmark from '@/components/Wordmark'
import { FRAMES } from '@/content/scene'
import { EDUCATION, INSTITUTIONS, ROLES } from '@/content/site'

export const metadata: Metadata = {
  title: 'Experience',
  description:
    'Goldman Sachs, The Carlyle Group and T. Rowe Price — from institutional operations to private equity fund management to markets product and enterprise transformation.',
  alternates: { canonical: '/experience' },
}

export default function ExperiencePage() {
  return (
    <>
      <header className="page-head">
        <div className="wrap page-head__grid">
          <p className="eyebrow reveal">Experience</p>
          <h1 className="display reveal" data-delay="1">Built across institutions where precision is the minimum standard.</h1>
          <p className="lede body reveal" data-delay="2">
            My career has moved from institutional operations to private equity fund management to markets product and
            enterprise transformation. The throughline is ownership of complex work with commercial, regulatory and
            technical consequences.
          </p>
        </div>
      </header>


      <section className="room" style={{ paddingTop: 0 }} aria-label="Roles">
        <div className="wrap">
          <div className="career">
            {ROLES.map(r => (
              <article key={r.company} id={r.company.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')} className="career__row reveal" style={{ scrollMarginTop: 'calc(var(--nav-h) + 1.5rem)' }}>
                <div className="career__mark">
                  {/* The same framed painting that hangs for this company on Home (docs/decision-log.md DL-44) */}
                  {(() => { const art = FRAMES.find(f => f.id === r.institution)?.art; return art && (
                    <span className="career__art">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={`${art}.webp`} srcSet={`${art}.webp 480w, ${art}-960.webp 960w`} sizes="(max-width: 760px) min(100vw, 360px), 320px" alt="" width={480} height={480} loading="lazy" decoding="async" />
                    </span>
                  ) })()}
                  <Wordmark inst={INSTITUTIONS.find(i => i.key === r.institution)!} />
                  <span className="meta">{r.dates}</span>
                  {r.promoted && <span className="meta">{r.promoted}</span>}
                  <span className="meta">{r.location}</span>
                </div>
                <div className="career__body">
                  <h2 className="career__title">{r.title}</h2>
                  {r.teams && (
                    <ul className="career__teams">
                      {r.teams.map(t => (
                        <li key={t.name}><span>{t.name}</span> <span className="meta">{t.dates}</span></li>
                      ))}
                    </ul>
                  )}
                  <p className="body">{r.summary}</p>
                  {r.highlights && (
                    <ul className="body career__highlights">
                      {r.highlights.map(h => <li key={h}>{h}</li>)}
                    </ul>
                  )}
                  <p className="career__outcome">{r.outcome}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="room room--plaster" aria-labelledby="edu-title">
        <div className="wrap split">
          <h2 id="edu-title" className="h2 reveal">Education &amp; credentials</h2>
          <div className="reveal" data-delay="1">
            <ul style={{ listStyle: 'none' }}>
              {EDUCATION.map(e => (
                <li key={e} className="serif" style={{ fontSize: 'clamp(1.2rem, 1.8vw, 1.5rem)', padding: '1.25rem 0', borderBottom: '1px solid var(--rule)' }}>{e}</li>
              ))}
            </ul>
            <div className="btn-row" style={{ marginTop: '3rem' }}>
              <Link href="/resume" className="btn btn--solid">Resume <Arrow /></Link>
              <Link href="/work" className="btn">Selected work <Arrow /></Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
