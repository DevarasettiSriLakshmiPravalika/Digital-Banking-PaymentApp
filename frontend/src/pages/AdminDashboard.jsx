import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { adminAPI } from '../services/api';
import './Dashboard.css';

const AdminDashboard = () => {
  const { logout } = useAuth();
  const [users, setUsers] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [stats, setStats] = useState(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [usersRes, transactionsRes, statsRes] = await Promise.all([
        adminAPI.getUsers(),
        adminAPI.getTransactions(),
        adminAPI.getStats(),
      ]);
      setUsers(usersRes.data);
      setTransactions(transactionsRes.data);
      setStats(statsRes.data);
    } catch (err) {
      console.error('Failed to load data', err);
    }
  };

  const handleBlock = async (userId) => {
    try {
      await adminAPI.blockUser(userId);
      setMessage('User blocked successfully');
      loadData();
    } catch (err) {
      setMessage('Failed to block user');
    }
  };

  const handleUnblock = async (userId) => {
    try {
      await adminAPI.unblockUser(userId);
      setMessage('User unblocked successfully');
      loadData();
    } catch (err) {
      setMessage('Failed to unblock user');
    }
  };

  return (
    <div className="dashboard">
      <div className="header">
        <h1>Admin Dashboard</h1>
        <button onClick={logout}>Logout</button>
      </div>

      {stats && (
        <div className="stats">
          <div className="stat-card">
            <h3>Total Users</h3>
            <p>{stats.totalUsers}</p>
          </div>
          <div className="stat-card">
            <h3>Total Balance</h3>
            <p>${stats.totalBalance.toFixed(2)}</p>
          </div>
          <div className="stat-card">
            <h3>Total Transactions</h3>
            <p>{stats.totalTransactions}</p>
          </div>
        </div>
      )}

      {message && <div className="success">{message}</div>}

      <div className="section">
        <h3>All Users</h3>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Payment ID</th>
              <th>Balance</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.paymentId}</td>
                <td>${user.balance.toFixed(2)}</td>
                <td>{user.isBlocked ? 'Blocked' : 'Active'}</td>
                <td>
                  {user.isBlocked ? (
                    <button onClick={() => handleUnblock(user.id)}>Unblock</button>
                  ) : (
                    <button onClick={() => handleBlock(user.id)}>Block</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="section">
        <h3>All Transactions</h3>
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

export default AdminDashboard;
