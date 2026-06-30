// src/pages/AdminAppointments.jsx
import { useState } from 'react';
import { Link } from 'react-router-dom'; // ✅ Added Link import

export default function AdminAppointments() {
  const [appointments, setAppointments] = useState([
    { id: 101, name: "Sangam Babhulkar", age: 24, date: "2026-06-18", category: "Ayurvedic Panchakarma Therapy", status: "Pending" },
    { id: 102, name: "Rajesh Shrivastava", age: 45, date: "2026-06-19", category: "General Chronic Illness", status: "Confirmed" }
  ]);

  const updateStatus = (id, newStatus) => {
    setAppointments(prev => prev.map(app => app.id === id ? { ...app, status: newStatus } : app));
  };

  return (
    <div style={{ padding: '3rem 2rem', maxWidth: '1200px', margin: '0 auto', fontFamily: 'sans-serif' }}>
      
      {/* Back button link map */}
      <Link to="/admin/dashboard" style={{ color: '#059669', textDecoration: 'none', fontWeight: '700', fontSize: '0.9rem', display: 'inline-block', marginBottom: '1rem' }}>
        ← Back to Main Dashboard
      </Link>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ color: '#065f46', margin: '0', fontWeight: '800' }}>Patient Bookings</h1>
          <p style={{ color: '#6b7280', margin: '0.25rem 0 0 0' }}>Manage live patient registrations and consultation allocations.</p>
        </div>
        <div style={{ backgroundColor: '#e6f4ea', color: '#137333', padding: '0.5rem 1rem', borderRadius: '8px', fontWeight: 'bold', fontSize: '0.9rem' }}>
          🟢 System Active
        </div>
      </div>

      <div style={{ backgroundColor: 'white', borderRadius: '12px', border: '1px solid #e5e7eb', overflow: 'hidden', boxShadow: '0 4px 6px rgba(0,0,0,0.02)' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ backgroundColor: '#f9fafb', borderBottom: '1px solid #e5e7eb', color: '#374151', fontWeight: '700' }}>
              <th style={{ padding: '1rem' }}>ID</th>
              <th style={{ padding: '1rem' }}>Patient Name</th>
              <th style={{ padding: '1rem' }}>Age</th>
              <th style={{ padding: '1rem' }}>Preferred Date</th>
              <th style={{ padding: '1rem' }}>Category</th>
              <th style={{ padding: '1rem' }}>Status</th>
              <th style={{ padding: '1rem', textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map((app) => (
              <tr key={app.id} style={{ borderBottom: '1px solid #f3f4f6', color: '#4b5563', fontSize: '0.95rem' }}>
                <td style={{ padding: '1rem', fontWeight: 'bold' }}>#{app.id}</td>
                <td style={{ padding: '1rem', color: '#111827', fontWeight: '600' }}>{app.name}</td>
                <td style={{ padding: '1rem' }}>{app.age} yrs</td>
                <td style={{ padding: '1rem' }}>{app.date}</td>
                <td style={{ padding: '1rem' }}><span style={{ backgroundColor: '#f3f4f6', padding: '0.25rem 0.5rem', borderRadius: '4px' }}>{app.category}</span></td>
                <td style={{ padding: '1rem' }}>
                  <span style={{ 
                    color: app.status === 'Confirmed' ? '#16a34a' : '#ca8a04',
                    backgroundColor: app.status === 'Confirmed' ? '#f0fdf4' : '#fef9c3',
                    padding: '0.25rem 0.6rem', borderRadius: '9999px', fontSize: '0.85rem', fontWeight: '700'
                  }}>
                    {app.status}
                  </span>
                </td>
                <td style={{ padding: '1rem', textAlign: 'right' }}>
                  {app.status === 'Pending' && (
                    <button 
                      onClick={() => updateStatus(app.id, 'Confirmed')}
                      style={{ backgroundColor: '#059669', color: 'white', border: 'none', padding: '0.4rem 0.8rem', borderRadius: '4px', fontWeight: '600', cursor: 'pointer', marginRight: '0.5rem' }}
                    >
                      Confirm Slot
                    </button>
                  )}
                  <button onClick={() => alert(`Opening medical dossier for: ${app.name}`)} style={{ backgroundColor: 'white', color: '#374151', border: '1px solid #d1d5db', padding: '0.4rem 0.8rem', borderRadius: '4px', fontWeight: '600', cursor: 'pointer' }}>
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}