// src/pages/AdminSettings.jsx
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
// ✅ Double check this path matches your folder tree exactly
import { getWebsiteContent, updateWebsiteContent } from '../services/websiteContent';

export default function AdminSettings() {
  const [siteData, setSiteData] = useState(null);

  useEffect(() => {
    try {
      const data = getWebsiteContent();
      setSiteData(data);
    } catch (err) {
      console.error("Error reading website configuration map data:", err);
    }
  }, []);

  const handleSave = (e) => {
    e.preventDefault();
    if (!siteData) return;
    updateWebsiteContent(siteData);
    alert("🎉 ENTIRE WEBSITE UPDATED SUCCESSFULLY! All sections are now running on live modifications.");
  };

  if (!siteData) {
    return (
      <div style={{ padding: '3rem', textAlign: 'center', fontFamily: 'sans-serif' }}>
        <p style={{ color: '#4b5563' }}>Loading system configuration parameters...</p>
      </div>
    );
  }

  return (
    <div style={{ padding: '3rem 2rem', maxWidth: '800px', margin: '0 auto', fontFamily: 'sans-serif', color: '#1f2937' }}>
      
      <Link to="/admin/dashboard" style={{ color: '#059669', textDecoration: 'none', fontWeight: '700', fontSize: '0.9rem', display: 'inline-block', marginBottom: '1rem' }}>
        ← Back to Dashboard
      </Link>

      <h1 style={{ color: '#065f46', margin: '0 0 2rem 0', fontWeight: '800', fontSize: '2rem' }}>🎛️ Global Website Content Manager</h1>

      <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        
        {/* SECTION 1: GLOBAL BRANDING */}
        <div style={{ backgroundColor: 'white', border: '1px solid #e5e7eb', padding: '1.5rem', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.01)' }}>
          <h3 style={{ color: '#065f46', marginTop: '0', marginBottom: '1.25rem', fontWeight: '700' }}>1. Global Branding Configuration</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <label style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              <span style={{ fontSize: '0.85rem', fontWeight: 'bold', color: '#4b5563' }}>Clinic Title Name</span>
              <input type="text" required style={{ padding: '0.6rem', borderRadius: '6px', border: '1px solid #d1d5db', fontSize: '0.95rem' }} value={siteData.clinicName || ''} onChange={e => setSiteData({...siteData, clinicName: e.target.value})} />
            </label>
            <label style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              <span style={{ fontSize: '0.85rem', fontWeight: 'bold', color: '#4b5563' }}>Tagline Slogan</span>
              <input type="text" required style={{ padding: '0.6rem', borderRadius: '6px', border: '1px solid #d1d5db', fontSize: '0.95rem' }} value={siteData.tagline || ''} onChange={e => setSiteData({...siteData, tagline: e.target.value})} />
            </label>
          </div>
        </div>

        {/* SECTION 2: CONTACT INFORMATION */}
        <div style={{ backgroundColor: 'white', border: '1px solid #e5e7eb', padding: '1.5rem', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.01)' }}>
          <h3 style={{ color: '#065f46', marginTop: '0', marginBottom: '1.25rem', fontWeight: '700' }}>2. Live Contact Channels</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <label style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              <span style={{ fontSize: '0.85rem', fontWeight: 'bold', color: '#4b5563' }}>Phone Hotline</span>
              <input type="text" required style={{ padding: '0.6rem', borderRadius: '6px', border: '1px solid #d1d5db', fontSize: '0.95rem' }} value={siteData.contact?.phone || ''} onChange={e => setSiteData({...siteData, contact: { ...siteData.contact, phone: e.target.value }})} />
            </label>
            <label style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              <span style={{ fontSize: '0.85rem', fontWeight: 'bold', color: '#4b5563' }}>Email Endpoint</span>
              <input type="email" required style={{ padding: '0.6rem', borderRadius: '6px', border: '1px solid #d1d5db', fontSize: '0.95rem' }} value={siteData.contact?.email || ''} onChange={e => setSiteData({...siteData, contact: { ...siteData.contact, email: e.target.value }})} />
            </label>
            <label style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              <span style={{ fontSize: '0.85rem', fontWeight: 'bold', color: '#4b5563' }}>Physical Clinic Address</span>
              <textarea rows="2" required style={{ padding: '0.6rem', borderRadius: '6px', border: '1px solid #d1d5db', fontSize: '0.95rem', resize: 'vertical', fontFamily: 'sans-serif' }} value={siteData.contact?.address || ''} onChange={e => setSiteData({...siteData, contact: { ...siteData.contact, address: e.target.value }})} />
            </label>
          </div>
        </div>

        <button type="submit" style={{ backgroundColor: '#065f46', color: 'white', padding: '1rem', border: 'none', borderRadius: '6px', fontSize: '1rem', fontWeight: 'bold', cursor: 'pointer', boxShadow: '0 4px 6px rgba(6,95,70,0.15)', marginTop: '0.5rem' }}>
          Push Real-time Changes to Entire Site
        </button>

      </form>
    </div>
  );
}