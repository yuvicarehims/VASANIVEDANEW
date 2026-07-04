// // src/App.jsx
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import Navbar from './components/Navbar';
// import Footer from './components/Footer';
// import Home from './pages/Home';
// import Diet from './pages/Diet';
// import Doctors from './pages/Doctors';
// import Contact from './pages/Contact';

// // 1. IMPORT YOUR NEW ACTUAL FILES HERE 
// import AyurvedicServices from './pages/AyurvedicServices';
// import CosmeticServices from './pages/CosmeticServices';
// import Testimonials from './pages/ ';   
// import Product from './pages/Product'; 
// import About from './pages/About'; 
// import Blogs from './pages/Blogs'; 
// import Photos from './pages/Photos'; // 👈 Added your brand new photos page import here

// function App() {
//   return (
//     <Router>
//       <Navbar />

//       <div style={{ width: '100%', minHeight: '85vh', backgroundColor: '#f9fafb' }}>
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/about" element={<About />} />
//           <Route path="/services/ayurvedic" element={<AyurvedicServices />} />
//           <Route path="/services/cosmetic-hair" element={<CosmeticServices />} />
//           <Route path="/diet" element={<Diet />} />
//           <Route path="/blogs" element={<Blogs />} />
          
//           {/* 2. ADD THIS PATH RIGHT HERE FOR THE GALLERY ACCESSIBILITY */}
//           <Route path="/photos" element={<Photos />} />
          
//           <Route path="/product" element={<Product />} />
//           <Route path="/testimonials" element={<Testimonials />} />
//           <Route path="/doctors" element={<Doctors />} />
//           <Route path="/contact" element={<Contact />} />
//         </Routes>
//       </div>

//       <Footer />
//     </Router>
//   );
// }

// export default App;






// src/App.jsx
import { Routes, Route, Navigate } from 'react-router-dom';
//import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Diet from './pages/Diet';
import Doctors from './pages/Doctors';
import Contact from './pages/Contact';
import Piya from './pages/Piya';
import UploadImage from './pages/UploadImage';
import UploadBlogs from './pages/Uploadblogs';

// Content Views
import AyurvedicServices from './pages/AyurvedicServices';
import CosmeticServices from './pages/CosmeticServices';
import Testimonials from './pages/Testimonials'; 
import Product from './pages/Product'; 
import About from './pages/About'; 
import Blogs from './pages/Blogs'; 
import Photos from './pages/Photos'; 

// Administrative Management Layout Sheets
import Login from './pages/Login'; 
import AdminDashboard from './pages/AdminDashboard';   
import AdminAppointments from './pages/AdminAppointments'; 
import AdminBlogs from './pages/AdminBlogs';       
import AdminSettings from './pages/AdminSettings'; // ✅ Added Content Manager page import
import { useEffect, useState } from "react";
// Authentication Router Guard Component
function ProtectedAdminRoute({ children }) {
  const isAuthenticated = localStorage.getItem('isAdminAuthenticated') === 'true';
  return isAuthenticated ? children : <Navigate to="/login" replace />;
}

function App() {
	
	const [message, setMessage] = useState("");

	useEffect(() => {

	  fetch("http://localhost:8080/api/hello")
	    .then(res => res.text())
	    .then(data => setMessage(data));

	}, []);
	
  return (
	
	
    <>
	<h2>{message}</h2>
	     
      <Navbar />

      <div style={{ width: '100%', minHeight: '85vh', backgroundColor: '#f9fafb' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services/ayurvedic" element={<AyurvedicServices />} />
          <Route path="/services/cosmetic-hair" element={<CosmeticServices />} />
          <Route path="/diet" element={<Diet />} />
          <Route path="/blogs" element={<Blogs />} />
          <Route path="/photos" element={<Photos />} />
          <Route path="/product" element={<Product />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/doctors" element={<Doctors />} />
		  <Route path="/hello1" element={<Piya />} />
          <Route path="/contact" element={<Contact />} />
		  <Route path="/upload-image" element={<UploadImage />} />
		  <Route path="/upload-blog" element={<UploadBlogs />} />

          <Route path="/login" element={<Login />} />

          <Route
            path="/admin/dashboard"
            element={
              <ProtectedAdminRoute>
                <AdminDashboard />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/admin/appointments"
            element={
              <ProtectedAdminRoute>
                <AdminAppointments />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/admin/blogs"
            element={
              <ProtectedAdminRoute>
                <AdminBlogs />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/admin/settings"
            element={
              <ProtectedAdminRoute>
                <AdminSettings />
              </ProtectedAdminRoute>
            }
          />
        </Routes>
      </div>

      <Footer />
    </>
	
	
  );
}

export default App;