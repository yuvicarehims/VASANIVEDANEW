// src/pages/Product.jsx

/*export default function Product() {
  
  const flagshipProduct = {
    name: "Saundarya Face Pack",
    tagline: "Ayurvedic Skin Radiance Formula",
    highlights: ["100% Ayurvedic Formulation", "Natural Ingredients Only", "No Parabens or Sulphates", "Suitable for All Skin Types"],
    description: "Formulated by Dr. Preeti Vasani, Saundarya Face Pack is a premium blend crafted to deliver healthy, radiant skin naturally. Rooted in traditional Ayurvedic clinical standards, it effectively targets uneven texture, dark spots, and hyperpigmentation using authentic botanical elements."
  };

  return (
    <div style={{ padding: '4rem 2rem', maxWidth: '1200px', margin: '0 auto', fontFamily: 'sans-serif', color: '#1f2937' }}>
      
      { Section Header }
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <span style={{ color: '#059669', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.05em', fontSize: '0.9rem' }}>
          Our Wellness Range
        </span>
        <h1 style={{ color: '#065f46', fontSize: '2.5rem', margin: '0.5rem 0 0.75rem 0', fontWeight: '800' }}>
          Vasani Veda Formulations
        </h1>
        <p style={{ color: '#6b7280', fontSize: '1.1rem', maxWidth: '700px', margin: '0 auto', lineHeight: '1.6' }}>
          Explore our professionally prepared skincare and hair solutions, crafted carefully to bring out health, transformation, and natural beauty.
        </p>
      </div>

      { Grid: Left Flagship Product Card vs Right Upcoming Release Card }
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(450px, 1fr))', gap: '4rem', alignItems: 'start' }}>
        
        { 1. CURRENT AVAILABLE FLAGSHIP PRODUCT BLOCK }
        <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', border: '1px solid #e5e7eb', overflow: 'hidden', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.05)' }}>
          <div style={{ padding: '2rem', textAlign: 'center', backgroundColor: '#f0fdf4' }}>
            <span style={{ backgroundColor: '#059669', color: 'white', padding: '0.3rem 0.8rem', borderRadius: '4px', fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase' }}>
              Flagship Release
            </span>
            <h2 style={{ color: '#065f46', fontSize: '1.8rem', margin: '0.5rem 0 0.25rem 0', fontWeight: '800' }}>{flagshipProduct.name}</h2>
            <p style={{ color: '#b45309', margin: '0', fontWeight: '600', fontSize: '0.95rem', fontStyle: 'italic' }}>{flagshipProduct.tagline}</p>
          </div>
          
          { Displaying WhatsApp Image 2026-06-12 at 11.11.26 AM.jpg }
		{  src="/images/saundarya-facepack.jpg" }
          <div style={{ width: '100%', height: '500px', backgroundColor: '#f9fafb', display: 'flex', justifyContent: 'center', padding: '1rem' }}>
            <img 
			  src= {`${import.meta.env.BASE_URL}images/saundarya-facepack.jpg`}
              alt="Vasani Veda Saundarya Face Pack Label" 
              style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}
            />
          </div>

          <div style={{ padding: '2.5rem' }}>
            <h4 style={{ color: '#065f46', margin: '0 0 0.75rem 0', fontSize: '1.1rem', fontWeight: '700' }}>Product Details:</h4>
            <p style={{ color: '#4b5563', lineHeight: '1.6', fontSize: '0.95rem', margin: '0 0 1.5rem 0' }}>
              {flagshipProduct.description}
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '2rem' }}>
              {flagshipProduct.highlights.map((item, index) => (
                <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.88rem', color: '#111827', fontWeight: '500' }}>
                  <span style={{ color: '#059669' }}>✦</span> {item}
                </div>
              ))}
            </div>

            <a 
              href="https://wa.me/919370220574?text=Hello%20Vasani%20Veda%2C%20I%20am%20interested%20in%20purchasing%20the%20Saundarya%20Face%20Pack."
              target="_blank"
              rel="noreferrer"
              style={{ display: 'block', textAlign: 'center', backgroundColor: '#065f46', color: 'white', textDecoration: 'none', padding: '1rem', borderRadius: '6px', fontWeight: 'bold', boxShadow: '0 4px 6px rgba(6,95,70,0.2)' }}
            >
              Order on WhatsApp (100g Pack)
            </a>
          </div>
        </div>

        { 2. UPCOMING PRODUCTS LAUNCH DRAWER }
        <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', border: '1px solid #e5e7eb', overflow: 'hidden', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.04)' }}>
          <div style={{ padding: '2rem', textAlign: 'center', backgroundColor: '#fff7ed' }}>
            <span style={{ backgroundColor: '#ea580c', color: 'white', padding: '0.3rem 0.8rem', borderRadius: '4px', fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase' }}>
              Teaser Alert
            </span>
            <h2 style={{ color: '#c2410c', fontSize: '1.8rem', margin: '0.5rem 0 0.25rem 0', fontWeight: '800' }}>Coming Soon</h2>
            <p style={{ color: '#6b7280', margin: '0', fontSize: '0.95rem' }}>Something Natural. Something Transformational.</p>
          </div>

          { Displaying WhatsApp Image 2026-06-12 at 11.11.26 AM (1).jpg }
          <div style={{ width: '100%', height: '500px', backgroundColor: '#f9fafb', display: 'flex', justifyContent: 'center', padding: '1rem' }}>
            <img 
              src= {`${import.meta.env.BASE_URL}images/product-launch-teaser.jpg`} 
              alt="Vasani Veda Product Launch Teaser" 
              style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}
            />
          </div>

          <div style={{ padding: '2.5rem', textAlign: 'center' }}>
            <h4 style={{ color: '#065f46', margin: '0 0 0.75rem 0', fontSize: '1.2rem', fontWeight: '800' }}>
              Stay Tuned for Pure Aesthetics
            </h4>
            <p style={{ color: '#4b5563', lineHeight: '1.6', fontSize: '0.95rem', margin: '0 0 2rem 0' }}>
              We are working behind the scenes to launch a complete specialized range of organic clinical jars, scalp serums, and skin rejuvenation products formulated directly under the guidance of Dr. Preeti Vasani.
            </p>
            
            <div style={{ backgroundColor: '#fdf8f6', border: '1px dashed #f59e0b', padding: '1rem', borderRadius: '8px', color: '#b45309', fontWeight: '600', fontSize: '0.9rem' }}>
              💬 Want early priority access? Let us know on your next clinic appointment!
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}*/




