// // src/pages/Home.jsx
// import { useState, useEffect } from 'react';
// import { Link } from 'react-router-dom';

// export default function Home() {
//   // Slideshow State Management Matrix
//   const [currentSlide, setCurrentSlide] = useState(0);

//   const slides = [
//     "/images/slide1.png", 
//     "/images/slide2.png", 
//     "/images/slide3.png"  
//   ];

//   // Automate background translation every 4 seconds
//   useEffect(() => {
//     const timer = setInterval(() => {
//       setCurrentSlide((prev) => (prev + 1) % slides.length);
//     }, 4000);
//     return () => clearInterval(timer);
//   }, [slides.length]);

//   // Structured Client Specialty Groups (Updated with brand voice)
//   const ayurvedicSpecialties = [
//     "Sickle Cell Anemia", "Vaatrog (Arthritis & Joint Disorders)", 
//     "Migraine & Chronic Headache", "Piles & Digestive Disorders", 
//     "Asthma & Respiratory Diseases", "Pneumonia", 
//     "Heart Diseases", "Kidney Stone Problems", 
//     "Chronic Pain & Weakness", "Stress & Lifestyle Disorders"
//   ];

//   const cosmeticSpecialties = [
//     "PRP Treatment for Hair & Skin", "Hair Fall & Hair Regrowth Solutions", 
//     "Acne & Pigmentation Treatment", "Anti-Aging Therapies", 
//     "Skin Glow & Rejuvenation Treatments", "HydraFacial & Skin Care Therapies", 
//     "Scar & Dark Spot Reduction", "Natural Hair & Skin Nourishment Programs"
//   ];

//   const whyChooseUs = [
//     { title: "35+ Years of Experience", desc: "Trusted multi-generational clinical heritage founded by Dr. Shankar Chaudhary." },
//     { title: "Dual Matrix Treatment", desc: "A flawless, safe combination of Traditional Ayurveda & Modern Cosmetic Care." },
//     { title: "Holistic & Personalized", desc: "Customized treatment plans tailored for mind, body, and aesthetic beauty." },
//     { title: "Result-Oriented", desc: "Safe, natural, and highly effective evidence-based therapeutic protocols." }
//   ];

//   return (
//     <div style={{ fontFamily: 'sans-serif', color: '#1f2937', backgroundColor: '#f9fafb' }}>
      
//       {/* 1. GLASSMORPHIC HERO ZONE */}
//       <header style={{ 
//         backgroundImage: `url(${slides[currentSlide]})`,
//         backgroundSize: 'cover',
//         backgroundPosition: 'center',
//         position: 'relative',
//         transition: 'background-image 1s ease-in-out', 
//         padding: '6rem 2rem',
//         minHeight: '600px',
//         display: 'flex',
//         alignItems: 'center'
//       }}>
        
//         {/* Elegant Frosted Glass Content Card Container */}
//         <div style={{ 
//           maxWidth: '580px', 
//           margin: '0 0 0 5%', 
//           position: 'relative', 
//           zIndex: 2, 
//           textAlign: 'left',
//           backgroundColor: 'rgba(255, 255, 255, 0.85)', 
//           backdropFilter: 'blur(12px)', 
//           WebkitBackdropFilter: 'blur(12px)',
//           padding: '3rem',
//           borderRadius: '16px',
//           border: '1px solid rgba(255, 255, 255, 0.5)',
//           boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)'
//         }}>
//           <span style={{ 
//             backgroundColor: '#065f46', 
//             color: '#ffffff',
//             padding: '0.4rem 1rem', 
//             borderRadius: '9999px', 
//             fontSize: '0.85rem', 
//             fontWeight: '700', 
//             textTransform: 'uppercase', 
//             letterSpacing: '1px',
//             display: 'inline-block',
//             marginBottom: '1.25rem'
//           }}>
//             ✨ 35 Years of Trusted Ayurvedic Care
//           </span>
          
//           <h1 style={{ fontSize: '2.75rem', fontWeight: '900', color: '#065f46', margin: '0 0 1rem 0', lineHeight: '1.2' }}>
//             Healing Naturally,<br />Enhancing Beautifully.
//           </h1>
          
//           <p style={{ fontSize: '1.05rem', color: '#374151', margin: '0 0 2rem 0', fontWeight: '500', lineHeight: '1.6' }}>
//             Where Ayurveda Meets Modern Skin &amp; Hair Care. Rooted in traditional clinical wisdom, driven entirely by compassionate care.
//           </p>

