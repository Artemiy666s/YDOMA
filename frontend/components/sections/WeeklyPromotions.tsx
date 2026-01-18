'use client'

import { useState, useEffect } from 'react'
import PromotionCard from '@/components/PromotionCard'
import { promotionsApi } from '@/lib/api'
import Link from 'next/link'

const categories = [
  { id: 'all', name: 'Все акции', icon: '📋' },
  { id: 'fruits', name: 'Фрукты и овощи', icon: '🥬' },
  { id: 'dairy', name: 'Молочные', icon: '🥛' },
  { id: 'bakery', name: 'Выпечка', icon: '🍞' },
]

interface Promotion {
  id: string
  name: string
  image: string
  discount: number
  oldPrice: number
  newPrice: number
  unit: string
  tag?: 'hit' | 'new' | 'eco' | 'super'
  category: string
}

export default function WeeklyPromotions() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [promotions, setPromotions] = useState<Promotion[]>([])

  useEffect(() => {
    const fetchPromotions = async () => {
      try {
        const category = activeCategory === 'all' ? undefined : activeCategory
        const response = await promotionsApi.getAll({ category })
        const data = response.data.data || []
        setPromotions(data.slice(0, 3))
      } catch (error) {
        console.error('Error fetching promotions:', error)
        setPromotions([])
      }
    }

    fetchPromotions()
  }, [activeCategory])

  return (
    <section className="py-20 bg-background-light">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-100 rounded-full mb-4">
            <span className="text-red-600 text-sm">❤️</span>
            <span className="text-red-600 font-semibold text-sm">АКЦИИ</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Выгодные предложения <span className="text-primary">этой недели</span>
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Специальные цены на популярные товары — экономьте на покупках в магазинах УДОМА
          </p>
        </div>

        <div className="flex flex-wrap gap-3 justify-center mb-8">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 transform hover:scale-105 ${
                activeCategory === category.id
                  ? 'bg-primary text-white shadow-md hover:shadow-glow'
                  : 'bg-white text-text-primary hover:bg-gray-50 shadow-sm hover:shadow-md'
              }`}
            >
              <span className="mr-2 inline-block transition-transform duration-300 group-hover:scale-110">{category.icon}</span>
              {category.name}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {promotions.map((promotion) => (
            <PromotionCard key={promotion.id} promotion={promotion} />
          ))}
        </div>

        <div className="text-center animate-fade-in-up">
          <Link
            href="/promotions"
            className="inline-block px-8 py-4 bg-gray-100 text-text-primary rounded-lg font-medium hover:bg-gray-200 hover:shadow-md transition-all duration-300 transform hover:scale-105"
          >
            Посмотреть все акции
          </Link>
        </div>
      </div>
    </section>
  )
}
