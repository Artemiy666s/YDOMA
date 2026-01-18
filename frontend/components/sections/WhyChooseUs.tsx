import Image from 'next/image'

const advantages = [
  {
    icon: 'fresh.png',
    title: 'Свежие продукты',
    description: 'Ежедневные поставки свежих овощей, фруктов, молочной продукции и выпечки от проверенных поставщиков',
  },
  {
    icon: 'open-24-7.png',
    title: 'Работаем 24/7',
    description: 'Наши магазины открыты круглосуточно, чтобы вы могли совершить покупки в любое удобное время',
  },
  {
    icon: 'location.png',
    title: 'Рядом с домом',
    description: 'Более 35 магазинов в удобных локациях — всегда найдётся УДОМА рядом с вами',
  },
  {
    icon: 'price.png',
    title: 'Выгодные цены',
    description: 'Регулярные акции, скидки и специальные предложения на популярные товары каждую неделю',
  },
  {
    icon: 'healthy.png',
    title: 'Здоровое питание',
    description: 'Широкий ассортимент органических, фермерских и диетических продуктов для здорового образа жизни',
  },
  {
    icon: 'service.png',
    title: 'Дружелюбный сервис',
    description: 'Наши сотрудники всегда готовы помочь с выбором и ответить на любые вопросы о продуктах',
  },
]

export default function WhyChooseUs() {
  const isImageFile = (value: string) => /\.(png|jpe?g|webp|gif|svg)$/i.test(value)

  return (
    <section className="py-20 bg-transparent">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-flex items-center px-4 py-2 bg-primary/10 rounded-full mb-4 border border-primary/20">
            <span className="text-primary font-semibold text-sm">О НАС</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Почему выбирают <span className="text-primary">УДОМА</span>
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Мы создали сеть магазинов, где качество продуктов, удобство расположения и забота о клиентах стоят на первом месте
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {advantages.map((advantage, index) => (
            <div
              key={index}
              className="bg-white rounded-card shadow-card p-6 hover-lift group animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300 shadow-sm group-hover:shadow-md">
                {isImageFile(advantage.icon) ? (
                  <div className="relative w-full h-full rounded-md overflow-hidden">
                    <Image
                      src={`/images/icons/${advantage.icon}`}
                      alt={advantage.title}
                      fill
                      sizes="48px"
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <span className="text-2xl group-hover:scale-110 transition-transform duration-300">{advantage.icon}</span>
                )}
              </div>
              <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors duration-300">{advantage.title}</h3>
              <p className="text-text-secondary">{advantage.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
