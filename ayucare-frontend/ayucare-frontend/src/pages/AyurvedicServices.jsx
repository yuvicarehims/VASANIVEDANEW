// src/pages/AyurvedicServices.jsx

export default function AyurvedicServices() {
  const services = [
    {
      title: "Vamana (Therapeutic Emesis)",
      desc: "A classical Panchakarma detoxification procedure designed to eliminate excess Kapha dosha from the respiratory and gastrointestinal tracts.",
      benefits: "Highly effective for asthma, chronic allergies, skin disorders, and metabolic imbalances.",
      icon: "🫁"
    },
    {
      title: "Virechana (Therapeutic Purgation)",
      desc: "Targeted elimination of deep-seated Pitta toxins through the controlled cleansing of the liver, gallbladder, and small intestines.",
      benefits: "Addresses hyperacidity, digestive disorders, chronic skin issues, and blood purification.",
      icon: "🌿"
    },
    {
      title: "Basti (Medicated Enema Therapy)",
      desc: "Considered the mother of all Panchakarma treatments, this procedure introduces herbal decoctions and oils to balance the Vata dosha directly at its primary site.",
      benefits: "Excellent for arthritis, paralysis, sciatica, chronic constipation, and neurological recovery.",
      icon: "🦴"
    },
    {
      title: "Nasya (Nasal Administration)",
      desc: "The delivery of medicated herbal drops through the nasal pathway to cleanse, nourish, and stimulate the organs above the clavicle.",
      benefits: "Treats chronic sinusitis, migraines, hair fall, sleep disturbances, and cognitive stress.",
      icon: "🧠"
    },
    {
      title: "Raktamokshana (Bloodletting)",
      desc: "A safe, localized clinical procedure aimed at eliminating vitiated blood toxins from specific structural areas.",
      benefits: "Accelerates healing for eczema, psoriasis, localized inflammation, and chronic skin breakouts.",
      icon: "🩸"
    }
  ];

  return (
    <div style={{ padding: '4rem 2rem', maxWidth: '1200px', margin: '0 auto', fontFamily: 'sans-serif', color: '#1f2937' }}>
      
      {/* Page Header */}
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <span style={{ color: '#059669', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.05em', fontSize: '0.9rem' }}>
          Classical Detoxification
        </span>
        <h1 style={{ color: '#065f46', fontSize: '2.5rem', margin: '0.5rem 0 0.75rem 0', fontWeight: '800' }}>
          Ayurvedic Panchakarma Treatments
        </h1>
        <p style={{ color: '#6b7280', fontSize: '1.1rem', maxWidth: '700px', margin: '0 auto', lineHeight: '1.6' }}>
          Experience traditional, evidence-based therapies custom-formulated by Dr. Preeti Vasani to restore physiological equilibrium.
        </p>
      </div>

      {/* Grid Layout */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '2.5rem' }}>
        {services.map((srv, index) => (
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
              <div style={{ fontSize: '2.5rem', marginBottom: '1.25rem' }}>{srv.icon}</div>
              <h3 style={{ color: '#065f46', fontSize: '1.35rem', fontWeight: '700', margin: '0 0 0.75rem 0' }}>{srv.title}</h3>
              <p style={{ color: '#4b5563', fontSize: '0.95rem', lineHeight: '1.6', margin: '0 0 1rem 0' }}>{srv.desc}</p>
            </div>
            
            <div style={{ backgroundColor: '#f0fdf4', padding: '1rem', borderRadius: '8px', borderLeft: '4px solid #059669', marginTop: '1rem' }}>
              <strong style={{ display: 'block', fontSize: '0.8rem', color: '#047857', textTransform: 'uppercase', marginBottom: '0.15rem' }}>Clinical Benefit:</strong>
              <p style={{ margin: '0', color: '#065f46', fontSize: '0.85rem', fontWeight: '500', lineHeight: '1.4' }}>{srv.benefits}</p>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}