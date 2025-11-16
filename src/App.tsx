import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Contact from './components/Contact';
import Footer from './components/Footer';

// Structured Data for SEO
const structuredData = {
  "@context": "https://schema.org",
  "@type": "ConstructionBusiness",
  "name": "Reconstella",
  "description": "Premium construction services with 20+ years of excellence in residential, commercial, and sustainable building projects.",
  "url": "https://reconstella.com",
  "telephone": "+1-555-123-4567",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "123 Construction Ave",
    "addressLocality": "San Francisco",
    "addressRegion": "CA",
    "postalCode": "94107",
    "addressCountry": "US"
  },
  "openingHours": "Mo-Fr 08:00-18:00",
  "areaServed": "United States",
  "serviceType": [
    "Residential Construction",
    "Commercial Construction", 
    "Renovation Services",
    "Sustainable Building"
  ]
};

function App() {
  return (
    <div className="min-h-screen bg-white">
      {/* Structured Data for SEO */}
      <script type="application/ld+json">
        {JSON.stringify(structuredData)}
      </script>
      
      <Header />
      <Hero />
      <About />
      <Services />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;