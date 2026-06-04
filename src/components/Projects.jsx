import { motion } from "framer-motion";

const projects = [
  {
    title: "Angular Component Library",
    desc: "20+ reusable components with Angular CDK & Module Federation"
  },
  {
    title: "Car Rental App",
    desc: "Lazy-loaded SPA with JWT authentication and RxJS filtering"
  },
  {
    title: "Portfolio Website",
    desc: "Responsive UI with animations and optimized performance"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="section dark">
      <h2>Projects</h2>

      <div className="grid">
        {projects.map((p, i) => (
          <motion.div
            key={i}
            className="card"
            whileHover={{ scale: 1.05 }}
          >
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}