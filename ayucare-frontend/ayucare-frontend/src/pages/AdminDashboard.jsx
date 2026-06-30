// src/pages/AdminDashboard.jsx
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function AdminDashboard() {
  const navigate = useNavigate();

  // Mock list of live patient bookings coming in from the public Contact form
  const [recentAppointments, setRecentAppointments] = useState([
    { id: 101, name: "Sangam Babhulkar", age: 24, date: "2026-06-18", category: "Ayurvedic Panchakarma Therapy", status: "Pending" },
    { id: 102, name: "Snehal Sukase", age: 28, date: "2026-06-19", category: "Advanced Hair Growth Program", status: "Pending" },
    { id: 103, name: "Rajesh Shrivastava", age: 45, date: "2026-06-22", category: "General Chronic Illness", status: "Confirmed" }
  ]);

  const handleLogout = () => {
    localStorage.removeItem('isAdminAuthenticated');
    alert("You have logged out securely from the Vasani Veda admin hub.");
    navigate('/');
  };

  const handleQuickApprove = (id) => {
    setRecentAppointments(prev => 
      prev.map(app => app.id === id ? { ...app, status: 'Confirmed' } : app)
    );
    alert(`Appointment #${id} has been confirmed successfully!`);
  };

  // Dynamically calculate pending appointments count
  const pendingCount = recentAppointments.filter(app => app.status === 'Pending').length;

  const analyticsSummary = [
    { title: "Pending Consultations", value: pendingCount.toString(), color: "#ca8a04", bg: "#fef9c3", link: "/admin/appointments" },
    { title: "Active Blog Articles", value: "3", color: "#0284c7", bg: "#e0f2fe", link: "/admin/blogs" },
    { title: "Flagship Products", value: "1", color: "#16a34a", bg: "#e6f4ea", link: "/product" }
  ];

  return (
    <div style={{ padding: '3rem 2rem', maxWidth: '1200px', margin: '0 auto', fontFamily: 'sans-serif' }}>
      
      {/* HEADER SECTION */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem', borderBottom: '2px solid #e5e7eb', paddingBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ color: '#065f46', margin: '0', fontWeight: '800', fontSize: '2.2rem' }}>Administration Dashboard</h1>
          <p style={{ color: '#6b7280', margin: '0.25rem 0 0 0' }}>Vasani Veda Clinical Control Hub</p>
        </div>
        <button 
          onClick={handleLogout}
          style={{ backgroundColor: '#dc2626', color: 'white', border: 'none', padding: '0.6rem 1.2rem', borderRadius: '6px', fontWeight: 'bold', fontSize: '0.9rem', cursor: 'pointer' }}
        >
          🔒 Secure Sign Out
        </button>
      </div>

      {/* ANALYTICS CARDS */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem', marginBottom: '3rem' }}>
        {analyticsSummary.map((card, i) => (
          <div key={i} style={{ backgroundColor: 'white', border: '1px solid #e5e7eb', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.02)' }}>
            <span style={{ fontSize: '0.85rem', color: '#6b7280', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{card.title}</span>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: '0.5rem' }}>
              <span style={{ fontSize: '2.5rem', fontWeight: '900', color: '#111827' }}>{card.value}</span>
              <Link to={card.link} style={{ color: card.color, backgroundColor: card.bg, padding: '0.3rem 0.75rem', borderRadius: '6px', fontSize: '0.85rem', fontWeight: '700', textDecoration: 'none' }}>
                Open View →
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* RECENT APPOINTMENTS INTERACTIVE TABLE */}
      <div style={{ backgroundColor: 'white', borderRadius: '12px', border: '1px solid #e5e7eb', padding: '2rem', marginBottom: '3rem', boxShadow: '0 4px 6px rgba(0,0,0,0.01)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h2 style={{ color: '#065f46', margin: '0', fontSize: '1.35rem', fontWeight: '800' }}>⚠️ Urgent Actions Required</h2>
          <Link to="/admin/appointments" style={{ color: '#059669', fontSize: '0.9rem', fontWeight: '700', textDecoration: 'none' }}>View All Bookings ({recentAppointments.length})</Link>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #f3f4f6', color: '#4b5563', fontSize: '0.85rem', textTransform: 'uppercase', fontWeight: '700' }}>
                <th style={{ padding: '0.75rem 0' }}>Patient</th>
                <th style={{ padding: '0.75rem 0' }}>Preferred Date</th>
                <th style={{ padding: '0.75rem 0' }}>Treatment Category</th>
                <th style={{ padding: '0.75rem 0' }}>Status</th>
                <th style={{ padding: '0.75rem 0', textAlign: 'right' }}>Quick Actions</th>
              </tr>
            </thead>
            <tbody>
              {recentAppointments.map((app) => (
                <tr key={app.id} style={{ borderBottom: '1px solid #f3f4f6', fontSize: '0.95rem', color: '#374151' }}>
                  <td style={{ padding: '1.25rem 0', fontWeight: '600', color: '#111827' }}>{app.name} <span style={{ fontSize: '0.8rem', color: '#6b7280', fontWeight: 'normal' }}>({app.age} yrs)</span></td>
                  <td style={{ padding: '1.25rem 0' }}>{app.date}</td>
                  <td style={{ padding: '1.25rem 0' }}><span style={{ backgroundColor: '#f3f4f6', padding: '0.25rem 0.5rem', borderRadius: '4px', fontSize: '0.85rem' }}>{app.category}</span></td>
                  <td style={{ padding: '1.25rem 0' }}>
                    <span style={{ 
                      color: app.status === 'Confirmed' ? '#16a34a' : '#ca8a04',
                      backgroundColor: app.status === 'Confirmed' ? '#f0fdf4' : '#fef9c3',
                      padding: '0.25rem 0.6rem', borderRadius: '9999px', fontSize: '0.8rem', fontWeight: '700'
                    }}>
                      {app.status}
                    </span>
                  </td>
                  <td style={{ padding: '1.25rem 0', textAlign: 'right' }}>
                    {app.status === 'Pending' ? (
                      <button 
                        onClick={() => handleQuickApprove(app.id)}
                        style={{ backgroundColor: '#059669', color: 'white', border: 'none', padding: '0.4rem 0.8rem', borderRadius: '4px', fontSize: '0.85rem', fontWeight: 'bold', cursor: 'pointer' }}
                      >
                        ✓ Approve Slot
                      </button>
                    ) : (
                      <span style={{ color: '#6b7280', fontSize: '0.85rem', fontStyle: 'italic' }}>No actions needed</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* QUICK SHORTCUTS ACTIONS PANEL */}
      <div style={{ backgroundColor: '#f0fdf4', border: '1px solid #c2f0d5', padding: '2.5rem', borderRadius: '16px' }}>
        <h3 style={{ color: '#065f46', margin: '0 0 0.5rem 0', fontSize: '1.3rem', fontWeight: '700' }}>Administrative Shortcuts</h3>
        <p style={{ color: '#374151', margin: '0 0 1.5rem 0', fontSize: '0.95rem' }}>Jump directly to control systems to modify dynamic website contents.</p>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <Link to="/admin/appointments" style={{ backgroundColor: '#065f46', color: 'white', padding: '0.75rem 1.5rem', borderRadius: '6px', textDecoration: 'none', fontWeight: 'bold', fontSize: '0.95rem' }}>
            📋 Process Appointments
          </Link>
          <Link to="/admin/blogs" style={{ backgroundColor: 'white', color: '#065f46', border: '1px solid #065f46', padding: '0.75rem 1.5rem', borderRadius: '6px', textDecoration: 'none', fontWeight: 'bold', fontSize: '0.95rem' }}>
            ✍️ Write a Blog Post
          </Link>
          
          {/* ✅ THE NEW CONTENT MANAGER SHORTCUT BUTTON IS LINKED RIGHT HERE */}
          <Link to="/admin/settings" style={{ backgroundColor: '#b45309', color: 'white', padding: '0.75rem 1.5rem', borderRadius: '6px', textDecoration: 'none', fontWeight: 'bold', fontSize: '0.95rem', boxShadow: '0 4px 6px rgba(180,83,9,0.15)' }}>
            ⚙️ Global Content Manager
          </Link>
        </div>
      </div>

    </div>
  );
}