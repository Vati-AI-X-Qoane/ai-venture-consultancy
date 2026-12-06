import { ArrowRight, ArrowUpRight, Asterisk, UserRound } from 'lucide-react'

type Profile = { name: string; role: string; intro: string; about: string; email?: string; portrait?: string; youtube?: string; x?: string; linkedin?: string; facebook?: string; instagram?: string; medium?: string; newsletter?: string }
type Service = { title: string; description: string; category: string; order: number }
type Insight = { title: string; description: string; type: string; url?: string; order: number }

function SocialLinks({ profile }: { profile: Profile }) {
  const socials = [
    { name: 'LinkedIn', url: profile.linkedin, icon: 'linkedin/default' },
    { name: 'X', url: profile.x, icon: 'x/mono' },
    { name: 'Facebook', url: profile.facebook, icon: 'facebook/mono' },
    { name: 'Instagram', url: profile.instagram, icon: 'instagram/mono' },
    { name: 'Medium', url: profile.medium, icon: 'medium/mono' },
  ]

  return <div className="social-links" aria-label="Social media">{socials.map(({ name, url, icon }) => url && <a key={name} className="social-button" href={url} target="_blank" rel="noreferrer" aria-label={`${name} (opens in a new tab)`}><img className="social-icon" src={`https://cdn.jsdelivr.net/gh/glincker/thesvg@main/public/icons/${icon}.svg`} alt="" width={20} height={20} /></a>)}</div>
}

export function LandingPage({ profile, services, insights }: { profile: Profile; services: Service[]; insights: Insight[] }) {
  const contactHref = profile.email ? `mailto:${profile.email}` : undefined

  return (
    <main id="top">
      <header className="site-header shell">
        <a href="#top" className="wordmark"><Asterisk size={22} strokeWidth={2} /><span>{profile.name}<span className="wordmark-dot">.</span></span></a>
        <nav className="navigation" aria-label="Main navigation"><a href="#about">About</a><a href="#services">Services</a><a href="#insights">Content</a></nav>
        <a className="header-cta" href={contactHref} aria-disabled={!contactHref} title={!contactHref ? 'Contact details coming soon' : undefined}>Let&apos;s work <ArrowUpRight size={16} /></a>
      </header>

      <section className="hero shell" aria-labelledby="hero-title">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot" /> AI, AUTOMATION &amp; VENTURE</div>
          <h1 id="hero-title">Hi, I&apos;m<br /><span>{profile.name}.</span></h1>
          <p className="hero-intro">{profile.intro}</p>
          <div className="hero-actions"><a className="button-primary" href={contactHref} aria-disabled={!contactHref} title={!contactHref ? 'Contact details coming soon' : undefined}>Let&apos;s work together <ArrowUpRight size={18} /></a></div>
          <div className="social-area"><span className="social-label">FIND ME ELSEWHERE</span><SocialLinks profile={profile} /></div>
        </div>
        <div className="portrait-wrap">
          <div className="portrait-frame">{profile.portrait ? <img src={profile.portrait} alt={`Portrait of ${profile.name}`} className="portrait-image" /> : <div className="portrait-placeholder"><UserRound size={50} strokeWidth={1} /><span>YOUR PHOTO HERE</span><small>Add a portrait in the CMS</small></div>}</div>
          <div className="portrait-caption"><span>THE PERSON BEHIND THE WORK</span><Asterisk size={19} /></div>
        </div>
      </section>

      <section id="about" className="about shell section-pad"><div className="section-label">A LITTLE ABOUT ME <span>↗</span></div><div className="about-content"><h2>Curiosity, meet<br /><span>real-world impact.</span></h2><div><p>{profile.about}</p><a href={contactHref} aria-disabled={!contactHref} title={!contactHref ? 'Contact details coming soon' : undefined} className="underlined-link">Let&apos;s get to know each other <ArrowUpRight size={17} /></a></div></div></section>

      <section id="services" className="services shell section-pad"><div className="section-heading"><div><div className="section-label">HOW I CAN HELP <span>↗</span></div><h2>Good ideas.<br /><span>Better execution.</span></h2></div><p>From figuring out what&apos;s possible to making it happen.</p></div><div className="service-grid">{services.map((service, index) => <article className="service-card" key={service.title}><div className="card-top"><span>0{index + 1} / {service.category}</span><ArrowUpRight size={20} /></div><div><h3>{service.title}</h3><p>{service.description}</p></div><a href={contactHref} aria-disabled={!contactHref} title={!contactHref ? 'Contact details coming soon' : undefined} aria-label={`Enquire about ${service.title}`}>Let&apos;s talk <ArrowRight size={16} /></a></article>)}</div></section>

      <section id="insights" className="insights shell section-pad"><div className="section-heading"><div><div className="section-label">THE GOOD STUFF <span>↗</span></div><h2>Ideas worth <span>sharing.</span></h2></div><p>I&apos;ve got a loud mind, and plenty to share. Dive in.</p></div><div className="insights-grid">{insights.map((insight) => <article className="insight-card" key={insight.title}><div className="card-top"><span>{insight.type}</span><ArrowUpRight size={20} /></div><div><h3>{insight.title}</h3><p>{insight.description}</p></div>{insight.url ? <a href={insight.url} target="_blank" rel="noreferrer">Explore <ArrowUpRight size={16} /></a> : <span className="coming-soon">Coming soon</span>}</article>)}</div></section>

      <footer className="shell footer"><a href="#top" className="wordmark"><Asterisk size={20} /><span>{profile.name}<span className="wordmark-dot">.</span></span></a><p>Good things start with a hello.</p><a href="#top">Back to top ↑</a></footer>
    </main>
  )
}
