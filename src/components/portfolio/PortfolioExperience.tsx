"use client";

import { motion } from "framer-motion";

const experiences = [
  {
    title: "Internship: Embedded Systems & Automation",
    organization: "Computing & Education Technology Centre, University of Pécs",
    location: "Pécs, Hungary",
    period: "Feb 2026 – Apr 2026",
    highlights: [
      "SFTP Debugging: Fixed directory-handling bug between MySecureShell and Paramiko (root mapping issue). Reproduced locally, patched path logic, documented solution.",
      "IoT Hardware Integration: Built event-driven system with ESP8266 + physical switches triggering HTTP requests over Wi-Fi. Handled sensor disconnection edge cases.",
      "Automation Pipeline: Designed file-monitoring system (detect → process → send → delete) implementing complete end-to-end workflow in Linux environment."
    ],
    gradient: "from-purple-500 to-blue-500"
  },
  {
    title: "Operations Team Member & Social Work Intern",
    organization: "Foundation Fighting Poverty & The Blood Heroes",
    location: "Karachi, Pakistan",
    period: "09/2022 – 07/2023",
    highlights: [
      "Designed and led volunteer training programs, improving team efficiency by 25%",
      "Led fundraising campaigns, raising over PKR 100,000 to aid marginalized communities",
      "Expanded outreach by 20% through community engagement initiatives",
      "Organized three blood drives, surpassing donation targets by 15% and supporting 100+ patients"
    ],
    gradient: "from-blue-500 to-cyan-500"
  }
];

export default function PortfolioExperience() {
  return (
    <section className="py-20 relative">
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
              Experience
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-blue-500 mx-auto rounded-full" />
        </motion.div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.organization}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="relative group">
                <div className={`absolute -inset-0.5 bg-gradient-to-r ${exp.gradient} rounded-xl opacity-30 group-hover:opacity-60 transition-opacity duration-300 blur`} />
                <div className="relative bg-[#0B0D12] rounded-xl p-8 border border-gray-800">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-white">{exp.title}</h3>
                      <p className={`text-lg bg-gradient-to-r ${exp.gradient} bg-clip-text text-transparent font-medium`}>
                        {exp.organization}
                      </p>
                    </div>
                    <div className="mt-2 md:mt-0 text-right">
                      <span className="inline-block px-3 py-1 bg-gray-800 rounded-full text-sm text-gray-300">
                        {exp.period}
                      </span>
                      <p className="text-sm text-gray-400 mt-1">{exp.location}</p>
                    </div>
                  </div>
                  <ul className="space-y-2">
                    {exp.highlights.map((highlight, i) => (
                      <li key={i} className="flex items-start gap-3 text-gray-300">
                        <span className={`mt-2 w-1.5 h-1.5 rounded-full bg-gradient-to-r ${exp.gradient} flex-shrink-0`} />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
