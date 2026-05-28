import { Icons } from "@/components/icons";
import { HomeIcon, NotebookIcon } from "lucide-react";

export const DATA = {
  name: "Shanker Lal Meghwar",
  initials: "SL",
  url: "https://ShankerLal25150.github.io",
  location: "Budapest, Hungary",
  locationLink: "https://www.google.com/maps/place/Budapest",
  description:
    "Machine Learning & Data Science. Tackling real-world clinical challenges with data-driven solutions.",
  summary:
    "I'm a Computer Science student at the University of Pécs, Hungary, specializing in Machine Learning and Data Science. Currently working on my final-year thesis focused on diabetes prediction using ML models on imbalanced datasets. I combine technical skills in Python, Java, and C with expertise in XGBoost, Random Forest, and scikit-learn to build impactful machine learning solutions.",
  avatarUrl: "/me.png",
  skills: [
    "Python",
    "Java",
    "C",
    "XGBoost",
    "Random Forest",
    "Logistic Regression",
    "Scikit-learn",
    "NumPy",
    "Pandas",
    "SQL",
    "Jupyter Notebook",
    "Git",
    "Linux",
    "MySQL",
    "ESP8266",
    "SFTP/SSH",
    "Spring Boot",
    "PyTorch",
    "TensorFlow",
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/blog", icon: NotebookIcon, label: "Blog" },
  ],
  contact: {
    email: "meghwarshanker24@gmail.com",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/ShankerLal25150",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://linkedin.com/in/shankerlal", // Update with your actual LinkedIn slug
        icon: Icons.linkedin,
        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "mailto:meghwarshanker24@gmail.com",
        icon: Icons.email,
        navbar: true,
      },
    },
  },
  work: [
    {
      company: "Computing & Education Technology Centre, University of Pécs",
      href: "",
      badges: [],
      location: "Pécs, Hungary",
      title: "Internship: Embedded Systems & Automation",
      logoUrl: "/waterloo.png", // Update if you have a specific university logo in the /public folder
      start: "Feb 2026",
      end: "Apr 2026",
      description:
        "SFTP Debugging: Fixed directory-handling bug between MySecureShell and Paramiko (root mapping issue). Reproduced locally, patched path logic, documented solution.\nIoT Hardware Integration: Built event-driven system with ESP8266 + physical switches triggering HTTP requests over Wi-Fi. Handled sensor disconnection edge cases.\nAutomation Pipeline: Designed file-monitoring system (detect → process → send → delete) implementing complete end-to-end workflow in Linux environment.",
    },
    {
      company: "Foundation Fighting Poverty & The Blood Heroes",
      href: "",
      badges: [],
      location: "Karachi, Pakistan",
      title: "Operations Team Member & Social Work Intern",
      logoUrl: "/mitremedia.png", // Update if you have a specific NGO logo in the /public folder
      start: "Sep 2022",
      end: "Jul 2023",
      description:
        "Designed and led volunteer training programs, improving team efficiency by 25%. Led fundraising campaigns, raising over PKR 100,000 to aid marginalized communities. Expanded outreach by 20% through community engagement initiatives. Organized three blood drives, surpassing donation targets by 15% and supporting 100+ patients.",
    },
  ],
  education: [
    {
      school: "University of Pécs",
      href: "",
      degree: "Bachelor of Science, Computer Science (Data Science Track)",
      logoUrl: "/waterloo.png", // Update if you have a specific university logo in the /public folder
      start: "Sep 2023",
      end: "Jun 2026",
    },
  ],
  projects: [
    {
      title: "Diabetes Prediction Using Machine Learning (Final Year Thesis)",
      href: "",
      dates: "2025 - 2026",
      active: true,
      description:
        "Developed ML models for clinical diabetes prediction on large-scale, imbalanced datasets. Tackled severe class imbalance (46:1 ratio) achieving >200% recall improvement. Key results: Clinical AUC 0.92, Recall 0.85 | BRFSS Recall 0.88 (from 0.28). Methods: ADASYN resampling, class weighting, hyperparameter tuning, threshold optimization.",
      technologies: [
        "Python",
        "XGBoost",
        "Random Forest",
        "Logistic Regression",
        "Scikit-learn",
        "Pandas",
      ],
      links: [],
      image: "",
      video: "",
    },
    {
      title: "Embedded Systems & Automation Pipeline",
      href: "",
      dates: "Feb 2026 - Apr 2026",
      active: true,
      description:
        "Professional Experience: Fixed directory-handling bug between MySecureShell and Paramiko. Built event-driven system with ESP8266 + physical switches triggering HTTP requests. Designed file-monitoring system implementing complete end-to-end workflow.",
      technologies: ["Linux", "ESP8266", "SFTP/SSH", "Python"],
      links: [],
      image: "",
      video: "",
    },
    {
      title: "University Administration System",
      href: "",
      dates: "Academic Project",
      active: true,
      description:
        "Built a Java and Spring Boot-based university system for efficient student record and workflow management. Integrated MySQL for secure data handling. Employed SQL queries for analysis and reporting. Documented APIs with Swagger for seamless integration.",
      technologies: ["Java", "Spring Boot", "MySQL", "SQL", "Swagger"],
      links: [],
      image: "",
      video: "",
    },
  ],
  stats: [
    { label: "ML Models Built", value: "3+" },
    { label: "Datasets Processed", value: "350K+" },
    { label: "Best AUC Score", value: "0.92" },
    { label: "Recall Improvement", value: "200%+" },
  ],
};