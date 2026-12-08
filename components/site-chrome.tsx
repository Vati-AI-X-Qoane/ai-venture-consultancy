import Link from 'next/link'
import { ArrowUpRight, Asterisk } from 'lucide-react'

export type Profile = { name: string; role: string; intro: string; about: string; bio?: string; email?: string; portrait?: string; youtube?: string; x?: string; linkedin?: string; facebook?: string; instagram?: string; medium?: string; newsletter?: string }

export function contactLinkProps(profile: Profile) {
  const href = profile.email ? `mailto:${profile.email}` : undefined
  return { href, 'aria-disabled': !href, title: !href ? 'Contact details coming soon' : undefined }
}

export function SocialLinks({ profile }: { profile: Profile }) {
  const socials = [
    { name: 'LinkedIn', url: profile.linkedin, icon: 'linkedin/default' },
    { name: 'X', url: profile.x, icon: 'x/mono' },
    { name: 'Facebook', url: profile.facebook, icon: 'facebook/mono' },
    { name: 'Instagram', url: profile.instagram, icon: 'instagram/mono' },
    { name: 'Medium', url: profile.medium, icon: 'medium/mono' },
  ]

  return <div className="social-links" aria-label="Social media">{socials.map(({ name, url, icon }) => url && <a key={name} className="social-button" href={url} target="_blank" rel="noreferrer" aria-label={`${name} (opens in a new tab)`}><img className="social-icon" src={`https://cdn.jsdelivr.net/gh/glincker/thesvg@main/public/icons/${icon}.svg`} alt="" width={20} height={20} /></a>)}</div>
}

export function SiteHeader({ profile }: { profile: Profile }) {
  return (
    <header className="site-header shell">
      <Link href="/" className="wordmark"><Asterisk size={22} strokeWidth={2} /><span>{profile.name}<span className="wordmark-dot">.</span></span></Link>
      <nav className="navigation" aria-label="Main navigation"><Link href="/#about">About</Link><Link href="/#services">Services</Link><Link href="/#insights">Content</Link></nav>
      <a className="header-cta" {...contactLinkProps(profile)}>Let&apos;s work <ArrowUpRight size={16} /></a>
    </header>
  )
}

export function SiteFooter({ profile }: { profile: Profile }) {
  return <footer className="shell footer"><Link href="/" className="wordmark"><Asterisk size={20} /><span>{profile.name}<span className="wordmark-dot">.</span></span></Link><p>Thank you for visiting.</p><a href="#top">Back to top ↑</a></footer>
}
