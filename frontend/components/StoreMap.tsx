'use client'

import { useMemo } from 'react'
import { YMaps, Map, Placemark } from '@pbe/react-yandex-maps'

export type StoreWithCoords = {
  id: string
  name: string
  address: string
  lat?: number
  lng?: number
}

type StoreMapProps = {
  stores: StoreWithCoords[]
  height?: number
  selectedStoreId?: string | null
}

const fallbackCenter: [number, number] = [53.9006, 30.3319]

export default function StoreMap({ stores, height = 400, selectedStoreId }: StoreMapProps) {
  const apiKey = process.env.NEXT_PUBLIC_YMAPS_API_KEY

  const storesWithCoords = useMemo(
    () => stores.filter((store) => typeof store.lat === 'number' && typeof store.lng === 'number'),
    [stores]
  )

  const selectedStore = useMemo(
    () => storesWithCoords.find((store) => store.id === selectedStoreId) || null,
    [storesWithCoords, selectedStoreId]
  )

  const mapState = useMemo(() => {
    if (selectedStore) {
      return {
        center: [selectedStore.lat as number, selectedStore.lng as number] as [number, number],
        zoom: 14,
      }
    }
    return { center: fallbackCenter, zoom: 12 }
  }, [selectedStore])

  if (!apiKey) {
    return (
      <div className="h-full w-full flex items-center justify-center text-center text-text-secondary">
        <div>
          <p className="text-lg mb-2 font-semibold">Карта магазинов</p>
          <p className="text-sm">Добавьте ключ `NEXT_PUBLIC_YMAPS_API_KEY`</p>
        </div>
      </div>
    )
  }

  if (storesWithCoords.length === 0) {
    return (
      <div className="h-full w-full flex items-center justify-center text-center text-text-secondary">
        <div>
          <p className="text-lg mb-2 font-semibold">Карта магазинов</p>
          <p className="text-sm">Нет координат для отображения магазинов</p>
        </div>
      </div>
    )
  }

  return (
    <YMaps query={{ apikey: apiKey, lang: 'ru_RU' }}>
      <Map state={mapState} width="100%" height={height}>
        {storesWithCoords.map((store) => (
          <Placemark
            key={store.id}
            geometry={[store.lat as number, store.lng as number]}
            properties={{
              balloonContent: `<strong>${store.name}</strong><br/>${store.address}`,
            }}
            options={{
              iconColor: store.id === selectedStoreId ? '#2f8f2f' : '#7cc94b',
            }}
          />
        ))}
      </Map>
    </YMaps>
  )
}
