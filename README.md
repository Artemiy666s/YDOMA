# УДОМА — Официальный сайт сети продуктовых магазинов

Современный, быстрый и удобный веб-ресурс для сети продуктовых магазинов «УДОМА» в Могилёве.

## Структура проекта

Проект разделён на два независимых приложения:

```
├── frontend/          # Next.js фронтенд приложение
├── backend/           # Express.js бэкенд API сервер
└── package.json       # Корневой package.json для управления обоими проектами
```

## Технологии

### Frontend
- **Next.js 14** — React фреймворк с App Router
- **TypeScript** — типизация
- **Tailwind CSS** — стилизация
- **Axios** — HTTP клиент для API запросов

### Backend
- **Express.js** — Node.js веб-фреймворк
- **TypeScript** — типизация
- **MySQL2** — драйвер для MySQL
- **CORS** — настройка CORS для фронтенда

## Установка

### 1. Установка всех зависимостей

```bash
npm run install:all
```

Или установите зависимости для каждого проекта отдельно:

```bash
# Установка зависимостей корневого проекта
npm install

# Установка зависимостей фронтенда
cd frontend
npm install

# Установка зависимостей бэкенда
cd ../backend
npm install
```

### 2. Настройка переменных окружения

#### Backend
Создайте файл `backend/.env` на основе `backend/.env.example`:

```env
PORT=3001
NODE_ENV=development

# MySQL Database
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=udoma_db

# CORS
FRONTEND_URL=http://localhost:3000
```

#### Frontend
Создайте файл `frontend/.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

## Запуск проекта

### Запуск обоих проектов одновременно

```bash
npm run dev
```

Это запустит:
- Frontend на `http://localhost:3000`
- Backend на `http://localhost:3001`

### Запуск проектов отдельно

#### Frontend
```bash
npm run dev:frontend
# или
cd frontend
npm run dev
```

#### Backend
```bash
npm run dev:backend
# или
cd backend
npm run dev
```

## API Endpoints

### Stores (Магазины)
- `GET /api/stores` — получить все магазины
- `GET /api/stores/:id` — получить магазин по ID

### Promotions (Акции)
- `GET /api/promotions` — получить все акции
  - Query params: `category` (fruits|dairy|bakery|all), `sort` (discount|newest)
- `GET /api/promotions/:id` — получить акцию по ID
- `GET /api/promotions/category/:category` — получить акции по категории

### Contacts (Контакты)
- `POST /api/contacts/submit` — отправить форму обратной связи
  - Body: `{ name: string, email: string, message: string }`

### Health Check
- `GET /api/health` — проверка работоспособности API

## Сборка для production

```bash
npm run build
```

Это соберёт оба проекта:
- Frontend: `frontend/.next/`
- Backend: `backend/dist/`

### Запуск production версии

```bash
# Frontend
cd frontend
npm start

# Backend
cd backend
npm start
```

## Структура Frontend

```
frontend/
├── app/                    # Страницы (App Router)
│   ├── page.tsx           # Главная страница
│   ├── about/             # Страница "О нас"
│   ├── promotions/        # Страница "Акции"
│   ├── stores/            # Страница "Магазины"
│   └── contacts/          # Страница "Контакты"
├── components/            # React компоненты
│   ├── Header.tsx        # Шапка сайта
│   ├── Footer.tsx        # Подвал сайта
│   └── sections/         # Секции главной страницы
└── src/
    └── lib/
        └── api.ts        # API клиент
```

## Структура Backend

```
backend/
├── src/
│   ├── index.ts          # Точка входа
│   ├── routes/           # Маршруты API
│   ├── controllers/      # Контроллеры
│   └── data/             # Данные (временные, до подключения БД)
└── dist/                 # Скомпилированный код
```

## Особенности

- ✅ Разделение фронтенда и бэкенда
- ✅ RESTful API
- ✅ TypeScript для типизации
- ✅ CORS настроен для работы с фронтендом
- ✅ Готовность к подключению MySQL
- ✅ Pixel-perfect дизайн
- ✅ Адаптивная верстка

## Настройка базы данных

Перед запуском проекта необходимо настроить MySQL базу данных:

1. Установите MySQL (если не установлен)
2. Создайте базу данных, выполнив SQL скрипт:
   ```bash
   mysql -u root -p < backend/src/database/schema.sql
   ```
3. Настройте переменные окружения в `backend/.env`

Подробная инструкция: см. [SETUP_DATABASE.md](./SETUP_DATABASE.md)

## Следующие шаги

1. ✅ Настроить MySQL базу данных
2. Интегрировать карту (Google Maps/Yandex Maps)
3. Настроить отправку email для форм
4. Добавить админ-панель для управления контентом
5. Добавить систему аутентификации (если требуется)
6. Оптимизировать производительность и кэширование

## Лицензия

Private project
