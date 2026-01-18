# Backend API для УДОМА

## Настройка базы данных

### 1. Создание базы данных

Выполните SQL скрипт для создания базы данных и таблиц:

```bash
mysql -u root -p < src/database/schema.sql
```

Или откройте MySQL и выполните:

```sql
source src/database/schema.sql
```

### 2. Настройка переменных окружения

Создайте файл `.env` в корне `backend/`:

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

## Структура базы данных

### Таблицы:

1. **stores** - Магазины
   - id, name, address, phone, hours, lat, lng

2. **promotion_categories** - Категории акций
   - id, name, slug, icon

3. **promotions** - Акции
   - id, name, image, discount, old_price, new_price, unit, tag, category_id, start_date, end_date, is_active

4. **contact_messages** - Сообщения из формы обратной связи
   - id, name, email, message, status

5. **newsletter_subscribers** - Подписчики на рассылку
   - id, email, is_active, subscribed_at, unsubscribed_at

## API Endpoints

### Stores
- `GET /api/stores` - Получить все магазины
- `GET /api/stores/:id` - Получить магазин по ID

### Promotions
- `GET /api/promotions` - Получить все акции (query: category, sort)
- `GET /api/promotions/:id` - Получить акцию по ID
- `GET /api/promotions/category/:category` - Получить акции по категории

### Contacts
- `POST /api/contacts/submit` - Отправить форму обратной связи

### Newsletter
- `POST /api/newsletter/subscribe` - Подписаться на рассылку

### Health Check
- `GET /api/health` - Проверка работоспособности API

## Запуск

```bash
npm run dev
```

API будет доступен на `http://localhost:3001`
