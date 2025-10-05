import React from 'react';
import Banner from './components/Banner';
import About from './components/About';
import Products from './components/Products';
import Contact from './components/Contact';
import React from 'react';

function App() {
  return (
    <div>
      <Banner />
      <About />
      <Products />
      <Contact />
    </div>
  );
}

export default App;
function About() {
    return (
        <div>
            <h1>About Us</h1>
            <p>This is the  About Section </p>

        </div>
    );
}
export default About;
