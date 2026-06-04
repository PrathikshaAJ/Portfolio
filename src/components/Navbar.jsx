import { Link } from "react-scroll";

export default function Navbar() {
  return (
    <nav className="navbar">
      <h2>Prathiksha A J</h2>

      <ul>
        <li><Link to="hero" smooth>Home</Link></li>
        <li><Link to="about" smooth>About</Link></li>
        <li><Link to="skills" smooth>Skills</Link></li>
        <li><Link to="experience" smooth>Experience</Link></li>
        <li><Link to="projects" smooth>Projects</Link></li>
        <li><Link to="contact" smooth>Contact</Link></li>
      </ul>
    </nav>
  );
}