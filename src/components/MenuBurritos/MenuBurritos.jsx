import BurritoCard from '../BurritoCard/BurritoCard';
import { useCarrito } from '../../context/useCarrito';
import './MenuBurritos.css';

// Le restamos $20 al precio original
const burritos = [
  { nombre: 'Pollo', precio: 90, precioOriginal: 110 },
  { nombre: 'Arrachera', precio: 110, precioOriginal: 130 },
  { nombre: 'Adobada', precio: 100, precioOriginal: 120 },
  { nombre: 'Natural', precio: 75, precioOriginal: 95 },
];

const burritosLowCarb = [
  { nombre: 'Pollo ', precio: 90, precioOriginal: 110 },
  { nombre: 'Arrachera ', precio: 110, precioOriginal: 130 },
  { nombre: 'Adobada ', precio: 100, precioOriginal: 120 },
  { nombre: 'Natural ', precio: 75, precioOriginal: 95 },
];

const papas = [{ nombre: 'Papas Gajo', precio: 85 }]; // Las papas se quedan igual

const MenuBurritos = ({ onAbrirCarrito }) => {
  const { carrito } = useCarrito();

  return (
    <section className="menu-section" id="menu">
      {/* BANNER DE PROMOCIÓN */}
      <div className="promo-banner">
        <h2>🔥 SÚPER PROMOCIÓN 🔥</h2>
        <p>¡Todos los burritos con descuento de apertura!</p>
      </div>

      <h2>Menú de Burritos</h2>
      <p className="menu-nota">
        Todos incluyen: arroz rojo y frijol · Salsas, aderezos y pico de gallo 
      </p>
      <div className="menu-grid">
        {burritos.map((b, i) => (
          <BurritoCard key={`normal-${i}`} burrito={b} />
        ))}
      </div>

      <div className="lowcarb-seccion">
        <div className="lowcarb-header">
          <h2>Línea Low Carb </h2>
          <p className="menu-nota">
            Sin tortilla · Lechuga, arroz rojo, frijol y jitomate · Salsas, aderezos y pico de gallo 
          </p>
        </div>
        <div className="menu-grid">
          {burritosLowCarb.map((b, i) => (
            <BurritoCard key={`lowcarb-${i}`} burrito={b} esLowCarb />
          ))}
        </div>
      </div>

      {/* ───── PAPAS GAJO ───── */}
      <div className="papas-seccion">
        <div className="papas-header">
          <h2>Para compartir</h2>
          <p className="menu-nota">
            Papas gajo de 250 g (peso en crudo) · Puedes agregar proteína extra (+$15)
          </p>
        </div>
        <div className="menu-grid">
          {papas.map((p, i) => (
            <BurritoCard key={`papas-${i}`} burrito={p} esPapas />
          ))}
        </div>
      </div>

      <button className="btn-carrito-flotante" onClick={onAbrirCarrito}>
        🛒 Ver Carrito ({carrito.length})
      </button>
    </section>
  );
};

export default MenuBurritos;
