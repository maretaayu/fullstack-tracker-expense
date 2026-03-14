import { useState, useEffect } from 'react';
import { subscribeToTransactions } from './services/expenseService';
import { useToast } from './hooks/useToast';
import SummaryCards from './components/SummaryCards';
import AddTransactionForm from './components/AddTransactionForm';
import TransactionList from './components/TransactionList';
import MonthlyRecap from './components/MonthlyRecap';
import Toast from './components/Toast';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const { toasts, addToast } = useToast();

  useEffect(() => {
    const unsub = subscribeToTransactions((data) => {
      setTransactions(data);
      setLoading(false);
    });
    return () => unsub();
  }, []);

  return (
    <div className="app-layout">
      <nav className="navbar">
        <div className="navbar-inner">
          <div className="navbar-brand">
            <div className="brand-icon">💸</div>
            <span>ExpenseTracker</span>
          </div>

          <div className="nav-tabs">
            <button
              className={`nav-tab ${activeTab === 'dashboard' ? 'active' : ''}`}
              onClick={() => setActiveTab('dashboard')}
            >
              Dashboard
            </button>
            <button
              className={`nav-tab ${activeTab === 'recap' ? 'active' : ''}`}
              onClick={() => setActiveTab('recap')}
            >
              Monthly Recap
            </button>
          </div>
        </div>
      </nav>

      <main className="main-content">
        {activeTab === 'dashboard' ? (
          <>
            <div className="page-header">
              <h1 className="page-title">Dashboard</h1>
              <p className="page-subtitle">Ringkasan keuangan Anda bulan ini</p>
            </div>

            <SummaryCards transactions={transactions} />

            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '24px' }}>
              <AddTransactionForm
                onSuccess={(msg) => addToast(msg, 'success')}
                onError={(msg) => addToast(msg, 'error')}
              />

              <TransactionList
                transactions={transactions}
                loading={loading}
                onSuccess={(msg) => addToast(msg, 'success')}
                onError={(msg) => addToast(msg, 'error')}
              />
            </div>
          </>
        ) : (
          <>
            <div className="page-header">
              <h1 className="page-title">Monthly Recap</h1>
              <p className="page-subtitle">Laporan bulanan pengeluaran & pemasukan</p>
            </div>

            <MonthlyRecap onError={(msg) => addToast(msg, 'error')} />
          </>
        )}
      </main>

      <Toast toasts={toasts} />
    </div>
  );
}

export default App;
