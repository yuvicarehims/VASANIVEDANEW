// src/pages/Treatments.jsx

export default function Treatments() {
  // 1. Array containing treatment data (mocking a database response)
  const treatmentData = [
    {
      id: 1,
      title: "Panchakarma Therapy",
      tag: "Detoxification",
      description: "A comprehensive five-step purification treatment designed to deeply cleanse bodily tissues, balance doshas, and eliminate deeply embedded toxins.",
      duration: "60-90 Mins",
      benefits: "Deep detox, balances metabolic fire, boosts immunity."
    },
    {
      id: 2,
      title: "Shirodhara",
      tag: "Stress Relief",
      description: "A continuous, therapeutic stream of warm medicated herbal oil gently poured onto the forehead (third eye chakra) to calm the nervous system.",
      duration: "45 Mins",
      benefits: "Relieves insomnia, mental fatigue, stress, and anxiety."
    },
    {
      id: 3,
      title: "Abhyanga Massage",
      tag: "Rejuvenation",
      description: "A deeply relaxing full-body massage performed by rhythmic strokes using specific Ayurvedic herbal oils selected to match your body constitution.",
      duration: "60 Mins",
      benefits: "Improves blood circulation, tones muscles, slows aging."
    },
    {
      id: 4,
      title: "Greeva & Kati Basti",
      tag: "Spine Care",
      description: "A localized treatment where a reservoir of warm, medicated oil is retained over the neck (Greeva) or lower back (Kati) using a ring of dough.",
      duration: "45 Mins",
      benefits: "Reduces chronic back pain, stiffness, and sciatica symptoms."
    },
    {
      id: 5,
      title: "Janu Basti",
      tag: "Joint Care",
      description: "Specialized knee therapy where warm herbal oils are pooled over the knee joints to improve lubrication, strengthen structures, and relieve pain.",
      duration: "40 Mins",
      benefits: "Eases osteoarthritis pain, increases knee flexibility."
    },
    {
      id: 6,
      title: "Ayurvedic Diet Consultation",
      tag: "Wellness Plan",
      description: "A detailed physical analysis to determine your Prakriti (body constitution) followed by a tailored nutritional, herbal, and lifestyle plan.",
      duration: "30 Mins",
      benefits: "Long-term metabolic balance, optimal digestion health."
    }
  ];

  return (
    <div style={{ padding: '3rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
      
      {/* Page Header */}
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 style={{ color: '#065f46', fontSize: '2.5rem', marginBottom: '0.5rem' }}>
          Our Ayurvedic Treatments &amp; Therapies
        </h1>
        <p style={{ color: '#6b7280', fontSize: '1.1rem', maxWidth: '700px', margin: '0 auto' }}>
          Discover time-tested physical therapies and customized wellness programs designed to eliminate imbalances at their root source.
        </p>
      </div>

      {/* Grid Layout for Gallery Cards */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', 
        gap: '2rem' 
      }}>
        {treatmentData.map((treatment) => (
          <div 
            key={treatment.id} 
            style={{ 
              backgroundColor: 'white', 
              borderRadius: '8px', 
              boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05), 0 2px 4px -1px rgba(0,0,0,0.05)',
              border: '1px solid #e5e7eb',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'between'
            }}
          >
            {/* Card Content Area */}
            <div style={{ padding: '1.5rem', flexGrow: 1 }}>
              <span style={{ 
                backgroundColor: '#ecfdf5', 
                color: '#047857', 
                fontSize: '0.75rem', 
                fontWeight: 'bold', 
                padding: '0.25rem 0.6rem', 
                borderRadius: '9999px',
                textTransform: 'uppercase',
                letterSpacing: '0.05em'
              }}>
                {treatment.tag}
              </span>
              
              <h3 style={{ color: '#065f46', fontSize: '1.4rem', margin: '0.75rem 0 0.5rem 0', fontWeight: '700' }}>
                {treatment.title}
              </h3>
              
              <p style={{ color: '#4b5563', fontSize: '0.95rem', lineHeight: '1.5', marginBottom: '1rem' }}>
                {treatment.description}
              </p>
              
              <div style={{ borderTop: '1px dashed #e5e7eb', paddingTop: '1rem', fontSize: '0.85rem' }}>
                <p style={{ color: '#374151', margin: '0 0 0.25rem 0' }}>
                  <strong>⏱ Duration:</strong> {treatment.duration}
                </p>
                <p style={{ color: '#374151', margin: '0' }}>
                  <strong>✨ Benefits:</strong> {treatment.benefits}
                </p>
              </div>
            </div>

            {/* Action Footer Button inside card */}
            <div style={{ padding: '0 1.5rem 1.5rem 1.5rem' }}>
              <button style={{ 
                width: '100%', 
                backgroundColor: '#065f46', 
                color: 'white', 
                border: 'none', 
                padding: '0.6rem', 
                borderRadius: '4px', 
                fontSize: '0.95rem', 
                fontWeight: '600', 
                cursor: 'pointer',
                transition: 'background-color 0.2s'
              }}
              onClick={() => alert(`Redirecting to book info for ${treatment.title}`)}
              >
                Inquire About Therapy
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}