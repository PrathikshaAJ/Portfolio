import { motion } from "framer-motion";

const skills = [
  "Angular", "TypeScript","JavaScript", "RxJS", "NgRx",
  "Micro-Frontend", "Module Federation",
  "REST APIs", "JWT Auth",
  "Jasmine", "Karma", "Git" ,"HTML", "CSS"
];

export default function Skills() {
  return (
    <section id="skills" className="section dark">
      <h2>Skills</h2>

      <div className="grid">
        {skills.map((s, i) => (
          <motion.div
            key={i}
            className="card"
            whileHover={{ scale: 1.1 }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            {s}
          </motion.div>
        ))}
      </div>
    </section>
  );
}