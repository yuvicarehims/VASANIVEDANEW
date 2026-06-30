// src/pages/Blogs.jsx

export default function Blogs() {
  // Collection of authentic clinical articles matching the medical standard of Natraj Ayurved
  const blogPosts = [
    {
      id: 1,
      title: "Understanding Panchakarma: The Science of Cellular Detoxification",
      summary: "Explore how classical therapies like Vamana and Virechana eliminate deep-seated tissue toxins (Ama) to systematically restore biological equilibrium and boost metabolic immunity.",
      tag: "Panchakarma Science",
      date: "June 08, 2026",
      readTime: "5 min read",
      image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=500&q=80"
    },
    {
      id: 2,
      title: "Holistic Hair Care: Rejuvenating Roots from the Inside Out",
      summary: "Surface-level treatments aren't enough. Discover Dr. Preeti Vasani's approach to neutralizing hair loss and premature graying using therapeutic oils and target dietary modifications.",
      tag: "Cosmetic & Hair",
      date: "May 24, 2026",
      readTime: "4 min read",
      image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=500&q=80"
    },
    {
      id: 3,
      title: "The Golden Rule of Digestion: Balancing Your Internal Fire (Agni)",
      summary: "In Ayurveda, strong digestion is the foundation of total health. Learn how custom-tailored meals and lifestyle adjustments protect your digestive lining from metabolic chronic illness.",
      tag: "Diet & Nutrition",
      date: "May 11, 2026",
      readTime: "6 min read",
      image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=500&q=80"
    }
  ];

  return (
    <div style={{ padding: '4rem 2rem', maxWidth: '1200px', margin: '0 auto', fontFamily: 'sans-serif', color: '#1f2937' }}>
      
      {/* Page Header */}
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <span style={{ color: '#059669', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.05em', fontSize: '0.9rem' }}>
          Educational Resources
        </span>
        <h1 style={{ color: '#065f46', fontSize: '2.5rem', margin: '0.5rem 0 0.75rem 0', fontWeight: '800' }}>
          Ayurvedic Case Studies &amp; Health Insights
        </h1>
        <p style={{ color: '#6b7280', fontSize: '1.1rem', maxWidth: '700px', margin: '0 auto', lineHeight: '1.6' }}>
          Stay updated with empirical healthcare advice, clinical wellness practices, and preventative therapies tailored by Dr. Preeti Vasani.
        </p>
      </div>

      {/* Grid Layout for Articles */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
        gap: '2.5rem' 
      }}>
        {blogPosts.map((post) => (
          <div 
            key={post.id}
            style={{ 
              backgroundColor: 'white', 
              borderRadius: '12px', 
              border: '1px solid #e5e7eb', 
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column'
            }}
          >
            {/* Post Thumbnail image container */}
            <div style={{ height: '200px', width: '100%', backgroundColor: '#f3f4f6' }}>
              <img 
                src={post.image} 
                alt={post.title} 
                style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
              />
            </div>

            {/* Post Content Metadata Area */}
            <div style={{ padding: '1.5rem', flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                  <span style={{ backgroundColor: '#e6f4ea', color: '#137333', fontSize: '0.75rem', fontWeight: '700', padding: '0.25rem 0.6rem', borderRadius: '4px', textTransform: 'uppercase' }}>
                    {post.tag}
                  </span>
                  <span style={{ fontSize: '0.8rem', color: '#6b7280', fontWeight: '500' }}>{post.readTime}</span>
                </div>

                <h3 style={{ color: '#065f46', margin: '0 0 0.75rem 0', fontSize: '1.25rem', fontWeight: '800', lineHeight: '1.4' }}>
                  {post.title}
                </h3>
                
                <p style={{ color: '#4b5563', fontSize: '0.92rem', lineHeight: '1.6', margin: '0 0 1.5rem 0' }}>
                  {post.summary}
                </p>
              </div>

              {/* Bottom footer elements mapping */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #f3f4f6', paddingTop: '1rem', marginTop: 'auto' }}>
                <span style={{ fontSize: '0.82rem', color: '#6b7280', fontWeight: '500' }}>Published: {post.date}</span>
                <span 
                  style={{ fontSize: '0.9rem', color: '#059669', fontWeight: '700', cursor: 'pointer' }}
                  onClick={() => alert(`Opening comprehensive article view for: ${post.title}`)}
                >
                  Read Article →
                </span>
              </div>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}