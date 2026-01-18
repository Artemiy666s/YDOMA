'use client'

import { useState, useEffect, useRef } from 'react'
import StoreCard from '@/components/StoreCard'
import StoreMap, { StoreWithCoords } from '@/components/StoreMap'
import { storesApi } from '@/lib/api'

interface Store extends StoreWithCoords {
  id: string
  name: string
  address: string
  phone: string
  hours: string
}

export default function StoresPage() {
  const [stores, setStores] = useState<Store[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedStoreId, setSelectedStoreId] = useState<string | null>(null)
  const mapRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const fetchStores = async () => {
      try {
        setLoading(true)
        const response = await storesApi.getAll()
        setStores(response.data.data || [])
      } catch (error) {
        console.error('Error fetching stores:', error)
        setStores([])
      } finally {
        setLoading(false)
      }
    }

    fetchStores()
  }, [])

  return (
    <div className="min-h-screen">
      <div className="container mx-auto px-4 py-16">
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-4">
            <span className="text-primary text-sm">📍</span>
            <span className="text-primary font-semibold text-sm">НАШИ МАГАЗИНЫ</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Найдите <span className="text-primary">ближайший</span> магазин
          </h1>
          <p className="text-lg text-text-secondary">
            Белорусская сеть из <strong>30+</strong> магазинов, большинство расположено в Могилёве и Могилёвской области
          </p>
        </div>

        <div className="mb-8" ref={mapRef}>
          <div className="bg-white rounded-card shadow-card p-6 h-[500px] overflow-hidden">
            <StoreMap stores={stores} height={460} selectedStoreId={selectedStoreId} />
          </div>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <p className="text-text-secondary">Загрузка магазинов...</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {stores.map((store) => (
              <StoreCard
                key={store.id}
                store={store}
                selected={store.id === selectedStoreId}
                onSelect={(id) => {
                  setSelectedStoreId(id)
                  mapRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                }}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