//           <div style={{ display: 'flex', gap: '1rem', justifyContent: 'start' }}>
//             <Link to="/contact" style={{ backgroundColor: '#065f46', color: '#ffffff', padding: '0.85rem 1.75rem', borderRadius: '6px', fontWeight: 'bold', textDecoration: 'none', boxShadow: '0 4px 6px rgba(6,95,70,0.2)' }}>
//               Book Appointment
//             </Link>
//             <Link to="/services/ayurvedic" style={{ border: '2px solid #065f46', color: '#065f46', padding: '0.85rem 1.75rem', borderRadius: '6px', fontWeight: 'bold', textDecoration: 'none' }}>
//               Explore Therapies
//             </Link>
//           </div>

//           {/* Indicator slider lines */}
//           <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'start', marginTop: '2.5rem' }}>
//             {slides.map((_, index) => (
//               <div 
//                 key={index} 
//                 style={{ 
//                   width: '20px', 
//                   height: '5px', 
//                   borderRadius: '9999px', 
//                   backgroundColor: currentSlide === index ? '#065f46' : 'rgba(6, 95, 70, 0.2)',
//                   transition: 'background-color 0.3s'
//                 }}
//               />
//             ))}
//           </div>
//         </div>
//       </header>

//       {/* 2. THE DUAL-GENERATION CLINICAL LEGACY ABOUT STORY */}
//       <section style={{ maxWidth: '1200px', margin: '5rem auto', padding: '0 2rem' }}>
//         <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: '4rem', alignItems: 'center' }}>
          
//           <div>
//             <span style={{ color: '#059669', fontWeight: 'bold', textTransform: 'uppercase', fontSize: '0.85rem', letterSpacing: '0.5px' }}>
//               Welcome to Vasani Veda
//             </span>
//             <h2 style={{ color: '#065f46', fontSize: '2.25rem', fontWeight: '800', margin: '0.5rem 0 1.5rem 0', lineHeight: '1.3' }}>
//               Panchkarma &amp; Cosmetic Center
//             </h2>
//             <p style={{ color: '#374151', fontSize: '1.1rem', lineHeight: '1.7', marginBottom: '1.25rem', fontWeight: '500' }}>
//               For over 35 years, Vasani Veda has been dedicated to providing trusted Ayurvedic healthcare and advanced cosmetic treatments with compassion, experience, and excellence.
//             </p>
//             <p style={{ color: '#4b5563', fontSize: '1.05rem', lineHeight: '1.7', marginBottom: '1.5rem' }}>
//               Founded by <strong>Dr. Shankar Chaudhary</strong>, our clinic began with a vision to heal patients through the authentic wisdom of Ayurveda and Panchkarma therapies. Today, this legacy is proudly carried forward by his daughter, <strong>Dr. Preeti Vasani (Chaudhary)</strong>, who continues to blend traditional Ayurvedic principles with modern advancements in skin and hair care treatments under our new brand banner, <strong>Vasani Veda</strong>.
//             </p>
//             <div style={{ borderLeft: '4px solid #059669', paddingLeft: '1.5rem', fontStyle: 'italic', color: '#065f46', fontWeight: '600', fontSize: '1.1rem' }}>
//               "At Vasani Veda, we believe true wellness comes from treating the root cause of disease while enhancing natural beauty from within."
//             </div>
//           </div>

//           {/* Right Column Image Side */}
//           <div>
//             <img 
//               src="/images/slide2.png" 
//               alt="Ayurvedic Wellness Treatment"
//               style={{ width: '100%', borderRadius: '16px', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.08)' }}
//             />
//           </div>

//         </div>
//       </section>

//       {/* 3. CLINICAL SEGMENTS & SPECIALITIES DECK */}
//       <section style={{ backgroundColor: '#ffffff', borderTop: '1px solid #e5e7eb', borderBottom: '1px solid #e5e7eb', padding: '5rem 2rem' }}>
//         <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          
//           <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
//             <h2 style={{ color: '#065f46', fontSize: '2rem', fontWeight: '800', margin: '0' }}>Our Medical Specialities</h2>
//             <p style={{ color: '#6b7280', marginTop: '0.5rem', fontSize: '1.05rem' }}>Combining clinical Ayurveda with modern cosmetic science to provide safe, targeted care.</p>
//           </div>

//           <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '4rem' }}>
            
