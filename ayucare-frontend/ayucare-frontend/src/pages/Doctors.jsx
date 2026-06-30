// src/pages/Doctors.jsx

export default function Doctors() {
  return (
    <div style={{ padding: '4rem 2rem', maxWidth: '1200px', margin: '0 auto', fontFamily: 'sans-serif', color: '#1f2937' }}>
      
      {/* Page Header */}
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <span style={{ color: '#059669', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.05em', fontSize: '0.9rem' }}>
          Medical Director &amp; Consultant
        </span>
        <h1 style={{ color: '#065f46', fontSize: '2.5rem', margin: '0.5rem 0 0.75rem 0', fontWeight: '800' }}>
          Our Expert Healthcare Professionals
        </h1>
        <p style={{ color: '#6b7280', fontSize: '1.1rem', maxWidth: '700px', margin: '0 auto', lineHeight: '1.6' }}>
          Consult with our dedicated medical practitioners committed to holistic healing and root-cause disease diagnosis.
        </p>
      </div>

      {/* Main Specialized Doctor Showcase Card */}
      <div style={{ 
        backgroundColor: 'white', 
        borderRadius: '16px', 
        border: '1px solid #e5e7eb', 
        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.05)',
        overflow: 'hidden',
        display: 'grid',
        gridTemplateColumns: '1fr 2fr', // Split layout: Image on Left, Details on Right
        gap: '2rem',
        padding: '2.5rem'
      }}>
        
        {/* Left Column: Profile Picture Showcase */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'start', borderRight: '1px solid #e5e7eb', paddingRight: '2rem' }}>
          <img 
            src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=400&q=80" 
            alt="Dr. Preeti Vasani" 
            style={{ width: '200px', height: '200px', borderRadius: '50%', objectFit: 'cover', border: '5px solid #f0fdf4', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', marginBottom: '1.5rem' }} 
          />
          <h2 style={{ color: '#065f46', fontSize: '1.5rem', fontWeight: '800', margin: '0', textAlign: 'center' }}>Dr. Preeti Vasani</h2>
          <p style={{ color: '#059669', fontWeight: '600', fontSize: '0.95rem', margin: '0.25rem 0', textAlign: 'center' }}>(Chaudhary)</p>
          <span style={{ fontSize: '0.8rem', color: '#4b5563', backgroundColor: '#e6f4ea', padding: '0.3rem 0.75rem', borderRadius: '9999px', marginTop: '0.5rem', fontWeight: '600' }}>
            Ayurvedic Healthcare Expert
          </span>
        </div>

        {/* Right Column: In-Depth Professional Bio Details */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div>
            <h3 style={{ color: '#065f46', fontSize: '1.25rem', fontWeight: '700', marginBottom: '0.5rem' }}>Professional Approach &amp; Excellence</h3>
            <p style={{ lineHeight: '1.7', color: '#4b5563', margin: '0', fontSize: '1.05rem' }}>
              Dr. Preeti Vasani (Chaudhary) is a highly dedicated and compassionate healthcare professional known for her expertise in patient-centered medical care and holistic healing approaches. With a strong commitment to improving the health and well-being of her patients, Dr. Preeti combines clinical excellence with a caring and empathetic approach to deliver comprehensive healthcare solutions tailored to individual needs. Her focus on preventive care, accurate diagnosis, and personalized treatment has earned her the trust and respect of her patients.
            </p>
          </div>

          <div>
            <p style={{ lineHeight: '1.7', color: '#4b5563', margin: '0', fontSize: '1.05rem' }}>
              With a solid academic background and extensive medical knowledge, Dr. Preeti Vasani (Chaudhary) continually strives to stay updated with the latest advancements in healthcare and wellness practices. Her approach emphasizes treating the root cause of health concerns while promoting long-term wellness through safe, effective, and evidence-based treatments. She is dedicated to helping patients achieve better health through a balanced integration of modern medicine and holistic care principles.
            </p>
          </div>

          <div>
            <p style={{ lineHeight: '1.7', color: '#4b5563', margin: '0', fontSize: '1.05rem' }}>
              Dr. Preeti believes in building strong doctor-patient relationships based on trust, transparency, and compassionate care. Her attentive listening, thorough understanding of patient concerns, and commitment to delivering quality healthcare make her a trusted name in the medical field. Through her professional excellence and patient-first philosophy, she continues to positively impact the lives of individuals and families seeking reliable and holistic healthcare services.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginTop: '1rem', borderTop: '1px dashed #e5e7eb', paddingTop: '1.5rem' }}>
            <div style={{ backgroundColor: '#f0fdf4', padding: '1rem', borderRadius: '8px', borderLeft: '4px solid #059669' }}>
              <strong style={{ color: '#047857', fontSize: '0.85rem', display: 'block', textTransform: 'uppercase' }}>Clinical Focus</strong>
              <p style={{ margin: '0.25rem 0 0 0', color: '#065f46', fontWeight: '500', fontSize: '0.95rem' }}>Root-Cause Analysis, Preventive Therapies &amp; Customized Wellness Plans</p>
            </div>
            <div style={{ backgroundColor: '#f0fdf4', padding: '1rem', borderRadius: '8px', borderLeft: '4px solid #059669' }}>
              <strong style={{ color: '#047857', fontSize: '0.85rem', display: 'block', textTransform: 'uppercase' }}>OPD Booking Status</strong>
              <p style={{ margin: '0.25rem 0 0 0', color: '#065f46', fontWeight: '500', fontSize: '0.95rem' }}>Accepting Priority Patient Consultations</p>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}