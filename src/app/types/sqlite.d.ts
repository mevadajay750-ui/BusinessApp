declare module 'react-native-sqlite-storage' {
  export interface ResultSet {
    rows: {
      length: number;
      item: (index: number) => Record<string, unknown>;
    };
  }

  export interface SQLiteDatabase {
    executeSql: (sql: string, params?: unknown[]) => Promise<[ResultSet, unknown]>;
    close: () => Promise<void>;
  }

  export interface DatabaseParams {
    name: string;
    location?: string;
  }

  const SQLite: {
    enablePromise: (enable: boolean) => void;
    openDatabase: (params: DatabaseParams) => Promise<SQLiteDatabase>;
  };

  export default SQLite;
}
