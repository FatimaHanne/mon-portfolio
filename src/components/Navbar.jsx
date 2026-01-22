// import { Link } from "react-router-dom";
import { Container } from "lucide-react"

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 shadow-xl">
      <div className="flex justify-center md:justify-between items-center p-4">
        <a href="#" className="flex items-center font-bold gap-1 text-3xl md:text-xl text-[#9c3e3e]">
          <Container className="mr-2" />
          Fatima<span className="text-[#5C1A33]"> Gano</span>
        </a>
        <ul className="hidden md:flex space-x-4 text-[#5C1A33]">
          <li><a href="#acceuil" className="btn btn-sm btn-ghost">Accueil</a></li>
          <li><a href="#about" className="btn btn-sm btn-ghost">À propos</a></li>
          <li><a href="#experiences" className="btn btn-sm btn-ghost"> Mes expériences</a></li>
          <li><a href="#projects" className="btn btn-sm btn-ghost">Mes projets</a></li>
        </ul>


      </div>
    </nav>
  );
}

export default Navbar;
