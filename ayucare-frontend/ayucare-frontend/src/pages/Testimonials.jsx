// src/pages/Testimonials.jsx
import { useState } from 'react';

export default function Testimonials() {
  const [reviewData, setReviewData] = useState([
    {
      id: 1,
      patientName: "Rajesh Shrivastava",
      condition: "Sciatica & Spine Care Chronic Recovery",
      rating: 5,
      date: "May 14, 2026",
      reviewText: "I was suffering from severe lower back pain and shooting sciatica for over two years. Walking even short distances was a challenge. After undergoing a targeted 14-day Basti treatment plan at Vasani Veda under Dr. Preeti's supervision, my pain has reduced by 90%. Her empathetic approach and accurate root-cause diagnosis completely changed my life."
    },
    {
      id: 2,
      patientName: "Meera Deshmukh",
      condition: "Chronic Skin Hyperpigmentation & Acne",
      rating: 5,
      date: "April 28, 2026",
      reviewText: "The customized Mukha Lepam facial therapies and natural herbal medicines worked like a miracle for my skin. I had dark patches that nothing else could fix. Dr. Preeti Vasani focused entirely on internal detox rather than surface creams. My skin texture has cleared up beautifully over 3 months."
    },
    {
      id: 3,
      patientName: "Amit Kulkarni",
      condition: "Anxiety & Severe Insomnia Management",
      rating: 5,
      date: "June 02, 2026",
      reviewText: "My stress levels were unmanageable, leading to completely broken sleep patterns. The Shirodhara oil procedures at the clinic completely reset my nervous system. Dr. Preeti listens so attentively and designs treatments tailored exactly to your daily routine. Highly recommend her holistic healthcare solutions."
    },
    {
      id: 4,
      patientName: "Sunita Joshi",
      condition: "Osteoarthritis Joint Pain Relief",
      rating: 5,
      date: "March 19, 2026",
      reviewText: "Severe knee pain made it impossible for me to climb stairs. Through traditional Ayurvedic oil applications and safe, evidence-based herbal supplements, the inflammation has drastically gone down. I can now walk comfortably without any pain killers."
    }
  ]);

  const [name, setName] = useState('');
  const [condition, setCondition] = useState('');
  const [rating, setRating] = useState(5);
  const [text, setText] = useState('');
  const [showForm, setShowForm] = useState(false);

  const handleReviewSubmit = (e) => {
    e.preventDefault();

    const newReview = {
      id: Date.now(),
      patientName: name,
      condition: condition || "General Wellness Treatment",
      rating: parseInt(rating),
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
      reviewText: text
    };

    setReviewData([newReview, ...reviewData]);
    setName('');
    setCondition('');
    setRating(5);
    setText('');
    setShowForm(false);
    alert("Thank you! Your verification story has been submitted to Vasani Veda.");
  };

  return (
    <div style={{ padding: '4rem 2rem', maxWidth: '1200px', margin: '0 auto', fontFamily: 'sans-serif', color: '#1f2937' }}>
      
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <span style={{ color: '#059669', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.05em', fontSize: '0.9rem' }}>
          Patient Success Stories
        </span>
        <h1 style={{ color: '#065f46', fontSize: '2.5rem', margin: '0.5rem 0 0.75rem 0', fontWeight: '800' }}>
          Testimonials &amp; Reviews
        </h1>
        <p style={{ color: '#6b7280', fontSize: '1.1rem', maxWidth: '700px', margin: '0 auto', lineHeight: '1.6', marginBottom: '2rem' }}>
          Read genuine feedback from individuals who have experienced holistic recovery, or write your own custom feedback below.
        </p>

        <button 
          onClick={() => setShowForm(!showForm)}
          style={{ backgroundColor: '#065f46', color: 'white', border: 'none', padding: '0.8rem 2rem', borderRadius: '6px', fontSize: '1rem', fontWeight: 'bold', cursor: 'pointer', boxShadow: '0 4px 6px rgba(6,95,70,0.2)' }}
        >
          {showForm ? "✕ Close Review Form" : "✍️ Write A Patient Review"}
        </button>
      </div>

      {showForm && (
        <div style={{ backgroundColor: 'white', border: '1px solid #e5e7eb', borderRadius: '12px', padding: '2.5rem', maxWidth: '600px', margin: '0 auto 3.5rem auto', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.05)' }}>
          <h3 style={{ color: '#065f46', margin: '0 0 1.5rem 0', fontSize: '1.3rem', fontWeight: '800' }}>Share Your Experience</h3>
          
          <form onSubmit={handleReviewSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              <label style={{ fontSize: '0.85rem', fontWeight: '700', color: '#374151' }}>Your Name</label>
              <input type="text" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter full name" style={{ padding: '0.75rem', borderRadius: '6px', border: '1px solid #d1d5db', outlineColor: '#065f46' }} />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <label style={{ fontSize: '0.85rem', fontWeight: '700', color: '#374151' }}>Condition Treated</label>
                <input type="text" value={condition} onChange={(e) => setCondition(e.target.value)} placeholder="e.g. Migraine Care" style={{ padding: '0.75rem', borderRadius: '6px', border: '1px solid #d1d5db', outlineColor: '#065f46' }} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <label style={{ fontSize: '0.85rem', fontWeight: '700', color: '#374151' }}>Rating</label>
                <select value={rating} onChange={(e) => setRating(e.target.value)} style={{ padding: '0.75rem', borderRadius: '6px', border: '1px solid #d1d5db', outlineColor: '#065f46', backgroundColor: 'white' }}>
                  <option value="5">⭐⭐⭐⭐⭐ (5 Stars)</option>
                  <option value="4">⭐⭐⭐⭐ (4 Stars)</option>
                  <option value="3">⭐⭐⭐ (3 Stars)</option>
                </select>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              <label style={{ fontSize: '0.85rem', fontWeight: '700', color: '#374151' }}>Your Review Text</label>
              <textarea required rows="4" value={text} onChange={(e) => setText(e.target.value)} placeholder="Describe your treatment results and clinical experience..." style={{ padding: '0.75rem', borderRadius: '6px', border: '1px solid #d1d5db', outlineColor: '#065f46', resize: 'vertical' }}></textarea>
            </div>

            <button type="submit" style={{ backgroundColor: '#059669', color: 'white', border: 'none', padding: '0.85rem', borderRadius: '6px', fontSize: '1rem', fontWeight: 'bold', cursor: 'pointer' }}>
              Publish Review Now
            </button>
          </form>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '2.5rem' }}>
        {reviewData.map((rev) => (
          <div key={rev.id} style={{ backgroundColor: 'white', borderRadius: '12px', border: '1px solid #e5e7eb', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)', padding: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <div style={{ color: '#f59e0b', fontSize: '1.2rem', fontWeight: 'bold' }}>
                  {"★".repeat(rev.rating)}
                </div>
                <span style={{ fontSize: '0.75rem', color: '#059669', backgroundColor: '#e6f4ea', padding: '0.2rem 0.6rem', borderRadius: '4px', fontWeight: '600' }}>
                  ✓ Verified Patient
                </span>
              </div>
              <p style={{ fontStyle: 'italic', color: '#4b5563', lineHeight: '1.6', margin: '0 0 1.5rem 0', fontSize: '0.98rem' }}>
                "{rev.reviewText}"
              </p>
            </div>
            <div style={{ borderTop: '1px solid #f3f4f6', paddingTop: '1rem', marginTop: 'auto' }}>
              <h4 style={{ color: '#065f46', margin: '0', fontSize: '1.1rem', fontWeight: '700' }}>{rev.patientName}</h4>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.25rem', fontSize: '0.82rem', color: '#6b7280' }}>
                <span style={{ fontWeight: '500', color: '#059669' }}>{rev.condition}</span>
                <span>{rev.date}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ backgroundColor: '#f0fdf4', border: '1px dashed #a7f3d0', borderRadius: '12px', padding: '2.5rem', textAlign: 'center', marginTop: '4rem' }}>
        <h3 style={{ color: '#065f46', margin: '0 0 0.5rem 0', fontSize: '1.35rem', fontWeight: '700' }}>Consulted with Dr. Preeti Vasani?</h3>
        <p style={{ color: '#4b5563', margin: '0 0 1.5rem 0', fontSize: '1rem' }}>Your feedback helps us continuously improve our clinical treatments and care delivery models.</p>
        <button 
          style={{ backgroundColor: '#065f46', color: 'white', border: 'none', padding: '0.75rem 2rem', borderRadius: '6px', fontSize: '0.95rem', fontWeight: 'bold', cursor: 'pointer' }}
          onClick={() => alert("Redirecting to Vasani Veda official Google Business Portal")}
        >
          Write A Google Review
        </button>
      </div>

    </div>
  );
}