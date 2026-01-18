# Быстрый старт проекта УДОМА

## Первоначальная настройка

### 1. Установка зависимостей

```bash
# Установка всех зависимостей (корень, frontend, backend)
npm run install:all
```

### 2. Настройка переменных окружения

#### Backend
Создайте файл `backend/.env`:
```env
PORT=3001
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

#### Frontend
Создайте файл `frontend/.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

## Запуск проекта

### Вариант 1: Запуск обоих проектов одновременно
```bash
npm run dev
```

### Вариант 2: Запуск отдельно

**Frontend (порт 3000):**
```bash
cd frontend
npm run dev
```

**Backend (порт 3001):**
```bash
cd backend
npm run dev
```

## Проверка работы

1. Frontend: http://localhost:3000
2. Backend API: http://localhost:3001/api/health

## Структура проекта

- `frontend/` - Next.js приложение (React + TypeScript)
- `backend/` - Express.js API сервер (TypeScript)
- `package.json` - Корневой файл для управления обоими проектами

## Основные команды

- `npm run dev` - запуск обоих проектов
- `npm run build` - сборка для production
- `npm run install:all` - установка всех зависимостей
