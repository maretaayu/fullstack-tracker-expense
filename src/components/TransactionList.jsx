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

  // Group by day
  const groups = filtered.reduce((acc, tx) => {
    const key = format(new Date(tx.date), 'yyyy-MM-dd');
    if (!acc[key]) acc[key] = { date: new Date(tx.date), items: [] };
    acc[key].items.push(tx);
    return acc;
  }, {});

  const sortedKeys = Object.keys(groups).sort((a, b) => b.localeCompare(a));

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
      <div className="list-header">
        <span className="section-title" style={{ marginBottom: 0 }}>Riwayat</span>
        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
          {filtered.length} transaksi
        </span>
      </div>

      <div className="filter-row">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            id={`filter-${f.id}`}
            className={`filter-chip ${filter === f.id ? 'active' : ''}`}
            onClick={() => setFilter(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>

      {loading ? (
        <Loader />
      ) : filtered.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">💸</div>
          <p>Belum ada transaksi.</p>
        </div>
      ) : (
        sortedKeys.map((key) => {
          const group = groups[key];
          const dayTotal = group.items
            .filter((t) => t.type === 'expense')
            .reduce((s, t) => s + t.amount, 0);

          return (
            <div key={key} className="day-group">
              <div className="day-header">
                <span className="day-label">{formatDayLabel(group.date)}</span>
                {dayTotal > 0 && (
                  <span className="day-total">− {formatRupiah(dayTotal, true)}</span>
                )}
              </div>

              {group.items.map((tx) => {
                const cat = getCategoryById(tx.category);
                return (
                  <div
                    key={tx.id}
                    className="transaction-item"
                    id={`tx-${tx.id}`}
                  >
                    <div className={`tx-icon ${tx.type}`}>
                      {cat.icon}
                    </div>
                    <div className="tx-info">
                      <div className="tx-name">{tx.description}</div>
                      <div className="tx-meta">
                        <span className="cat-badge">{cat.label}</span>
                        {tx.note && (
                          <span style={{ marginLeft: '6px', color: 'var(--text-muted)', fontSize: '0.72rem' }}>
                            · {tx.note}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className={`tx-amount ${tx.type}`}>
                      {tx.type === 'expense' ? '−' : '+'} {formatRupiah(tx.amount, true)}
                    </div>
                    <div className="tx-actions">
                      <button
                        id={`btn-delete-${tx.id}`}
                        className="icon-btn"
                        onClick={() => handleDelete(tx.id)}
                        disabled={deletingId === tx.id}
                        title="Hapus"
                      >
                        🗑
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          );
        })
      )}
    </div>
  );
}
