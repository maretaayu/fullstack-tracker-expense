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
  const [showForm, setShowForm] = useState(false);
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
      {/* Top Bar */}
      <nav className="navbar">
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <img 
            src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" 
            alt="User" 
            className="user-avatar" 
          />
        </div>
        <div style={{ fontWeight: 700, fontSize: '1.1rem' }}>
          {activeTab === 'dashboard' ? 'Home' : 'Recap'}
        </div>
        <div className="nav-item">🔔</div>
      </nav>

      <main className="main-content">
        {activeTab === 'dashboard' ? (
          <>
            <SummaryCards transactions={transactions} />

            {showForm && (
              <div style={{ marginBottom: '24px' }}>
                <AddTransactionForm
                  onSuccess={(msg) => {
                    addToast(msg, 'success');
                    setShowForm(false);
                  }}
                  onError={(msg) => addToast(msg, 'error')}
                />
              </div>
            )}

            <TransactionList
              transactions={transactions}
              loading={loading}
              onSuccess={(msg) => addToast(msg, 'success')}
              onError={(msg) => addToast(msg, 'error')}
            />
          </>
        ) : (
          <MonthlyRecap onError={(msg) => addToast(msg, 'error')} />
        )}
      </main>

      {/* Bottom Navigation */}
      <div className="bottom-nav">
        <div 
          className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`}
          onClick={() => setActiveTab('dashboard')}
        >
          🏠
        </div>
        <div className="nav-item">📊</div>
        
        <button className="fab-button" onClick={() => setShowForm(!showForm)}>
          {showForm ? '×' : '+'}
        </button>

        <div 
          className={`nav-item ${activeTab === 'recap' ? 'active' : ''}`}
          onClick={() => setActiveTab('recap')}
        >
          📅
        </div>
        <div className="nav-item">⚙️</div>
      </div>

      <Toast toasts={toasts} />
    </div>
  );
}

export default App;
