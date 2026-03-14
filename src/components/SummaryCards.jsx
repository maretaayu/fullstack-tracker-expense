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
    <div className="summary-grid">
      <div className="summary-card balance">
        <div className="summary-label">Balance</div>
        <div className="summary-amount">{formatRupiah(balance, true)}</div>
        <div className="summary-sub">Bulan ini</div>
      </div>
      <div className="summary-card income">
        <div className="summary-label">Pemasukan</div>
        <div className="summary-amount">{formatRupiah(totalIncome, true)}</div>
        <div className="summary-sub">{thisMonth.filter((t) => t.type === 'income').length} transaksi</div>
      </div>
      <div className="summary-card expense">
        <div className="summary-label">Pengeluaran</div>
        <div className="summary-amount">{formatRupiah(totalExpense, true)}</div>
        <div className="summary-sub">{thisMonth.filter((t) => t.type === 'expense').length} transaksi</div>
      </div>
    </div>
  );
}
