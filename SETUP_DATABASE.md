# Настройка базы данных MySQL

## Шаг 1: Установка MySQL

Если MySQL не установлен, установите его:
- Windows: https://dev.mysql.com/downloads/installer/
- macOS: `brew install mysql`
- Linux: `sudo apt-get install mysql-server` (Ubuntu/Debian)

## Шаг 2: Создание базы данных

### Вариант 1: Через командную строку

```bash
# Войдите в MySQL
mysql -u root -p

# Выполните SQL скрипт
source backend/src/database/schema.sql
```

### Вариант 2: Через MySQL Workbench или другой клиент

1. Откройте MySQL Workbench
2. Подключитесь к серверу
3. Откройте файл `backend/src/database/schema.sql`
4. Выполните скрипт

### Вариант 3: Прямое выполнение

```bash
mysql -u root -p < backend/src/database/schema.sql
```

## Шаг 3: Настройка переменных окружения

Создайте файл `backend/.env`:

```env
PORT=3001
NODE_ENV=development

# MySQL Database
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=ваш_пароль
DB_NAME=udoma_db

# CORS
FRONTEND_URL=http://localhost:3000
```

## Шаг 4: Проверка подключения

Запустите бэкенд:

```bash
cd backend
npm run dev
```

Если всё настроено правильно, вы увидите:
```
🚀 Backend server running on http://localhost:3001
```

## Структура базы данных

После выполнения скрипта будут созданы:

- **stores** - 6 магазинов
- **promotion_categories** - 3 категории (Фрукты и овощи, Молочные, Выпечка)
- **promotions** - 8 акций
- **contact_messages** - пустая таблица для сообщений
- **newsletter_subscribers** - пустая таблица для подписчиков

## Проверка данных

```sql
-- Проверить магазины
SELECT * FROM stores;

-- Проверить акции
SELECT * FROM promotions;

-- Проверить категории
SELECT * FROM promotion_categories;
```
