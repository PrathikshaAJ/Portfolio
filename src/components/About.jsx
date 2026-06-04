import { motion } from "framer-motion";

export default function About() {
  return (
    <motion.section
      id="about"
      className="section"
      initial={{ opacity: 0, x: -100 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <h2>About Me</h2>

      <p>
       Frontend Developer with 2 years of experience building scalable, high-performance Angular SPAs. Proficient in TypeScript, RxJS, reactive state management, and micro-frontend architecture using Module Federation. Proven ability to architect reusable component libraries, implement RBAC-driven UIs, optimize rendering performance, and deliver robust REST API integrations. Comfortable in Agile environments with a strong focus on clean code and testability.
      </p>
    </motion.section>
  );
}