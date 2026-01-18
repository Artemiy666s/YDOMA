# Примеры использования изображений

## 1. Фоновое изображение в Hero секции

**Файл:** `components/sections/Hero.tsx`

```tsx
import Image from 'next/image'

// Вместо градиента используйте:
<div className="absolute inset-0 z-0">
  <Image
    src="/images/hero/store-background.jpg"
    alt="Магазин УДОМА"
    fill
    className="object-cover"
    priority
    quality={90}
  />
  <div className="absolute inset-0 bg-black/60 z-10"></div>
</div>
```

## 2. Изображения товаров в карточках акций

**Файл:** `components/PromotionCard.tsx`

```tsx
import Image from 'next/image'

// Вместо эмодзи используйте:
<div className="relative w-full h-48">
  <Image
    src={promotion.image.startsWith('/') ? promotion.image : `/images/products/${promotion.image}`}
    alt={promotion.name}
    fill
    className="object-cover"
  />
</div>
```

## 3. Изображение в секции Mission

**Файл:** `components/sections/Mission.tsx`

```tsx
import Image from 'next/image'

// Вместо эмодзи используйте:
<div className="relative h-80 md:h-96 rounded-lg overflow-hidden group">
  <Image
    src="/images/mission/fresh-products.jpg"
    alt="Свежие продукты"
    fill
    className="object-cover group-hover:scale-110 transition-transform duration-500"
  />
</div>
```

## 4. Логотип в Header

**Файл:** `components/Header.tsx`

```tsx
import Image from 'next/image'

// Вместо эмодзи используйте:
<Image
  src="/images/icons/logo.svg"
  alt="УДОМА"
  width={40}
  height={40}
  className="group-hover:scale-110 transition-transform duration-300"
/>
```

## Структура папок для ваших изображений:

```
frontend/
  public/
    images/
      hero/
        store-background.jpg    - Фон для Hero секции
      products/
        apple.jpg               - Яблоки
        cucumber.jpg             - Огурцы
        milk.jpg                 - Молоко
        bread.jpg                - Хлеб
      mission/
        fresh-products.jpg       - Свежие продукты
      stores/
        store-1.jpg              - Фото магазина 1
        store-2.jpg              - Фото магазина 2
      icons/
        logo.svg                 - Логотип УДОМА
```

## Важно:

1. **Все изображения должны быть в папке `public/images/`**
2. **Путь в коде начинается с `/images/`** (без `public`)
3. **Используйте `next/image` для оптимизации** (автоматическое сжатие, lazy loading)
4. **Для фоновых изображений используйте `fill`** с `object-cover`
5. **Для обычных изображений указывайте `width` и `height`**
