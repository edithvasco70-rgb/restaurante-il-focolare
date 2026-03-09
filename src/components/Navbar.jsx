import "../styles/navbar.css";

function Navbar() {

  const irACarta = () => {
    const seccion = document.getElementById("seccion-carta");
    if (seccion) {
      seccion.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="navbar">
      <ul>
        <li>INICIO</li>
        <li onClick={irACarta}>CARTA</li>
        <li>NOSOTROS</li>
        <li>RESERVAR</li>
        <li>REGISTRARSE</li>
        <li>INICIAR SESIÓN</li>
      </ul>
    </nav>
  );
}

export default Navbar;