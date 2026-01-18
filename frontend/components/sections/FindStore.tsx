'use client'

import { useState, useEffect, useRef } from 'react'
import StoreCard from '@/components/StoreCard'
import StoreMap, { StoreWithCoords } from '@/components/StoreMap'
import { storesApi } from '@/lib/api'
import Link from 'next/link'

interface Store extends StoreWithCoords {
  id: string
  name: string
  address: string
  phone: string
  hours: string
}

export default function FindStore() {
  const [stores, setStores] = useState<Store[]>([])
  const [selectedStoreId, setSelectedStoreId] = useState<string | null>(null)
  const mapRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const fetchStores = async () => {
      try {
        const response = await storesApi.getAll()
        const data = response.data.data || []
        
        // Выбираем конкретные магазины для главной страницы в нужном порядке:
        // 1. УДОМА на Болдина (Могилёв)
        // 2. УДОМА в Гомеле
        // 3. УДОМА в Бобруйске (первый)
        // 4. УДОМА в Горках
        const featuredStores: Store[] = []
        
        const mogilevStore = data.find((s: Store) => s.name === 'УДОМА на Болдина')
        const gomelStore = data.find((s: Store) => s.address.includes('Гомель'))
        const bobruiskStore = data.find((s: Store) => s.address.includes('Бобруйск'))
        const gorkiStore = data.find((s: Store) => s.address.includes('Горки'))
        
        if (mogilevStore) featuredStores.push(mogilevStore)
        if (gomelStore) featuredStores.push(gomelStore)
        if (bobruiskStore) featuredStores.push(bobruiskStore)
        if (gorkiStore) featuredStores.push(gorkiStore)
        
        // Если не все магазины найдены, дополняем из общего списка
        if (featuredStores.length < 4) {
          const remaining = data.filter((s: Store) => !featuredStores.find(fs => fs.id === s.id))
          featuredStores.push(...remaining.slice(0, 4 - featuredStores.length))
        }
        
        setStores(featuredStores.slice(0, 4))
      } catch (error) {
        console.error('Error fetching stores:', error)
        setStores([])
      }
    }

    fetchStores()
  }, [])

  return (
    <section className="py-20 bg-background-light">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-4">
            <span className="text-primary text-sm">📍</span>
            <span className="text-primary font-semibold text-sm">НАШИ МАГАЗИНЫ</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Найдите <span className="text-primary">ближайший</span> магазин
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Белорусская сеть из <strong>30+</strong> магазинов, большинство расположено в Могилёве и Могилёвской области
          </p>
        </div>

        <div className="mb-12 animate-fade-in-up" ref={mapRef}>
          <div className="bg-white rounded-card shadow-card p-6 h-[400px] overflow-hidden hover:shadow-xl transition-shadow duration-500">
            <StoreMap stores={stores} height={360} selectedStoreId={selectedStoreId} />
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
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

        <div className="text-center animate-fade-in-up">
          <Link
            href="/stores"
            className="inline-block px-8 py-4 bg-primary text-white rounded-lg font-medium hover:bg-primary-dark hover:shadow-glow transition-all duration-300 transform hover:scale-105"
          >
            Посмотреть все магазины
          </Link>
        </div>
      </div>
    </section>
  )
}
