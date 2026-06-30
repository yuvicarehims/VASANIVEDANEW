// src/pages/Login.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    
    // Hardcoded credentials for local frontend testing
    // This will connect to your Spring Boot Spring Security backend later!
    if (username === 'admin' && password === 'admin123') {
      localStorage.setItem('isAdminAuthenticated', 'true');
      setError('');
      navigate('/admin/dashboard');
    } else {
      setError('Invalid admin credentials. Please try again.');
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '70vh', fontFamily: 'sans-serif', padding: '2rem' }}>
      <div style={{ backgroundColor: 'white', border: '1px solid #e5e7eb', padding: '3rem 2.5rem', borderRadius: '16px', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.05)', maxWidth: '420px', width: '100%' }}>
        
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h2 style={{ color: '#065f46', margin: '0', fontSize: '1.75rem', fontWeight: '800' }}>Staff Portal</h2>
          <p style={{ color: '#6b7280', margin: '0.25rem 0 0 0', fontSize: '0.9rem' }}>Secure administrative access gateway</p>
        </div>

        {error && (
          <div style={{ backgroundColor: '#fef2f2', color: '#b91c1c', padding: '0.75rem', borderRadius: '6px', fontSize: '0.85rem', fontWeight: '600', marginBottom: '1.5rem', border: '1px solid #fee2e2' }}>
            ⚠️ {error}
          </div>
        )}

        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            <label style={{ fontSize: '0.85rem', fontWeight: '700', color: '#374151' }}>Username</label>
            <input 
              type="text" 
              required 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter username" 
              style={{ padding: '0.75rem', borderRadius: '6px', border: '1px solid #d1d5db', outlineColor: '#065f46', fontSize: '0.95rem' }} 
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            <label style={{ fontSize: '0.85rem', fontWeight: '700', color: '#374151' }}>Password</label>
            <input 
              type="password" 
              required 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password" 
              style={{ padding: '0.75rem', borderRadius: '6px', border: '1px solid #d1d5db', outlineColor: '#065f46', fontSize: '0.95rem' }} 
            />
          </div>

          <button type="submit" style={{ backgroundColor: '#065f46', color: 'white', border: 'none', padding: '0.85rem', borderRadius: '6px', fontSize: '1rem', fontWeight: 'bold', cursor: 'pointer', boxShadow: '0 4px 6px rgba(6,95,70,0.15)', marginTop: '0.5rem' }}>
            Verify Identity
          </button>
        </form>

      </div>
    </div>
  );
}