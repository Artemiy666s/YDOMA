'use client'

import Image from 'next/image'
import { useEffect, useMemo, useState } from 'react'
import {
  adminAuthApi,
  adminPromotionsApi,
  adminStoresApi,
  adminContactsApi,
  adminNewsletterApi,
  adminContentApi,
  adminUploadApi,
  adminVacanciesApi,
} from '@/lib/adminApi'

type Promotion = {
  id: string
  name: string
  image: string
  discount: number
  oldPrice: number
  newPrice: number
  unit: string
  tag?: 'hit' | 'new' | 'eco' | 'super'
  category: string
  startDate?: string | null
  endDate?: string | null
  isActive?: boolean
}

type Store = {
  id: string
  name: string
  address: string
  phone: string
  hours: string
  lat?: number
  lng?: number
}

type Content = {
  home: {
    badgeText: string
    heroTitle: string
    heroSubtitle: string
    ctaPrimary: string
    ctaSecondary: string
    stats: { value: string; label: string }[]
  }
  about: {
    title: string
    subtitle: string
    missionTitle: string
    missionParagraphs: string[]
  }
  contacts: {
    title: string
    subtitle: string
    phone: string
    phoneNote: string
    email: string
    emailNote: string
    hours: string
    hoursNote: string
    address: string
    addressNote: string
  }
}

type Vacancy = {
  id: string
  title: string
  location: string
  schedule: string
  salary: string
  duties: string[]
  requirements: string[]
  isActive?: boolean
}

const categories = [
  { id: 'fruits', name: 'Фрукты и овощи' },
  { id: 'dairy', name: 'Молочные' },
  { id: 'bakery', name: 'Выпечка' },
]

const emptyPromotion: Omit<Promotion, 'id'> = {
  name: '',
  image: '',
  discount: 0,
  oldPrice: 0,
  newPrice: 0,
  unit: '',
  category: 'fruits',
  tag: undefined,
  startDate: '',
  endDate: '',
  isActive: true,
}

const emptyStore: Omit<Store, 'id'> = {
  name: '',
  address: '',
  phone: '',
  hours: '',
  lat: undefined,
  lng: undefined,
}

const emptyVacancy: Omit<Vacancy, 'id'> = {
  title: '',
  location: '',
  schedule: '',
  salary: '',
  duties: [],
  requirements: [],
  isActive: true,
}