import { useEffect, useState } from "react";

export default function Product() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:8080/api/all")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  }, []);
  
  if (loading) {
      return <h2 style={{ textAlign: "center" }}>Loading...</h2>;
    }

    if (products.length === 0) {
      return <p style={{ textAlign: "center" }}>No products found</p>;
    }
  
  return (
    <div
      style={{
        padding: "4rem 2rem",
        maxWidth: "1200px",
        margin: "0 auto",
        fontFamily: "sans-serif",
        color: "#1f2937",
      }}
    >
      {/* HEADER */}
      <div style={{ textAlign: "center", marginBottom: "4rem" }}>
        <h1 style={{ color: "#065f46", fontSize: "2.5rem", fontWeight: "800" }}>
          Vasani Veda Formulations
        </h1>
        <p style={{ color: "#6b7280" }}>
          Explore our professionally prepared skincare solutions
        </p>
      </div>

      {/* PRODUCTS GRID */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(450px, 1fr))",
          gap: "4rem",
        }}
      >
        {products.map((p) => (
          <div
            key={p.id}
            style={{
              backgroundColor: "#fff",
              borderRadius: "16px",
              border: "1px solid #e5e7eb",
              boxShadow: "0 10px 15px rgba(0,0,0,0.05)",
              overflow: "hidden",
            }}
          >
            {/* TITLE */}
			<div
			  style={{
			    padding: "2rem",
			    textAlign: "center",
			    backgroundColor: "#f0fdf4", // light background
			    borderRadius: "12px"
			  }}
			>
			  <h2 style={{ color: "#065f46", fontSize: "1.8rem", marginBottom: "0.5rem" }}>
			    {p.title}
			  </h2>

			  <p
			    style={{
			      color: "#b45309",
			      fontStyle: "italic",
			      margin: 0,
			      fontSize: "0.95rem"
			    }}
			  >
			    {p.tagline}
			  </p>
			</div>

            {/* IMAGE */}
            <div
              style={{
                width: "100%",
                height: "500px",
                display: "flex",
                justifyContent: "center",
                padding: "1rem",
                backgroundColor: "#f9fafb",
              }}
            >
              <img
                src={`${import.meta.env.BASE_URL}images/${p.imageName}`}
                alt={p.title}
				
                style={{
                  maxHeight: "100%",
                  maxWidth: "100%",
                  objectFit: "contain",
                  borderRadius: "8px",
                }}
              />
            </div>

            {/* DESCRIPTION (optional if backend gives it) */}
			<div style={{ padding: "2rem" }}>
			  <div
			    style={{ color: "#4b5563", lineHeight: "1.6" }}
			    dangerouslySetInnerHTML={{
			      __html: p.description ? String(p.description) : ""
			    }}
			  />
			</div>
          </div>
        ))}
      </div>
    </div>
  );
  }