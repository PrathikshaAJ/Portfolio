// import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
// import ToggleTheme from "./components/ToggleTheme";
import "./App.css";

function App() {
  // const [darkMode, setDarkMode] = useState(true);

  return (
    // <div className={darkMode ? "dark" : "light"}>
     <div>
      <Navbar />

      {/* 🌙 Theme Toggle Button
      <ToggleTheme darkMode={darkMode} setDarkMode={setDarkMode} /> */}

      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Contact />
    </div>
  );
}

export default App;