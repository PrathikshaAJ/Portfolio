import { motion } from "framer-motion";

export default function Experience() {
  return (
    <motion.section
      id="experience"
      className="section"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
    >
      <h2>Experience</h2>

      <div className="card">
        <h3>Software Developer — Mindsprint</h3>
        <p>June 2024 – Present</p>

        <ul>
          <li>Built RBAC-based Angular applications using route guards</li>
          <li>Improved performance using OnPush, trackBy, pure pipes</li>
          <li>Developed reusable component library (20+ components)</li>
          <li>Implemented Micro-Frontend architecture using Module Federation</li>
          <li>Managed APIs using HTTP interceptors (JWT + error handling)</li>
          <li>Achieved 80%+ unit test coverage using Jasmine & Karma</li>
        </ul>
      </div>
    </motion.section>
  );
}