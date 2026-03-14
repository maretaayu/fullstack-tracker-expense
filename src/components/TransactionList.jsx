import { useState } from 'react';
import { format, isToday, isYesterday } from 'date-fns';
import { id } from 'date-fns/locale';
import { deleteTransaction } from '../services/expenseService';
import { getCategoryById } from '../utils/categories';
import { formatRupiah } from '../utils/formatCurrency';
import Loader from './Loader';

const FILTERS = [
  { id: 'all', label: 'Semua' },
  { id: 'expense', label: 'Pengeluaran' },
  { id: 'income', label: 'Pemasukan' },
];

function formatDayLabel(date) {
  if (isToday(date)) return 'Hari ini';
  if (isYesterday(date)) return 'Kemarin';
  return format(date, 'EEEE, d MMMM yyyy', { locale: id });
}

export default function TransactionList({ transactions, loading, onError, onSuccess }) {
  const [filter, setFilter] = useState('all');
  const [deletingId, setDeletingId] = useState(null);

  const filtered = transactions.filter((t) =>
    filter === 'all' ? true : t.type === filter
  );

  const handleDelete = async (id) => {
    if (!window.confirm('Hapus transaksi ini?')) return;
    setDeletingId(id);
    try {
      await deleteTransaction(id);
      onSuccess?.('Transaksi dihapus.');
    } catch {
      onError?.('Gagal menghapus transaksi.');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="transactions-section">
      <div className="section-header">
        <span className="section-title">Transactions</span>
        <button className="view-all" onClick={() => setFilter(filter === 'all' ? 'expense' : 'all')}>
          {filter === 'all' ? 'See Income' : 'See All'}
        </button>
      </div>

      {loading ? (
        <Loader />
      ) : filtered.length === 0 ? (
        <div className="empty-state">
          <p>No transactions yet.</p>
        </div>
      ) : (
        filtered.map((tx) => {
          const cat = getCategoryById(tx.category);
          return (
            <div key={tx.id} className="transaction-item">
              <div className="tx-icon-wrap">
                {cat.icon}
              </div>
              <div className="tx-details">
                <div className="tx-title">{tx.description}</div>
                <div className="tx-subtitle">
                  {cat.label} • {format(new Date(tx.date), 'EEE, dd MMM yyyy', { locale: id })}
                </div>
              </div>
              <div className="tx-actions-wrap" style={{ textAlign: 'right' }}>
                <div className={`tx-value`} style={{ color: tx.type === 'expense' ? 'var(--expense)' : 'var(--income)' }}>
                  {tx.type === 'expense' ? '-' : '+'} {formatRupiah(tx.amount, true)}
                </div>
                <button 
                  onClick={() => handleDelete(tx.id)}
                  style={{ background: 'none', border: 'none', color: 'var(--text-muted)', fontSize: '0.7rem', cursor: 'pointer', marginTop: '4px' }}
                >
                  Delete
                </button>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
}
