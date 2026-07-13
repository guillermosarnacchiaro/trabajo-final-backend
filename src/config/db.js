import mysql from 'mysql2/promise'

let pool

function getDatabaseName() {
  return process.env.MYSQL_DATABASE || 'whatsapp_final'
}

export function getPool() {
  if (!pool) {
    pool = mysql.createPool({
      host: process.env.MYSQL_HOST || '127.0.0.1',
      port: Number(process.env.MYSQL_PORT || 3306),
      user: process.env.MYSQL_USER || 'root',
      password: process.env.MYSQL_PASSWORD || '',
      database: getDatabaseName(),
      waitForConnections: true,
      connectionLimit: 10,
      namedPlaceholders: true,
    })
  }

  return pool
}

export async function query(sql, params = {}) {
  const [rows] = await getPool().execute(sql, params)
  return rows
}

export async function connectDB() {
  await ensureDatabase()
  await getPool().query('SELECT 1')
  await initSchema()
  console.log('MySQL conectado')
}

async function ensureDatabase() {
  const connection = await mysql.createConnection({
    host: process.env.MYSQL_HOST || '127.0.0.1',
    port: Number(process.env.MYSQL_PORT || 3306),
    user: process.env.MYSQL_USER || 'root',
    password: process.env.MYSQL_PASSWORD || '',
  })

  await connection.query(
    `CREATE DATABASE IF NOT EXISTS \`${getDatabaseName()}\`
     CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`
  )
  await connection.end()
}

async function initSchema() {
  await query(`
    CREATE TABLE IF NOT EXISTS users (
      id INT UNSIGNED NOT NULL AUTO_INCREMENT,
      display_name VARCHAR(120) NOT NULL,
      email VARCHAR(190) NOT NULL,
      password_hash VARCHAR(255) NOT NULL,
      is_email_verified TINYINT(1) NOT NULL DEFAULT 0,
      email_verification_token VARCHAR(128) NULL,
      email_verification_expires DATETIME NULL,
      password_reset_token VARCHAR(128) NULL,
      password_reset_expires DATETIME NULL,
      created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      PRIMARY KEY (id),
      UNIQUE KEY users_email_unique (email),
      KEY users_verification_token_idx (email_verification_token),
      KEY users_password_reset_token_idx (password_reset_token)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  `)

  await ensureColumn('users', 'password_reset_token', 'VARCHAR(128) NULL')
  await ensureColumn('users', 'password_reset_expires', 'DATETIME NULL')

  await query(`
    CREATE TABLE IF NOT EXISTS contacts (
      id INT UNSIGNED NOT NULL AUTO_INCREMENT,
      owner_id INT UNSIGNED NOT NULL,
      name VARCHAR(120) NOT NULL,
      email VARCHAR(190) NULL,
      phone VARCHAR(40) NOT NULL,
      avatar_color VARCHAR(20) NOT NULL DEFAULT '#00a884',
      created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      PRIMARY KEY (id),
      UNIQUE KEY contacts_owner_phone_unique (owner_id, phone),
      CONSTRAINT contacts_owner_fk FOREIGN KEY (owner_id) REFERENCES users(id) ON DELETE CASCADE
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  `)

  await query(`
    CREATE TABLE IF NOT EXISTS conversations (
      id INT UNSIGNED NOT NULL AUTO_INCREMENT,
      owner_id INT UNSIGNED NOT NULL,
      contact_id INT UNSIGNED NOT NULL,
      title VARCHAR(160) NULL,
      created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      PRIMARY KEY (id),
      UNIQUE KEY conversations_owner_contact_unique (owner_id, contact_id),
      CONSTRAINT conversations_owner_fk FOREIGN KEY (owner_id) REFERENCES users(id) ON DELETE CASCADE,
      CONSTRAINT conversations_contact_fk FOREIGN KEY (contact_id) REFERENCES contacts(id) ON DELETE CASCADE
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  `)

  await query(`
    CREATE TABLE IF NOT EXISTS messages (
      id INT UNSIGNED NOT NULL AUTO_INCREMENT,
      conversation_id INT UNSIGNED NOT NULL,
      sender ENUM('user', 'contact') NOT NULL DEFAULT 'user',
      text TEXT NOT NULL,
      created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      PRIMARY KEY (id),
      KEY messages_conversation_created_idx (conversation_id, created_at),
      CONSTRAINT messages_conversation_fk FOREIGN KEY (conversation_id) REFERENCES conversations(id) ON DELETE CASCADE
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  `)
}

async function ensureColumn(table, column, definition) {
  const rows = await query(
    `SELECT COLUMN_NAME
     FROM INFORMATION_SCHEMA.COLUMNS
     WHERE TABLE_SCHEMA = :databaseName
       AND TABLE_NAME = :table
       AND COLUMN_NAME = :column`,
    {
      databaseName: getDatabaseName(),
      table,
      column,
    }
  )

  if (rows.length === 0) {
    await query(`ALTER TABLE \`${table}\` ADD COLUMN \`${column}\` ${definition}`)
  }
}
