import SQLite, { type SQLiteDatabase } from 'react-native-sqlite-storage';

SQLite.enablePromise(true);

const DB_NAME = 'business_app.db';

let database: SQLiteDatabase | null = null;

export async function getDatabase(): Promise<SQLiteDatabase> {
  if (database) {
    return database;
  }

  database = await SQLite.openDatabase({
    name: DB_NAME,
    location: 'default',
  });

  await database.executeSql(`
    CREATE TABLE IF NOT EXISTS customers (
      id TEXT PRIMARY KEY NOT NULL,
      name TEXT NOT NULL,
      phone TEXT,
      email TEXT,
      address TEXT,
      synced INTEGER DEFAULT 0,
      updated_at TEXT NOT NULL
    );
  `);

  await database.executeSql(`
    CREATE TABLE IF NOT EXISTS invoices (
      id TEXT PRIMARY KEY NOT NULL,
      customer_id TEXT NOT NULL,
      amount REAL NOT NULL,
      status TEXT NOT NULL,
      synced INTEGER DEFAULT 0,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );
  `);

  return database;
}

export async function closeDatabase(): Promise<void> {
  if (database) {
    await database.close();
    database = null;
  }
}
