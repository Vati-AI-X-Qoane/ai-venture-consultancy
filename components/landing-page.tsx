import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Asterisk, UserRound } from 'lucide-react'
import { type Profile, SiteFooter, SiteHeader, SocialLinks, contactLinkProps } from '@/components/site-chrome'

type Service = { title: string; description: string; category: string; order: number }
type Insight = { title: string; description?: string; type: string; url?: string; order: number }

export function LandingPage({ profile, services, insights }: { profile: Profile; services: Service[]; insights: Insight[] }) {
  const contact = contactLinkProps(profile)

  return (
    <main id="top">
      <SiteHeader profile={profile} />

      <section className="hero shell" aria-labelledby="hero-title">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot" /> AI, AUTOMATION &amp; VENTURE</div>
          <h1 id="hero-title">Hi, I&apos;m<br /><span>{profile.name}.</span></h1>
          <p className="hero-intro">{profile.intro}</p>
          <div className="hero-actions"><a className="button-primary" {...contact}>Let&apos;s work together <ArrowUpRight size={18} /></a></div>
          <div className="social-area"><span className="social-label">FIND ME ELSEWHERE</span><SocialLinks profile={profile} /></div>
        </div>
        <div className="portrait-wrap">
          <div className="portrait-frame">{profile.portrait ? <img src={profile.portrait} alt={`Portrait of ${profile.name}`} className="portrait-image" /> : <div className="portrait-placeholder"><UserRound size={50} strokeWidth={1} /><span>YOUR PHOTO HERE</span><small>Add a portrait in the CMS</small></div>}</div>
          <div className="portrait-caption"><span>THE PERSON BEHIND THE WORK</span><Asterisk size={19} /></div>
        </div>
      </section>

      <section id="about" className="about shell section-pad"><div className="section-label">A LITTLE ABOUT ME <span>↗</span></div><div className="about-content"><h2>Curiosity, meets<br /><span>real-world impact.</span></h2><div><p>{profile.about}</p><Link href="/bio" className="underlined-link">Let&apos;s get to know each other <ArrowUpRight size={17} /></Link></div></div></section>

      <section id="services" className="services shell section-pad"><div className="section-heading"><div><div className="section-label">HOW I CAN HELP <span>↗</span></div><h2>Good ideas.<br /><span>Better execution.</span></h2></div><p>From figuring out what&apos;s possible to making it happen.</p></div><div className="service-grid">{services.map((service, index) => <article className="service-card" key={service.title}><div className="card-top"><span>0{index + 1} / {service.category}</span><ArrowUpRight size={20} /></div><div><h3>{service.title}</h3><p>{service.description}</p></div><a {...contact} aria-label={`Enquire about ${service.title}`}>Let&apos;s talk <ArrowRight size={16} /></a></article>)}</div></section>

      <section id="insights" className="insights shell section-pad"><div className="section-heading"><div><div className="section-label">THE GOOD STUFF <span>↗</span></div><h2>Ideas worth <span>sharing.</span></h2></div><p>My mind is a universe of its own. Every now and then, an idea escapes its orbit and lands here.</p></div><div className="insights-grid">{insights.map((insight) => <article className="insight-card" key={insight.title}><div className="card-top"><span>{insight.type}</span><ArrowUpRight size={20} /></div><div><h3>{insight.title}</h3>{insight.description && <p>{insight.description}</p>}</div>{insight.url ? <a href={insight.url} target="_blank" rel="noreferrer">Explore <ArrowUpRight size={16} /></a> : <span className="coming-soon">Coming soon</span>}</article>)}</div></section>

      <SiteFooter profile={profile} />
    </main>
  )
}
