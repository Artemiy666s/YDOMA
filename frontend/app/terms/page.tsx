export default function TermsPage() {
  return (
    <section className="bg-background">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-6">
            Пользовательское соглашение
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-6">
            Пользовательское соглашение
          </h1>
          <p className="text-text-secondary mb-8">
            Настоящее соглашение регулирует условия использования сайта сети
            магазинов «УДОМА».
          </p>

          <div className="space-y-6 text-text-secondary">
            <div>
              <h2 className="text-xl font-bold text-text-primary mb-2">
                1. Общие положения
              </h2>
              <p>
                Используя сайт, вы подтверждаете согласие с условиями данного
                соглашения и обязуетесь соблюдать его положения.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-text-primary mb-2">
                2. Права и обязанности пользователя
              </h2>
              <p>
                Пользователь обязуется не нарушать законодательство и не
                использовать сайт для противоправных действий.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-text-primary mb-2">
                3. Интеллектуальная собственность
              </h2>
              <p>
                Все материалы сайта являются собственностью правообладателей и
                защищены законодательством.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-text-primary mb-2">
                4. Ответственность
              </h2>
              <p>
                Администрация сайта не несет ответственности за возможные
                перебои в работе, вызванные техническими причинами.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-text-primary mb-2">
                5. Контакты
              </h2>
              <p>
                По вопросам соглашения обращайтесь на
                <span className="text-text-primary font-medium"> info@udoma.ru</span>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
