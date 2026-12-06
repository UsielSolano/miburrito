import { useEffect, useState } from 'react';
import './Horario.css';

// ⚙️ CONFIGURACIÓN DEL HORARIO (AJUSTA AQUÍ)
// 0=Domingo, 1=Lunes, 2=Martes, 3=Miércoles, 4=Jueves, 5=Viernes, 6=Sábado
const DIAS_ABIERTOS = [6, 0, 1, 2]; // Sábado, Domingo, Lunes, Martes
const HORA_APERTURA = { h: 16, m: 0 }; // 16:00
const HORA_CIERRE = { h: 20, m: 30 };  // 20:30

// Nombres de los días para mostrar
const NOMBRES_DIAS = {
  0: 'Domingo',
  1: 'Lunes',
  2: 'Martes',
  3: 'Miércoles',
  4: 'Jueves',
  5: 'Viernes',
  6: 'Sábado',
};

// Formatea la hora al estilo "16:00"
const formatearHora = (hora) => {
  const h = hora.h.toString().padStart(2, '0');
  const m = hora.m.toString().padStart(2, '0');
  return `${h}:${m}`;
};

const HORARIO_TEXTO = `${formatearHora(HORA_APERTURA)} – ${formatearHora(HORA_CIERRE)}`;

const getFechaColima = () => {
  const ahora = new Date();
  return new Date(
    ahora.toLocaleString('en-US', { timeZone: 'America/Mexico_City' })
  );
};

const estaAbierto = () => {
  const fecha = getFechaColima();
  const dia = fecha.getDay();
  if (!DIAS_ABIERTOS.includes(dia)) return false;

  const minutos = fecha.getHours() * 60 + fecha.getMinutes();
  const apertura = HORA_APERTURA.h * 60 + HORA_APERTURA.m;
  const cierre = HORA_CIERRE.h * 60 + HORA_CIERRE.m;

  return minutos >= apertura && minutos < cierre;
};

const Horario = ({ variante = 'inline' }) => {
  const [abierto, setAbierto] = useState(estaAbierto());

  // Recalcula cada 30 s para mantener el estado actualizado
  useEffect(() => {
    const id = setInterval(() => setAbierto(estaAbierto()), 30000);
    return () => clearInterval(id);
  }, []);

  if (variante === 'badge') {
    return (
      <div className={`horario-badge ${abierto ? 'abierto' : 'cerrado'}`}>
        <span className="horario-dot" />
        <span className="horario-estado">{abierto ? 'ABIERTO' : 'CERRADO'}</span>
        <span className="horario-horario">{HORARIO_TEXTO}</span>
      </div>
    );
  }

  return (
    <div className={`horario-card ${abierto ? 'abierto' : 'cerrado'}`}>
      <div className="horario-header">
        <span className="horario-dot" />
        <h3>{abierto ? '¡Estamos abiertos!' : 'Estamos cerrados'}</h3>
      </div>
      <p className="horario-texto">
        {abierto
          ? 'Puedes hacer tu pedido ahora mismo 🌯'
          : 'Vuelve en nuestro horario de atención:'}
      </p>
      <ul className="horario-lista">
        {/* Se genera dinámicamente basado en DIAS_ABIERTOS */}
        {DIAS_ABIERTOS.map((dia) => (
          <li key={dia}>
            <strong>{NOMBRES_DIAS[dia]}</strong> · {HORARIO_TEXTO}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Horario;
