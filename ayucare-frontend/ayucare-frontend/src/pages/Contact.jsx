// src/pages/Contact.jsx

export default function Contact() {
  
  const contactDetails = {
    doctorName: "Dr. Preeti Vasani (Chaudhary)",
    credentials: "BAMS, MD, DNYS, PGDCC, CCH, CSD",
    phone: "+91 9370220574",
    email: "natrajayurved@gmail.com",
    address: "1st Floor, Dravya Pride Apartment, Beside Hanuman Mandir, Chota Tajbagh road, Sakkardara, Nagpur, 440024",
    timings: "11:00 am to 8:00 pm (Monday to Saturday)",
    sundayPolicy: "Sunday by Appointment only"
  };

  const handleInquirySubmit = (e) => {
    e.preventDefault();
    alert(`Thank you for reaching out to Vasani Veda. Your priority slot inquiry has been sent to our desk at ${contactDetails.phone}.`);
  };

  return (
    <div style={{ padding: '4rem 2rem', maxWidth: '1200px', margin: '0 auto', fontFamily: 'sans-serif', color: '#1f2937' }}>
      
      {/* Page Section Title */}
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <span style={{ color: '#059669', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.05em', fontSize: '0.9rem' }}>
          Connect with Us
        </span>
        <h1 style={{ color: '#065f46', fontSize: '2.5rem', margin: '0.5rem 0 0.75rem 0', fontWeight: '800' }}>
          Schedule An Appointment
        </h1>
        <p style={{ color: '#6b7280', fontSize: '1.1rem', maxWidth: '700px', margin: '0 auto', lineHeight: '1.6' }}>
          Reach out to register for personalized chronic treatment plans or advanced cosmetic hair and skin therapies.
        </p>
      </div>

      {/* Main Form & Information Matrix Split Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '3.5rem' }}>
        
        {/* Left Column: Official Clinical Information & Live Map Frame */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          {/* Doctor Qualification Profile */}
          <div style={{ backgroundColor: '#ffffff', padding: '2rem', borderRadius: '12px', border: '1px solid #e5e7eb', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.02)' }}>
            <h3 style={{ color: '#065f46', margin: '0 0 0.25rem 0', fontSize: '1.4rem', fontWeight: '800' }}>
              {contactDetails.doctorName}
            </h3>
            <p style={{ color: '#059669', fontSize: '0.85rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.5px', margin: '0 0 1rem 0' }}>
              {contactDetails.credentials}
            </p>
            <p style={{ color: '#4b5563', fontSize: '0.95rem', margin: '0', lineHeight: '1.5' }}>
              Consulting professional specializing in patient-centric Ayurvedic detoxification (Panchakarma) and aesthetic laser/PRP science treatments.
            </p>
          </div>

          {/* Operational Hours Badge */}
          <div style={{ backgroundColor: '#f0fdf4', padding: '2rem', borderRadius: '12px', border: '1px solid #d1fae5' }}>
            <h4 style={{ color: '#065f46', margin: '0 0 1rem 0', fontSize: '1.1rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              🕒 Clinic Operational Hours
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.95rem', color: '#111827', fontWeight: '500' }}>
              <div>• Weekdays: <span style={{ color: '#065f46', fontWeight: '700' }}>{contactDetails.timings}</span></div>
              <div>• Weekends: <span style={{ color: '#c2410c', fontStyle: 'italic' }}>{contactDetails.sundayPolicy}</span></div>
            </div>
          </div>

          {/* Core Text Contact Cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '0.95rem' }}>
            <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'start' }}>
              <span style={{ fontSize: '1.25rem' }}>📍</span>
              <div>
                <strong>Clinic Address:</strong>
                <p style={{ margin: '0.25rem 0 0 0', color: '#4b5563', lineHeight: '1.5' }}>{contactDetails.address}</p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', marginTop: '0.5rem' }}>
              <span style={{ fontSize: '1.25rem' }}>📞</span>
              <div>
                <strong>Phone / Support Link:</strong> <span style={{ color: '#065f46', fontWeight: '700', marginLeft: '0.25rem' }}>{contactDetails.phone}</span>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
              <span style={{ fontSize: '1.25rem' }}>✉️</span>
              <div>
                <strong>Official Email:</strong> <span style={{ color: '#4b5563', marginLeft: '0.25rem' }}>{contactDetails.email}</span>
              </div>
            </div>
          </div>

          {/* NEW LIVE INTERACTIVE GOOGLE MAP EMBED */}
          <div style={{ 
            width: '100%', 
            height: '280px', 
            borderRadius: '12px', 
            overflow: 'hidden', 
            border: '1px solid #e5e7eb',
            boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)'
          }}>
            <iframe 
              title="Vasani Veda Location Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3721.7249767228306!2d79.1147043!3d21.1235332!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd4b8a4f66bb6c1%3A0xc4779a5578f23f05!2sSakkardara%20Rd%2C%20Nagpur%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1718200000000!5m2!1sen!2sin"
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade" 
            />
          </div>

        </div>

        {/* Right Column: Direct Priority Consultation Booking Sheet */}
        <div style={{ backgroundColor: '#ffffff', padding: '2.5rem', borderRadius: '16px', border: '1px solid #e5e7eb', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.04)' }}>
          <h3 style={{ color: '#065f46', fontSize: '1.35rem', fontWeight: '800', margin: '0 0 0.5rem 0' }}>
            Book Your Priority Slot
          </h3>
          <p style={{ color: '#6b7280', fontSize: '0.9rem', margin: '0 0 2rem 0', lineHeight: '1.4' }}>
            Fill out the form below. Our reception desk will automatically connect with you over WhatsApp to lock down an appointment.
          </p>

          <form onSubmit={handleInquirySubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              <label style={{ fontSize: '0.85rem', fontWeight: '700', color: '#374151' }}>Patient Full Name</label>
              <input type="text" required placeholder="Enter name" style={{ padding: '0.75rem', borderRadius: '6px', border: '1px solid #d1d5db', outlineColor: '#065f46', fontSize: '0.95rem' }} />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <label style={{ fontSize: '0.85rem', fontWeight: '700', color: '#374151' }}>Age</label>
                <input type="number" required placeholder="e.g. 34" style={{ padding: '0.75rem', borderRadius: '6px', border: '1px solid #d1d5db', outlineColor: '#065f46', fontSize: '0.95rem' }} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <label style={{ fontSize: '0.85rem', fontWeight: '700', color: '#374151' }}>Preferred Date</label>
                <input 
                  type="date" 
                  required 
                  min={new Date().toISOString().split('T')[0]}
                  style={{ padding: '0.75rem', borderRadius: '6px', border: '1px solid #d1d5db', outlineColor: '#065f46', fontSize: '0.95rem', color: '#4b5563' }} 
                />
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              <label style={{ fontSize: '0.85rem', fontWeight: '700', color: '#374151' }}>Select Treatment Category</label>
              <select style={{ padding: '0.75rem', borderRadius: '6px', border: '1px solid #d1d5db', outlineColor: '#065f46', fontSize: '0.95rem', backgroundColor: 'white', color: '#374151' }}>
                <option>Ayurvedic Panchakarma Therapy Consultation</option>
                <option>Advanced Hair Growth Program / PRP</option>
                <option>Skin Glowing &amp; Acne Treatment</option>
                <option>General Chronic Illness Consultation</option>
              </select>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              <label style={{ fontSize: '0.85rem', fontWeight: '700', color: '#374151' }}>Brief Medical Diagnosis/History</label>
              <textarea rows="4" placeholder="Mention any symptoms, severe aches, or skin concerns..." style={{ padding: '0.75rem', borderRadius: '6px', border: '1px solid #d1d5db', outlineColor: '#065f46', fontSize: '0.95rem', resize: 'vertical' }}></textarea>
            </div>

            <button type="submit" style={{ backgroundColor: '#065f46', color: 'white', border: 'none', padding: '0.85rem', borderRadius: '6px', fontSize: '1rem', fontWeight: 'bold', cursor: 'pointer', boxShadow: '0 4px 6px rgba(6,95,70,0.2)', marginTop: '0.5rem' }}>
              Submit Appointment Inquiry
            </button>
          </form>
        </div>

      </div>

    </div>
  );
}