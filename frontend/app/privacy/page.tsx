export default function PrivacyPage() {
  return (
    <section className="bg-background">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-6">
            Политика конфиденциальности
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-6">
            Политика конфиденциальности
          </h1>
          <p className="text-text-secondary mb-8">
            Настоящая политика описывает, какие данные мы собираем, как их
            используем и какие меры принимаем для их защиты.
          </p>

          <div className="space-y-6 text-text-secondary">
            <div>
              <h2 className="text-xl font-bold text-text-primary mb-2">
                1. Какие данные мы собираем
              </h2>
              <p>
                Мы можем собирать контактные данные (имя, телефон, email), а также
                технические данные о посещении сайта (IP, тип устройства, cookies).
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-text-primary mb-2">
                2. Как мы используем данные
              </h2>
              <p>
                Данные используются для обработки обращений, улучшения сервиса,
                персонализации предложений и выполнения обязательств перед
                пользователями.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-text-primary mb-2">
                3. Передача данных третьим лицам
              </h2>
              <p>
                Мы не передаем ваши данные третьим лицам без вашего согласия,
                за исключением случаев, предусмотренных законодательством.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-text-primary mb-2">
                4. Безопасность данных
              </h2>
              <p>
                Мы применяем организационные и технические меры для защиты данных
                от несанкционированного доступа и утечек.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-text-primary mb-2">
                5. Контакты
              </h2>
              <p>
                Если у вас есть вопросы по обработке данных, свяжитесь с нами по
                адресу <span className="text-text-primary font-medium">info@udoma.ru</span>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
