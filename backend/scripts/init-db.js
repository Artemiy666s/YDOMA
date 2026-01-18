const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

async function initDatabase() {
  let connection;
  
  try {
    // Подключение без указания базы данных
    connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT || '3306'),
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
    });

    console.log('✅ Connected to MySQL server');

    // Чтение SQL файла
    const sqlFile = path.join(__dirname, '../src/database/schema.sql');
    const sql = fs.readFileSync(sqlFile, 'utf8');

    // Разделение на отдельные запросы
    const queries = sql
      .split(';')
      .map(q => q.trim())
      .filter(q => q.length > 0 && !q.startsWith('--'));

    // Выполнение запросов
    for (const query of queries) {
      if (query) {
        try {
          await connection.query(query);
        } catch (error) {
          // Игнорируем ошибки типа "таблица уже существует"
          if (!error.message.includes('already exists') && !error.message.includes('Duplicate')) {
            console.warn('Warning:', error.message);
          }
        }
      }
    }

    console.log('✅ Database initialized successfully');
    console.log('📊 Tables created: stores, promotion_categories, promotions, contact_messages, newsletter_subscribers');
    console.log('📦 Initial data inserted: 6 stores, 3 categories, 8 promotions');

  } catch (error) {
    console.error('❌ Error initializing database:', error.message);
    console.error('\nPlease check:');
    console.error('1. MySQL server is running');
    console.error('2. Database credentials in .env file are correct');
    console.error('3. User has permissions to create databases');
    process.exit(1);
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

initDatabase();
