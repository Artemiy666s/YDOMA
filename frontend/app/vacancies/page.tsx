'use client'

import { useState, useEffect } from 'react'
import { contactsApi, vacanciesApi } from '@/lib/api'

type Vacancy = {
  id: string
  title: string
  location: string
  schedule: string
  salary: string
  duties: string[]
  requirements: string[]
}

const benefits = [
  {
    title: 'Официальное трудоустройство',
    description: 'Стабильная зарплата и социальные гарантии.',
  },
  {
    title: 'Сменный график',
    description: 'Удобные смены и возможность подработки.',
  },
  {
    title: 'Карьерный рост',
    description: 'Обучение и развитие внутри сети УДОМА.',
  },
  {
    title: 'Дружная команда',
    description: 'Поддержка наставников и корпоративная культура.',
  },
]

export default function VacanciesPage() {
  const [vacancies, setVacancies] = useState<Vacancy[]>([])
  const [loadingVacancies, setLoadingVacancies] = useState(true)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    vacancy: '',
    message: '',
  })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const loadVacancies = async () => {
      try {
        setLoadingVacancies(true)
        const response = await vacanciesApi.getAll()
        if (response.data.success) {
          setVacancies(response.data.data || [])
          if (response.data.data && response.data.data.length > 0) {
            setFormData((prev) => ({ ...prev, vacancy: response.data.data[0].title }))
          }
        }
      } catch (err) {
        console.error('Ошибка загрузки вакансий:', err)
        // Fallback на пустой массив при ошибке
        setVacancies([])
      } finally {
        setLoadingVacancies(false)
      }
    }
    loadVacancies()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccess(false)

    const message = [
      `Вакансия: ${formData.vacancy}`,
      `Телефон: ${formData.phone}`,
      `Комментарий: ${formData.message || '-'}`
    ].join('\n')

    try {
      const response = await contactsApi.submitForm({
        name: formData.name,
        email: formData.email,
        message,
      })
      if (response.data.success) {
        setSuccess(true)
        setFormData({ name: '', email: '', phone: '', vacancy: vacancies[0]?.title || '', message: '' })
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Ошибка при отправке отклика')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background-light">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mb-12 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-6 shadow-sm hover:bg-primary/20 hover:shadow-md transition-all duration-300 hover:scale-105">
            <span className="w-2 h-2 bg-primary rounded-full animate-pulse-slow"></span>
            Вакансии
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-text-primary to-primary bg-clip-text text-transparent">
            Работа в сети УДОМА
          </h1>
          <p className="text-lg text-text-secondary">
            Присоединяйтесь к команде — стабильная работа, удобный график и возможности роста.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {benefits.map((benefit, index) => (
            <div 
              key={benefit.title} 
              className="bg-white rounded-card shadow-card p-6 border-l-4 border-primary/30 hover:border-primary transition-all duration-300 hover:shadow-hover hover:-translate-y-1 group cursor-pointer animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors duration-300">
                <div className="w-2 h-2 bg-primary rounded-full group-hover:scale-150 transition-transform duration-300"></div>
              </div>
              <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors duration-300">{benefit.title}</h3>
              <p className="text-text-secondary text-sm">{benefit.description}</p>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-card shadow-card p-8 mb-12 animate-fade-in-up">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
            <span className="w-1 h-8 bg-primary rounded-full"></span>
            Открытые вакансии
          </h2>
          {loadingVacancies ? (
            <div className="text-center py-8 text-text-secondary">Загрузка вакансий...</div>
          ) : vacancies.length === 0 ? (
            <div className="text-center py-8 text-text-secondary">Нет доступных вакансий</div>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              {vacancies.map((vacancy, index) => (
              <div 
                key={vacancy.id} 
                className="border border-gray-200 rounded-card p-6 hover:border-primary/50 transition-all duration-300 hover:shadow-hover hover:-translate-y-1 group bg-white relative overflow-hidden animate-fade-in-up"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="absolute top-0 right-0 w-20 h-20 bg-primary/5 rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xl font-bold group-hover:text-primary transition-colors duration-300">{vacancy.title}</h3>
                    <span className="text-primary font-semibold text-lg bg-primary/10 px-3 py-1 rounded-lg group-hover:bg-primary group-hover:text-white transition-all duration-300">{vacancy.salary}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-text-secondary mb-2">
                    <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                    {vacancy.location}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-text-secondary mb-4">
                    <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                    График: {vacancy.schedule}
                  </div>
                  <div className="text-sm mb-3">
                    <p className="font-semibold mb-1 text-primary">Обязанности:</p>
                    <ul className="list-disc list-inside text-text-secondary space-y-1">
                      {vacancy.duties.map((item) => (
                        <li key={item} className="hover:text-primary transition-colors duration-200">{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="text-sm mb-4">
                    <p className="font-semibold mb-1 text-primary">Требования:</p>
                    <ul className="list-disc list-inside text-text-secondary space-y-1">
                      {vacancy.requirements.map((item) => (
                        <li key={item} className="hover:text-primary transition-colors duration-200">{item}</li>
                      ))}
                    </ul>
                  </div>
                  <a
                    href="#vacancy-form"
                    className="inline-flex items-center justify-center px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary-dark hover:shadow-glow transition-all duration-300 hover:scale-105 active:scale-95"
                    onClick={() => setFormData((prev) => ({ ...prev, vacancy: vacancy.title }))}
                  >
                    Откликнуться
                  </a>
                </div>
              </div>
              ))}
            </div>
          )}
        </div>

        <div id="vacancy-form" className="bg-white rounded-card shadow-card p-8 animate-fade-in-up border-t-4 border-primary">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
            <span className="w-1 h-8 bg-primary rounded-full"></span>
            Отклик на вакансию
          </h2>

          {success && (
            <div className="mb-4 p-4 bg-primary/10 border border-primary/30 text-primary rounded-lg animate-scale-in flex items-center gap-2">
              <span className="text-xl">✓</span>
              <span>Спасибо! Мы получили ваш отклик и свяжемся с вами.</span>
            </div>
          )}

          {error && (
            <div className="mb-4 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg animate-scale-in flex items-center gap-2">
              <span className="text-xl">✕</span>
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Ваше имя</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-300 hover:border-primary/50"
                placeholder="Введите ваше имя"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Телефон</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                required
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-300 hover:border-primary/50"
                placeholder="+375..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-300 hover:border-primary/50"
                placeholder="name@example.by"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Вакансия</label>
              <select
                value={formData.vacancy}
                onChange={(e) => setFormData({ ...formData, vacancy: e.target.value })}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-300 hover:border-primary/50"
              >
                {vacancies.map((vacancy) => (
                  <option key={vacancy.id} value={vacancy.title}>
                    {vacancy.title}
                  </option>
                ))}
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-2">Комментарий</label>
              <textarea
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-300 hover:border-primary/50"
                placeholder="Опыт работы, удобный график, дополнительные пожелания"
              />
            </div>
            <div className="md:col-span-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-primary text-white py-3 rounded-lg font-medium hover:bg-primary-dark hover:shadow-glow transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-[1.02] active:scale-[0.98]"
              >
                {loading ? 'Отправка...' : 'Отправить отклик'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
