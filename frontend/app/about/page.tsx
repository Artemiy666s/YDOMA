async function fetchContent() {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api'
  try {
    const response = await fetch(`${apiUrl}/content`, { cache: 'no-store' })
    const data = await response.json()
    return data.data?.about
  } catch {
    return null
  }
}

export default async function AboutPage() {
  const about = await fetchContent()

  return (
    <div className="min-h-screen">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-4">
              <span className="text-primary font-semibold text-sm">О НАС</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              {about?.title ? (
                <>
                  {about.title.split('УДОМА')[0]}
                  <span className="text-primary">УДОМА</span>
                  {about.title.split('УДОМА').slice(1).join('УДОМА')}
                </>
              ) : (
                <>
                  О сети <span className="text-primary">УДОМА</span>
                </>
              )}
            </h1>
            <p className="text-lg text-text-secondary">
              {about?.subtitle ||
                'Мы создали сеть магазинов, где качество продуктов, удобство расположения и забота о клиентах стоят на первом месте'}
            </p>
          </div>

          <div className="bg-white rounded-card shadow-card p-8 mb-8">
            <h2 className="text-3xl font-bold mb-6">
              {about?.missionTitle || 'Наша миссия — быть вашим надёжным соседом'}
            </h2>
            <div className="space-y-4 text-text-secondary leading-relaxed">
              {(about?.missionParagraphs || []).length > 0 ? (
                about.missionParagraphs.map((paragraph: string, index: number) => (
                  <p key={index}>{paragraph}</p>
                ))
              ) : (
                <>
                  <p>
                    УДОМА — это не просто магазин, это место, где вас всегда ждут свежие продукты, приятные цены и дружелюбная атмосфера. Мы работаем для того, чтобы каждый день делать вашу жизнь немного проще и комфортнее.
                  </p>
                  <p>
                    Наши магазины расположены в шаговой доступности, работают круглосуточно и предлагают широкий ассортимент качественных продуктов для всей семьи. Мы тщательно выбираем поставщиков и следим за свежестью каждого товара на полках.
                  </p>
                </>
              )}
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-card shadow-soft p-6">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">🏪</span>
              </div>
              <h3 className="text-xl font-bold mb-2">35+ магазинов</h3>
              <p className="text-text-secondary">Более 35 магазинов в удобных локациях — всегда найдётся УДОМА рядом с вами</p>
            </div>
            <div className="bg-white rounded-card shadow-soft p-6">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">⏰</span>
              </div>
              <h3 className="text-xl font-bold mb-2">Работаем 24/7</h3>
              <p className="text-text-secondary">Наши магазины открыты круглосуточно, чтобы вы могли совершить покупки в любое удобное время</p>
            </div>
            <div className="bg-white rounded-card shadow-soft p-6">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">🥬</span>
              </div>
              <h3 className="text-xl font-bold mb-2">Свежие продукты</h3>
              <p className="text-text-secondary">Ежедневные поставки свежих овощей, фруктов, молочной продукции и выпечки от проверенных поставщиков</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
