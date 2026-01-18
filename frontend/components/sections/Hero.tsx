import Link from 'next/link'
import Image from 'next/image'

type HeroStat = {
  value: string
  label: string
}

type HeroContent = {
  badgeText: string
  heroTitle: string
  heroSubtitle: string
  ctaPrimary: string
  ctaSecondary: string
  stats: HeroStat[]
}

const defaultContent: HeroContent = {
  badgeText: 'Работаем 24/7 для вашего удобства',
  heroTitle: 'Свежесть рядом с вашим Домом',
  heroSubtitle:
    'Качественные продукты, выгодные акции и дружелюбный сервис в магазинах УДОМА — вашем надёжном соседе',
  ctaPrimary: 'Найти магазин',
  ctaSecondary: 'Смотреть акции',
  stats: [
    { value: '35+', label: 'Магазинов' },
    { value: '24/7', label: 'Работаем' },
    { value: '5000+', label: 'Товаров' },
  ],
}

export default function Hero({ content = defaultContent }: { content?: HeroContent }) {
  const parts = content.heroTitle.split('Домом')

  return (
    <section className="relative h-screen w-full flex items-center justify-center text-white overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero/store-background.jpg"
          alt="Магазин УДОМА"
          fill
          className="object-cover"
          priority
          quality={90}
        />
        <div className="absolute inset-0 bg-black/60 z-10"></div>
      </div>

      {/* Content */}
      <div className="relative z-20 container mx-auto px-4 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-black/30 rounded-full mb-6 backdrop-blur-sm animate-fade-in-down shadow-lg">
          <div className="w-2 h-2 bg-primary rounded-full animate-pulse-slow"></div>
          <span className="text-sm">{content.badgeText}</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in-up">
          {parts.length > 1 ? (
            <>
              {parts[0]}
              <span className="text-primary">Домом</span>
              {parts.slice(1).join('Домом')}
            </>
          ) : (
            content.heroTitle
          )}
        </h1>

        <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto text-gray-200 animate-fade-in-up animation-delay-200">
          {content.heroSubtitle.includes('УДОМА') ? (
            <>
              {content.heroSubtitle.split('УДОМА')[0]}
              <span className="text-primary font-semibold">УДОМА</span>
              {content.heroSubtitle.split('УДОМА').slice(1).join('УДОМА')}
            </>
          ) : (
            content.heroSubtitle
          )}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16 animate-fade-in-up animation-delay-400">
          <Link
            href="/stores"
            className="px-8 py-4 bg-primary text-white rounded-lg font-semibold hover:bg-primary-hover transition-all duration-300 shadow-lg hover:shadow-glow-lg transform hover:scale-105"
          >
            {content.ctaPrimary}
          </Link>
          <Link
            href="/promotions"
            className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white rounded-lg font-semibold hover:bg-white/20 transition-all duration-300 border border-white/20 shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            {content.ctaSecondary}
          </Link>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto animate-fade-in-up animation-delay-600">
          {content.stats.slice(0, 3).map((stat, index) => (
            <div key={stat.label} className="group">
              <div className="text-4xl md:text-5xl font-bold mb-2 group-hover:scale-110 transition-transform duration-300">
                {stat.value}
              </div>
              <div className="text-gray-300">{stat.label}</div>
              {index === 1 && (
                <div className="mt-8 flex justify-center animate-bounce hover:scale-110 transition-transform duration-300">
                  <svg className="w-8 h-8 text-gray-300 drop-shadow-lg" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>


      </div>
    </section>
  )
}
