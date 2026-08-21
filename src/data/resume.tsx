import { Icons } from "@/components/icons";
import { HomeIcon, NotebookIcon } from "lucide-react";

export const DATA = {
  name: "Shanker Lal Meghwar",
  initials: "SL",

  url: "https://ShankerLal25150.github.io",

  location: "Budapest, Hungary",
  locationLink: "https://www.google.com/maps/place/Budapest",

  description:
    "Computer Science graduate building practical data, machine learning, and software solutions.",

  summary:
    "I'm a Computer Science graduate from the University of Pécs, Hungary, with hands-on experience in data science, machine learning, software development, and automation. I have worked on end-to-end ML pipelines, AQI forecasting, embedded systems, Linux automation, and Java Spring Boot applications. I enjoy turning real-world problems into practical, reliable technical solutions.",

  avatarUrl: "/me.png",

  skills: [
    "Python",
    "Java",
    "C",
    "SQL",
    "Scikit-learn",
    "XGBoost",
    "Random Forest",
    "PyTorch",
    "TensorFlow",
    "Pandas",
    "NumPy",
    "Spring Boot",
    "MySQL",
    "MongoDB Atlas",
    "AWS S3",
    "Streamlit",
    "Git",
    "GitHub Actions",
    "Linux",
    "ESP8266",
    "Paramiko",
    "Swagger",
    "Power BI",
    "Jupyter",
  ],

  navbar: [
    {
      href: "/",
      icon: HomeIcon,
      label: "Home",
    },
    {
      href: "/#experience",
      icon: NotebookIcon,
      label: "Experience",
    },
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
        url: "https://linkedin.com/in/shanker-lal-meghwar",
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
      company: "10Pearls",
      href: "",
      badges: ["Python", "XGBoost", "AWS", "Streamlit"],
      location: "Remote",
      title: "Data Science Intern",
      logoUrl: "",
      start: "Apr 2026",
      end: "Jun 2026",

      description:
        "Developed an end-to-end machine learning pipeline for 72-hour Air Quality Index forecasting using Python, XGBoost, Random Forest, and Scikit-learn. Built automated data ingestion, feature engineering, and model retraining workflows using Pandas, GitHub Actions, and public weather and air-quality APIs. Deployed the forecasting system using AWS S3, MongoDB Atlas, and Streamlit for automated predictions and interactive visualization.",
    },

    {
      company: "Computing & Education Technology Centre, University of Pécs",
      href: "",
      badges: ["ESP8266", "Linux", "Python", "SFTP"],
      location: "Pécs, Hungary",
      title: "Embedded Systems & Automation Intern",
      logoUrl: "",
      start: "Feb 2026",
      end: "Apr 2026",

      description:
        "Developed an event-driven IoT system using ESP8266, physical switches, and HTTP communication over Wi-Fi with sensor failure handling. Built a Linux-based file-processing pipeline to detect, process, transfer, and remove files automatically. Diagnosed and resolved SFTP integration issues between MySecureShell and Paramiko by debugging root-directory mapping and documenting the solution.",
    },

    {
      company: "Foundation Fighting Poverty & The Blood Heroes",
      href: "",
      badges: ["Operations", "Community Engagement"],
      location: "Karachi, Pakistan",
      title: "Operations Team Member & Social Work Intern",
      logoUrl: "",
      start: "Sep 2022",
      end: "Jul 2023",

      description:
        "Supported volunteer training, fundraising campaigns, community engagement initiatives, and blood-drive operations. Helped improve team efficiency, expand community outreach, and organize blood drives supporting patients in need.",
    },
  ],

  education: [
    {
      school: "University of Pécs",
      href: "",
      degree: "Bachelor of Science in Computer Science",
      logoUrl: "",
      start: "Sep 2023",
      end: "Jun 2026",
    },
  ],

  projects: [
    {
      title: "Diabetes Prediction Using Machine Learning",
      href: "",
      dates: "BSc Thesis · 2025–2026",
      active: true,

      description:
        "Developed and evaluated machine-learning models for diabetes classification using clinical and BRFSS datasets. Focused on improving detection of positive cases under class imbalance using Logistic Regression, Random Forest, XGBoost, ADASYN, class weighting, hyperparameter tuning, and threshold optimization. Achieved a Recall of 0.85 on clinical data, with Recall used as the primary metric because of the importance of detecting positive cases.",

      technologies: [
        "Python",
        "Scikit-learn",
        "XGBoost",
        "Random Forest",
        "Logistic Regression",
        "Pandas",
        "NumPy",
        "ADASYN",
      ],

      links: [],

      image: "",
      video: "",
    },

    {
      title: "72-Hour AQI Forecasting System",
      href: "",
      dates: "10Pearls · 2026",
      active: true,

      description:
        "Built an end-to-end machine-learning forecasting pipeline for 72-hour Air Quality Index prediction. Implemented automated data ingestion, feature engineering, model retraining, and prediction workflows using Python, XGBoost, Random Forest, Pandas, GitHub Actions, AWS S3, MongoDB Atlas, and Streamlit.",

      technologies: [
        "Python",
        "XGBoost",
        "Random Forest",
        "Scikit-learn",
        "Pandas",
        "GitHub Actions",
        "AWS S3",
        "MongoDB Atlas",
        "Streamlit",
      ],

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
        "Developed a Java Spring Boot web application for managing student records and academic workflows. Designed and integrated a MySQL database with RESTful APIs for data management and reporting, and documented APIs using Swagger to support testing, maintenance, and integration.",

      technologies: [
        "Java",
        "Spring Boot",
        "MySQL",
        "SQL",
        "REST API",
        "Swagger",
      ],

      links: [],

      image: "",
      video: "",
    },
  ],

  stats: [
    {
      label: "Clinical Recall",
      value: "0.85",
    },
    {
      label: "AQI Forecast",
      value: "72h",
    },
    {
      label: "ML Models",
      value: "3",
    },
    {
      label: "Graduated",
      value: "2026",
    },
  ],
};