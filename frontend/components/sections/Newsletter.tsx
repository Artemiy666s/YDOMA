'use client'

import { useState } from 'react'
import Link from 'next/link'
import { newsletterApi } from '@/lib/api'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccess(false)

    try {
      const response = await newsletterApi.subscribe(email)
      if (response.data.success) {
        setSuccess(true)
        setEmail('')
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Ошибка при подписке на рассылку')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="py-20 bg-primary text-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 rounded-full mb-4 backdrop-blur-sm shadow-lg">
              <span className="text-sm">✉️</span>
              <span className="text-sm font-semibold">ПОДПИСКА</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Узнавайте об акциях первыми
            </h2>
            <p className="text-lg text-white/90 max-w-2xl mx-auto">
              Подпишитесь на нашу рассылку и получайте информацию о новых акциях, специальных предложениях и свежих поступлениях в магазинах УДОМА
            </p>
          </div>

          {success && (
            <div className="mb-4 p-4 bg-green-50 text-green-700 rounded-lg max-w-2xl mx-auto">
              Вы успешно подписались на рассылку!
            </div>
          )}

          {error && (
            <div className="mb-4 p-4 bg-red-50 text-red-700 rounded-lg max-w-2xl mx-auto">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto mb-8 animate-fade-in-up">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Введите ваш email"
              className="flex-1 px-6 py-4 rounded-lg bg-gray-100 text-text-primary focus:outline-none focus:ring-2 focus:ring-white focus:bg-white shadow-md focus:shadow-lg transition-all duration-300"
              required
              disabled={loading}
            />
            <button
              type="submit"
              disabled={loading}
              className="px-8 py-4 bg-white text-primary rounded-lg font-semibold hover:bg-gray-100 hover:shadow-lg transition-all duration-300 transform hover:scale-105 whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              {loading ? 'Подписка...' : 'Подписаться'}
            </button>
          </form>

          <p className="text-center text-sm text-white/80 mb-12">
            Нажимая кнопку, вы соглашаетесь с{' '}
            <Link href="/privacy" className="underline hover:text-white">
              политикой конфиденциальности
            </Link>
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center group animate-fade-in-up" style={{ animationDelay: '0ms' }}>
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-sm shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all duration-300">
                <span className="text-3xl group-hover:scale-110 transition-transform duration-300">🎁</span>
              </div>
              <h3 className="font-bold mb-2">Эксклюзивные акции</h3>
              <p className="text-sm text-white/80">Специальные предложения только для подписчиков</p>
            </div>
            <div className="text-center group animate-fade-in-up" style={{ animationDelay: '100ms' }}>
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-sm shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all duration-300">
                <span className="text-3xl group-hover:scale-110 transition-transform duration-300">🔔</span>
              </div>
              <h3 className="font-bold mb-2">Первыми о новинках</h3>
              <p className="text-sm text-white/80">Узнавайте о новых товарах раньше всех</p>
            </div>
            <div className="text-center group animate-fade-in-up" style={{ animationDelay: '200ms' }}>
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-sm shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all duration-300">
                <span className="text-3xl group-hover:scale-110 transition-transform duration-300">📅</span>
              </div>
              <h3 className="font-bold mb-2">Еженедельная рассылка</h3>
              <p className="text-sm text-white/80">Актуальные акции каждую неделю</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
