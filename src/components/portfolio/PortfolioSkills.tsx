"use client";

import { motion } from "framer-motion";

const skillCategories = [
  {
    title: "Programming",
    skills: ["Python", "Java"],
  },
  {
    title: "Machine Learning",
    skills: [
      "XGBoost",
      "Random Forest",
      "Logistic Regression",
      "Scikit-learn",
    ],
  },
  {
    title: "Data Analysis",
    skills: ["NumPy", "Pandas", "SQL", "Jupyter Notebook"],
  },
  {
    title: "Tools & Technologies",
    skills: ["Git", "Linux", "MySQL", "GitHub Actions", "SFTP/SSH"],
  },
  {
    title: "Frameworks",
    skills: ["Spring Boot", "Streamlit", "PyTorch", "TensorFlow"],
  },
];

export default function PortfolioSkills() {
  return (
    <section
      id="skills"
      className="bg-[#f7f7f5] px-6 py-24 text-[#171717] dark:bg-[#0f1012] dark:text-[#f5f5f5] sm:py-32"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20 text-center"
        >
          <h2 className="text-5xl font-semibold tracking-[-0.04em] sm:text-6xl">
            Skills
          </h2>

          <p className="mt-3 text-lg text-black/45 dark:text-white/45">
            Technologies I work with
          </p>
        </motion.div>

        {/* Skills */}
        <div className="grid gap-x-16 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
              }}
              className="border-t border-black/10 pt-5 dark:border-white/10"
            >
              <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-black/50 dark:text-white/50">
                {category.title}
              </h3>

              <div className="mt-5 flex flex-wrap gap-x-2 gap-y-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-black/10 bg-white px-3 py-1.5 text-sm text-black/65 transition-colors hover:border-black/25 hover:text-black dark:border-white/10 dark:bg-[#15171b] dark:text-white/65 dark:hover:border-white/25 dark:hover:text-white"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}