import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ArrowUpRight, Asterisk } from 'lucide-react'
import { Content } from 'v0-cms/react'
import { cms } from '@/lib/cms'
import { SiteFooter, SiteHeader, SocialLinks, contactLinkProps } from '@/components/site-chrome'

export async function generateMetadata(): Promise<Metadata> {
  const profile = await cms.getEntry('profile', 'main')
  return { title: profile ? `About ${profile.data.name} | AI & Venture Consultancy` : 'About' }
}

export default async function BioPage() {
  const entry = await cms.getEntry('profile', 'main')
  if (!entry) notFound()
  const profile = entry.data
  const firstName = profile.name.split(' ')[0]

  return (
    <main id="top">
      <SiteHeader profile={profile} />

      <section className="bio shell" aria-labelledby="bio-title">
        <div className="eyebrow"><span className="status-dot" /> FULL BIO</div>
        <h1 id="bio-title">Let&apos;s get to<br /><span>know each other.</span></h1>

        <div className="bio-layout">
          <aside className="bio-aside">
            {profile.portrait && <div className="portrait-frame"><img src={profile.portrait} alt={`Portrait of ${profile.name}`} className="portrait-image" /></div>}
            <div className="portrait-caption"><span>{profile.name.toUpperCase()}</span><Asterisk size={19} /></div>
            <span className="social-label">FIND ME ELSEWHERE</span>
            <SocialLinks profile={profile} />
          </aside>

          <div className="bio-body">
            <p className="bio-lead">{profile.about}</p>
            {profile.bio ? <Content markdown={profile.bio} className="bio-content" /> : <p className="bio-pending">More of {firstName}&apos;s story is coming soon.</p>}
            <div className="hero-actions"><a className="button-primary" {...contactLinkProps(profile)}>Let&apos;s work together <ArrowUpRight size={18} /></a></div>
          </div>
        </div>
      </section>

      <SiteFooter profile={profile} />
    </main>
  )
}
