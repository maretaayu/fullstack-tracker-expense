import { useState, useEffect } from 'react';
import { fetchMonthlyTransactions } from '../services/expenseService';
import { getCategoryById } from '../utils/categories';
import { formatRupiah } from '../utils/formatCurrency';
import Loader from './Loader';

const MONTHS = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
];

export default function MonthlyRecap({ onError }) {
  const [date, setDate] = useState(new Date());
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  const year = date.getFullYear();
  const month = date.getMonth();

  useEffect(() => {
    let active = true;
    setLoading(true);

    fetchMonthlyTransactions(year, month)
      .then((data) => {
        if (active) setTransactions(data);
      })
      .catch((err) => {
        console.error(err);
        if (active) onError?.('Gagal memuat recap bulanan.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [year, month, onError]);

  const handlePrev = () => {
    setDate((prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
  };
  const handleNext = () => {
    setDate((prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
  };

  const income = transactions.filter((t) => t.type === 'income');
  const expense = transactions.filter((t) => t.type === 'expense');

  const totalIncome = income.reduce((s, t) => s + t.amount, 0);
  const totalExpense = expense.reduce((s, t) => s + t.amount, 0);

  // Group expenses by category
  const expenseByCategory = expense.reduce((acc, tx) => {
    if (!acc[tx.category]) acc[tx.category] = 0;
    acc[tx.category] += tx.amount;
    return acc;
  }, {});

  const sortedCategories = Object.entries(expenseByCategory)
    .sort((a, b) => b[1] - a[1]); // Descending by amount

  return (
    <div className="card">
      <div className="month-nav">
        <button className="month-btn" onClick={handlePrev} title="Bulan sebelumnya">
          &lt;
        </button>
        <div className="month-title">
          {MONTHS[month]} {year}
        </div>
        <button className="month-btn" onClick={handleNext} title="Bulan berikutnya">
          &gt;
        </button>
      </div>

      {loading ? (
        <Loader />
      ) : (
        <>
          <div className="card-summary-row" style={{ marginBottom: '32px' }}>
            <div className="card-summary" style={{ backgroundColor: 'var(--accent)' }}>
              <div className="card-summary-label">Total Salary</div>
              <div className="card-summary-amount">{formatRupiah(totalIncome, true)}</div>
            </div>
            <div className="card-summary" style={{ backgroundColor: 'var(--expense)' }}>
              <div className="card-summary-label">Total Expense</div>
              <div className="card-summary-amount">{formatRupiah(totalExpense, true)}</div>
            </div>
          </div>

          <div className="section-header">
            <span className="section-title">Analytics</span>
            <span className="view-all">View All</span>
          </div>

          {sortedCategories.length === 0 ? (
            <div className="no-transactions">
              No expenses this month.
            </div>
          ) : (
            <div className="category-breakdown">
              {sortedCategories.map(([catId, amount]) => {
                const cat = getCategoryById(catId);
                const percent = totalExpense > 0 ? (amount / totalExpense) * 100 : 0;
                
                return (
                  <div key={catId} style={{ marginBottom: '20px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                      <div className="tx-title" style={{ fontSize: '0.9rem' }}>
                        {cat.icon} {cat.label}
                      </div>
                      <div className="tx-value" style={{ fontSize: '0.9rem' }}>
                        {formatRupiah(amount, true)}
                      </div>
                    </div>
                    <div className="progress-container">
                      <div 
                        className="progress-fill" 
                        style={{ width: `${percent}%`, backgroundColor: catId === 'food' ? '#fd5839' : 'var(--accent)' }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </>
      )}
    </div>
  );
}
