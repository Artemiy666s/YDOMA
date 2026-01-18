import Image from 'next/image'
import Link from 'next/link'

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

interface PromotionCardProps {
  promotion: Promotion
}

const tagLabels = {
  hit: 'Хит недели',
  new: 'Новинка',
  eco: 'Эко',
  super: 'Супер цена',
}

export default function PromotionCard({ promotion }: PromotionCardProps) {
  const isImageFile = /\.(png|jpe?g|webp|gif|svg)$/i.test(promotion.image)

  return (
    <div className="bg-white rounded-card shadow-card overflow-hidden hover-lift animate-fade-in-up group">
      <div className="relative bg-primary/5 p-4 h-56 flex items-center justify-center overflow-hidden">
        {/* Animated background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"></div>
        
        {/* Product Image / Emoji - позади всех текстовых элементов */}
        {isImageFile ? (
          <div className="relative z-0 w-48 h-48 group-hover:scale-110 transition-transform duration-500">
            <Image
              src={`/images/products/${promotion.image}`}
              alt={promotion.name}
              fill
              sizes="192px"
              className="object-contain"
              priority={false}
            />
          </div>
        ) : (
          <div className="text-7xl relative z-0 group-hover:scale-110 transition-transform duration-500">
            {promotion.image}
          </div>
        )}
        
        {/* Discount Badge - красный овальный с анимацией - поверх изображения */}
        <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1.5 rounded-full font-bold text-sm shadow-lg animate-scale-in hover:scale-110 transition-transform duration-300 z-20">
          -{promotion.discount}%
        </div>

        {/* Product Tag - поверх изображения */}
        {promotion.tag && (
          <div className="absolute top-4 right-4 bg-gray-200 text-text-primary px-3 py-1 rounded-lg text-xs font-medium shadow-sm group-hover:shadow-md transition-shadow duration-300 z-20">
            {tagLabels[promotion.tag]}
          </div>
        )}
      </div>

      <div className="p-6">
        <h3 className="text-lg font-bold mb-4 group-hover:text-primary transition-colors duration-300">
          {promotion.name}
        </h3>

        <div className="mb-4">
          <div className="flex items-baseline gap-2 mb-1">
            <span className="text-2xl font-bold text-primary">{promotion.newPrice} Br</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-text-light line-through">{promotion.oldPrice} Br</span>
            <span className="text-xs text-text-light">{promotion.unit}</span>
          </div>
        </div>

        <Link
          href="/promotions"
          className="block w-full bg-primary text-white text-center py-3 rounded-lg font-medium hover:bg-primary-dark hover:shadow-glow transition-all duration-300 transform hover:scale-105"
        >
          Найти в магазине
        </Link>
      </div>
    </div>
  )
}
