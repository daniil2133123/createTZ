HEAD
const { execSync } = require('child_process');
const { createClient } = require('@libsql/client');
const fs = require('fs');

async function main() {
  // 1. Генерируем SQL-файл из схемы Prisma
  console.log('Generating SQL from Prisma schema...');
  try {
    execSync('npx prisma migrate diff --from-empty --to-schema-datamodel prisma/schema.prisma --script > schema.sql', { stdio: 'inherit' });
  } catch (e) {
    console.error('Error generating SQL:', e);
    process.exit(1);
  }

  // 2. Читаем SQL
  const sql = fs.readFileSync('schema.sql', 'utf8');
  if (!sql.trim()) {
    console.log('No schema changes detected.');
    return;
  }

  // 3. Подключаемся к Layerbase и применяем SQL
  const client = createClient({
    url: process.env.DATABASE_URL,
    authToken: process.env.DATABASE_AUTH_TOKEN,
  });

  try {
    const statements = sql.split(';').filter(s => s.trim() !== '');
    for (const statement of statements) {
      await client.execute(statement);
    }
    console.log('✅ Schema applied successfully.');
  } catch (e) {
    console.error('❌ Error applying schema:', e);
    process.exit(1);
  }
}


const { execSync } = require('child_process');
const { createClient } = require('@libsql/client');
const fs = require('fs');

async function main() {
  // 1. Генерируем SQL-файл из схемы Prisma
  console.log('Generating SQL from Prisma schema...');
  try {
    execSync('npx prisma migrate diff --from-empty --to-schema-datamodel prisma/schema.prisma --script > schema.sql', { stdio: 'inherit' });
  } catch (e) {
    console.error('Error generating SQL:', e);
    process.exit(1);
  }

  // 2. Читаем SQL
  const sql = fs.readFileSync('schema.sql', 'utf8');
  if (!sql.trim()) {
    console.log('No schema changes detected.');
    return;
  }

  // 3. Подключаемся к Layerbase и применяем SQL
  const client = createClient({
    url: process.env.DATABASE_URL,
    authToken: process.env.DATABASE_AUTH_TOKEN,
  });

  try {
    const statements = sql.split(';').filter(s => s.trim() !== '');
    for (const statement of statements) {
      await client.execute(statement);
    }
    console.log('✅ Schema applied successfully.');
  } catch (e) {
    console.error('❌ Error applying schema:', e);
    process.exit(1);
  }
}

main();