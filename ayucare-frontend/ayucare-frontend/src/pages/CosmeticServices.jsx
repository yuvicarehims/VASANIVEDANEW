// src/pages/CosmeticServices.jsx

export default function CosmeticServices() {
  const treatments = [
    {
      title: "Ayurvedic Mukha Lepam (Facial Therapy)",
      desc: "A pure organic skin treatment involving customized herbal pastes, gentle steam, and natural oils to cleanse outer skin layers deeply.",
      benefits: "Improves microcirculation, reduces hyperpigmentation, treats acne scars, and brings out a natural cellular glow.",
      icon: "✨"
    },
    {
      title: "Keshya Shirodhara & Hair Nourishment",
      desc: "The continuous pouring of warm, medicated hair oils over the scalp combined with systematic root-stimulation massage techniques.",
      benefits: "Combats chronic hair loss, neutralizes premature graying, relieves dry scalp irritation, and reduces mental stress.",
      icon: "💆‍♀️"
    },
    {
      title: "Herbal Glow Pack (Twak Prasadana)",
      desc: "A deeply nourishing epidermal masking regimen packed with antioxidant herbs like sandalwood, turmeric, and customized botanical extracts.",
      benefits: "Detoxifies skin pores, enhances natural complexion tone, and shields against environmental pollutants.",
      icon: "🌸"
    }
  ];

  return (
    <div style={{ padding: '4rem 2rem', maxWidth: '1200px', margin: '0 auto', fontFamily: 'sans-serif', color: '#1f2937' }}>
      
      {/* Page Header */}
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <span style={{ color: '#059669', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.05em', fontSize: '0.9rem' }}>
          Natural Aesthetics
        </span>
        <h1 style={{ color: '#065f46', fontSize: '2.5rem', margin: '0.5rem 0 0.75rem 0', fontWeight: '800' }}>
          Cosmetic &amp; Hair Care Programs
        </h1>
        <p style={{ color: '#6b7280', fontSize: '1.1rem', maxWidth: '700px', margin: '0 auto', lineHeight: '1.6' }}>
          Discover the perfect blend of natural herb-infused beauty regimens and non-invasive cosmetic care designed to restore natural outer health.
        </p>
      </div>

      {/* Grid Layout */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '2.5rem' }}>
        {treatments.map((tret, index) => (
          <div 
            key={index} 
            style={{ 
              backgroundColor: 'white', 
              borderRadius: '12px', 
              border: '1px solid #e5e7eb', 
              boxShadow: '0 4px 6px -1px rgba(0,0,0,0.03)',
              padding: '2.5rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}
          >
            <div>
              <div style={{ fontSize: '2.5rem', marginBottom: '1.25rem' }}>{tret.icon}</div>
              <h3 style={{ color: '#065f46', fontSize: '1.35rem', fontWeight: '700', margin: '0 0 0.75rem 0' }}>{tret.title}</h3>
              <p style={{ color: '#4b5563', fontSize: '0.95rem', lineHeight: '1.6', margin: '0 0 1rem 0' }}>{srv => tret.desc}</p>
            </div>
            
            <div style={{ backgroundColor: '#fff7ed', padding: '1rem', borderRadius: '8px', borderLeft: '4px solid #ea580c', marginTop: '1rem' }}>
              <strong style={{ display: 'block', fontSize: '0.8rem', color: '#c2410c', textTransform: 'uppercase', marginBottom: '0.15rem' }}>Aesthetic Impact:</strong>
              <p style={{ margin: '0', color: '#7c2d12', fontSize: '0.85rem', fontWeight: '500', lineHeight: '1.4' }}>{tret.benefits}</p>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}