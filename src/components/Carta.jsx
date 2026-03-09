import "../styles/carta.css";

const platos = [
  {
    id: 1,
    nombre: "Lasagna della Casa",
    desc: "Capas de pasta con carne, salsa pomodoro casera, queso parmesano y fior di latte.",
    precio: "S/ 42.00",
    img: "/imagenes/portada.jpg" 
  },
  {
    id: 2,
    nombre: "Fettuccine Alfredo Tradizionale",
    desc: "Pasta fresca bañada en una cremosa salsa Alfredo con queso parmesano y mantequilla italiana.",
    precio: "S/ 38.00",
    img: "/imagenes/fettuccine.jpg"
  },
  
];

function Carta() {
  return (
    <section id="seccion-carta" className="carta-section">
      <div className="carta-grid">
        {platos.map((plato) => (
          <div key={plato.id} className="plato-card">
            <img src={plato.img} alt={plato.nombre} className="plato-img" />
            <div className="plato-info">
              <h3>{plato.nombre}</h3>
              <p>{plato.desc}</p>
              <div className="plato-footer">
                <span className="precio-tag">{plato.precio}</span>
                <button className="btn-comprar">COMPRAR AHORA</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Carta;