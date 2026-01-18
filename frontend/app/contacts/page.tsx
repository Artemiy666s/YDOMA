'use client'

import { useEffect, useState } from 'react'
import { contactsApi, contentApi } from '@/lib/api'

export default function ContactsPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [content, setContent] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccess(false)

    try {
      const response = await contactsApi.submitForm(formData)
      if (response.data.success) {
        setSuccess(true)
        setFormData({ name: '', email: '', message: '' })
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Ошибка при отправке сообщения')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const loadContent = async () => {
      try {
        const response = await contentApi.get()
        setContent(response.data.data?.contacts || null)
      } catch {
        setContent(null)
      }
    }
    loadContent()
  }, [])

  return (
    <div className="min-h-screen bg-background-light">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="text-primary">{content?.title || 'Контакты'}</span>
            </h1>
            <p className="text-lg text-text-secondary">
              {content?.subtitle || 'Свяжитесь с нами любым удобным способом'}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div className="bg-white rounded-card shadow-card p-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">📞</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-1">Телефон</h3>
                  <p className="text-text-secondary">{content?.phone || '8 (800) 555-35-35'}</p>
                  <p className="text-sm text-text-light">{content?.phoneNote || 'Бесплатно по России'}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-card shadow-card p-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">✉️</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-1">Email</h3>
                  <p className="text-text-secondary">{content?.email || 'info@udoma.ru'}</p>
                  <p className="text-sm text-text-light">{content?.emailNote || 'Напишите нам'}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-card shadow-card p-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">⏰</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-1">Режим работы</h3>
                  <p className="text-text-secondary">{content?.hours || '24/7'}</p>
                  <p className="text-sm text-text-light">{content?.hoursNote || 'Круглосуточно'}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-card shadow-card p-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">📍</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-1">Адрес</h3>
                  <p className="text-text-secondary">{content?.address || 'г. Могилёв'}</p>
                  <p className="text-sm text-text-light">{content?.addressNote || 'Могилёвская область'}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-card shadow-card p-8">
            <h2 className="text-2xl font-bold mb-6">Форма обратной связи</h2>
            
            {success && (
              <div className="mb-4 p-4 bg-green-50 text-green-700 rounded-lg">
                Ваше сообщение успешно отправлено! Мы свяжемся с вами в ближайшее время.
              </div>
            )}

            {error && (
              <div className="mb-4 p-4 bg-red-50 text-red-700 rounded-lg">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Ваше имя</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Введите ваше имя"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Введите ваш email"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Сообщение</label>
                <textarea
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Введите ваше сообщение"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-primary text-white py-3 rounded-lg font-medium hover:bg-primary-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Отправка...' : 'Отправить сообщение'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
