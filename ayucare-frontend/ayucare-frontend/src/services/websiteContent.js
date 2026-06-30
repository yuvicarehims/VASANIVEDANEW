// src/services/websiteContent.js

const defaultContent = {
  clinicName: "Vasani Veda",
  tagline: "Ayurveda & Aesthetics",
  contact: {
    phone: "9370220574",
    whatsapp: "9370220574",
    email: "natrajpanchkarma@gmail.com",
    address: "1st Floor, Dravya Pride Apartment, Beside Hanuman Mandir, Chota Tajbagh road, Sakkardara, Nagpur, 440024",
    timings: "11:00 am to 8:00 pm (Monday to Saturday)"
  },
  about: {
    title: "A Legacy of Care & Trust",
    description: "Originally established as a trusted local healing center by Dr. Shankar Chaudhary, our practice has spent over three decades restoring health to the community. Today, his daughter, Dr. Preeti Vasani (Chaudhary), carries this rich multi-generational expertise forward under our updated clinical name—Vasani Veda."
  },
  heroSlides: [
    { id: 1, tag: "DISCOVER NATURAL HEALING", title: "Pure Authentic Ayurvedic Care", desc: "Ayurveda is the science of life beholding magical healing powers for body, mind, and heart." },
    { id: 2, tag: "DIET & NUTRITION", title: "Healthy Eating Habits", desc: "Deepen your wellness with balancing diets designed specifically around your body's Prakriti requirements." }
  ]
};

export const getWebsiteContent = () => {
  const data = localStorage.getItem('vv_website_content');
  return data ? JSON.parse(data) : defaultContent;
};

export const updateWebsiteContent = (newContent) => {
  localStorage.setItem('vv_website_content', JSON.stringify(newContent));
};