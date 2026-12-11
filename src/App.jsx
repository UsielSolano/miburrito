import { useState } from 'react';
import { CarritoProvider } from './context/CarritoProvider';
import Hero from './components/Hero/Hero';

import MenuBurritos from './components/MenuBurritos/MenuBurritos';
import Footer from './components/Footer/Footer';
import CarritoModal from './components/CarritoModal/CarritoModal';
import './App.css';
import Proximamente from './components/Proximamente/Proximamente';

function App() {
  const [carritoAbierto, setCarritoAbierto] = useState(false);

  return (
    <CarritoProvider>
      <div className="app">
        <Hero />
        <MenuBurritos onAbrirCarrito={() => setCarritoAbierto(true)} />
        <Proximamente />
        <Footer />
        {carritoAbierto && <CarritoModal onCerrar={() => setCarritoAbierto(false)} />}
      </div>
    </CarritoProvider>
  );
}

export default App;
