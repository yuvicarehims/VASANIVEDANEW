// // src/components/Footer.jsx
// import { Link } from 'react-router-dom';

// export default function Footer() {
//   return (
//     <footer style={{ backgroundColor: '#111827', color: '#9ca3af', paddingTop: '4rem', paddingBottom: '2rem', fontSize: '0.9rem', fontFamily: 'sans-serif' }}>
//       <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem' }}>
        
//         <div style={{ 
//           display: 'grid', 
//           gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
//           gap: '3rem',
//           marginBottom: '3rem'
//         }}>
          
//           {/* Corporate Column */}
//           <div>
//             <h3 style={{ color: '#ffffff', fontSize: '1.2rem', marginBottom: '1rem', fontWeight: 'bold' }}>Natraj Panchkarma</h3>
//             <p style={{ lineHeight: '1.6', color: '#cbd5e1', margin: '0' }}>
//               Combining clinical medical excellence with a caring and empathetic approach to deliver comprehensive, holistic healthcare solutions centered entirely around individual patient recovery trajectories.
//             </p>
//           </div>

//           {/* Quick Links */}
//           <div>
//             <h3 style={{ color: '#ffffff', fontSize: '1.1rem', marginBottom: '1rem', fontWeight: 'bold' }}>Patient Resources</h3>
//             <ul style={{ listStyle: 'none', padding: '0', margin: '0', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
//               <li><Link to="/" style={{ color: '#9ca3af', textDecoration: 'none' }}>Home</Link></li>
//               <li><Link to="/treatments" style={{ color: '#9ca3af', textDecoration: 'none' }}>Therapies &amp; Treatments</Link></li>
//               <li><Link to="/diet" style={{ color: '#9ca3af', textDecoration: 'none' }}>Ayurvedic Diet Guide</Link></li>
//               <li><Link to="/doctors" style={{ color: '#9ca3af', textDecoration: 'none' }}>Our Expert Panel</Link></li>
//               <li><Link to="/contact" style={{ color: '#34d399', textDecoration: 'none', fontWeight: 'bold' }}>Book Consultation</Link></li>
//             </ul>
//           </div>

//           {/* Direct Communication Channels */}
//           <div>
//             <h3 style={{ color: '#ffffff', fontSize: '1.1rem', marginBottom: '1rem', fontWeight: 'bold' }}>Contact Channels</h3>
//             <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.9rem' }}>
//               <p style={{ margin: '0' }}>📞 <strong>Phone:</strong> 9370220574</p>
//               <p style={{ margin: '0' }}>🟢 <strong>WhatsApp:</strong> 9370220574</p>
//               <p style={{ margin: '0' }}>📩 <strong>Email:</strong> natrajpanchkarma@gmail.com</p>
//             </div>
//           </div>

//         </div>

//         {/* Bottom Copyright Bar */}
//         <div style={{ 
//           borderTop: '1px solid #374151',
//           paddingTop: '1.5rem', 
//           display: 'flex', 
//           justifyContent: 'space-between', 
//           alignItems: 'center', 
//           flexWrap: 'wrap', 
//           gap: '1rem',
//           fontSize: '0.8rem',
//           color: '#6b7280'
//         }}>
//           <p style={{ margin: '0' }}>Copyright © 2026 Vasani Veda. All Rights Reserved.</p>
//           <p style={{ margin: '0' }}>Consultations Managed by Dr. Preeti Vasani (Chaudhary)</p>
//         </div>

//       </div>

      
//     </footer>
//   );
// }





// src/components/Footer.jsx
// src/components/Footer.jsx
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer style={{ backgroundColor: '#111827', color: '#9ca3af', paddingTop: '4rem', paddingBottom: '2rem', fontSize: '0.9rem', fontFamily: 'sans-serif' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem' }}>
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
          gap: '3rem',
          marginBottom: '3rem'
        }}>
          
          {/* Corporate Column */}
          <div>
            <h3 style={{ color: '#ffffff', fontSize: '1.2rem', marginBottom: '1rem', fontWeight: 'bold' }}>Natraj Panchkarma</h3>
            <p style={{ lineHeight: '1.6', color: '#cbd5e1', margin: '0' }}>
              Combining clinical medical excellence with a caring and empathetic approach to deliver comprehensive, holistic healthcare solutions centered entirely around individual patient recovery trajectories.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 style={{ color: '#ffffff', fontSize: '1.1rem', marginBottom: '1rem', fontWeight: 'bold' }}>Patient Resources</h3>
            <ul style={{ listStyle: 'none', padding: '0', margin: '0', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <li><Link to="/" style={{ color: '#9ca3af', textDecoration: 'none' }}>Home</Link></li>
              <li><Link to="/treatments" style={{ color: '#9ca3af', textDecoration: 'none' }}>Therapies &amp; Treatments</Link></li>
              <li><Link to="/diet" style={{ color: '#9ca3af', textDecoration: 'none' }}>Ayurvedic Diet Guide</Link></li>
              <li><Link to="/doctors" style={{ color: '#9ca3af', textDecoration: 'none' }}>Our Expert Panel</Link></li>
              <li><Link to="/contact" style={{ color: '#34d399', textDecoration: 'none', fontWeight: 'bold' }}>Book Consultation</Link></li>
            </ul>
          </div>

          {/* Direct Communication Channels */}
          <div>
            <h3 style={{ color: '#ffffff', fontSize: '1.1rem', marginBottom: '1rem', fontWeight: 'bold' }}>Contact Channels</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.9rem' }}>
              <p style={{ margin: '0' }}>📞 <strong>Phone:</strong> 9370220574</p>
              <p style={{ margin: '0' }}>🟢 <strong>WhatsApp:</strong> 9370220574</p>
              <p style={{ margin: '0' }}>📩 <strong>Email:</strong> natrajpanchkarma@gmail.com</p>
            </div>
          </div>

        </div>

        {/* Bottom Copyright Bar with Secure Staff Entrance Link */}
        <div style={{ 
          borderTop: '1px solid #374151',
          paddingTop: '1.5rem', 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          flexWrap: 'wrap', 
          gap: '1rem',
          fontSize: '0.8rem',
          color: '#6b7280'
        }}>
          <div>
            <p style={{ margin: '0' }}>Copyright © 2026 Vasani Veda. All Rights Reserved.</p>
            <Link to="/login" style={{ color: '#4b5563', textDecoration: 'none', fontSize: '0.75rem', display: 'inline-block', marginTop: '0.5rem' }}>
              Staff Portal Login
            </Link>
          </div>
          <p style={{ margin: '0' }}>Consultations Managed by Dr. Preeti Vasani (Chaudhary)</p>
        </div>

      </div>
    </footer>
  );
}