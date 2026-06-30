// src/components/HeroSlider.jsx
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 1,
      tag: "DISCOVER NATURAL HEALING",
      title: "Pure Authentic Ayurvedic Care",
      desc: "Ayurveda is the science of life beholding magical healing powers for body, mind, and heart. Experience time-tested treatments tailored to your lifestyle.",
      bgGradient: "linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)",
      imgUrl: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&w=800&q=80", // Mortar, oils, and healing theme placeholder
    },
    {
      id: 2,
      tag: "DIET & NUTRITION IN AYURVEDA",
      title: "Healthy Eating Habits & Digestive Health",
      desc: "Deepen your wellness with balancing diets designed specifically around your body's constitutional Prakriti requirements to optimize metabolic fire.",
      bgGradient: "linear-gradient(135deg, #fefcbf 0%, #fef08a 100%)", // Warm herbal yellow tone
      imgUrl: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80", // Natural diet and healthy food theme placeholder
    },
    // Find the 3rd item inside the slides array in src/components/HeroSlider.jsx
{
  id: 3,
  tag: "TRADITIONAL PANCHAKARMA",
  title: "Deep Systemic Detoxification",
  desc: "Eliminate deeply embedded clinical toxins and restore complete structural harmony through targeted therapeutic herbal oil procedures.",
  bgGradient: "linear-gradient(135deg, #ffedd5 0%, #fed7aa 100%)", 
  // 👇 REPLACE WITH THIS HIGHLY RELIABLE IMAGE LINK 👇
  imgUrl: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80", 
}
  ];

  // Automatically change slides every 4 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 4000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <div style={{ width: '100%', position: 'relative', overflow: 'hidden', height: '500px', backgroundColor: '#f9fafb' }}>
      
      {/* SLIDES CONTAINER */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            opacity: currentSlide === index ? 1 : 0,
            transition: 'opacity 0.8s ease-in-out',
            display: 'flex',
            alignItems: 'center',
            background: slide.bgGradient,
            visibility: currentSlide === index ? 'visible' : 'hidden',
          }}
        >
          <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%', padding: '0 2rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
            
            {/* Left side text info mapping directly from your themes */}
            <div>
              <span style={{ color: '#047857', fontWeight: 'bold', fontSize: '0.9rem', letterSpacing: '0.1em' }}>{slide.tag}</span>
              <h1 style={{ color: '#065f46', fontSize: '3.25rem', fontWeight: '800', margin: '0.5rem 0 1rem 0', lineHeight: '1.2' }}>{slide.title}</h1>
              <p style={{ color: '#4b5563', fontSize: '1.15rem', lineHeight: '1.6', marginBottom: '2rem' }}>{slide.desc}</p>
              
              <div style={{ display: 'flex', gap: '1rem' }}>
                <Link to="/contact" style={{ backgroundColor: '#059669', color: 'white', padding: '0.8rem 1.8rem', borderRadius: '6px', textDecoration: 'none', fontWeight: 'bold' }}>
                  Book Consultation
                </Link>
                <Link to="/treatments" style={{ border: '2px solid #065f46', color: '#065f46', padding: '0.8rem 1.8rem', borderRadius: '6px', textDecoration: 'none', fontWeight: 'bold' }}>
                  Learn More
                </Link>
              </div>
            </div>

            {/* Right side circle framed image replicating your style layouts */}
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <div style={{
                width: '380px',
                height: '380px',
                borderRadius: '50%', // Replicates the round framed layout from your images
                overflow: 'hidden',
                border: '8px solid white',
                boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.15)'
              }}>
                <img src={slide.imgUrl} alt={slide.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
            </div>

          </div>
        </div>
      ))}

      {/* BOTTOM DOT INDICATORS */}
      <div style={{ position: 'absolute', bottom: '1.5rem', width: '100%', display: 'flex', justifyContent: 'center', gap: '0.75rem', zIndex: '10' }}>
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            style={{
              width: '12px',
              height: '12px',
              borderRadius: '50%',
              border: 'none',
              backgroundColor: currentSlide === index ? '#065f46' : '#cbd5e1',
              cursor: 'pointer',
              transition: 'background-color 0.3s'
            }}
          />
        ))}
      </div>

    </div>
  );
}