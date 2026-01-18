# Настройка базы данных MySQL

## Быстрый способ (если MySQL установлен)

### 1. Настройте файл `backend/.env`:

```env
PORT=3001
NODE_ENV=development

DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=ваш_пароль_MySQL
DB_NAME=udoma_db

FRONTEND_URL=http://localhost:3000
```

### 2. Создайте базу данных:

```bash
cd backend
npm run init-db
```

## Альтернативный способ (вручную)

### Через MySQL командную строку:

```bash
mysql -u root -p
```

Затем выполните:

```sql
source backend/src/database/schema.sql
```

Или скопируйте содержимое файла `backend/src/database/schema.sql` и выполните в MySQL Workbench.

## Если MySQL не установлен

Проект будет работать в **fallback режиме** с данными из памяти:
- ✅ Frontend и Backend запустятся
- ✅ API будет работать с моковыми данными
- ⚠️ Данные не будут сохраняться (форма обратной связи, подписки)

### Для полной функциональности установите MySQL:

**Windows:**
1. Скачайте MySQL Installer: https://dev.mysql.com/downloads/installer/
2. Установите MySQL Server
3. Запомните пароль root пользователя
4. Добавьте MySQL в PATH (или используйте полный путь)

**macOS:**
```bash
brew install mysql
brew services start mysql
```

**Linux (Ubuntu/Debian):**
```bash
sudo apt-get update
sudo apt-get install mysql-server
sudo systemctl start mysql
```

## Проверка работы БД

После настройки БД перезапустите backend:

```bash
cd backend
npm run dev
```

Вы должны увидеть:
```
✅ Database connected successfully
🚀 Backend server running on http://localhost:3001
```

Если БД не настроена, увидите:
```
⚠️  Database connection failed
📦 Using fallback data from memory
🚀 Backend server running on http://localhost:3001 (fallback mode)
```

## Структура БД

После инициализации будут созданы:

- **stores** - 6 магазинов
- **promotion_categories** - 3 категории
- **promotions** - 8 акций
- **contact_messages** - для формы обратной связи
- **newsletter_subscribers** - для подписок на рассылку