//             {/* Column A: Ayurvedic Solutions */}
//             <div style={{ backgroundColor: '#f0fdf4', padding: '2.5rem', borderRadius: '16px', border: '1px solid #d1fae5' }}>
//               <h3 style={{ color: '#065f46', fontSize: '1.4rem', fontWeight: '800', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
//                 🌿 Holistic Chronic Care
//               </h3>
//               <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
//                 {ayurvedicSpecialties.map((item, index) => (
//                   <div key={index} style={{ display: 'flex', alignItems: 'start', gap: '0.5rem', fontSize: '0.95rem', color: '#111827', fontWeight: '500' }}>
//                     <span style={{ color: '#059669' }}>✔</span> {item}
//                   </div>
//                 ))}
//               </div>
//             </div>

//             {/* Column B: Cosmetic Enhancements */}
//             <div style={{ backgroundColor: '#fff7ed', padding: '2.5rem', borderRadius: '16px', border: '1px solid #ffedd5' }}>
//               <h3 style={{ color: '#c2410c', fontSize: '1.4rem', fontWeight: '800', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
//                 ✨ Advanced Skin &amp; Hair Aesthetics
//               </h3>
//               <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
//                 {cosmeticSpecialties.map((item, index) => (
//                   <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.95rem', color: '#111827', fontWeight: '500' }}>
//                     <span style={{ color: '#ea580c' }}>✦</span> {item}
//                   </div>
//                 ))}
//               </div>
//             </div>

//           </div>

//         </div>
//       </section>

//       {/* 4. WHY CHOOSE US ASSURANCE BLOCK */}
//       <section style={{ maxWidth: '1200px', margin: '5rem auto', padding: '0 2rem' }}>
//         <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
//           <span style={{ color: '#059669', fontWeight: 'bold', textTransform: 'uppercase', fontSize: '0.85rem' }}>Clinical Excellence</span>
//           <h2 style={{ color: '#065f46', fontSize: '2rem', fontWeight: '800', margin: '0.25rem 0 0 0' }}>Why Choose Vasani Veda?</h2>
//         </div>

//         <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '2rem' }}>
//           {whyChooseUs.map((box, index) => (
//             <div key={index} style={{ backgroundColor: '#ffffff', padding: '2rem', borderRadius: '12px', border: '1px solid #e5e7eb', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.02)' }}>
//               <div style={{ color: '#059669', fontWeight: 'bold', fontSize: '1.1rem', marginBottom: '0.5rem' }}>
//                 {index + 1}. {box.title}
//               </div>
//               <p style={{ color: '#4b5563', fontSize: '0.92rem', lineHeight: '1.5', margin: '0' }}>
//                 {box.desc}
//               </p>
//             </div>
//           ))}
//         </div>
//       </section>

//     </div>
//   );
// }






