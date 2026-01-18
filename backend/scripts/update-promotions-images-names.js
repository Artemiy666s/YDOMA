const mysql = require('mysql2/promise');
require('dotenv').config();

async function updatePromotionImages() {
  let connection;
  
  try {
    console.log('🔌 Connecting to MySQL...');
    
    connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT || '3306'),
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME || 'udoma_db',
    });

    console.log('✅ Connected to MySQL server');

    // Обновляем изображения для товаров, заменяя эмодзи на имена файлов
    const updates = [
      { name: 'Салат айсберг', image: 'iceberg_lettuce.png' },
      { name: 'Свежие помидоры', image: 'fresh_tomatoes.png' },
      { name: 'Йогурт натуральный', image: 'natural_yogurt.png' },
      { name: 'Хлеб белый', image: 'white_bread.png' },
      { name: 'Булочки сдобные', image: 'sweet_buns.png' },
    ];

    for (const item of updates) {
      await connection.query(
        'UPDATE promotions SET image = ? WHERE name = ?',
        [item.image, item.name]
      );
      console.log(`✅ Updated: ${item.name} → ${item.image}`);
    }

    console.log('✅ All promotion images updated successfully');

  } catch (error) {
    console.error('❌ Error updating promotion images:', error.message);
    if (error.code === 'ER_ACCESS_DENIED_ERROR') {
      console.error('\n💡 Access denied. Please check:');
      console.error('   - Username and password in backend/.env');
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

updatePromotionImages();
