// src/components/Navbar.jsx
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { getWebsiteContent } from '../services/websiteContent';

export default function Navbar() {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const content = getWebsiteContent();
  const [popupOpen, setPopupOpen] = useState(false);

  return (
    <nav style={{ backgroundColor: '#ffffff', color: '#be185d', position: 'sticky', top: '0', zIndex: '100', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)', borderBottom: '1px solid #fbcfe8' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0.75rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>


        {/* HIGH-RES CSS DIGITAL EMBLEM BRANDING */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', color: '#be185d', textDecoration: 'none', fontSize: '1.6rem', fontWeight: 'bold' }}>
          
          {/* Custom Pure-CSS Premium Logo Circle */}
          <div style={{ 
            width: '46px', 
            height: '46px', 
            borderRadius: '50%', 
            backgroundColor: '#fdf2f8', 
            border: '2px solid #be185d', 
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            boxShadow: '0 2px 4px rgba(190,24,93,0.1)',
            overflow: 'hidden'
          }}>
            <span style={{ color: '#be185d', fontSize: '1.35rem', fontWeight: '900', fontFamily: 'serif', letterSpacing: '-2px', position: 'relative', left: '-1px', display: 'inline-block' }}>V</span>
            <span style={{ color: '#db2777', fontSize: '1.15rem', fontWeight: '800', fontFamily: 'serif', position: 'relative', top: '2px', left: '-1px', display: 'inline-block' }}>W</span>
            <div style={{ position: 'absolute', top: '5px', width: '5px', height: '5px', backgroundColor: '#be185d', borderRadius: '50%' }} />
          </div>

          {/* Text Brand Stack */}
          <div style={{ display: 'flex', flexDirection: 'column', lineHeight: '1.1' }}>
            <span style={{ fontSize: '1.45rem', fontWeight: '900', letterSpacing: '0.5px', color: '#be185d' }}>{content.clinicName}</span>
            <span style={{ fontSize: '0.65rem', fontWeight: '700', color: '#db2777', textTransform: 'uppercase', letterSpacing: '1px' }}>{content.tagline}</span>
          </div>

        </Link>
        
        {/* Navigation Item Links Matrix - All Text Set to Dark Pink */}
        <div style={{ display: 'flex', gap: '1.75rem', alignItems: 'center', fontSize: '1rem', position: 'relative' }}>
          <Link to="/" style={{ color: '#be185d', textDecoration: 'none', fontWeight: '600' }}>Home</Link>
          <Link to="/about" style={{ color: '#be185d', textDecoration: 'none', fontWeight: '600' }}>About</Link>
          
          {/* Services Dropdown */}
          <div 
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
            style={{ position: 'relative', cursor: 'pointer', padding: '0.5rem 0', color: '#be185d', fontWeight: '600' }}
          >
            <span>Our Services ▾</span>
            
            {dropdownOpen && (
              <div style={{
                position: 'absolute', top: '100%', left: '0', backgroundColor: 'white', 
                boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)', borderRadius: '6px', 
                padding: '0.5rem 0', minWidth: '180px', display: 'flex', flexDirection: 'column', zIndex: '10',
                border: '1px solid #fbcfe8'
              }}>
                <Link to="/services/ayurvedic" style={{ color: '#1f2937', padding: '0.6rem 1.2rem', textDecoration: 'none', fontSize: '0.95rem', fontWeight: '500' }}>
                  🌿 Ayurvedic
                </Link>
                <Link to="/services/cosmetic-hair" style={{ color: '#1f2937', padding: '0.6rem 1.2rem', textDecoration: 'none', fontSize: '0.95rem', fontWeight: '500' }}>
                  ✨ Cosmetic / Hair
                </Link>
              </div>
            )}
          </div>

          <Link to="/diet" style={{ color: '#be185d', textDecoration: 'none', fontWeight: '600' }}>Ayurvedic Diet</Link>
          <Link to="/blogs" style={{ color: '#be185d', textDecoration: 'none', fontWeight: '600' }}>Blogs</Link>
          <Link to="/photos" style={{ color: '#be185d', textDecoration: 'none', fontWeight: '600' }}>Photos</Link>
          <Link to="/product" style={{ color: '#be185d', textDecoration: 'none', fontWeight: '600' }}>Product</Link>
          <Link to="/testimonials" style={{ color: '#be185d', textDecoration: 'none', fontWeight: '600' }}>Testimonials</Link>
		  <span
		  
		         onClick={() => setPopupOpen(true)}
		         style={{
		           color: "#be185d",
		           cursor: "pointer",
		           fontWeight: "600"
		         }}
		       >
		         Page Edit
		       </span>

		       {popupOpen && (
		         <div
		           style={{
		             position: "fixed",
		             inset: 0,
		             background: "rgba(0,0,0,0.4)",
		             display: "flex",
		             justifyContent: "center",
		             alignItems: "center"
		           }}
		         >
		           <div
		             style={{
		               background: "#fff",
		               width: "300px",
		               borderRadius: "8px",
		               padding: "20px"
		             }}
		           >
		             <h3>Page Edit</h3>

		             <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>

					 <Link
					    to="/upload-image"
					    onClick={() => setPopupOpen(false)}
					    style={{ textDecoration: "none" }}
					  >
					    🖼 Upload Image
					  </Link>

					  <Link
					    to="/upload-blogs"
					    onClick={() => setPopupOpen(false)}
					    style={{ textDecoration: "none" }}
					  >
					    📝 Edit Blogs
					  </Link>

					  <Link
					    to="/upload-pdf"
					    onClick={() => setPopupOpen(false)}
					    style={{ textDecoration: "none" }}
					  >
					    📄 Upload PDF
					  </Link>

					  

		             </div>

		             <br />

		             <button onClick={() => setPopupOpen(false)}>
		               Close
		             </button>

		           </div>
		         </div>
		       )}
		     
          
          {/* High-Contrast Action Button */}
          <Link to="/contact" style={{ color: 'white', textDecoration: 'none', backgroundColor: '#be185d', padding: '0.5rem 1.2rem', borderRadius: '6px', fontWeight: 'bold', boxShadow: '0 2px 4px rgba(190,24,93,0.2)' }}>
            Contact
          </Link>
        </div>

      </div>
    </nav>
  );
}