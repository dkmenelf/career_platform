import React, { useState, useEffect } from 'react';
import axios from 'axios';

function AdminPanel({ token, onBack }) {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [cvs, setCvs] = useState([]);
  const [activeTab, setActiveTab] = useState('stats');

  const api = axios.create({
    baseURL: process.env.REACT_APP_API_URL,
    headers: { Authorization: `Bearer ${token}` }
  });

  useEffect(() => {
    fetchStats();
    fetchUsers();
    fetchCVs();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await api.get('/api/admin/stats');
      setStats(response.data);
    } catch (err) {
      console.error('Stats alınamadı', err);
    }
  };

  const fetchUsers = async () => {
    try {
      const response = await api.get('/api/admin/users');
      setUsers(response.data);
    } catch (err) {
      console.error('Kullanıcılar alınamadı', err);
    }
  };

  const fetchCVs = async () => {
    try {
      const response = await api.get('/api/admin/cvs');
      setCvs(response.data);
    } catch (err) {
      console.error('CVler alınamadı', err);
    }
  };

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <h1 style={styles.headerTitle}>🛡️ Admin Panel</h1>
        <button style={styles.backBtn} onClick={onBack}>← Dashboard</button>
      </div>

      {/* Stats */}
      {stats && (
        <div style={styles.statsRow}>
          <div style={styles.statCard}>
            <h2 style={styles.statNumber}>{stats.totalUsers}</h2>
            <p style={styles.statLabel}>👤 Toplam Kullanıcı</p>
          </div>
          <div style={styles.statCard}>
            <h2 style={styles.statNumber}>{stats.totalCVs}</h2>
            <p style={styles.statLabel}>📄 Toplam CV</p>
          </div>
        </div>
      )}

      {/* Tabs */}
      <div style={styles.tabs}>
        <button
          style={activeTab === 'users' ? styles.activeTab : styles.tab}
          onClick={() => setActiveTab('users')}
        >
          👤 Kullanıcılar
        </button>
        <button
          style={activeTab === 'cvs' ? styles.activeTab : styles.tab}
          onClick={() => setActiveTab('cvs')}
        >
          📄 CV'ler
        </button>
      </div>

      {/* Kullanıcılar */}
      {activeTab === 'users' && (
        <div style={styles.card}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Ad Soyad</th>
                <th style={styles.th}>Email</th>
                <th style={styles.th}>Rol</th>
                <th style={styles.th}>Kayıt Tarihi</th>
              </tr>
            </thead>
            <tbody>
              {users.map(user => (
                <tr key={user.id}>
                  <td style={styles.td}>{user.fullName}</td>
                  <td style={styles.td}>{user.email}</td>
                  <td style={styles.td}>
                    <span style={user.role === 'ADMIN' ? styles.adminBadge : styles.userBadge}>
                      {user.role}
                    </span>
                  </td>
                  <td style={styles.td}>
                    {new Date(user.createdAt).toLocaleDateString('tr-TR')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* CV'ler */}
      {activeTab === 'cvs' && (
        <div style={styles.card}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Dosya Adı</th>
                <th style={styles.th}>Kullanıcı</th>
                <th style={styles.th}>Durum</th>
                <th style={styles.th}>Yükleme Tarihi</th>
              </tr>
            </thead>
            <tbody>
              {cvs.map(cv => (
                <tr key={cv.id}>
                  <td style={styles.td}>{cv.fileName}</td>
                  <td style={styles.td}>{cv.user.fullName}</td>
                  <td style={styles.td}>
                    <span style={styles.statusBadge}>{cv.status}</span>
                  </td>
                  <td style={styles.td}>
                    {new Date(cv.uploadedAt).toLocaleDateString('tr-TR')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: { minHeight: '100vh', background: '#f0f2f5' },
  header: {
    background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
    padding: '16px 32px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: { color: 'white', margin: 0, fontSize: '24px' },
  backBtn: {
    background: 'rgba(255,255,255,0.2)',
    color: 'white',
    border: '1px solid rgba(255,255,255,0.4)',
    padding: '8px 20px',
    borderRadius: '8px',
    cursor: 'pointer',
  },
  statsRow: {
    display: 'flex',
    gap: '24px',
    padding: '32px 32px 0',
  },
  statCard: {
    background: 'white',
    borderRadius: '16px',
    padding: '24px 40px',
    textAlign: 'center',
    boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
    flex: 1,
  },
  statNumber: { margin: '0 0 8px 0', fontSize: '48px', color: '#667eea' },
  statLabel: { margin: 0, color: '#666', fontSize: '16px' },
  tabs: { display: 'flex', gap: '12px', padding: '24px 32px 0' },
  tab: {
    padding: '10px 24px',
    background: 'white',
    border: '2px solid #e1e5e9',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '600',
    color: '#666',
  },
  activeTab: {
    padding: '10px 24px',
    background: '#667eea',
    border: '2px solid #667eea',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '600',
    color: 'white',
  },
  card: {
    margin: '16px 32px',
    background: 'white',
    borderRadius: '16px',
    padding: '24px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
    overflowX: 'auto',
  },
  table: { width: '100%', borderCollapse: 'collapse' },
  th: {
    textAlign: 'left',
    padding: '12px 16px',
    borderBottom: '2px solid #e1e5e9',
    color: '#666',
    fontSize: '14px',
  },
  td: {
    padding: '12px 16px',
    borderBottom: '1px solid #f0f2f5',
    color: '#333',
  },
  adminBadge: {
    background: '#fed7aa',
    color: '#c05621',
    padding: '4px 10px',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: '600',
  },
  userBadge: {
    background: '#bee3f8',
    color: '#2b6cb0',
    padding: '4px 10px',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: '600',
  },
  statusBadge: {
    background: '#c6f6d5',
    color: '#276749',
    padding: '4px 10px',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: '600',
  },
};

export default AdminPanel;