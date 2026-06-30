// src/pages/AdminBlogs.jsx
import { useState } from 'react';
import { Link } from 'react-router-dom'; // ✅ Added Link import

export default function AdminBlogs() {
  const [blogs, setBlogs] = useState([
    { id: 1, title: "Understanding Panchakarma: Cellular Detox", tag: "Panchakarma Science" },
    { id: 2, title: "Holistic Hair Care: Rejuvenating Roots", tag: "Cosmetic & Hair" }
  ]);

  const [newTitle, setNewTitle] = useState('');
  const [newTag, setNewTag] = useState('Panchakarma Science');

  const handleCreateBlog = (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const newPost = {
      id: Date.now(),
      title: newTitle,
      tag: newTag
    };

    setBlogs([newPost, ...blogs]);
    setNewTitle('');
    alert("New educational resource drafted successfully!");
  };

  return (
    <div style={{ padding: '3rem 2rem', maxWidth: '1200px', margin: '0 auto', fontFamily: 'sans-serif' }}>
      
      {/* Back button link map */}
      <Link to="/admin/dashboard" style={{ color: '#059669', textDecoration: 'none', fontWeight: '700', fontSize: '0.9rem', display: 'inline-block', marginBottom: '1rem' }}>
        ← Back to Main Dashboard
      </Link>

      <div style={{ marginBottom: '2.5rem' }}>
        <h1 style={{ color: '#065f46', margin: '0', fontWeight: '800' }}>Article Content Control</h1>
        <p style={{ color: '#6b7280', margin: '0.25rem 0 0 0' }}>Publish clinical insights directly onto the public feed.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', alignItems: 'start' }}>
        {/* Creation Form */}
        <div style={{ backgroundColor: 'white', border: '1px solid #e5e7eb', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.02)' }}>
          <h3 style={{ color: '#065f46', margin: '0 0 1.5rem 0', fontWeight: '700' }}>Draft New Health Insight</h3>
          <form onSubmit={handleCreateBlog} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              <label style={{ fontSize: '0.85rem', fontWeight: '700', color: '#374151' }}>Article Title</label>
              <input type="text" required value={newTitle} onChange={(e) => setNewTitle(e.target.value)} placeholder="e.g. Benefits of Ayurvedic Ahara" style={{ padding: '0.75rem', borderRadius: '6px', border: '1px solid #d1d5db', outlineColor: '#065f46' }} />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              <label style={{ fontSize: '0.85rem', fontWeight: '700', color: '#374151' }}>Category Tag</label>
              <select value={newTag} onChange={(e) => setNewTag(e.target.value)} style={{ padding: '0.75rem', borderRadius: '6px', border: '1px solid #d1d5db', backgroundColor: 'white' }}>
                <option>Panchakarma Science</option>
                <option>Cosmetic &amp; Hair</option>
                <option>Diet &amp; Nutrition</option>
              </select>
            </div>

            <button type="submit" style={{ backgroundColor: '#065f46', color: 'white', border: 'none', padding: '0.85rem', borderRadius: '6px', fontSize: '0.95rem', fontWeight: 'bold', cursor: 'pointer', marginTop: '0.5rem' }}>
              Publish Article
            </button>
          </form>
        </div>

        {/* Live Articles Managed Track */}
        <div>
          <h3 style={{ color: '#111827', margin: '0 0 1.25rem 0', fontWeight: '700' }}>Active Publications ({blogs.length})</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {blogs.map(blog => (
              <div key={blog.id} style={{ backgroundColor: 'white', border: '1px solid #e5e7eb', padding: '1.25rem', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h4 style={{ margin: '0 0 0.25rem 0', color: '#065f46', fontSize: '1.05rem', fontWeight: '700' }}>{blog.title}</h4>
                  <span style={{ fontSize: '0.75rem', backgroundColor: '#e6f4ea', color: '#137333', padding: '0.2rem 0.5rem', borderRadius: '4px', fontWeight: 'bold' }}>{blog.tag}</span>
                </div>
                <button onClick={() => alert('Delete hook ready for backend connection')} style={{ backgroundColor: 'transparent', color: '#dc2626', border: 'none', fontSize: '0.85rem', fontWeight: '700', cursor: 'pointer' }}>
                  🗑️ Delete
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}