import Navbar from "./Navbar";
import "../styles/hero.css";

function Hero() {
  return (
    <div className="hero">
      <div className="overlay">
        <h1>IL FOCOLARE</h1>
        <p>Donde la tradición se convierte en<br/>sabor</p>
      </div>

      <Navbar />
    </div>
  );
}

export default Hero;