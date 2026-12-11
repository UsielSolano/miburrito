import { useState } from 'react';
import { useCarrito } from '../../context/useCarrito';
import './BurritoCard.css';

import cruda1 from '../../assets/Papas/CRUDA1.webp';
import cruda2 from '../../assets/Papas/CRUDA2.webp';
import cruda3 from '../../assets/Papas/CRUDA3.webp';
import horno1 from '../../assets/Papas/HORNO1.webp';
import horno2 from '../../assets/Papas/HORNO2.webp';
import horno3 from '../../assets/Papas/HORNO3.webp';
import horno4 from '../../assets/Papas/HORNO4.webp';

const EXTRAS_PROTEINA = ['Pollo', 'Arrachera', 'Adobada'];
const SALSAS = ['Roja', 'Verde'];
const ADEREZOS = ['Ranch', 'Chipotle'];
const COSTO_EXTRA = 15;

const IMAGENES_PAPAS = [cruda1, cruda2, cruda3, horno1, horno2, horno3, horno4];

const BurritoCard = ({ burrito, esPapas = false }) => {
  const { agregarAlCarrito } = useCarrito();
  const [modalAbierto, setModalAbierto] = useState(false);
  const [cantidad, setCantidad] = useState(1);
  const [extraProteina, setExtraProteina] = useState('');
  const [esLowCarb, setEsLowCarb] = useState(false); // NUEVO ESTADO
  const [imgActual, setImgActual] = useState(0);

  const [salsas, setSalsas] = useState({ Roja: 0, Verde: 0 });
  const [aderezos, setAderezos] = useState({ Ranch: 0, Chipotle: 0 });
  const [picoDeGallo, setPicoDeGallo] = useState(0);

  // ── Cálculo de costos ──
  const totalSalsas = salsas.Roja + salsas.Verde;
  const totalAderezos = aderezos.Ranch + aderezos.Chipotle;

  const salsasDeMas = Math.max(0, totalSalsas - 1);
  const aderezosDeMas = Math.max(0, totalAderezos - 1);
  const picoDeMas = Math.max(0, picoDeGallo - 1);

  const costoExtraSalsas = salsasDeMas * COSTO_EXTRA;
  const costoExtraAderezos = aderezosDeMas * COSTO_EXTRA;
  const costoExtraPico = picoDeMas * COSTO_EXTRA;
  const costoExtraProteina = extraProteina ? COSTO_EXTRA : 0;

  // Si decides cobrar extra por low carb, agrégalo aquí:
  // const costoLowCarb = esLowCarb ? 15 : 0;

  const costoExtrasPorUnidad =
    costoExtraSalsas + costoExtraAderezos + costoExtraPico + costoExtraProteina; // + costoLowCarb

  const precioUnitario = burrito.precio + costoExtrasPorUnidad;
  const precioTotal = precioUnitario * cantidad;

  // ── Handlers ──
  const cambiarSalsa = (tipo, delta) => {
    setSalsas((prev) => ({ ...prev, [tipo]: Math.max(0, prev[tipo] + delta) }));
  };

  const cambiarAderezo = (tipo, delta) => {
    setAderezos((prev) => ({ ...prev, [tipo]: Math.max(0, prev[tipo] + delta) }));
  };

  const cambiarPico = (delta) => {
    setPicoDeGallo((prev) => Math.max(0, prev + delta));
  };

  const resetModal = () => {
    setCantidad(1);
    setExtraProteina('');
    setEsLowCarb(false);
    setSalsas({ Roja: 0, Verde: 0 });
    setAderezos({ Ranch: 0, Chipotle: 0 });
    setPicoDeGallo(0);
  };

  const handleAgregar = () => {
    if (totalSalsas === 0) {
      alert('Elige al menos 1 salsa');
      return;
    }
    if (totalAderezos === 0) {
      alert('Elige al menos 1 aderezo');
      return;
    }

    const item = {
      id: `${Date.now()}-${Math.random()}`,
      nombre: burrito.nombre,
      precioBase: burrito.precio,
      esLowCarb,
      esPapas,
      extraProteina: extraProteina || null,
      salsas: { ...salsas },
      aderezos: { ...aderezos },
      picoDeGallo,
      costoExtrasPorUnidad,
      cantidad,
      precioTotal,
    };
    agregarAlCarrito(item);
    resetModal();
    setModalAbierto(false);
  };

  const incrementar = () => {
    if (cantidad < 5) setCantidad(cantidad + 1);
  };
  const decrementar = () => {
    if (cantidad > 1) setCantidad(cantidad - 1);
  };

  const nextImg = (e) => {
    e.stopPropagation();
    setImgActual((prev) => (prev + 1) % IMAGENES_PAPAS.length);
  };
  
  const prevImg = (e) => {
    e.stopPropagation();
    setImgActual((prev) => (prev - 1 + IMAGENES_PAPAS.length) % IMAGENES_PAPAS.length);
  };

  return (
    <>
      <div
        className={`burrito-card ${esLowCarb ? 'lowcarb' : ''} ${
          esPapas ? 'papas' : ''
        }`}
      >
        
        {/* CARRUSEL EN LA TARJETA (SOLO PAPAS) */}
        {esPapas && (
          <div className="carrusel-card-container">
            <img 
              src={IMAGENES_PAPAS[imgActual]} 
              alt="Papas Gajo" 
              className="carrusel-card-img" 
            />
            <div className="carrusel-card-controles">
              <button onClick={prevImg} className="carrusel-card-btn">❮</button>
              <button onClick={nextImg} className="carrusel-card-btn">❯</button>
            </div>
          </div>
        )}

        <h3>{esPapas ? burrito.nombre : `Burrito ${burrito.nombre}`}</h3>
        <p className="ingredientes">
          {esPapas
            ? 'Papas gajo de 250 g (peso en crudo) · Puedes agregar proteína extra'
            : `Carne de ${burrito.proteina} · Arroz rojo · Frijol · Queso`}
        </p>
        
        {/* PRECIOS (CON DESCUENTO SI APLICA) */}
        <div className="precio-container">
          {burrito.precioOriginal && (
            <span className="precio-tachado">${burrito.precioOriginal}</span>
          )}
          <p className="precio" style={burrito.precioOriginal ? { color: '#e74c3c' } : {}}>
            ${burrito.precio}
          </p>
        </div>

        <button onClick={() => setModalAbierto(true)}>Personalizar</button>
      </div>

      {modalAbierto && (
        <div className="modal-overlay" onClick={() => setModalAbierto(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            
            <h3>{esPapas ? burrito.nombre : `Burrito ${burrito.nombre}`}</h3>
            
            {/* BOTÓN DE LOW CARB (SOLO BURRITOS) */}
            {!esPapas && (
              <button 
                type="button"
                className={`btn-lowcarb-toggle ${esLowCarb ? 'activo' : ''}`}
                onClick={() => setEsLowCarb(!esLowCarb)}
              >
                {esLowCarb ? '✅ Modo Low Carb Activado (Sin tortilla)' : '🌿 Hacer Low Carb (Sin tortilla)'}
              </button>
            )}

            {esLowCarb && (
              <p className="nota-lowcarb">Se cambiará la tortilla por lechuga y se quitará el queso.</p>
            )}
            {esPapas && <p className="nota-papas">Papas gajo de 250 g (en crudo)</p>}

            {/* SALSAS */}
            <div className="opcion-grupo">
              <p className="opcion-titulo">
                Salsas <small>(1 gratis · cada extra +${COSTO_EXTRA})</small>
              </p>
              {SALSAS.map((s) => (
                <div key={s} className="opcion-fila">
                  <span>{s}</span>
                  <div className="contador">
                    <button onClick={() => cambiarSalsa(s, -1)}>−</button>
                    <span>{salsas[s]}</span>
                    <button onClick={() => cambiarSalsa(s, 1)}>+</button>
                  </div>
                </div>
              ))}
            </div>

            {/* ADEREZOS */}
            <div className="opcion-grupo">
              <p className="opcion-titulo">
                Aderezos <small>(1 gratis · cada extra +${COSTO_EXTRA})</small>
              </p>
              {ADEREZOS.map((a) => (
                <div key={a} className="opcion-fila">
                  <span>{a}</span>
                  <div className="contador">
                    <button onClick={() => cambiarAderezo(a, -1)}>−</button>
                    <span>{aderezos[a]}</span>
                    <button onClick={() => cambiarAderezo(a, 1)}>+</button>
                  </div>
                </div>
              ))}
            </div>

            {/* PICO DE GALLO */}
            {!esPapas && (
              <div className="opcion-grupo">
                <p className="opcion-titulo">
                  Pico de gallo <small>(1 gratis · cada extra +${COSTO_EXTRA})</small>
                </p>
                <div className="opcion-fila">
                  <span>Porción</span>
                  <div className="contador">
                    <button onClick={() => cambiarPico(-1)}>−</button>
                    <span>{picoDeGallo}</span>
                    <button onClick={() => cambiarPico(1)}>+</button>
                  </div>
                </div>
              </div>
            )}

            {/* EXTRA PROTEÍNA */}
            <div className="extra-select">
              <label>Ingrediente extra (+${COSTO_EXTRA}):</label>
              <select
                value={extraProteina}
                onChange={(e) => setExtraProteina(e.target.value)}
              >
                <option value="">Ver extras</option>
                {EXTRAS_PROTEINA.map((e) => (
                  <option key={e} value={e}>
                    {e}
                    {!esPapas && burrito.nombre.includes(e) ? ' (doble)' : ''}
                  </option>
                ))}
              </select>
            </div>

            {/* CANTIDAD */}
            <div className="cantidad-control">
              <button onClick={decrementar}>−</button>
              <span>{cantidad}</span>
              <button onClick={incrementar}>+</button>
              <small>(máx 5)</small>
            </div>

            {/* DESGLOSE */}
            <div className="desglose-modal">
              <p>Precio base: ${burrito.precio}</p>
              {costoExtraSalsas > 0 && <p>Salsas extra: +${costoExtraSalsas}</p>}
              {costoExtraAderezos > 0 && (
                <p>Aderezos extra: +${costoExtraAderezos}</p>
              )}
              {costoExtraPico > 0 && (
                <p>Pico de gallo extra: +${costoExtraPico}</p>
              )}
              {costoExtraProteina > 0 && (
                <p>
                  Extra {extraProteina}: +${costoExtraProteina}
                </p>
              )}
              <p>Cantidad: {cantidad}</p>
              <p className="total-modal">Total: ${precioTotal}</p>
            </div>

            <div className="modal-botones">
              <button
                className="btn-cancelar"
                onClick={() => setModalAbierto(false)}
              >
                Cancelar
              </button>
              <button className="btn-agregar" onClick={handleAgregar}>
                Agregar al carrito
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default BurritoCard;
