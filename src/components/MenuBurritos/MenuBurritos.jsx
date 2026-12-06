import BurritoCard from '../BurritoCard/BurritoCard';
import { useCarrito } from '../../context/useCarrito';
import './MenuBurritos.css';

const burritos = [
  { nombre: 'Pollo', proteina: 'Pollo', precio: 100, precioOriginal: 120 },
  { nombre: 'Arrachera', proteina: 'Arrachera', precio: 110, precioOriginal: 130 },
  { nombre: 'Adobada', proteina: 'Adobada', precio: 100, precioOriginal: 120 },
  { nombre: 'Natural', proteina: 'Natural', precio: 85, precioOriginal: 95 },
];

const burritosLowCarb = [
  { nombre: 'Pollo ', proteina: 'Pollo', precio: 100, precioOriginal: 120 },
  { nombre: 'Arrachera ', proteina: 'Arrachera', precio: 110, precioOriginal: 130 },
  { nombre: 'Adobada ', proteina: 'Adobada', precio: 100, precioOriginal: 120 },
  { nombre: 'Natural ', proteina: 'Natural', precio: 85, precioOriginal: 95 },
];

const papas = [{ nombre: 'Papas Gajo', precio: 85 }];

const MenuBurritos = ({ onAbrirCarrito }) => {
  const { carrito } = useCarrito();

  return (
    <section className="menu-section" id="menu">
      {/* BANNER DE PROMOCIÓN */}
      <div className="promo-banner">
        <h2>🔥 SÚPER PROMOCIÓN 🔥</h2>
        <p>¡Todos los burritos con $20 de descuento!</p>
      </div>

      <h2>Menú de Burritos</h2>
      <p className="menu-nota">
        Todos incluyen: arroz rojo y frijol · Salsas, aderezos y pico de gallo (1 de cada uno gratis)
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
            Sin tortilla · Lechuga, arroz rojo, frijol y jitomate · Salsas, aderezos y pico de gallo (1 de cada uno gratis)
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
