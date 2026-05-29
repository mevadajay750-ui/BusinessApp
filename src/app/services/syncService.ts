/**
 * Offline sync engine placeholder — queue local changes and reconcile with Firestore.
 */
export type SyncOperation = {
  id: string;
  entity: 'customer' | 'invoice';
  action: 'create' | 'update' | 'delete';
  payload: Record<string, unknown>;
  createdAt: string;
};

export const syncService = {
  async enqueue(operation: SyncOperation): Promise<void> {
    // Persist to SQLite sync_queue table in future iteration
    void operation;
  },

  async flush(): Promise<void> {
    // Push pending ops when online
  },
};
