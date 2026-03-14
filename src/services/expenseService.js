import {
  collection,
  addDoc,
  deleteDoc,
  doc,
  query,
  orderBy,
  onSnapshot,
  Timestamp,
  where,
  getDocs,
} from 'firebase/firestore';
import { db } from '../firebase';

const COL = 'expenses';

/**
 * Subscribe to all transactions ordered by date desc.
 * Returns an unsubscribe function.
 */
export function subscribeToTransactions(callback) {
  const q = query(collection(db, COL), orderBy('date', 'desc'));
  return onSnapshot(q, (snap) => {
    const data = snap.docs.map((d) => ({
      id: d.id,
      ...d.data(),
      date: d.data().date?.toDate ? d.data().date.toDate() : new Date(d.data().date),
    }));
    callback(data);
  });
}

/**
 * Add a new transaction.
 */
export async function addTransaction({ description, amount, category, type, date, note }) {
  await addDoc(collection(db, COL), {
    description,
    amount: Number(amount),
    category,
    type, // 'expense' | 'income'
    note: note || '',
    date: Timestamp.fromDate(new Date(date)),
    createdAt: Timestamp.now(),
  });
}

/**
 * Delete a transaction by ID.
 */
export async function deleteTransaction(id) {
  await deleteDoc(doc(db, COL, id));
}

/**
 * Fetch transactions for a specific month/year (for monthly recap).
 */
export async function fetchMonthlyTransactions(year, month) {
  const start = new Date(year, month, 1, 0, 0, 0);
  const end = new Date(year, month + 1, 0, 23, 59, 59);

  const q = query(
    collection(db, COL),
    where('date', '>=', Timestamp.fromDate(start)),
    where('date', '<=', Timestamp.fromDate(end)),
    orderBy('date', 'desc')
  );

  const snap = await getDocs(q);
  return snap.docs.map((d) => ({
    id: d.id,
    ...d.data(),
    date: d.data().date?.toDate ? d.data().date.toDate() : new Date(d.data().date),
  }));
}
