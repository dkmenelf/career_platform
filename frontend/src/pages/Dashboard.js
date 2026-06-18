import React, { useState, useEffect } from 'react';
import axios from 'axios';
import AdminPanel from './AdminPanel';

function Dashboard({ token, onLogout }) {
  const [cvs, setCvs] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState('');
  const [selectedCV, setSelectedCV] = useState(null);
  const [showAdmin, setShowAdmin] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  const api = axios.create({
    baseURL: process.env.REACT_APP_API_URL,
    headers: { Authorization: `Bearer ${token}` }
  });

  useEffect(() => {
    fetchCVs();
    fetchCurrentUser();
  }, []);

  const fetchCVs = async () => {
    try {
      const response = await api.get('/api/cv/my-cvs');
      setCvs(response.data);
    } catch (err) {
      console.error('CV listesi alınamadı', err);
    }
  };

  const fetchCurrentUser = async () => {
    try {
      const response = await api.get('/api/user/me');
      setCurrentUser(response.data);
    } catch (err) {
      console.error('Kullanıcı bilgisi alınamadı', err);
    }
  };

  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    const formData = new FormData();
    formData.append('file', file);
    try {
      await api.post('/api/cv/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      await fetchCVs();
    } catch (err) {
      alert('CV yüklenemedi');
    } finally {
      setUploading(false);
    }
  };

  const handleAnalyze = async (cvId) => {
    setAnalyzing(true);
    setSelectedCV(cvId);
    setAnalysis('');
    try {
      const response = await api.post(`/api/cv/${cvId}/analyze`);
      setAnalysis(response.data);
    } catch (err) {
      alert('Analiz yapılamadı');
    } finally {
      setAnalyzing(false);
    }
  };

  if (showAdmin) {
    return <AdminPanel token={token} onBack={() => setShowAdmin(false)} />;
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.headerTitle}>🎯 Kariyer Platformu</h1>
        <div>
          {currentUser?.role === 'ADMIN' && (
            <button style={styles.adminBtn} onClick={() => setShowAdmin(true)}>
              🛡️ Admin
            </button>
          )}
          <button style={styles.logoutBtn} onClick={onLogout}>Çıkış</button>
        </div>
      </div>

      <div style={styles.content}>
        <div style={styles.card}>
          <h2 style={styles.cardTitle}>📄 CV Yükle</h2>
          <p style={styles.cardDesc}>PDF formatında CV'nizi yükleyin, AI analiz etsin</p>
          <label style={styles.uploadBtn}>
            {uploading ? 'Yükleniyor...' : '+ CV Yükle (PDF)'}
            <input
              type="file"
              accept=".pdf"
              onChange={handleUpload}
              style={{ display: 'none' }}
              disabled={uploading}
            />
          </label>
        </div>

        <div style={styles.card}>
          <h2 style={styles.cardTitle}>📋 CV'lerim ({cvs.length})</h2>
          {cvs.length === 0 ? (
            <p style={styles.empty}>Henüz CV yüklenmedi</p>
          ) : (
            cvs.map(cv => (
              <div key={cv.id} style={styles.cvItem}>
                <div>
                  <p style={styles.cvName}>{cv.fileName}</p>
                  <p style={styles.cvDate}>
                    {new Date(cv.uploadedAt).toLocaleDateString('tr-TR')}
                  </p>
                </div>
                <button
                  style={styles.analyzeBtn}
                  onClick={() => handleAnalyze(cv.id)}
                  disabled={analyzing && selectedCV === cv.id}
                >
                  {analyzing && selectedCV === cv.id ? '⏳ Analiz ediliyor...' : '🤖 AI Analiz'}
                </button>
              </div>
            ))
          )}
        </div>

        {analysis && (
          <div style={styles.card}>
            <h2 style={styles.cardTitle}>🤖 AI Analiz Sonucu</h2>
            <pre style={styles.analysisText}>{analysis}</pre>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: { minHeight: '100vh', background: '#f0f2f5' },
  header: {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    padding: '16px 32px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: { color: 'white', margin: 0, fontSize: '24px' },
  adminBtn: {
    background: 'rgba(255,255,255,0.2)',
    color: 'white',
    border: '1px solid rgba(255,255,255,0.4)',
    padding: '8px 20px',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '14px',
    marginRight: '12px',
  },
  logoutBtn: {
    background: 'rgba(255,255,255,0.2)',
    color: 'white',
    border: '1px solid rgba(255,255,255,0.4)',
    padding: '8px 20px',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '14px',
  },
  content: { maxWidth: '800px', margin: '32px auto', padding: '0 16px' },
  card: {
    background: 'white',
    borderRadius: '16px',
    padding: '24px',
    marginBottom: '24px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
  },
  cardTitle: { margin: '0 0 8px 0', color: '#1a1a2e', fontSize: '20px' },
  cardDesc: { color: '#666', margin: '0 0 20px 0' },
  uploadBtn: {
    display: 'inline-block',
    padding: '12px 24px',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: '600',
  },
  empty: { color: '#999', textAlign: 'center', padding: '20px 0' },
  cvItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '16px',
    background: '#f8f9fa',
    borderRadius: '8px',
    marginBottom: '12px',
  },
  cvName: { margin: '0 0 4px 0', fontWeight: '600', color: '#333' },
  cvDate: { margin: 0, color: '#999', fontSize: '14px' },
  analyzeBtn: {
    padding: '8px 16px',
    background: '#667eea',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: '600',
  },
  analysisText: {
    whiteSpace: 'pre-wrap',
    fontFamily: 'inherit',
    color: '#333',
    lineHeight: '1.8',
    margin: 0,
  },
};

export default Dashboard;