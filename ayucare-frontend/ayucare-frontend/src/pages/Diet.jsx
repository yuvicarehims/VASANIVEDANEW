// src/pages/Diet.jsx

export default function Diet() {
  
  // Array updated with specific professional background images matching each recipe type
  const recipes = [
    {
      title: "Ayurvedic Pizza Recipe",
      benefits: "Keeps a perfect balance of Vata, Pitta, and Kapha doshas. The vegetables serve the best platter to balance Kapha, thin crust with greens balances Pitta, and olive oil balances Vata.",
      tag: "Tridoshic Balance",
      icon: "🍕",
      bgImage: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80"
    },
    {
      title: "Ayurvedic Recipe for Apple Pancake",
      benefits: "Wholesome, delicious food providing rich nutrients while working to balance lost doshas. Rich source of vitamins, minerals, calcium, iron, and riboflavin.",
      tag: "Nutrient Rich",
      icon: "🥞",
      bgImage: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=600&q=80"
    },
    {
      title: "Basmati Rice Pilaf with Dried Fruits",
      benefits: "Rich Satvik diet that stimulates taste buds while providing the highest level of nourishment. Mainly works to balance Vata and Pitta doshas while boosting overall immunity.",
      tag: "Satvik Diet",
      icon: "🍚",
      bgImage: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=600&q=80"
    },
    {
  title: "Kale Chips with Pine Nuts",
  benefits: "Nutrient-rich alternative to promote healthy heart and bones. Pine nuts are loaded with Vitamin E, Vitamin K, copper, iron, and manganese to strengthen the cardiovascular system.",
  tag: "Cardio Health",
  icon: "🥬",
  bgImage: "https://images.unsplash.com/photo-1606787366850-de6330128bfc?auto=format&fit=crop&w=600&q=80" // 🔥 Updated Link
},
    {
      title: "Pistachio Date Bread",
      benefits: "Infused with traditional herbs and spices. Perfect nutritional support for managing blood sugar levels, reducing blood pressure, boosting brain performance, and optimizing cholesterol.",
      tag: "Therapeutic",
      icon: "🍞",
      bgImage: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80"
    },
    {
      title: "Ayurvedic Recipe of Bulgur Wheat Salad",
      benefits: "Holds great clinical importance to restore the balance of Vata, Pitta, and Kapha doshas. Delivers an array of vital minerals like magnesium, manganese, and iron.",
      tag: "Dosha Restorative",
      icon: "🥗",
      bgImage: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80"
    },
    {
      title: "How to Make Kitchari the Ayurvedic Way",
      benefits: "Wholesome cleansing food for toddlers and adults. Full boost of nutrition and physical strength where dal adds proteins, vegetables add vitamins, and rice offers tridoshic balance.",
      tag: "Core Cleansing",
      icon: "🍲",
      bgImage: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80"
    },
    {
      title: "Ayurvedic Recipe of Summer Pasta",
      benefits: "Perfect recipe for managing Kapha imbalances. Helps protect against gastrointestinal problems, joint pain, emotional disturbances, respiratory issues, and metabolic distress.",
      tag: "Kapha Management",
      icon: "🍝",
      bgImage: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&w=600&q=80"
    },
    {
      title: "Apple Pie with Granola Crust",
      benefits: "Wonderful combination of essential micro-nutrients like zinc, selenium, fiber, and flavonoids. Reduces chronic health risks while improving the overall nervous system.",
      tag: "Neurological Support",
      icon: "🥧",
      bgImage: "https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=600&q=80"
    },
    {
      title: "Stewed Apples and Pears",
      benefits: "Combines unique values to lower indicators of systemic issues. Fruitful in relieving chronic fatigue, minimizing skin disorders, and protecting cognitive/neurological longevity.",
      tag: "Cognitive Wellness",
      icon: "🍎",
      bgImage: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=600&q=80"
    },
    {
      title: "Rustic Polenta Muffins with Pine Nuts",
      benefits: "Healthy, highly satiating recipe containing Vitamin A, C, zeaxanthin, and lutein. Perfect safe option for people experiencing celiac sensitivities and supports clean weight loss.",
      tag: "Gluten-Free Care",
      icon: "🧁",
      bgImage: "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=600&q=80"
    },
    {
  title: "Sweet Potato with Kale and Ginger",
  benefits: "Keeps hunger satisfied cleanly. Sweet potatoes are packed with dietary fiber and are exceptionally easy to digest, which stabilizes glycemic values for diabetic wellness.",
  tag: "Digestive Fire",
  icon: "🍠",
  bgImage: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80" // 🔥 Updated Link
},
    {
      title: "The Tempting Ayurvedic Masala Rice",
      benefits: "Loaded with antioxidant and anti-inflammatory properties that activate healthy perspiration to clear body heat during warm seasons, backed by easily digestible energy.",
      tag: "Seasonal Detox",
      icon: "🌶️",
      bgImage: "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=600&q=80"
    }
  ];

  return (
    <div style={{ fontFamily: 'sans-serif', color: '#1f2937', paddingBottom: '5rem', width: '100%' }}>
      
      {/* 1. TOP INFORMATION BANNER SECTION */}
      <section style={{ backgroundColor: '#f0fdf4', padding: '4.5rem 2rem', borderBottom: '1px solid #d1fae5', textAlign: 'center' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <span style={{ color: '#059669', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.1em', fontSize: '0.9rem' }}>
            Dietary Science (Ahara)
          </span>
          <h1 style={{ color: '#065f46', fontSize: '2.75rem', margin: '0.75rem 0 1.5rem 0', fontWeight: '800' }}>
            What Is the Ayurvedic Diet?
          </h1>
          <p style={{ color: '#374151', fontSize: '1.15rem', lineHeight: '1.7', marginBottom: '1.5rem' }}>
            Ayurveda is the science of life beholding magical healing powers for body, mind, and heart. Deep in the roots of Indian culture and tradition, is the strong belief that this traditional mode of treatment is a miraculous cure for all health ailments. AyuCare is a firm believer, follower, and reflection of this age-old science of Ayurveda.
          </p>
          <p style={{ color: '#4b5563', fontSize: '1.1rem', lineHeight: '1.7', borderTop: '1px dashed #a7f3d0', paddingTop: '1.5rem' }}>
            It works as an initiative for rejuvenation, self-realization, and complete well-being through various Ayurvedic Panchakarma treatments, massage therapies, Ayurvedic diet, and yoga sessions for a comprehensive healing effect. Be it paralysis, fluctuating blood pressure, cholesterol issues, kidney problems, arthritis, or any sort of mental disturbances, Ayurveda has an answer to all.
          </p>
        </div>
      </section>

      {/* 2. HOW IT WORKS & GUIDELINES ZONE */}
      <section style={{ maxWidth: '1200px', margin: '4rem auto 0 auto', padding: '0 2rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', alignItems: 'center', backgroundColor: '#fafaf9', padding: '2.5rem', borderRadius: '12px', border: '1px solid #e7e5e4' }}>
          <div>
            <h2 style={{ color: '#065f46', fontSize: '1.75rem', fontWeight: '700', marginBottom: '1rem' }}>How it works?</h2>
            <p style={{ color: '#4b5563', lineHeight: '1.6', fontSize: '1rem' }}>
              Every item consumed directly interacts with your internal digestive fire (Agni). By eating foods that match your dynamic metabolic state, you stop the formation of metabolic waste deposits (Ama) and fuel continuous cellular generation.
            </p>
          </div>
          <div style={{ borderLeft: '4px solid #059669', paddingLeft: '2rem' }}>
            <h2 style={{ color: '#065f46', fontSize: '1.75rem', fontWeight: '700', marginBottom: '1rem' }}>What to Eat?</h2>
            <p style={{ color: '#4b5563', lineHeight: '1.6', fontSize: '1rem' }}>
              Once you have determined your dominant dosha, you can create meals around foods that will help nourish your body and balance your energy. Meals are structured using wholesome, clean, Satvik elements to restore physical resilience.
            </p>
          </div>
        </div>
      </section>

      {/* 3. DYNAMIC RECIPES DASHBOARD GRID WITH DARK GRADIENT CARDS */}
      <section style={{ maxWidth: '1200px', margin: '4rem auto 0 auto', padding: '0 2rem' }}>
        <div style={{ marginBottom: '2.5rem' }}>
          <h2 style={{ color: '#065f46', fontSize: '2rem', fontWeight: '800', margin: '0' }}>
            Therapeutic Recipes &amp; Nutritional Formulations
          </h2>
          <p style={{ color: '#6b7280', marginTop: '0.25rem' }}>
            Explore how traditional wellness dishes act directly as targeted health remedies.
          </p>
        </div>

        {/* The updated high-contrast background grid layout */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', 
          gap: '2rem' 
        }}>
          {recipes.map((item, index) => (
            <div 
              key={index}
              style={{ 
                backgroundImage: `url(${item.bgImage})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                borderRadius: '16px', 
                border: '1px solid #374151', 
                boxShadow: '0 10px 15px -3px rgba(0,0,0,0.3)',
                overflow: 'hidden',
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                height: '420px' // Keeps everything perfectly uniform on desktop displays
              }}
            >
              {/* Dark gradient overlay layer: Transparent at the top, rich dark color at the bottom */}
              <div style={{
                background: 'linear-gradient(to bottom, rgba(0, 0, 0, 0.3) 0%, rgba(0, 0, 0, 0.85) 100%)',
                padding: '2rem',
                height: '100%',
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                flexGrow: 1
              }}>
                
                {/* Top Section: Badges and Icons */}
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                    <span style={{ backgroundColor: '#065f46', color: '#a7f3d0', fontSize: '0.75rem', fontWeight: '700', padding: '0.3rem 0.75rem', borderRadius: '9999px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                      {item.tag}
                    </span>
                    <span style={{ fontSize: '2rem', filter: 'drop-shadow(0px 2px 4px rgba(0,0,0,0.5))' }}>{item.icon}</span>
                  </div>
                  
                  {/* Clean white text to drop shadow overlay layer */}
                  <h3 style={{ color: '#ffffff', fontSize: '1.4rem', fontWeight: '800', margin: '0 0 0.85rem 0', lineHeight: '1.3', textShadow: '0 2px 4px rgba(0,0,0,0.6)' }}>
                    {item.title}
                  </h3>
                  
                  <p style={{ color: '#e5e7eb', fontSize: '0.95rem', lineHeight: '1.6', margin: '0', fontWeight: '500', textShadow: '0 1px 3px rgba(0,0,0,0.5)' }}>
                    {item.benefits}
                  </p>
                </div>

                {/* Bottom Section: Interactive Action Link */}
                <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.2)', paddingTop: '1rem' }}>
                  <span 
                    style={{ fontSize: '0.9rem', color: '#34d399', fontWeight: '700', cursor: 'pointer', display: 'inline-block', textShadow: '0 1px 2px rgba(0,0,0,0.5)' }} 
                    onClick={() => alert(`Opening preparation guide for ${item.title}`)}
                  >
                    View Complete Preparation Guide →
                  </span>
                </div>

              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}