// src/pages/Home.jsx
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  // Slideshow State Management Matrix
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    `${import.meta.env.BASE_URL}images/slide1.png`,
    `${import.meta.env.BASE_URL}images/slide2.png`,
    `${import.meta.env.BASE_URL}images/slide3.png`
  ];

  // Automate background translation every 4 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [slides.length]);

  // Structured Client Specialty Groups (Updated with brand voice)
  const ayurvedicSpecialties = [
    "Sickle Cell Anemia", "Vaatrog (Arthritis & Joint Disorders)", 
    "Migraine & Chronic Headache", "Piles & Digestive Disorders", 
    "Asthma & Respiratory Diseases", "Pneumonia", 
    "Heart Diseases", "Kidney Stone Problems", 
    "Chronic Pain & Weakness", "Stress & Lifestyle Disorders"
  ];

  const cosmeticSpecialties = [
    "PRP Treatment for Hair & Skin", "Hair Fall & Hair Regrowth Solutions", 
    "Acne & Pigmentation Treatment", "Anti-Aging Therapies", 
    "Skin Glow & Rejuvenation Treatments", "HydraFacial & Skin Care Therapies", 
    "Scar & Dark Spot Reduction", "Natural Hair & Skin Nourishment Programs"
  ];

  const whyChooseUs = [
    { title: "35+ Years of Experience", desc: "Trusted multi-generational clinical heritage founded by Dr. Shankar Chaudhary." },
    { title: "Dual Matrix Treatment", desc: "A flawless, safe combination of Traditional Ayurveda & Modern Cosmetic Care." },
    { title: "Holistic & Personalized", desc: "Customized treatment plans tailored for mind, body, and aesthetic beauty." },
    { title: "Result-Oriented", desc: "Safe, natural, and highly effective evidence-based therapeutic protocols." }
  ];

  return (
    <div style={{ fontFamily: 'sans-serif', color: '#1f2937', backgroundColor: '#f9fafb' }}>
      
      {/* 1. GLASSMORPHIC HERO ZONE */}
      <header style={{ 
        backgroundImage: `url(${slides[currentSlide]})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        position: 'relative',
        transition: 'background-image 1s ease-in-out', 
        padding: '6rem 2rem',
        minHeight: '600px',
        display: 'flex',
        alignItems: 'center'
      }}>
        
        {/* Elegant Frosted Glass Content Card Container */}
        <div style={{ 
          maxWidth: '580px', 
          margin: '0 0 0 5%', 
          position: 'relative', 
          zIndex: 2, 
          textAlign: 'left',
          backgroundColor: 'rgba(255, 255, 255, 0.85)', 
          backdropFilter: 'blur(12px)', 
          WebkitBackdropFilter: 'blur(12px)',
          padding: '3rem',
          borderRadius: '16px',
          border: '1px solid rgba(255, 255, 255, 0.5)',
          boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)'
        }}>
          <span style={{ 
            backgroundColor: '#065f46', 
            color: '#ffffff',
            padding: '0.4rem 1rem', 
            borderRadius: '9999px', 
            fontSize: '0.85rem', 
            fontWeight: '700', 
            textTransform: 'uppercase', 
            letterSpacing: '1px',
            display: 'inline-block',
            marginBottom: '1.25rem'
          }}>
            ✨ 35 Years of Trusted Ayurvedic Care
          </span>
          
          <h1 style={{ fontSize: '2.75rem', fontWeight: '900', color: '#065f46', margin: '0 0 1rem 0', lineHeight: '1.2' }}>
            Healing Naturally,<br />Enhancing Beautifully.
          </h1>
          
          <p style={{ fontSize: '1.05rem', color: '#374151', margin: '0 0 2rem 0', fontWeight: '500', lineHeight: '1.6' }}>
            Where Ayurveda Meets Modern Skin &amp; Hair Care. Rooted in traditional clinical wisdom, driven entirely by compassionate care.
          </p>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'start' }}>
            <Link to="/contact" style={{ backgroundColor: '#065f46', color: '#ffffff', padding: '0.85rem 1.75rem', borderRadius: '6px', fontWeight: 'bold', textDecoration: 'none', boxShadow: '0 4px 6px rgba(6,95,70,0.2)' }}>
              Book Appointment
            </Link>
            <Link to="/services/ayurvedic" style={{ border: '2px solid #065f46', color: '#065f46', padding: '0.85rem 1.75rem', borderRadius: '6px', fontWeight: 'bold', textDecoration: 'none' }}>
              Explore Therapies
            </Link>
          </div>

          {/* Indicator slider lines */}
          <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'start', marginTop: '2.5rem' }}>
            {slides.map((_, index) => (
              <div 
                key={index} 
                style={{ 
                  width: '20px', 
                  height: '5px', 
                  borderRadius: '9999px', 
                  backgroundColor: currentSlide === index ? '#065f46' : 'rgba(6, 95, 70, 0.2)',
                  transition: 'background-color 0.3s'
                }}
              />
            ))}
          </div>
        </div>
      </header>

      {/* 2. THE DUAL-GENERATION CLINICAL LEGACY ABOUT STORY */}
      <section style={{ maxWidth: '1200px', margin: '5rem auto', padding: '0 2rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: '4rem', alignItems: 'center' }}>
          
          <div>
            <span style={{ color: '#059669', fontWeight: 'bold', textTransform: 'uppercase', fontSize: '0.85rem', letterSpacing: '0.5px' }}>
              Welcome to Vasani Veda
            </span>
            <h2 style={{ color: '#065f46', fontSize: '2.25rem', fontWeight: '800', margin: '0.5rem 0 1.5rem 0', lineHeight: '1.3' }}>
              Panchkarma &amp; Cosmetic Center
            </h2>
            <p style={{ color: '#374151', fontSize: '1.1rem', lineHeight: '1.7', marginBottom: '1.25rem', fontWeight: '500' }}>
              For over 35 years, Vasani Veda has been dedicated to providing trusted Ayurvedic healthcare and advanced cosmetic treatments with compassion, experience, and excellence.
            </p>
            <p style={{ color: '#4b5563', fontSize: '1.05rem', lineHeight: '1.7', marginBottom: '1.5rem' }}>
              Founded by <strong>Dr. Shankar Chaudhary</strong>, our clinic began with a vision to heal patients through the authentic wisdom of Ayurveda and Panchkarma therapies. Today, this legacy is proudly carried forward by his daughter, <strong>Dr. Preeti Vasani (Chaudhary)</strong>, who continues to blend traditional Ayurvedic principles with modern advancements in skin and hair care treatments under our new brand banner, <strong>Vasani Veda</strong>.
            </p>
            <div style={{ borderLeft: '4px solid #059669', paddingLeft: '1.5rem', fontStyle: 'italic', color: '#065f46', fontWeight: '600', fontSize: '1.1rem' }}>
              "At Vasani Veda, we believe true wellness comes from treating the root cause of disease while enhancing natural beauty from within."
            </div>
          </div>

          {/* Right Column Image Side */}
          <div>
		  <img
		    src={`${import.meta.env.BASE_URL}images/slide2.png`}
		    alt="Ayurvedic Wellness Treatment"
		    style={{
		      width: '100%',
		      borderRadius: '16px',
		      boxShadow: '0 20px 25px -5px rgba(0,0,0,0.08)'
		    }}
		  />
          </div>

        </div>
      </section>

      {/* 3. CLINICAL SEGMENTS & SPECIALITIES DECK */}
      <section style={{ backgroundColor: '#ffffff', borderTop: '1px solid #e5e7eb', borderBottom: '1px solid #e5e7eb', padding: '5rem 2rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 style={{ color: '#065f46', fontSize: '2rem', fontWeight: '800', margin: '0' }}>Our Medical Specialities</h2>
            <p style={{ color: '#6b7280', marginTop: '0.5rem', fontSize: '1.05rem' }}>Combining clinical Ayurveda with modern cosmetic science to provide safe, targeted care.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '4rem' }}>
            
            {/* Column A: Ayurvedic Solutions */}
            <div style={{ backgroundColor: '#f0fdf4', padding: '2.5rem', borderRadius: '16px', border: '1px solid #d1fae5' }}>
              <h3 style={{ color: '#065f46', fontSize: '1.4rem', fontWeight: '800', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                🌿 Holistic Chronic Care
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                {ayurvedicSpecialties.map((item, index) => (
                  <div key={index} style={{ display: 'flex', alignItems: 'start', gap: '0.5rem', fontSize: '0.95rem', color: '#111827', fontWeight: '500' }}>
                    <span style={{ color: '#059669' }}>✔</span> {item}
                  </div>
                ))}
              </div>
            </div>

            {/* Column B: Cosmetic Enhancements */}
            <div style={{ backgroundColor: '#fff7ed', padding: '2.5rem', borderRadius: '16px', border: '1px solid #ffedd5' }}>
              <h3 style={{ color: '#c2410c', fontSize: '1.4rem', fontWeight: '800', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                ✨ Advanced Skin &amp; Hair Aesthetics
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
                {cosmeticSpecialties.map((item, index) => (
                  <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.95rem', color: '#111827', fontWeight: '500' }}>
                    <span style={{ color: '#ea580c' }}>✦</span> {item}
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 4. WHY CHOOSE US ASSURANCE BLOCK */}
      <section style={{ maxWidth: '1200px', margin: '5rem auto', padding: '0 2rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <span style={{ color: '#059669', fontWeight: 'bold', textTransform: 'uppercase', fontSize: '0.85rem' }}>Clinical Excellence</span>
          <h2 style={{ color: '#065f46', fontSize: '2rem', fontWeight: '800', margin: '0.25rem 0 0 0' }}>Why Choose Vasani Veda?</h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '2rem' }}>
          {whyChooseUs.map((box, index) => (
            <div key={index} style={{ backgroundColor: '#ffffff', padding: '2rem', borderRadius: '12px', border: '1px solid #e5e7eb', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.02)' }}>
              <div style={{ color: '#059669', fontWeight: 'bold', fontSize: '1.1rem', marginBottom: '0.5rem' }}>
                {index + 1}. {box.title}
              </div>
              <p style={{ color: '#4b5563', fontSize: '0.92rem', lineHeight: '1.5', margin: '0' }}>
                {box.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}