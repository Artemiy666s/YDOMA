import Link from 'next/link'

interface Store {
  id: string
  name: string
  address: string
  phone: string
  hours: string
  lat?: number
  lng?: number
}

interface StoreCardProps {
  store: Store
  onSelect?: (id: string) => void
  selected?: boolean
}

export default function StoreCard({ store, onSelect, selected }: StoreCardProps) {
  const routeTarget = store.lat && store.lng
    ? `${store.lat},${store.lng}`
    : store.address
  const yandexRouteUrl = `https://yandex.ru/maps/?rtext=~${encodeURIComponent(routeTarget)}&mode=routes`

  return (
    <div
      className={`bg-white rounded-card shadow-card p-6 hover-lift animate-fade-in-up group ${
        onSelect ? 'cursor-pointer' : ''
      } ${selected ? 'ring-2 ring-primary/60 shadow-glow' : ''}`}
      onClick={() => onSelect?.(store.id)}
      role={onSelect ? 'button' : undefined}
      tabIndex={onSelect ? 0 : undefined}
      onKeyDown={(event) => {
        if (!onSelect) return
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          onSelect(store.id)
        }
      }}
    >
      <div className="flex justify-center mb-4">
        <div className="relative">
          <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center group-hover:bg-primary/30 transition-colors duration-300 shadow-sm">
            <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-md group-hover:shadow-glow">
              <span className="text-white text-xl">🏪</span>
            </div>
          </div>
        </div>
      </div>

      <h3 className="text-xl font-bold text-center mb-6 group-hover:text-primary transition-colors duration-300">
        {store.name}
      </h3>

      <div className="space-y-3 mb-6">
        <div className="flex items-start gap-3 group/item">
          <span className="text-primary mt-1">📍</span>
          <span className="text-sm text-text-secondary">{store.address}</span>
        </div>
        <div className="flex items-start gap-3 group/item">
          <span className="text-primary mt-1">📞</span>
          <span className="text-sm text-text-secondary">{store.phone}</span>
        </div>
        <div className="flex items-start gap-3 group/item">
          <span className="text-primary mt-1">⏰</span>
          <span className="text-sm text-text-secondary">{store.hours}</span>
        </div>
      </div>

      <a
        href={yandexRouteUrl}
        target="_blank"
        rel="noreferrer"
        className="flex items-center justify-center gap-2 w-full bg-primary text-white text-center py-3 rounded-lg font-medium hover:bg-primary-dark hover:shadow-glow transition-all duration-300 transform hover:scale-105"
        onClick={(event) => event.stopPropagation()}
      >
        <span className="group-hover:translate-x-1 transition-transform duration-300">►</span>
        <span>Построить маршрут</span>
      </a>
    </div>
  )
}
