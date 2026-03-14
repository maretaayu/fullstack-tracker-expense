import { formatRupiah } from '../utils/formatCurrency';

export default function SummaryCards({ transactions }) {
  const now = new Date();
  const thisMonth = transactions.filter((t) => {
    const d = new Date(t.date);
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  });

  const totalIncome = thisMonth
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = thisMonth
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpense;

  return (
    <>
      <div className="card-balance">
        <div style={{ opacity: 0.8, fontSize: '0.9rem', marginBottom: '8px' }}>Total Balance</div>
        <div style={{ fontSize: '2rem', fontWeight: 800 }}>{formatRupiah(balance)}</div>
        
        <div style={{ display: 'flex', gap: '20px', marginTop: '24px', opacity: 0.7, fontSize: '0.8rem', letterSpacing: '0.1em' }}>
          <span>2644</span>
          <span>7545</span>
          <span>3867</span>
          <span>1965</span>
        </div>
      </div>

      <div className="card-summary-row">
        <div className="card-summary income">
          <div className="card-summary-label">Total Salary</div>
          <div className="card-summary-amount">{formatRupiah(totalIncome, true)}</div>
        </div>
        <div className="card-summary expense">
          <div className="card-summary-label">Total Expense</div>
          <div className="card-summary-amount">{formatRupiah(totalExpense, true)}</div>
        </div>
      </div>
    </>
  );
}
