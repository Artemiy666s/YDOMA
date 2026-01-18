'use client'

import { useState, useEffect } from 'react'
import PromotionCard from '@/components/PromotionCard'
import { promotionsApi } from '@/lib/api'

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

export default function PromotionsPage() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [sortBy, setSortBy] = useState('newest')
  const [promotions, setPromotions] = useState<Promotion[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchPromotions = async () => {
      try {
        setLoading(true)
        const category = activeCategory === 'all' ? undefined : activeCategory
        const response = await promotionsApi.getAll({ 
          category, 
          sort: sortBy === 'discount' ? 'discount' : undefined 
        })
        setPromotions(response.data.data || [])
      } catch (error) {
        console.error('Error fetching promotions:', error)
        // Fallback to empty array
        setPromotions([])
      } finally {
        setLoading(false)
      }
    }

    fetchPromotions()
  }, [activeCategory, sortBy])

  return (
    <div className="min-h-screen bg-background-light">
      <div className="container mx-auto px-4 py-16">
        <div className="mb-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-100 rounded-full mb-4">
            <span className="text-red-600 text-sm">❤️</span>
            <span className="text-red-600 font-semibold text-sm">АКЦИИ</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Выгодные предложения <span className="text-primary">этой недели</span>
          </h1>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Специальные цены на популярные товары — экономьте на покупках в магазинах УДОМА
          </p>
        </div>

        <div className="flex flex-wrap gap-3 justify-center mb-8">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-3 rounded-full font-medium transition-all ${
                activeCategory === category.id
                  ? 'bg-primary text-white shadow-md'
                  : 'bg-white text-text-primary hover:bg-gray-50'
              }`}
            >
              <span className="mr-2">{category.icon}</span>
              {category.name}
            </button>
          ))}
        </div>

        <div className="flex justify-between items-center mb-6">
          <p className="text-text-secondary">
            Найдено акций: <span className="font-semibold text-text-primary">{promotions.length}</span>
          </p>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="newest">Сначала новые</option>
            <option value="discount">По размеру скидки</option>
          </select>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <p className="text-text-secondary">Загрузка акций...</p>
          </div>
        ) : (
          <>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {promotions.map((promotion) => (
                <PromotionCard key={promotion.id} promotion={promotion} />
              ))}
            </div>

            {promotions.length === 0 && (
              <div className="text-center py-12">
                <p className="text-text-secondary">Акции не найдены</p>
              </div>
            )}
          </>
        )}

      </div>
    </div>
  )
}