export default function AdminPage() {
  const [tab, setTab] = useState<'promotions' | 'stores' | 'content' | 'contacts' | 'newsletter' | 'vacancies'>('promotions')
  const [authed, setAuthed] = useState(false)
  const [checking, setChecking] = useState(true)
  const [loginError, setLoginError] = useState('')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const [promotions, setPromotions] = useState<Promotion[]>([])
  const [stores, setStores] = useState<Store[]>([])
  const [contacts, setContacts] = useState<any[]>([])
  const [newsletter, setNewsletter] = useState<string[]>([])
  const [content, setContent] = useState<Content | null>(null)
  const [vacancies, setVacancies] = useState<Vacancy[]>([])
  const [newPromotion, setNewPromotion] = useState(emptyPromotion)
  const [newStore, setNewStore] = useState(emptyStore)
  const [newVacancy, setNewVacancy] = useState(emptyVacancy)
  const [newVacancyDuty, setNewVacancyDuty] = useState('')
  const [newVacancyRequirement, setNewVacancyRequirement] = useState('')
  const [newStoreLatInput, setNewStoreLatInput] = useState('')
  const [newStoreLngInput, setNewStoreLngInput] = useState('')
  const [storeLatInputs, setStoreLatInputs] = useState<Record<string, string>>({})
  const [storeLngInputs, setStoreLngInputs] = useState<Record<string, string>>({})
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [uploadError, setUploadError] = useState('')

  const parseCoord = (value: string) => {
    const normalized = value.replace(',', '.')
    const num = Number(normalized)
    return Number.isFinite(num) ? num : undefined
  }

  useEffect(() => {
    const checkAuth = async () => {
      try {
        await adminAuthApi.me()
        setAuthed(true)
      } catch {
        setAuthed(false)
      } finally {
        setChecking(false)
      }
    }
    checkAuth()
  }, [])

  useEffect(() => {
    if (!authed) return
    const load = async () => {
      const [promotionsRes, storesRes, contactsRes, newsletterRes, contentRes, vacanciesRes] = await Promise.all([
        adminPromotionsApi.getAll(),
        adminStoresApi.getAll(),
        adminContactsApi.getAll(),
        adminNewsletterApi.getAll(),
        adminContentApi.get(),
        adminVacanciesApi.getAll(),
      ])
      setPromotions(promotionsRes.data.data || [])
      setStores(storesRes.data.data || [])
      setContacts(contactsRes.data.data || [])
      setNewsletter(newsletterRes.data.data || [])
      setContent(contentRes.data.data || null)
      setVacancies(vacanciesRes.data.data || [])
    }
    load()
  }, [authed])

  useEffect(() => {
    setStoreLatInputs((prev) => {
      const next = { ...prev }
      stores.forEach((store) => {
        if (next[store.id] === undefined) {
          next[store.id] = store.lat !== undefined ? String(store.lat) : ''
        }
      })
      return next
    })
    setStoreLngInputs((prev) => {
      const next = { ...prev }
      stores.forEach((store) => {
        if (next[store.id] === undefined) {
          next[store.id] = store.lng !== undefined ? String(store.lng) : ''
        }
      })
      return next
    })
  }, [stores])

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoginError('')
    try {
      const response = await adminAuthApi.login(username, password)
      window.localStorage.setItem('adminToken', response.data.token)
      setAuthed(true)
    } catch (error: any) {
      setLoginError(error.response?.data?.message || 'Ошибка входа')
    }
  }

  const handleLogout = async () => {
    try {
      await adminAuthApi.logout()
    } finally {
      window.localStorage.removeItem('adminToken')
      setAuthed(false)
    }
  }

  const hasContent = useMemo(() => content !== null, [content])

  if (checking) {
    return <div className="min-h-screen flex items-center justify-center">Загрузка...</div>
  }

  if (!authed) {
    return (
      <div className="min-h-screen relative flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/hero/store-background.jpg"
            alt="УДОМА"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/60" />
        </div>
        <form onSubmit={handleLogin} className="relative z-10 bg-white rounded-card shadow-card p-8 w-full max-w-md">
          <h1 className="text-2xl font-bold mb-6">Вход в Админ-панель</h1>
          {loginError && <div className="mb-4 text-red-600 text-sm">{loginError}</div>}
          <div className="space-y-4">
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Логин"
              className="w-full px-4 py-3 border border-gray-200 rounded-lg"
            />
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              placeholder="Пароль"
              className="w-full px-4 py-3 border border-gray-200 rounded-lg"
            />
            <button className="w-full bg-primary text-white py-3 rounded-lg font-semibold">Войти</button>
          </div>
        </form>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-primary/10">
      <div className="container mx-auto px-4 py-10">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <h1 className="text-3xl font-bold">Админ-панель УДОМА</h1>
          <button onClick={handleLogout} className="text-sm text-red-600">
            Выйти
          </button>
        </div>

        <div className="flex flex-wrap gap-3 mb-8">
          {[
            { id: 'promotions', label: 'Акции' },
            { id: 'stores', label: 'Магазины' },
            { id: 'content', label: 'Тексты' },
            { id: 'contacts', label: 'Заявки' },
            { id: 'newsletter', label: 'Подписки' },
            { id: 'vacancies', label: 'Вакансии' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setTab(item.id as any)}
              className={`px-4 py-2 rounded-full text-sm ${
                tab === item.id ? 'bg-primary text-white' : 'bg-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {tab === 'promotions' && (
          <div className="space-y-8">
            <div className="bg-white rounded-card shadow-card p-6">
              <h2 className="text-xl font-bold mb-4">Добавить акцию</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <label className="space-y-1 text-sm">
                  <span className="text-text-secondary">Название</span>
                  <input className="border rounded-lg px-3 py-2 w-full" placeholder="Название" value={newPromotion.name} onChange={(e) => setNewPromotion({ ...newPromotion, name: e.target.value })} />
                </label>
                <div className="space-y-2">
                  <label className="space-y-1 text-sm">
                    <span className="text-text-secondary">Изображение (имя файла)</span>
                    <input className="border rounded-lg px-3 py-2 w-full" placeholder="Изображение (файл)" value={newPromotion.image} onChange={(e) => setNewPromotion({ ...newPromotion, image: e.target.value })} />
                  </label>
                  <label className="space-y-1 text-sm">
                    <span className="text-text-secondary">Загрузить файл</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="text-sm"
                      onChange={async (e) => {
                        const file = e.target.files?.[0]
                        if (!file) return
                        setUploadError('')
                        setUploading(true)
                        try {
                          const response = await adminUploadApi.uploadImage(file)
                          setNewPromotion((prev) => ({ ...prev, image: response.data.filename }))
                        } catch (error: any) {
                          setUploadError(error.response?.data?.message || 'Ошибка загрузки файла')
                        } finally {
                          setUploading(false)
                        }
                      }}
                    />
                  </label>
                  {uploading && <div className="text-xs text-text-secondary">Загрузка файла...</div>}
                  {uploadError && <div className="text-xs text-red-600">{uploadError}</div>}
                </div>
                <label className="space-y-1 text-sm">
                  <span className="text-text-secondary">Скидка (%)</span>
                  <input className="border rounded-lg px-3 py-2 w-full" type="number" placeholder="Скидка %" value={newPromotion.discount} onChange={(e) => setNewPromotion({ ...newPromotion, discount: Number(e.target.value) })} />
                </label>
                <label className="space-y-1 text-sm">
                  <span className="text-text-secondary">Старая цена</span>
                  <input className="border rounded-lg px-3 py-2 w-full" type="number" placeholder="Старая цена" value={newPromotion.oldPrice} onChange={(e) => setNewPromotion({ ...newPromotion, oldPrice: Number(e.target.value) })} />
                </label>
                <label className="space-y-1 text-sm">
                  <span className="text-text-secondary">Новая цена</span>
                  <input className="border rounded-lg px-3 py-2 w-full" type="number" placeholder="Новая цена" value={newPromotion.newPrice} onChange={(e) => setNewPromotion({ ...newPromotion, newPrice: Number(e.target.value) })} />
                </label>
                <label className="space-y-1 text-sm">
                  <span className="text-text-secondary">Ед. измерения</span>
                  <input className="border rounded-lg px-3 py-2 w-full" placeholder="Ед. измерения" value={newPromotion.unit} onChange={(e) => setNewPromotion({ ...newPromotion, unit: e.target.value })} />
                </label>
                <label className="space-y-1 text-sm">
                  <span className="text-text-secondary">Категория</span>
                  <select className="border rounded-lg px-3 py-2 w-full" value={newPromotion.category} onChange={(e) => setNewPromotion({ ...newPromotion, category: e.target.value })}>
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>{cat.name}</option>
                    ))}
                  </select>
                </label>
                <label className="space-y-1 text-sm">
                  <span className="text-text-secondary">Тэг</span>
                  <select className="border rounded-lg px-3 py-2 w-full" value={newPromotion.tag || ''} onChange={(e) => setNewPromotion({ ...newPromotion, tag: e.target.value as any })}>
                    <option value="">Без тэга</option>
                    <option value="hit">Хит недели</option>
                    <option value="new">Новинка</option>
                    <option value="eco">Эко</option>
                    <option value="super">Супер цена</option>
                  </select>
                </label>
                <label className="space-y-1 text-sm">
                  <span className="text-text-secondary">Дата начала</span>
                  <input className="border rounded-lg px-3 py-2 w-full" type="date" value={newPromotion.startDate || ''} onChange={(e) => setNewPromotion({ ...newPromotion, startDate: e.target.value })} />
                </label>
                <label className="space-y-1 text-sm">
                  <span className="text-text-secondary">Дата окончания</span>
                  <input className="border rounded-lg px-3 py-2 w-full" type="date" value={newPromotion.endDate || ''} onChange={(e) => setNewPromotion({ ...newPromotion, endDate: e.target.value })} />
                </label>
                <label className="flex items-center gap-2 text-sm">
                  <input type="checkbox" checked={newPromotion.isActive} onChange={(e) => setNewPromotion({ ...newPromotion, isActive: e.target.checked })} />
                  Активна
                </label>
              </div>
              <button
                className="mt-4 bg-primary text-white px-4 py-2 rounded-lg"
                onClick={async () => {
                  setSaving(true)
                  const response = await adminPromotionsApi.create(newPromotion)
                  setPromotions((prev) => [response.data.data, ...prev])
                  setNewPromotion(emptyPromotion)
                  setSaving(false)
                }}
                disabled={saving}
              >
                {saving ? 'Сохранение...' : 'Добавить'}
              </button>
            </div>

            <div className="bg-white rounded-card shadow-card p-6">
              <h2 className="text-xl font-bold mb-4">Список акций</h2>
              <div className="space-y-4">
                {promotions.map((promo) => (
                  <div key={promo.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="grid md:grid-cols-3 gap-3">
                      <input className="border rounded-lg px-3 py-2" value={promo.name} onChange={(e) => setPromotions((prev) => prev.map((p) => p.id === promo.id ? { ...p, name: e.target.value } : p))} />
                      <input className="border rounded-lg px-3 py-2" value={promo.image || ''} onChange={(e) => setPromotions((prev) => prev.map((p) => p.id === promo.id ? { ...p, image: e.target.value } : p))} />
                      <select className="border rounded-lg px-3 py-2" value={promo.category} onChange={(e) => setPromotions((prev) => prev.map((p) => p.id === promo.id ? { ...p, category: e.target.value } : p))}>
                        {categories.map((cat) => (
                          <option key={cat.id} value={cat.id}>{cat.name}</option>
                        ))}
                      </select>
                      <input className="border rounded-lg px-3 py-2" type="number" value={promo.discount} onChange={(e) => setPromotions((prev) => prev.map((p) => p.id === promo.id ? { ...p, discount: Number(e.target.value) } : p))} />
                      <input className="border rounded-lg px-3 py-2" type="number" value={promo.oldPrice} onChange={(e) => setPromotions((prev) => prev.map((p) => p.id === promo.id ? { ...p, oldPrice: Number(e.target.value) } : p))} />
                      <input className="border rounded-lg px-3 py-2" type="number" value={promo.newPrice} onChange={(e) => setPromotions((prev) => prev.map((p) => p.id === promo.id ? { ...p, newPrice: Number(e.target.value) } : p))} />
                      <input className="border rounded-lg px-3 py-2" value={promo.unit} onChange={(e) => setPromotions((prev) => prev.map((p) => p.id === promo.id ? { ...p, unit: e.target.value } : p))} />
                      <select className="border rounded-lg px-3 py-2" value={promo.tag || ''} onChange={(e) => setPromotions((prev) => prev.map((p) => p.id === promo.id ? { ...p, tag: e.target.value as any } : p))}>
                        <option value="">Без тэга</option>
                        <option value="hit">Хит недели</option>
                        <option value="new">Новинка</option>
                        <option value="eco">Эко</option>
                        <option value="super">Супер цена</option>
                      </select>
                      <input className="border rounded-lg px-3 py-2" type="date" value={promo.startDate || ''} onChange={(e) => setPromotions((prev) => prev.map((p) => p.id === promo.id ? { ...p, startDate: e.target.value } : p))} />
                      <input className="border rounded-lg px-3 py-2" type="date" value={promo.endDate || ''} onChange={(e) => setPromotions((prev) => prev.map((p) => p.id === promo.id ? { ...p, endDate: e.target.value } : p))} />
                      <label className="flex items-center gap-2 text-sm">
                        <input type="checkbox" checked={promo.isActive ?? true} onChange={(e) => setPromotions((prev) => prev.map((p) => p.id === promo.id ? { ...p, isActive: e.target.checked } : p))} />
                        Активна
                      </label>
                    </div>
                    <div className="mt-3 flex gap-3">
                      <button
                        className="px-3 py-2 bg-primary text-white rounded-lg text-sm"
                        onClick={() => adminPromotionsApi.update(promo.id, promo)}
                      >
                        Сохранить
                      </button>
                      <button
                        className="px-3 py-2 bg-red-100 text-red-600 rounded-lg text-sm"
                        onClick={async () => {
                          await adminPromotionsApi.remove(promo.id)
                          setPromotions((prev) => prev.filter((p) => p.id !== promo.id))
                        }}
                      >
                        Удалить
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === 'stores' && (
          <div className="space-y-8">
            <div className="bg-white rounded-card shadow-card p-6">
              <h2 className="text-xl font-bold mb-4">Добавить магазин</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <label className="space-y-1 text-sm">
                  <span className="text-text-secondary">Название</span>
                  <input className="border rounded-lg px-3 py-2 w-full" placeholder="Название" value={newStore.name} onChange={(e) => setNewStore({ ...newStore, name: e.target.value })} />
                </label>
                <label className="space-y-1 text-sm">
                  <span className="text-text-secondary">Адрес</span>
                  <input className="border rounded-lg px-3 py-2 w-full" placeholder="Адрес" value={newStore.address} onChange={(e) => setNewStore({ ...newStore, address: e.target.value })} />
                </label>
                <label className="space-y-1 text-sm">
                  <span className="text-text-secondary">Телефон</span>
                  <input className="border rounded-lg px-3 py-2 w-full" placeholder="Телефон" value={newStore.phone} onChange={(e) => setNewStore({ ...newStore, phone: e.target.value })} />
                </label>
                <label className="space-y-1 text-sm">
                  <span className="text-text-secondary">Часы работы</span>
                  <input className="border rounded-lg px-3 py-2 w-full" placeholder="Часы работы" value={newStore.hours} onChange={(e) => setNewStore({ ...newStore, hours: e.target.value })} />
                </label>
                <label className="space-y-1 text-sm">
                  <span className="text-text-secondary">Широта</span>
                  <input
                    className="border rounded-lg px-3 py-2 w-full"
                    placeholder="Широта"
                    inputMode="decimal"
                    value={newStoreLatInput}
                    onChange={(e) => {
                      setNewStoreLatInput(e.target.value)
                      setNewStore({ ...newStore, lat: parseCoord(e.target.value) })
                    }}
                  />
                </label>
                <label className="space-y-1 text-sm">
                  <span className="text-text-secondary">Долгота</span>
                  <input
                    className="border rounded-lg px-3 py-2 w-full"
                    placeholder="Долгота"
                    inputMode="decimal"
                    value={newStoreLngInput}
                    onChange={(e) => {
                      setNewStoreLngInput(e.target.value)
                      setNewStore({ ...newStore, lng: parseCoord(e.target.value) })
                    }}
                  />
                </label>
              </div>
              <button
                className="mt-4 bg-primary text-white px-4 py-2 rounded-lg"
                onClick={async () => {
                  const response = await adminStoresApi.create(newStore)
                  setStores((prev) => [response.data.data, ...prev])
                  setNewStore(emptyStore)
                  setNewStoreLatInput('')
                  setNewStoreLngInput('')
                }}
              >
                Добавить
              </button>
            </div>

            <div className="bg-white rounded-card shadow-card p-6">
              <h2 className="text-xl font-bold mb-4">Список магазинов</h2>
              <div className="space-y-4">
                {stores.map((store) => (
                  <div key={store.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="grid md:grid-cols-2 gap-3">
                      <input className="border rounded-lg px-3 py-2" value={store.name} onChange={(e) => setStores((prev) => prev.map((s) => s.id === store.id ? { ...s, name: e.target.value } : s))} />
                      <input className="border rounded-lg px-3 py-2" value={store.address} onChange={(e) => setStores((prev) => prev.map((s) => s.id === store.id ? { ...s, address: e.target.value } : s))} />
                      <input className="border rounded-lg px-3 py-2" value={store.phone} onChange={(e) => setStores((prev) => prev.map((s) => s.id === store.id ? { ...s, phone: e.target.value } : s))} />
                      <input className="border rounded-lg px-3 py-2" value={store.hours} onChange={(e) => setStores((prev) => prev.map((s) => s.id === store.id ? { ...s, hours: e.target.value } : s))} />
                      <input
                        className="border rounded-lg px-3 py-2"
                        inputMode="decimal"
                        value={storeLatInputs[store.id] ?? ''}
                        onChange={(e) => {
                          const value = e.target.value
                          setStoreLatInputs((prev) => ({ ...prev, [store.id]: value }))
                          setStores((prev) =>
                            prev.map((s) => (s.id === store.id ? { ...s, lat: parseCoord(value) } : s))
                          )
                        }}
                      />
                      <input
                        className="border rounded-lg px-3 py-2"
                        inputMode="decimal"
                        value={storeLngInputs[store.id] ?? ''}
                        onChange={(e) => {
                          const value = e.target.value
                          setStoreLngInputs((prev) => ({ ...prev, [store.id]: value }))
                          setStores((prev) =>
                            prev.map((s) => (s.id === store.id ? { ...s, lng: parseCoord(value) } : s))
                          )
                        }}
                      />
                    </div>
                    <div className="mt-3 flex gap-3">
                      <button className="px-3 py-2 bg-primary text-white rounded-lg text-sm" onClick={() => adminStoresApi.update(store.id, store)}>
                        Сохранить
                      </button>
                      <button
                        className="px-3 py-2 bg-red-100 text-red-600 rounded-lg text-sm"
                        onClick={async () => {
                          await adminStoresApi.remove(store.id)
                          setStores((prev) => prev.filter((s) => s.id !== store.id))
                        }}
                      >
                        Удалить
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === 'content' && hasContent && content && (
          <div className="space-y-8">
            <div className="bg-white rounded-card shadow-card p-6">
              <h2 className="text-xl font-bold mb-4">Главная</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <input className="border rounded-lg px-3 py-2" value={content.home.badgeText} onChange={(e) => setContent({ ...content, home: { ...content.home, badgeText: e.target.value } })} />
                <input className="border rounded-lg px-3 py-2" value={content.home.heroTitle} onChange={(e) => setContent({ ...content, home: { ...content.home, heroTitle: e.target.value } })} />
                <input className="border rounded-lg px-3 py-2" value={content.home.heroSubtitle} onChange={(e) => setContent({ ...content, home: { ...content.home, heroSubtitle: e.target.value } })} />
                <input className="border rounded-lg px-3 py-2" value={content.home.ctaPrimary} onChange={(e) => setContent({ ...content, home: { ...content.home, ctaPrimary: e.target.value } })} />
                <input className="border rounded-lg px-3 py-2" value={content.home.ctaSecondary} onChange={(e) => setContent({ ...content, home: { ...content.home, ctaSecondary: e.target.value } })} />
              </div>
            </div>

            <div className="bg-white rounded-card shadow-card p-6">
              <h2 className="text-xl font-bold mb-4">О нас</h2>
              <div className="space-y-3">
                <input className="border rounded-lg px-3 py-2 w-full" value={content.about.title} onChange={(e) => setContent({ ...content, about: { ...content.about, title: e.target.value } })} />
                <textarea className="border rounded-lg px-3 py-2 w-full" rows={2} value={content.about.subtitle} onChange={(e) => setContent({ ...content, about: { ...content.about, subtitle: e.target.value } })} />
                <input className="border rounded-lg px-3 py-2 w-full" value={content.about.missionTitle} onChange={(e) => setContent({ ...content, about: { ...content.about, missionTitle: e.target.value } })} />
                <textarea className="border rounded-lg px-3 py-2 w-full" rows={3} value={content.about.missionParagraphs[0]} onChange={(e) => setContent({ ...content, about: { ...content.about, missionParagraphs: [e.target.value, content.about.missionParagraphs[1] || ''] } })} />
                <textarea className="border rounded-lg px-3 py-2 w-full" rows={3} value={content.about.missionParagraphs[1]} onChange={(e) => setContent({ ...content, about: { ...content.about, missionParagraphs: [content.about.missionParagraphs[0] || '', e.target.value] } })} />
              </div>
            </div>

            <div className="bg-white rounded-card shadow-card p-6">
              <h2 className="text-xl font-bold mb-4">Контакты</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <input className="border rounded-lg px-3 py-2" value={content.contacts.title} onChange={(e) => setContent({ ...content, contacts: { ...content.contacts, title: e.target.value } })} />
                <input className="border rounded-lg px-3 py-2" value={content.contacts.subtitle} onChange={(e) => setContent({ ...content, contacts: { ...content.contacts, subtitle: e.target.value } })} />
                <input className="border rounded-lg px-3 py-2" value={content.contacts.phone} onChange={(e) => setContent({ ...content, contacts: { ...content.contacts, phone: e.target.value } })} />
                <input className="border rounded-lg px-3 py-2" value={content.contacts.phoneNote} onChange={(e) => setContent({ ...content, contacts: { ...content.contacts, phoneNote: e.target.value } })} />
                <input className="border rounded-lg px-3 py-2" value={content.contacts.email} onChange={(e) => setContent({ ...content, contacts: { ...content.contacts, email: e.target.value } })} />
                <input className="border rounded-lg px-3 py-2" value={content.contacts.emailNote} onChange={(e) => setContent({ ...content, contacts: { ...content.contacts, emailNote: e.target.value } })} />
                <input className="border rounded-lg px-3 py-2" value={content.contacts.hours} onChange={(e) => setContent({ ...content, contacts: { ...content.contacts, hours: e.target.value } })} />
                <input className="border rounded-lg px-3 py-2" value={content.contacts.hoursNote} onChange={(e) => setContent({ ...content, contacts: { ...content.contacts, hoursNote: e.target.value } })} />
                <input className="border rounded-lg px-3 py-2" value={content.contacts.address} onChange={(e) => setContent({ ...content, contacts: { ...content.contacts, address: e.target.value } })} />
                <input className="border rounded-lg px-3 py-2" value={content.contacts.addressNote} onChange={(e) => setContent({ ...content, contacts: { ...content.contacts, addressNote: e.target.value } })} />
              </div>
              <button
                className="mt-4 bg-primary text-white px-4 py-2 rounded-lg"
                onClick={async () => {
                  const response = await adminContentApi.update(content)
                  setContent(response.data.data)
                }}
              >
                Сохранить тексты
              </button>
            </div>
          </div>
        )}

        {tab === 'contacts' && (
          <div className="bg-white rounded-card shadow-card p-6">
            <h2 className="text-xl font-bold mb-4">Заявки</h2>
            <div className="space-y-4">
              {contacts.map((msg) => (
                <div key={msg.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <div className="font-semibold">{msg.name}</div>
                      <div className="text-sm text-text-secondary">{msg.email}</div>
                      <div className="mt-2">
                        {msg.status === 'new' && (
                          <span className="inline-flex px-2 py-1 text-xs rounded-full bg-yellow-100 text-yellow-700">
                            Новая
                          </span>
                        )}
                        {msg.status === 'read' && (
                          <span className="inline-flex px-2 py-1 text-xs rounded-full bg-gray-100 text-gray-600">
                            Прочитано
                          </span>
                        )}
                        {msg.status === 'replied' && (
                          <span className="inline-flex px-2 py-1 text-xs rounded-full bg-green-100 text-green-700">
                            Отвечено
                          </span>
                        )}
                      </div>
                      <div className="text-sm mt-2">{msg.message}</div>
                    </div>
                    <div className="flex gap-2">
                      <button
                        className="px-3 py-2 bg-gray-100 rounded-lg text-sm"
                        onClick={async () => {
                          await adminContactsApi.updateStatus(msg.id, 'read')
                          setContacts((prev) =>
                            prev.map((item) => (item.id === msg.id ? { ...item, status: 'read' } : item))
                          )
                        }}
                      >
                        Прочитано
                      </button>
                      <button
                        className="px-3 py-2 bg-primary text-white rounded-lg text-sm"
                        onClick={async () => {
                          await adminContactsApi.updateStatus(msg.id, 'replied')
                          setContacts((prev) =>
                            prev.map((item) => (item.id === msg.id ? { ...item, status: 'replied' } : item))
                          )
                        }}
                      >
                        Отвечено
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'newsletter' && (
          <div className="bg-white rounded-card shadow-card p-6">
            <h2 className="text-xl font-bold mb-4">Подписчики</h2>
            <ul className="space-y-2 text-sm text-text-secondary">
              {newsletter.map((email) => (
                <li key={email}>{email}</li>
              ))}
            </ul>
          </div>
        )}

        {tab === 'vacancies' && (
          <div className="space-y-8">
            <div className="bg-white rounded-card shadow-card p-6">
              <h2 className="text-xl font-bold mb-4">Добавить вакансию</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <label className="space-y-1 text-sm">
                  <span className="text-text-secondary">Название</span>
                  <input
                    className="border rounded-lg px-3 py-2 w-full"
                    placeholder="Название вакансии"
                    value={newVacancy.title}
                    onChange={(e) => setNewVacancy({ ...newVacancy, title: e.target.value })}
                  />
                </label>
                <label className="space-y-1 text-sm">
                  <span className="text-text-secondary">Локация</span>
                  <input
                    className="border rounded-lg px-3 py-2 w-full"
                    placeholder="г. Могилёв"
                    value={newVacancy.location}
                    onChange={(e) => setNewVacancy({ ...newVacancy, location: e.target.value })}
                  />
                </label>
                <label className="space-y-1 text-sm">
                  <span className="text-text-secondary">График</span>
                  <input
                    className="border rounded-lg px-3 py-2 w-full"
                    placeholder="2/2, 9:00–21:00"
                    value={newVacancy.schedule}
                    onChange={(e) => setNewVacancy({ ...newVacancy, schedule: e.target.value })}
                  />
                </label>
                <label className="space-y-1 text-sm">
                  <span className="text-text-secondary">Зарплата</span>
                  <input
                    className="border rounded-lg px-3 py-2 w-full"
                    placeholder="от 1 200 BYN"
                    value={newVacancy.salary}
                    onChange={(e) => setNewVacancy({ ...newVacancy, salary: e.target.value })}
                  />
                </label>
                <div className="md:col-span-2 space-y-2">
                  <label className="space-y-1 text-sm">
                    <span className="text-text-secondary">Обязанности</span>
                    <div className="flex gap-2">
                      <input
                        className="border rounded-lg px-3 py-2 flex-1"
                        placeholder="Добавить обязанность"
                        value={newVacancyDuty}
                        onChange={(e) => setNewVacancyDuty(e.target.value)}
                        onKeyPress={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault()
                            if (newVacancyDuty.trim()) {
                              setNewVacancy({
                                ...newVacancy,
                                duties: [...newVacancy.duties, newVacancyDuty.trim()],
                              })
                              setNewVacancyDuty('')
                            }
                          }
                        }}
                      />
                      <button
                        type="button"
                        className="px-4 py-2 bg-gray-100 rounded-lg text-sm"
                        onClick={() => {
                          if (newVacancyDuty.trim()) {
                            setNewVacancy({
                              ...newVacancy,
                              duties: [...newVacancy.duties, newVacancyDuty.trim()],
                            })
                            setNewVacancyDuty('')
                          }
                        }}
                      >
                        Добавить
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {newVacancy.duties.map((duty, idx) => (
                        <span
                          key={idx}
                          className="inline-flex items-center gap-1 px-2 py-1 bg-primary/10 text-primary rounded text-xs"
                        >
                          {duty}
                          <button
                            type="button"
                            onClick={() => {
                              setNewVacancy({
                                ...newVacancy,
                                duties: newVacancy.duties.filter((_, i) => i !== idx),
                              })
                            }}
                            className="hover:text-red-600"
                          >
                            ×
                          </button>
                        </span>
                      ))}
                    </div>
                  </label>
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="space-y-1 text-sm">
                    <span className="text-text-secondary">Требования</span>
                    <div className="flex gap-2">
                      <input
                        className="border rounded-lg px-3 py-2 flex-1"
                        placeholder="Добавить требование"
                        value={newVacancyRequirement}
                        onChange={(e) => setNewVacancyRequirement(e.target.value)}
                        onKeyPress={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault()
                            if (newVacancyRequirement.trim()) {
                              setNewVacancy({
                                ...newVacancy,
                                requirements: [...newVacancy.requirements, newVacancyRequirement.trim()],
                              })
                              setNewVacancyRequirement('')
                            }
                          }
                        }}
                      />
                      <button
                        type="button"
                        className="px-4 py-2 bg-gray-100 rounded-lg text-sm"
                        onClick={() => {
                          if (newVacancyRequirement.trim()) {
                            setNewVacancy({
                              ...newVacancy,
                              requirements: [...newVacancy.requirements, newVacancyRequirement.trim()],
                            })
                            setNewVacancyRequirement('')
                          }
                        }}
                      >
                        Добавить
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {newVacancy.requirements.map((req, idx) => (
                        <span
                          key={idx}
                          className="inline-flex items-center gap-1 px-2 py-1 bg-primary/10 text-primary rounded text-xs"
                        >
                          {req}
                          <button
                            type="button"
                            onClick={() => {
                              setNewVacancy({
                                ...newVacancy,
                                requirements: newVacancy.requirements.filter((_, i) => i !== idx),
                              })
                            }}
                            className="hover:text-red-600"
                          >
                            ×
                          </button>
                        </span>
                      ))}
                    </div>
                  </label>
                </div>
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={newVacancy.isActive}
                    onChange={(e) => setNewVacancy({ ...newVacancy, isActive: e.target.checked })}
                  />
                  Активна
                </label>
              </div>
              <button
                className="mt-4 bg-primary text-white px-4 py-2 rounded-lg"
                onClick={async () => {
                  setSaving(true)
                  try {
                    const response = await adminVacanciesApi.create(newVacancy)
                    setVacancies((prev) => [response.data.data, ...prev])
                    setNewVacancy(emptyVacancy)
                    setNewVacancyDuty('')
                    setNewVacancyRequirement('')
                  } catch (error: any) {
                    console.error('Ошибка создания вакансии:', error)
                  } finally {
                    setSaving(false)
                  }
                }}
                disabled={saving || !newVacancy.title || !newVacancy.location}
              >
                {saving ? 'Сохранение...' : 'Добавить'}
              </button>
            </div>

            <div className="bg-white rounded-card shadow-card p-6">
              <h2 className="text-xl font-bold mb-4">Список вакансий</h2>
              <div className="space-y-4">
                {vacancies.map((vacancy) => (
                  <div key={vacancy.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="grid md:grid-cols-2 gap-3 mb-3">
                      <input
                        className="border rounded-lg px-3 py-2"
                        value={vacancy.title}
                        onChange={(e) =>
                          setVacancies((prev) =>
                            prev.map((v) => (v.id === vacancy.id ? { ...v, title: e.target.value } : v))
                          )
                        }
                        placeholder="Название"
                      />
                      <input
                        className="border rounded-lg px-3 py-2"
                        value={vacancy.location}
                        onChange={(e) =>
                          setVacancies((prev) =>
                            prev.map((v) => (v.id === vacancy.id ? { ...v, location: e.target.value } : v))
                          )
                        }
                        placeholder="Локация"
                      />
                      <input
                        className="border rounded-lg px-3 py-2"
                        value={vacancy.schedule}
                        onChange={(e) =>
                          setVacancies((prev) =>
                            prev.map((v) => (v.id === vacancy.id ? { ...v, schedule: e.target.value } : v))
                          )
                        }
                        placeholder="График"
                      />
                      <input
                        className="border rounded-lg px-3 py-2"
                        value={vacancy.salary}
                        onChange={(e) =>
                          setVacancies((prev) =>
                            prev.map((v) => (v.id === vacancy.id ? { ...v, salary: e.target.value } : v))
                          )
                        }
                        placeholder="Зарплата"
                      />
                      <div className="md:col-span-2">
                        <label className="text-sm text-text-secondary mb-1 block">Обязанности</label>
                        <textarea
                          className="border rounded-lg px-3 py-2 w-full"
                          rows={2}
                          value={vacancy.duties.join('\n')}
                          onChange={(e) =>
                            setVacancies((prev) =>
                              prev.map((v) =>
                                v.id === vacancy.id
                                  ? { ...v, duties: e.target.value.split('\n').filter((d) => d.trim()) }
                                  : v
                              )
                            )
                          }
                          placeholder="Каждая обязанность с новой строки"
                        />
                      </div>
                      <div className="md:col-span-2">
                        <label className="text-sm text-text-secondary mb-1 block">Требования</label>
                        <textarea
                          className="border rounded-lg px-3 py-2 w-full"
                          rows={2}
                          value={vacancy.requirements.join('\n')}
                          onChange={(e) =>
                            setVacancies((prev) =>
                              prev.map((v) =>
                                v.id === vacancy.id
                                  ? { ...v, requirements: e.target.value.split('\n').filter((r) => r.trim()) }
                                  : v
                              )
                            )
                          }
                          placeholder="Каждое требование с новой строки"
                        />
                      </div>
                      <label className="flex items-center gap-2 text-sm">
                        <input
                          type="checkbox"
                          checked={vacancy.isActive ?? true}
                          onChange={(e) =>
                            setVacancies((prev) =>
                              prev.map((v) => (v.id === vacancy.id ? { ...v, isActive: e.target.checked } : v))
                            )
                          }
                        />
                        Активна
                      </label>
                    </div>
                    <div className="mt-3 flex gap-3">
                      <button
                        className="px-3 py-2 bg-primary text-white rounded-lg text-sm"
                        onClick={async () => {
                          await adminVacanciesApi.update(vacancy.id, vacancy)
                        }}
                      >
                        Сохранить
                      </button>
                      <button
                        className="px-3 py-2 bg-red-100 text-red-600 rounded-lg text-sm"
                        onClick={async () => {
                          await adminVacanciesApi.remove(vacancy.id)
                          setVacancies((prev) => prev.filter((v) => v.id !== vacancy.id))
                        }}
                      >
                        Удалить
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
