import Hero from '@/components/sections/Hero'
import WhyChooseUs from '@/components/sections/WhyChooseUs'
import Mission from '@/components/sections/Mission'
import WeeklyPromotions from '@/components/sections/WeeklyPromotions'
import FindStore from '@/components/sections/FindStore'
import Newsletter from '@/components/sections/Newsletter'

async function fetchContent() {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api'
  try {
    const response = await fetch(`${apiUrl}/content`, { cache: 'no-store' })
    const data = await response.json()
    return data.data
  } catch {
    return null
  }
}

export default async function Home() {
  const content = await fetchContent()

  return (
    <>
      <Hero content={content?.home} />
      <div className="bg-gradient-to-b from-white to-primary/10">
        <WhyChooseUs />
        <Mission content={content?.about} />
      </div>
      <WeeklyPromotions />
      <FindStore />
      <Newsletter />
    </>
  )
}
