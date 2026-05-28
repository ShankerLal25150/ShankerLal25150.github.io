"use client";

import { motion } from "framer-motion";

export default function PortfolioAbout() {
  return (
    <section id="about" className="min-h-screen py-20 relative">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              About Me
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-blue-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-purple-500/20 to-blue-500/20 rounded-2xl blur-xl" />
              <div className="relative bg-gradient-to-br from-[#1a1f2e] to-[#0B0D12] p-8 rounded-2xl border border-gray-800">
                <p className="text-lg text-gray-300 leading-relaxed mb-6">
                  I'm a Computer Science student at the University of Pécs, Hungary, specializing in 
                  <span className="text-purple-400"> Machine Learning</span> and <span className="text-purple-400">Data Science</span>.
                </p>
                <p className="text-lg text-gray-300 leading-relaxed mb-6">
                  Currently working on my final-year thesis focused on <span className="text-blue-400">diabetes prediction using ML models</span> on 
                  imbalanced datasets—tackling real-world clinical challenges with data-driven solutions.
                </p>
                <p className="text-lg text-gray-300 leading-relaxed">
                  I combine technical skills in <span className="text-blue-400">Python, Java, and C</span> with 
                  expertise in <span className="text-blue-400">XGBoost, Random Forest, and scikit-learn</span> to build 
                  impactful machine learning solutions.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-2 gap-4"
          >
            {[
              { label: "ML Models Built", value: "3+", color: "from-purple-500 to-pink-500" },
              { label: "Datasets Processed", value: "350K+", color: "from-blue-500 to-cyan-500" },
              { label: "Best AUC Score", value: "0.92", color: "from-green-500 to-emerald-500" },
              { label: "Recall Improvement", value: "200%+", color: "from-orange-500 to-red-500" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
                className="relative group"
              >
                <div className={`absolute -inset-0.5 bg-gradient-to-r ${stat.color} rounded-xl opacity-50 group-hover:opacity-100 transition-opacity duration-300 blur`} />
                <div className="relative bg-[#0B0D12] p-6 rounded-xl border border-gray-800">
                  <p className={`text-3xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                    {stat.value}
                  </p>
                  <p className="text-sm text-gray-400 mt-1">{stat.label}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
