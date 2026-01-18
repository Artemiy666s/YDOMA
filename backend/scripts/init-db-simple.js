const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

async function initDatabase() {
  let connection;
  
  try {
    console.log('🔌 Connecting to MySQL...');
    
    // Подключение без указания базы данных
    connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT || '3306'),
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
    });

    console.log('✅ Connected to MySQL server');

    // Создание базы данных
    await connection.query('CREATE DATABASE IF NOT EXISTS udoma_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci');
    console.log('✅ Database udoma_db created/verified');

    // Переключение на базу данных
    await connection.query('USE udoma_db');

    // Выполняем SQL запросы напрямую
    console.log('📝 Creating tables...');

    // Таблица магазинов
    await connection.query(`
      CREATE TABLE IF NOT EXISTS stores (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        address TEXT NOT NULL,
        phone VARCHAR(50) NOT NULL,
        hours VARCHAR(50) NOT NULL,
        lat DECIMAL(10, 8) NULL,
        lng DECIMAL(11, 8) NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_name (name),
        INDEX idx_location (lat, lng)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);

    // Таблица категорий
    await connection.query(`
      CREATE TABLE IF NOT EXISTS promotion_categories (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL UNIQUE,
        slug VARCHAR(100) NOT NULL UNIQUE,
        icon VARCHAR(10) NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);

    // Таблица акций
    await connection.query(`
      CREATE TABLE IF NOT EXISTS promotions (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        image VARCHAR(500) NULL,
        discount INT NOT NULL,
        old_price DECIMAL(10, 2) NOT NULL,
        new_price DECIMAL(10, 2) NOT NULL,
        unit VARCHAR(50) NOT NULL,
        tag ENUM('hit', 'new', 'eco', 'super') NULL,
        category_id INT NOT NULL,
        start_date DATE NULL,
        end_date DATE NULL,
        is_active BOOLEAN DEFAULT TRUE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (category_id) REFERENCES promotion_categories(id) ON DELETE RESTRICT,
        INDEX idx_category (category_id),
        INDEX idx_active (is_active),
        INDEX idx_dates (start_date, end_date)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);

    // Таблица контактов
    await connection.query(`
      CREATE TABLE IF NOT EXISTS contact_messages (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL,
        message TEXT NOT NULL,
        status ENUM('new', 'read', 'replied') DEFAULT 'new',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        INDEX idx_status (status),
        INDEX idx_created (created_at)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);

    // Таблица подписчиков
    await connection.query(`
      CREATE TABLE IF NOT EXISTS newsletter_subscribers (
        id INT AUTO_INCREMENT PRIMARY KEY,
        email VARCHAR(255) NOT NULL UNIQUE,
        is_active BOOLEAN DEFAULT TRUE,
        subscribed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        unsubscribed_at TIMESTAMP NULL,
        INDEX idx_email (email),
        INDEX idx_active (is_active)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);

    // Таблица вакансий
    await connection.query(`
      CREATE TABLE IF NOT EXISTS vacancies (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        location VARCHAR(255) NOT NULL,
        schedule VARCHAR(100) NOT NULL,
        salary VARCHAR(100) NOT NULL,
        duties TEXT NOT NULL,
        requirements TEXT NOT NULL,
        is_active BOOLEAN DEFAULT TRUE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_active (is_active),
        INDEX idx_created (created_at)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);

    console.log('✅ Tables created');

    // Вставка категорий
    await connection.query(`
      INSERT IGNORE INTO promotion_categories (id, name, slug, icon) VALUES
      (1, 'Фрукты и овощи', 'fruits', '🥬'),
      (2, 'Молочные', 'dairy', '🥛'),
      (3, 'Выпечка', 'bakery', '🍞')
    `);

    // Вставка магазинов
    await connection.query(`
      INSERT IGNORE INTO stores (id, name, address, phone, hours, lat, lng) VALUES
      (1, 'УДОМА на Вавилова', 'г. Могилёв, ул. Вавилова, 23', '+375 22 277-58-29', 'до 22:00', 53.907832, 30.320072),
      (2, 'УДОМА на Крупской', 'г. Могилёв, ул. Крупской, 123A', '+375 22 272-93-98', 'круглосуточно', 53.948210, 30.359131),
      (3, 'УДОМА на Симонова', 'г. Могилёв, ул. Симонова, 29Б', '+375 22 271-18-21', 'круглосуточно', 53.866210, 30.313955),
      (4, 'УДОМА на Болдина', 'г. Могилёв, ул. Болдина, 11', '+375 25 723-30-84', 'круглосуточно', 53.895493, 30.335613),
      (5, 'УДОМА на Шмидта', 'г. Могилёв, просп. Шмидта, ЗБ', '+375 25 723-30-84', 'до 23:00', 53.873192, 30.318976),
      (6, 'УДОМА на Островского', 'г. Могилёв, ул. Островского, 79А', '+375 25 723-30-84', 'круглосуточно', 53.878951, 30.361260),
      (7, 'УДОМА на Красного Флота', 'г. Могилёв, ул. Красного Флота, 10', '+375 44 562-35-05', 'круглосуточно', 53.897175, 30.297336),
      (8, 'УДОМА на Актюбинской', 'г. Могилёв, ул. Актюбинская, 11', '+375 44 752-48-38', 'до 20:00', 53.938580, 30.340653),
      (9, 'УДОМА на Гришина', 'г. Могилёв, ул. Гришина, 76Б', '+375 29 641-63-44', 'круглосуточно', 53.926536, 30.359131),
      (10, 'УДОМА на Гришина', 'г. Могилёв, ул. Гришина, 108', '+375 29 368-04-62', 'до 00:00', 53.904400, 30.380259),
      (11, 'УДОМА на Ямницкой', 'г. Могилёв, ул. Ямницкая, 54', '+375 29 643-05-67', 'круглосуточно', 53.898591, 30.273854),
      (12, 'УДОМА на Челюскинцев', 'г. Могилёв, ул. Челюскинцев, 41', '+375 44 564-45-05', 'до 22:00', 53.893535, 30.312508),
      (13, 'УДОМА на Крупской', 'г. Могилёв, ул. Крупской, 6', '+375 29 744-42-69', 'до 22:00', 53.923456, 30.344183),
      (14, 'УДОМА на Пысина', 'г. Могилёв, ул. Алексея Пысина, 2Г', '+375 29 305-49-16', 'до 22:00', 53.909397, 30.288676),
      (15, 'УДОМА на Непокорённых', 'г. Могилёв, бул. Непокорённых, 84А', '+375 25 723-30-84', 'до 22:00', 53.869232, 30.346159),
      (16, 'УДОМА на Турова', 'г. Могилёв, ул. Турова, 2А', '+375 29 743-36-74', 'до 22:00', 53.947028, 30.362185),
      (17, 'УДОМА в Бобруйске', 'г. Бобруйск, ул. Железнодорожная, 13А', '+375 44 525-70-46', 'до 23:00', 53.137484, 29.196441),
      (18, 'УДОМА в Бобруйске', 'г. Бобруйск, ул. Пушкина, 265A', '+375 44 525-70-46', 'круглосуточно', 53.149578, 29.229212),
      (19, 'УДОМА в Гомеле', 'г. Гомель, ул. Полесская, 37', '+375 23 254-08-42', 'круглосуточно', 52.438590, 30.994312),
      (20, 'УДОМА в Осиповичах', 'г. Осиповичи, ул. Рабоче-Крестьянская, 23', '+375 44 525-70-46', 'до 22:00', 53.295740, 28.632120),
      (21, 'УДОМА в Горках', 'г. Горки, ул. Советская, 9А', '+375 44 525-70-46', 'до 22:00', 54.290613, 30.981699)
    `);

    // Вставка акций
    await connection.query(`
      INSERT IGNORE INTO promotions (id, name, image, discount, old_price, new_price, unit, tag, category_id, is_active) VALUES
      (1, 'Зелёные яблоки', 'apples.png', 30, 6.50, 4.55, 'за 1 кг', 'hit', 1, TRUE),
      (2, 'Свежие огурцы', 'cucumber.png', 25, 5.20, 3.90, 'за 1 кг', 'new', 1, TRUE),
      (3, 'Молоко фермерское', 'milk.png', 20, 3.30, 2.64, 'за 1 л', 'eco', 2, TRUE),
      (4, 'Салат айсберг', 'iceberg_lettuce.png', 35, 4.50, 2.93, 'за 1 кг', 'super', 1, TRUE),
      (5, 'Свежие помидоры', 'fresh_tomatoes.png', 28, 7.00, 5.04, 'за 1 кг', 'hit', 1, TRUE),
      (6, 'Йогурт натуральный', 'natural_yogurt.png', 15, 2.80, 2.38, 'за 1 шт', 'eco', 2, TRUE),
      (7, 'Хлеб белый', 'white_bread.png', 20, 1.50, 1.20, 'за 1 шт', 'new', 3, TRUE),
      (8, 'Булочки сдобные', 'sweet_buns.png', 25, 2.00, 1.50, 'за 1 шт', NULL, 3, TRUE)
    `);

    // Вставка вакансий
    await connection.query(`
      INSERT IGNORE INTO vacancies (id, title, location, schedule, salary, duties, requirements, is_active) VALUES
      (1, 'Кассир', 'г. Могилёв', '2/2, 9:00–21:00', 'от 1 200 BYN', 'Работа на кассе|Консультация покупателей|Соблюдение стандартов сервиса', 'Вежливость и ответственность|Грамотная речь|Опыт приветствуется', TRUE),
      (2, 'Продавец-консультант', 'г. Могилёв, Осиповичи', '2/2, 8:00–20:00', 'от 1 300 BYN', 'Выкладка товара|Контроль сроков|Помощь покупателям', 'Аккуратность|Готовность к активной работе|Опыт приветствуется', TRUE),
      (3, 'Администратор магазина', 'г. Могилёв', '5/2, 9:00–18:00', 'от 1 600 BYN', 'Организация смены|Контроль качества|Работа с персоналом', 'Опыт управления|Ответственность|Знание стандартов сервиса', TRUE)
    `);

    console.log('✅ Initial data inserted');
    console.log('📊 Tables: stores, promotion_categories, promotions, contact_messages, newsletter_subscribers, vacancies');
    console.log('📦 Data: 21 stores, 3 categories, 8 promotions, 3 vacancies');

  } catch (error) {
    console.error('❌ Error initializing database:', error.message);
    if (error.code === 'ER_ACCESS_DENIED_ERROR') {
      console.error('\n💡 Access denied. Please check:');
      console.error('   - Username and password in backend/.env');
      console.error('   - MySQL user has CREATE DATABASE permission');
    } else if (error.code === 'ECONNREFUSED') {
      console.error('\n💡 Connection refused. Please check:');
      console.error('   - MySQL server is running');
      console.error('   - Host and port in backend/.env are correct');
    } else {
      console.error('\n💡 Error details:', error);
    }
    process.exit(1);
  } finally {
    if (connection) {
      await connection.end();
      console.log('🔌 Connection closed');
    }
  }
}

initDatabase();
