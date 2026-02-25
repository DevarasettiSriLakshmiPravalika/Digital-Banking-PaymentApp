import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { userAPI } from '../services/api';
import './Dashboard.css';

const UserDashboard = () => {
  const { user, logout } = useAuth();
  const [profile, setProfile] = useState(null);
  const [depositAmount, setDepositAmount] = useState('');
  const [transferAmount, setTransferAmount] = useState('');
  const [receiverPaymentId, setReceiverPaymentId] = useState('');
  const [transactions, setTransactions] = useState([]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    loadProfile();
    loadTransactions();
  }, []);

  const loadProfile = async () => {
    try {
      const response = await userAPI.getProfile();
      setProfile(response.data);
    } catch (err) {
      setError('Failed to load profile');
    }
  };

  const loadTransactions = async () => {
    try {
      const response = await userAPI.getTransactions();
      setTransactions(response.data);
    } catch (err) {
      setError('Failed to load transactions');
    }
  };

  const handleDeposit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');
    try {
      await userAPI.deposit(parseFloat(depositAmount));
      setMessage('Deposit successful');
      setDepositAmount('');
      loadProfile();
    } catch (err) {
      setError(err.response?.data || 'Deposit failed');
    }
  };

  const handleTransfer = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');
    try {
      await userAPI.transfer({
        receiverPaymentId,
        amount: parseFloat(transferAmount),
      });
      setMessage('Transfer successful');
      setTransferAmount('');
      setReceiverPaymentId('');
      loadProfile();
      loadTransactions();
    } catch (err) {
      setError(err.response?.data || 'Transfer failed');
    }
  };

  return (
    <div className="dashboard">
      <div className="header">
        <h1>User Dashboard</h1>
        <button onClick={logout}>Logout</button>
      </div>

      {profile && (
        <div className="profile-card">
          <h2>Welcome, {profile.name}</h2>
          <p><strong>Payment ID:</strong> {profile.paymentId}</p>
          <p><strong>Account Number:</strong> {profile.accountNumber}</p>
          <p className="balance"><strong>Balance:</strong> ${profile.balance.toFixed(2)}</p>
        </div>
      )}

      {message && <div className="success">{message}</div>}
      {error && <div className="error">{error}</div>}

      <div className="actions">
        <div className="action-card">
          <h3>Deposit Money</h3>
          <form onSubmit={handleDeposit}>
            <input
              type="number"
              placeholder="Amount"
              value={depositAmount}
              onChange={(e) => setDepositAmount(e.target.value)}
              required
              step="0.01"
            />
            <button type="submit">Deposit</button>
          </form>
        </div>

        <div className="action-card">
          <h3>Transfer Money</h3>
          <form onSubmit={handleTransfer}>
            <input
              type="text"
              placeholder="Receiver Payment ID"
              value={receiverPaymentId}
              onChange={(e) => setReceiverPaymentId(e.target.value)}
              required
            />
            <input
              type="number"
              placeholder="Amount"
              value={transferAmount}
              onChange={(e) => setTransferAmount(e.target.value)}
              required
              step="0.01"
            />
            <button type="submit">Transfer</button>
          </form>
        </div>
      </div>

      <div className="transactions">
        <h3>Transaction History</h3>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Sender ID</th>
              <th>Receiver ID</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((txn) => (
              <tr key={txn.id}>
                <td>{txn.id}</td>
                <td>{txn.senderId}</td>
                <td>{txn.receiverId}</td>
                <td>${txn.amount.toFixed(2)}</td>
                <td className={txn.status.toLowerCase()}>{txn.status}</td>
                <td>{new Date(txn.createdAt).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserDashboard;
