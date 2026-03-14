import { useState } from 'react';
import { addTransaction } from '../services/expenseService';
import { CATEGORIES } from '../utils/categories';

const today = () => new Date().toISOString().split('T')[0];

const initialForm = {
  description: '',
  amount: '',
  category: 'food',
  type: 'expense',
  date: today(),
  note: '',
};

export default function AddTransactionForm({ onSuccess, onError }) {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);

  const set = (field, value) => setForm((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.description.trim() || !form.amount || !form.date) return;
    setLoading(true);
    try {
      await addTransaction(form);
      setForm({ ...initialForm, date: today() });
      onSuccess?.('Transaksi berhasil ditambahkan!');
    } catch (err) {
      console.error(err);
      onError?.('Gagal menambahkan transaksi.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card form-section">
      <div className="section-title">Tambah Transaksi</div>

      {/* Type toggle */}
      <div style={{ marginBottom: '14px' }}>
        <div className="type-toggle">
          <button
            type="button"
            id="btn-type-expense"
            className={`type-btn ${form.type === 'expense' ? 'active-expense' : ''}`}
            onClick={() => set('type', 'expense')}
          >
            − Pengeluaran
          </button>
          <button
            type="button"
            id="btn-type-income"
            className={`type-btn ${form.type === 'income' ? 'active-income' : ''}`}
            onClick={() => set('type', 'income')}
          >
            + Pemasukan
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-grid-3">
          <div className="form-group" style={{ gridColumn: '1 / -1' }}>
            <label className="form-label" htmlFor="tx-description">Deskripsi</label>
            <input
              id="tx-description"
              className="form-input"
              type="text"
              placeholder="Contoh: Makan siang, Grab, dll."
              value={form.description}
              onChange={(e) => set('description', e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="tx-amount">Jumlah (Rp)</label>
            <input
              id="tx-amount"
              className="form-input"
              type="number"
              min="1"
              placeholder="0"
              value={form.amount}
              onChange={(e) => set('amount', e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="tx-category">Kategori</label>
            <select
              id="tx-category"
              className="form-select"
              value={form.category}
              onChange={(e) => set('category', e.target.value)}
            >
              {CATEGORIES.filter((c) =>
                form.type === 'income'
                  ? ['salary', 'freelance', 'investment', 'gift', 'other'].includes(c.id)
                  : !['salary', 'freelance', 'investment'].includes(c.id)
              ).map((c) => (
                <option key={c.id} value={c.id}>
                  {c.icon} {c.label}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="tx-date">Tanggal</label>
            <input
              id="tx-date"
              className="form-input"
              type="date"
              value={form.date}
              onChange={(e) => set('date', e.target.value)}
              required
            />
          </div>
        </div>

        <div className="form-group" style={{ marginBottom: '14px' }}>
          <label className="form-label" htmlFor="tx-note">Catatan (opsional)</label>
          <input
            id="tx-note"
            className="form-input"
            type="text"
            placeholder="Tambahkan catatan..."
            value={form.note}
            onChange={(e) => set('note', e.target.value)}
          />
        </div>

        <button
          id="btn-add-transaction"
          type="submit"
          className="btn btn-primary btn-full"
          disabled={loading}
        >
          {loading ? 'Menyimpan...' : '+ Simpan Transaksi'}
        </button>
      </form>
    </div>
  );
}
