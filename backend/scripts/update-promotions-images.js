const mysql = require('mysql2/promise');
require('dotenv').config();

async function updatePromotionsImages() {
  let connection;

  try {
    connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT || '3306', 10),
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      database: 'udoma_db',
    });

    await connection.query(
      "UPDATE promotions SET image='apples.png' WHERE id=1"
    );
    await connection.query(
      "UPDATE promotions SET image='cucumber.png' WHERE id=2"
    );
    await connection.query(
      "UPDATE promotions SET image='milk.png' WHERE id=3"
    );

    console.log('✅ Promotions images updated');
  } catch (error) {
    console.error('❌ Failed to update promotions images:', error.message);
    process.exit(1);
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

updatePromotionsImages();
