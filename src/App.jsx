import React from 'react';
import Navbar from './components/common/Navbar';
import Hero from './sections/Hero/Hero';
import About from './sections/About/About';
import SliderSection from './sections/Services/SliderSection';
import Contact from './sections/Contact/Contact';
import Footer from './sections/Footer/Footer';
import WhatsAppChat from './components/ui/WhatsAppChat';


function App() {
  return (
    <div className="bg-background ">
 
      <Navbar />
        <Hero />
        <About />
        <SliderSection />
        <Contact />
      <Footer />
      <WhatsAppChat />
    </div>
  );
}

export default App;
