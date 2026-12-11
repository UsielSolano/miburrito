import './Proximamente.css';

const Proximamente = () => {
  return (
    <div className="proximamente-container">
      <div className="proximamente-card">
        
        {/* Íconos de construcción/trabajo */}
        <div className="proximamente-iconos">
          <span className="icono-flotante">👷‍♂️</span>
          <span className="icono-flotante">🔧</span>
          <span className="icono-flotante">👨‍🍳</span>
          <span className="icono-flotante">🛠️</span>
          <span className="icono-flotante">👷‍♀️</span>
        </div>

        <h2>¡Estamos cocinando algo nuevo!</h2>
       
        
        <div className="proximamente-linea">
          <span className="linea-punteada"></span>
          <span className="texto-linea">MUY PRONTO</span>
          <span className="linea-punteada"></span>
        </div>

        <p className="proximamente-footer">
          Vuelve pronto para descubrir más sorpresas 🌯🍟🥤
        </p>
      </div>
    </div>
  );
};

export default Proximamente;
