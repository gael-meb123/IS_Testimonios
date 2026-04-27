import { useState, useRef, useEffect } from 'react';
import testimonios from './data';
import Testimonial from './components/Testimonial';
import Controls from './components/Controls';
import './styles.css';

export default function App() {
  const [index, setIndex] = useState(0);
  const length = testimonios.length;
  const autoplayRef = useRef(null);

  const next = () => setIndex(prev => (prev + 1) % length);
  const prev = () => setIndex(prev => (prev - 1 + length) % length);
  
  const random = () => {
    let r = Math.floor(Math.random() * length);
    if (r === index) r = (r + 1) % length;
    setIndex(r);
  };

  return (
    <main className="app">
      <h1>Testimonios</h1>
      <div className="card-container">
        <Testimonial item={testimonios[index]} />
      </div>
      <Controls onPrev={prev} onNext={next} onRandom={random} />
    </main>
  );
}