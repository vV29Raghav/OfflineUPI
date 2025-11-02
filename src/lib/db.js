import { openDB } from "idb";

// Open (or create) the IndexedDB database
export async function getDB() {
  return await openDB("offline-payments-db", 1, {
    upgrade(db) {
      // Store for offline transactions
      if (!db.objectStoreNames.contains("transactions")) {
        db.createObjectStore("transactions", { keyPath: "tx_id" });
      }

      // Store for merchant keys
      if (!db.objectStoreNames.contains("merchant")) {
        db.createObjectStore("merchant", { keyPath: "id" });
      }

      // Store for sync logs
      if (!db.objectStoreNames.contains("sync_logs")) {
        db.createObjectStore("sync_logs", { keyPath: "log_id" });
      }
    },
  });
}

/* ✅ TRANSACTION CRUD FUNCTIONS */

// Add or update a transaction
export async function addTransaction(tx) {
  const db = await getDB();
  return db.put("transactions", tx);
}

// Get a specific transaction
export async function getTransaction(id) {
  const db = await getDB();
  return db.get("transactions", id);
}

// Get all transactions
export async function getAllTransactions() {
  const db = await getDB();
  return db.getAll("transactions");
}

// Delete a transaction
export async function deleteTransaction(id) {
  const db = await getDB();
  return db.delete("transactions", id);
}

// Clear all transactions
export async function clearTransactions() {
  const db = await getDB();
  return db.clear("transactions");
}

/* ✅ MERCHANT KEY STORAGE */

// Save merchant key pair or public key
export async function saveMerchantKey(keyObj) {
  const db = await getDB();
  return db.put("merchant", { id: "merchant_keys", ...keyObj });
}

// Get merchant keys
export async function getMerchantKey() {
  const db = await getDB();
  return db.get("merchant", "merchant_keys");
}

/* ✅ SYNC LOGGING */

// Log sync history
export async function addSyncLog(log) {
  const db = await getDB();
  return db.put("sync_logs", log);
}

// Get all sync logs
export async function getSyncLogs() {
  const db = await getDB();
  return db.getAll("sync_logs");
}

//print all transactions for debugging
export async function printAllTransactions() {
  console.log(await getAllTransactions());
}
