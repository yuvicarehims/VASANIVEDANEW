// src/pages/About.jsx
import { useEffect, useState } from "react";
export default function About() {
	
	const [employee, setEmployee] = useState({});

		  useEffect(() => {

		    fetch("http://localhost:8080/api/employee")
		      .then(res => res.json())
		      .then(data => setEmployee(data));

		  }, []);
  return (
	<>
<h1>{employee.name}</h1>
	
    <div style={{ padding: '4rem 2rem', maxWidth: '1200px', margin: '0 auto', fontFamily: 'sans-serif', color: '#1f2937' }}>
      
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <span style={{ color: '#059669', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.05em', fontSize: '0.9rem' }}>
          Our Heritage
        </span>
        <h1 style={{ color: '#065f46', fontSize: '2.5rem', margin: '0.5rem 0 0.75rem 0', fontWeight: '800' }}>
          About Vasani Veda
        </h1>
        <p style={{ color: '#6b7280', fontSize: '1.1rem', maxWidth: '700px', margin: '0 auto', lineHeight: '1.6' }}>
          Discover our 35-year legacy of combining authentic clinical Panchakarma treatments with advanced hair and skin cosmetic therapies.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
        <div>
          <h2 style={{ color: '#065f46', fontSize: '1.75rem', fontWeight: '700', marginBottom: '1rem' }}>
            A Legacy of Care &amp; Trust
          </h2>
          <p style={{ lineHeight: '1.7', color: '#4b5563', marginBottom: '1.25rem' }}>
            Originally established as a trusted local healing center by <strong>Dr. Shankar Chaudhary</strong>, our practice has spent over three decades restoring health to the community. Today, his daughter, <strong>Dr. Preeti Vasani (Chaudhary)</strong>, carries this rich multi-generational expertise forward under our updated clinical name—<strong>Vasani Veda</strong>.
          </p>
          <p style={{ lineHeight: '1.7', color: '#4b5563', marginBottom: '1.5rem' }}>
            We specialize in providing high-efficacy traditional solutions for chronic disorders alongside state-of-the-art aesthetic skin and hair restoration procedures. By utilizing custom herbal formulations and evidence-based diagnostic procedures, we treat the complete individual.
          </p>
          <div style={{ backgroundColor: '#f0fdf4', borderLeft: '4px solid #059669', padding: '1.25rem', borderRadius: '0 8px 8px 0' }}>
            <p style={{ margin: '0', fontStyle: 'italic', color: '#065f46', fontWeight: '600' }}>
              "At Vasani Veda, our mission is to empower your wellness journey by restoring internal balance and uncovering your natural outer radiance."
            </p>
          </div>
        </div>

        <div>
          <img 
             src={`${import.meta.env.BASE_URL}images/slide2.png`}
            alt="Vasani Veda Consultation" 
            style={{ width: '100%', borderRadius: '12px', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.05)' }}
          />
        </div>
      </div>

    </div>
	</>
  );
}