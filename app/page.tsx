import { cms } from '@/lib/cms'
import { LandingPage } from '@/components/landing-page'

export default async function Page() {
  const [profile, services, insights] = await Promise.all([
    cms.getEntry('profile', 'main'),
    cms.getEntries('services'),
    cms.getEntries('insights'),
  ])

  if (!profile) return null

  return <LandingPage profile={profile.data} services={services.map((entry) => entry.data).sort ( (a, b) => a.order - b.order)} insights={insights.map((entry) => entry.data).sort((a, b) => a.order - b.order)} />
}
