import Image from 'next/image'

type MissionContent = {
  missionTitle: string
  missionParagraphs: string[]
}

const defaultContent: MissionContent = {
  missionTitle: 'Наша миссия — быть вашим надёжным соседом',
  missionParagraphs: [
    'УДОМА — это не просто магазин, это место, где вас всегда ждут свежие продукты, приятные цены и дружелюбная атмосфера. Мы работаем для того, чтобы каждый день делать вашу жизнь немного проще и комфортнее.',
    'Наши магазины расположены в шаговой доступности, работают круглосуточно и предлагают широкий ассортимент качественных продуктов для всей семьи. Мы тщательно выбираем поставщиков и следим за свежестью каждого товара на полках.',
  ],
}

export default function Mission({ content = defaultContent }: { content?: MissionContent }) {
  return (
    <section className="py-20 bg-transparent">
      <div className="container mx-auto px-4">
        <div className="bg-white rounded-card shadow-card p-8 md:p-12 max-w-6xl mx-auto hover:shadow-xl transition-shadow duration-500 animate-fade-in-up">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="animate-slide-in-left">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                {content.missionTitle}
              </h2>
              <div className="space-y-4 text-text-secondary leading-relaxed">
                {content.missionParagraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>
            <div className="relative h-80 md:h-96 rounded-lg overflow-hidden group animate-slide-in-right">
              <Image
                src="/images/mission/mission.png"
                alt="Наша миссия"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
