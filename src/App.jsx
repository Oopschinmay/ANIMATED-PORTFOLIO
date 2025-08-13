import React from 'react';
import './app.scss';
import Navbar from './Components/Navbar/Navbar';
import Hero from './Components/hero/Hero';
import Parallax from './Components/parallax/Parallax';
import Services from './Components/services/Services';
import Portfolio from './Components/portfolio/Portfolio';
import Contact from './Components/contact/Contact';

const App = () => {
  return (
  <>
<div>
  <section id='Homepage'>
    <Navbar/>
    <Hero/>
  </section>
  <section id='Services'><Parallax type="services"/> </section>
  <section id='About'> <Services/> </section>
  <section id='Portfolio'> <Parallax type="portfolio"/> </section>
  <Portfolio/>
  <section id='Contacts'>
    <Contact/>
  </section>
</div>
  </>
  );
};

export default App;
