import type { SQLiteDatabase } from 'react-native-sqlite-storage';

import { getDatabase } from './sqlite';

/** Base repository — extend per entity for offline-first sync */
export abstract class BaseRepository<T extends { id: string }> {
  protected abstract tableName: string;

  protected async db(): Promise<SQLiteDatabase> {
    return getDatabase();
  }

  async findAll(): Promise<T[]> {
    const db = await this.db();
    const [result] = await db.executeSql(`SELECT * FROM ${this.tableName}`);
    const rows: T[] = [];
    for (let i = 0; i < result.rows.length; i++) {
      rows.push(result.rows.item(i) as T);
    }
    return rows;
  }

  async upsertLocal(record: T & { synced?: number }): Promise<void> {
    const keys = Object.keys(record);
    const placeholders = keys.map(() => '?').join(', ');
    const db = await this.db();
    await db.executeSql(
      `INSERT OR REPLACE INTO ${this.tableName} (${keys.join(', ')}) VALUES (${placeholders})`,
      keys.map(k => (record as Record<string, unknown>)[k]),
    );
  }
}
