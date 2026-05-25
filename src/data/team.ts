import type { Locale } from "@/i18n/config";

export interface Certification {
  name: string;
  issuer: string;
  icon?: string;
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
  location: string;
  highlights: string[];
}

export interface SkillDetail {
  name: string;
  percentage: number;
  description: string;
}

export interface TeamMember {
  slug: string;
  name: string;
  role: string;
  fullRole: string;
  img: string;
  linkedin: string;
  bio: string;
  education: Education[];
  certifications: Certification[];
  skills: string[];
  professionalSkills: SkillDetail[];
}

const teamMembersFr: TeamMember[] = [
  {
    slug: "jacob-wilson",
    name: "Jacob Wilson",
    role: "Full-Stack Dev",
    fullRole: "Expert Full-Stack & Spécialiste Cyberdéfense",
    img: "/img/Jacob.jpg",
    linkedin: "https://www.linkedin.com/in/sewah-akouete-jacob-wilson/",
    bio: "Ingénieur passionné par le développement de solutions robustes et sécurisées, Jacob allie expertise technique et vision stratégique pour propulser vos projets numériques.",
    education: [
      {
        degree: "Master d'État français en cyberdéfense et sécurité de l'information",
        institution: "INSA Hauts-de-France (Université Polytechnique Hauts-de-France)",
        period: "2024 - 2026",
        location: "Haut de France",
        highlights: [
          "Signature Numérique (Hachage), PKI des Certificats numériques.",
          "Système de gestion de sécurité de l'information avec la méthode e-BIOS (ISO 27001).",
          "Systèmes de détection d'intrusion (Suricata, Zeek, OSSEC).",
          "Sécurité dans le cloud (SIEM Wazuh, ELK).",
          "Gouvernance, Risque et Conformité."
        ]
      },
      {
        degree: "Cycle Ingénieur d'État en Génie Informatique & Intelligence Artificielle",
        institution: "HESTIM",
        period: "2021 - 2026",
        location: "Casablanca, Maroc",
        highlights: [
          "Développement et entraînement des modèles de Machine Learning & Deep Learning.",
          "Administration systèmes (Linux, Windows).",
          "Big Data (Hadoop, Apache Spark, NoSQL HBase/MongoDB).",
          "Virtualisation et Cloud Computing.",
          "DevOps (CI/CD, Github actions, Jenkins, AWS)."
        ]
      }
    ],
    certifications: [
      { name: "Meta Back-End Developer", issuer: "Meta" },
      { name: "IBM Full Stack Software Developer", issuer: "IBM" },
      { name: "Google Cybersecurity", issuer: "Google" },
      { name: "Certified in Cybersecurity", issuer: "ISC2" },
      { name: "CyberOps Associate", issuer: "Cisco" },
      { name: "IBM Data Science", issuer: "IBM" },
      { name: "Oracle SQL Databases", issuer: "LearnQuest" }
    ],
    skills: ["React/Next.js", "Node.js", "Python", "Cybersecurity", "Cloud Architecture", "SQL/NoSQL"],
    professionalSkills: [
      { name: "Python", percentage: 90, description: "Expert en Python pour le backend, la data science et le machine learning." },
      { name: "React / Next.js", percentage: 85, description: "Maîtrise du développement d'applications web modernes et performantes." },
      { name: "Java (Spring Boot / JEE)", percentage: 80, description: "Développement d'applications backend robustes et entreprise avec Spring Boot et JEE." },
      { name: "Docker", percentage: 80, description: "Conteneurisation et orchestration d'applications pour un déploiement stable." },
      { name: "Cybersecurity", percentage: 85, description: "Analyse de risques, détection d'intrusions et sécurisation des infrastructures." },
      { name: "SQL/NoSQL", percentage: 85, description: "Conception et optimisation de bases de données relationnelles et non-relationnelles." },
      { name: "DevOps / Cloud", percentage: 80, description: "Mise en place de pipelines CI/CD et gestion d'infrastructures cloud." }
    ]
  },
  {
    slug: "komivi-agbeviade",
    name: "Komivi AGBEVIADE",
    role: "Full-Stack Dev",
    fullRole: "Ingénieur Full-Stack & Analyste Big Data",
    img: "/img/Jo.jpg",
    linkedin: "https://www.linkedin.com/in/j-komivi-agbeviade/",
    bio: "Spécialiste de l'architecture logicielle et de l'analyse de données, Komivi transforme des données complexes en solutions applicatives performantes et intuitives.",
    education: [
      {
        degree: "Master d'État français en cyberdéfense et sécurité de l'information",
        institution: "INSA Hauts-de-France (Université Polytechnique Hauts-de-France)",
        period: "2024 - 2026",
        location: "Haut de France",
        highlights: [
          "Signature Numérique (Hachage), PKI des Certificats numériques.",
          "Système de gestion de sécurité de l'information avec la méthode e-BIOS (ISO 27001).",
          "Systèmes de détection d'intrusion (Suricata, Zeek, OSSEC).",
          "Sécurité dans le cloud (SIEM Wazuh, ELK).",
          "Gouvernance, Risque et Conformité."
        ]
      },
      {
        degree: "Cycle Ingénieur d'État en Génie Informatique & Intelligence Artificielle",
        institution: "HESTIM",
        period: "2021 - 2026",
        location: "Casablanca, Maroc",
        highlights: [
          "Développement et entraînement des modèles de Machine Learning & Deep Learning.",
          "Administration systèmes (Linux, Windows).",
          "Big Data (Hadoop, Apache Spark, NoSQL HBase/MongoDB).",
          "Virtualisation et Cloud Computing.",
          "DevOps (CI/CD, Github actions, Jenkins, AWS)."
        ]
      }
    ],
    certifications: [
      { name: "Meta Back-End Developer", issuer: "Meta" },
      { name: "IBM Full Stack Software Developer", issuer: "IBM" },
      { name: "Google Cybersecurity", issuer: "Google" },
      { name: "Certified in Cybersecurity", issuer: "ISC2" },
      { name: "CyberOps Associate", issuer: "Cisco" },
      { name: "IBM Data Science", issuer: "IBM" },
      { name: "Oracle SQL Databases", issuer: "LearnQuest" }
    ],
    skills: ["Next.js", "TypeScript", "Machine Learning", "Big Data", "Network Security", "Docker/Kubernetes"],
    professionalSkills: [
      { name: "Python", percentage: 90, description: "Expert en Python pour le backend, la data science et le machine learning." },
      { name: "React / Next.js", percentage: 85, description: "Maîtrise du développement d'applications web modernes et performantes." },
      { name: "Java (Spring Boot / JEE)", percentage: 80, description: "Développement d'applications backend robustes et entreprise avec Spring Boot et JEE." },
      { name: "Docker", percentage: 80, description: "Conteneurisation et orchestration d'applications pour un déploiement stable." },
      { name: "SQL/NoSQL", percentage: 85, description: "Conception et optimisation de bases de données relationnelles et non-relationnelles." },
      { name: "Big Data", percentage: 80, description: "Traitement massif de données avec Hadoop et Spark." },
      { name: "Power BI", percentage: 75, description: "Création de dashboards interactifs pour l'aide à la décision." }
    ]
  },
  {
    slug: "mathieu-akakpo-djakpata",
    name: "Mathieu AKAKPO-DJAKPATA",
    role: "Full-Stack Dev",
    fullRole: "Ingénieur Full-Stack & Expert en Sécurité",
    img: "/img/Mathieu.jpg",
    linkedin: "https://www.linkedin.com/in/mathieu-akakpo-djakpata",
    bio: "Avec une double expertise en développement d'IA et en cybersécurité, Mathieu conçoit des écosystèmes digitaux innovants où la performance ne sacrifie jamais la sécurité.",
    education: [
      {
        degree: "Master d'État français en cyberdéfense et sécurité de l'information",
        institution: "INSA Hauts-de-France (Université Polytechnique Hauts-de-France)",
        period: "2024 - 2026",
        location: "Haut de France",
        highlights: [
          "Signature Numérique (Hachage), PKI des Certificats numériques.",
          "Système de gestion de sécurité de l'information avec la méthode e-BIOS (ISO 27001).",
          "Systèmes de détection d'intrusion (Suricata, Zeek, OSSEC).",
          "Sécurité dans le cloud (SIEM Wazuh, ELK).",
          "Gouvernance, Risque et Conformité."
        ]
      },
      {
        degree: "Cycle Ingénieur d'État en Génie Informatique & Intelligence Artificielle",
        institution: "HESTIM",
        period: "2021 - 2026",
        location: "Casablanca, Maroc",
        highlights: [
          "Développement et entraînement des modèles de Machine Learning & Deep Learning.",
          "Administration systèmes (Linux, Windows).",
          "Big Data (Hadoop, Apache Spark, NoSQL HBase/MongoDB).",
          "Virtualisation et Cloud Computing.",
          "DevOps (CI/CD, Github actions, Jenkins, AWS)."
        ]
      }
    ],
    certifications: [
      { name: "Meta Back-End Developer", issuer: "Meta" },
      { name: "IBM Full Stack Software Developer", issuer: "IBM" },
      { name: "Google Cybersecurity", issuer: "Google" },
      { name: "Certified in Cybersecurity", issuer: "ISC2" },
      { name: "CyberOps Associate", issuer: "Cisco" },
      { name: "IBM Data Science", issuer: "IBM" },
      { name: "Oracle SQL Databases", issuer: "LearnQuest" }
    ],
    skills: ["Full-Stack Development", "Data Engineering", "Penetration Testing", "API Design", "AI Integration", "DevSecOps"],
    professionalSkills: [
      { name: "Python", percentage: 90, description: "Expert en Python pour le backend, la data science et le machine learning." },
      { name: "Django REST Framework", percentage: 85, description: "Construction d'APIs REST sécurisées et scalables avec Django." },
      { name: "Java (Spring Boot / JEE)", percentage: 80, description: "Développement d'applications backend robustes et entreprise avec Spring Boot et JEE." },
      { name: "React / Next.js", percentage: 80, description: "Développement d'interfaces frontend réactives et modernes." },
      { name: "Cybersecurity", percentage: 90, description: "Tests de pénétration, sécurité applicative et conformité ISO 27001." },
      { name: "Docker", percentage: 80, description: "Gestion de conteneurs pour une livraison continue fiable." },
      { name: "SQL/NoSQL", percentage: 85, description: "Gestion de bases de données complexes pour applications à grande échelle." }
    ]
  }
];

const teamMembersEn: TeamMember[] = [
  {
    slug: "jacob-wilson",
    name: "Jacob Wilson",
    role: "Full-Stack Dev",
    fullRole: "Full-Stack Expert & Cyber Defense Specialist",
    img: "/img/Jacob.jpg",
    linkedin: "https://www.linkedin.com/in/sewah-akouete-jacob-wilson/",
    bio: "A passionate engineer building robust and secure solutions, Jacob combines technical expertise with strategic vision to accelerate your digital projects.",
    education: [
      {
        degree: "French State Master's in Cyber Defense and Information Security",
        institution: "INSA Hauts-de-France (Université Polytechnique Hauts-de-France)",
        period: "2024 - 2026",
        location: "Hauts-de-France",
        highlights: [
          "Digital signature (hashing), PKI for digital certificates.",
          "Information security management system with the e-BIOS method (ISO 27001).",
          "Intrusion detection systems (Suricata, Zeek, OSSEC).",
          "Cloud security (SIEM Wazuh, ELK).",
          "Governance, Risk and Compliance."
        ]
      },
      {
        degree: "State Engineering Degree in Computer Engineering & Artificial Intelligence",
        institution: "HESTIM",
        period: "2021 - 2026",
        location: "Casablanca, Morocco",
        highlights: [
          "Development and training of Machine Learning & Deep Learning models.",
          "System administration (Linux, Windows).",
          "Big Data (Hadoop, Apache Spark, NoSQL HBase/MongoDB).",
          "Virtualization and Cloud Computing.",
          "DevOps (CI/CD, GitHub Actions, Jenkins, AWS)."
        ]
      }
    ],
    certifications: [
      { name: "Meta Back-End Developer", issuer: "Meta" },
      { name: "IBM Full Stack Software Developer", issuer: "IBM" },
      { name: "Google Cybersecurity", issuer: "Google" },
      { name: "Certified in Cybersecurity", issuer: "ISC2" },
      { name: "CyberOps Associate", issuer: "Cisco" },
      { name: "IBM Data Science", issuer: "IBM" },
      { name: "Oracle SQL Databases", issuer: "LearnQuest" }
    ],
    skills: ["React/Next.js", "Node.js", "Python", "Cybersecurity", "Cloud Architecture", "SQL/NoSQL"],
    professionalSkills: [
      { name: "Python", percentage: 90, description: "Expert in Python for backend, data science and machine learning." },
      { name: "React / Next.js", percentage: 85, description: "Mastery of modern, high-performance web app development." },
      { name: "Java (Spring Boot / JEE)", percentage: 80, description: "Building robust enterprise backend applications with Spring Boot and JEE." },
      { name: "Docker", percentage: 80, description: "Containerization and orchestration for stable deployments." },
      { name: "Cybersecurity", percentage: 85, description: "Risk analysis, intrusion detection and infrastructure hardening." },
      { name: "SQL/NoSQL", percentage: 85, description: "Design and optimization of relational and non-relational databases." },
      { name: "DevOps / Cloud", percentage: 80, description: "CI/CD pipelines and cloud infrastructure management." }
    ]
  },
  {
    slug: "komivi-agbeviade",
    name: "Komivi AGBEVIADE",
    role: "Full-Stack Dev",
    fullRole: "Full-Stack Engineer & Big Data Analyst",
    img: "/img/Jo.jpg",
    linkedin: "https://www.linkedin.com/in/j-komivi-agbeviade/",
    bio: "A specialist in software architecture and data analysis, Komivi turns complex data into high-performance, intuitive applications.",
    education: [
      {
        degree: "French State Master's in Cyber Defense and Information Security",
        institution: "INSA Hauts-de-France (Université Polytechnique Hauts-de-France)",
        period: "2024 - 2026",
        location: "Hauts-de-France",
        highlights: [
          "Digital signature (hashing), PKI for digital certificates.",
          "Information security management system with the e-BIOS method (ISO 27001).",
          "Intrusion detection systems (Suricata, Zeek, OSSEC).",
          "Cloud security (SIEM Wazuh, ELK).",
          "Governance, Risk and Compliance."
        ]
      },
      {
        degree: "State Engineering Degree in Computer Engineering & Artificial Intelligence",
        institution: "HESTIM",
        period: "2021 - 2026",
        location: "Casablanca, Morocco",
        highlights: [
          "Development and training of Machine Learning & Deep Learning models.",
          "System administration (Linux, Windows).",
          "Big Data (Hadoop, Apache Spark, NoSQL HBase/MongoDB).",
          "Virtualization and Cloud Computing.",
          "DevOps (CI/CD, GitHub Actions, Jenkins, AWS)."
        ]
      }
    ],
    certifications: [
      { name: "Meta Back-End Developer", issuer: "Meta" },
      { name: "IBM Full Stack Software Developer", issuer: "IBM" },
      { name: "Google Cybersecurity", issuer: "Google" },
      { name: "Certified in Cybersecurity", issuer: "ISC2" },
      { name: "CyberOps Associate", issuer: "Cisco" },
      { name: "IBM Data Science", issuer: "IBM" },
      { name: "Oracle SQL Databases", issuer: "LearnQuest" }
    ],
    skills: ["Next.js", "TypeScript", "Machine Learning", "Big Data", "Network Security", "Docker/Kubernetes"],
    professionalSkills: [
      { name: "Python", percentage: 90, description: "Expert in Python for backend, data science and machine learning." },
      { name: "React / Next.js", percentage: 85, description: "Mastery of modern, high-performance web app development." },
      { name: "Java (Spring Boot / JEE)", percentage: 80, description: "Building robust enterprise backend applications with Spring Boot and JEE." },
      { name: "Docker", percentage: 80, description: "Containerization and orchestration for stable deployments." },
      { name: "SQL/NoSQL", percentage: 85, description: "Design and optimization of relational and non-relational databases." },
      { name: "Big Data", percentage: 80, description: "Large-scale data processing with Hadoop and Spark." },
      { name: "Power BI", percentage: 75, description: "Building interactive dashboards for decision-making." }
    ]
  },
  {
    slug: "mathieu-akakpo-djakpata",
    name: "Mathieu AKAKPO-DJAKPATA",
    role: "Full-Stack Dev",
    fullRole: "Full-Stack Engineer & Security Expert",
    img: "/img/Mathieu.jpg",
    linkedin: "https://www.linkedin.com/in/mathieu-akakpo-djakpata",
    bio: "With dual expertise in AI development and cybersecurity, Mathieu designs innovative digital ecosystems where performance never compromises security.",
    education: [
      {
        degree: "French State Master's in Cyber Defense and Information Security",
        institution: "INSA Hauts-de-France (Université Polytechnique Hauts-de-France)",
        period: "2024 - 2026",
        location: "Hauts-de-France",
        highlights: [
          "Digital signature (hashing), PKI for digital certificates.",
          "Information security management system with the e-BIOS method (ISO 27001).",
          "Intrusion detection systems (Suricata, Zeek, OSSEC).",
          "Cloud security (SIEM Wazuh, ELK).",
          "Governance, Risk and Compliance."
        ]
      },
      {
        degree: "State Engineering Degree in Computer Engineering & Artificial Intelligence",
        institution: "HESTIM",
        period: "2021 - 2026",
        location: "Casablanca, Morocco",
        highlights: [
          "Development and training of Machine Learning & Deep Learning models.",
          "System administration (Linux, Windows).",
          "Big Data (Hadoop, Apache Spark, NoSQL HBase/MongoDB).",
          "Virtualization and Cloud Computing.",
          "DevOps (CI/CD, GitHub Actions, Jenkins, AWS)."
        ]
      }
    ],
    certifications: [
      { name: "Meta Back-End Developer", issuer: "Meta" },
      { name: "IBM Full Stack Software Developer", issuer: "IBM" },
      { name: "Google Cybersecurity", issuer: "Google" },
      { name: "Certified in Cybersecurity", issuer: "ISC2" },
      { name: "CyberOps Associate", issuer: "Cisco" },
      { name: "IBM Data Science", issuer: "IBM" },
      { name: "Oracle SQL Databases", issuer: "LearnQuest" }
    ],
    skills: ["Full-Stack Development", "Data Engineering", "Penetration Testing", "API Design", "AI Integration", "DevSecOps"],
    professionalSkills: [
      { name: "Python", percentage: 90, description: "Expert in Python for backend, data science and machine learning." },
      { name: "Django REST Framework", percentage: 85, description: "Building secure and scalable REST APIs with Django." },
      { name: "Java (Spring Boot / JEE)", percentage: 80, description: "Building robust enterprise backend applications with Spring Boot and JEE." },
      { name: "React / Next.js", percentage: 80, description: "Developing responsive and modern frontend interfaces." },
      { name: "Cybersecurity", percentage: 90, description: "Penetration testing, application security and ISO 27001 compliance." },
      { name: "Docker", percentage: 80, description: "Container management for reliable continuous delivery." },
      { name: "SQL/NoSQL", percentage: 85, description: "Managing complex databases for large-scale applications." }
    ]
  }
];

export const teamMembersByLocale: Record<Locale, TeamMember[]> = {
  fr: teamMembersFr,
  en: teamMembersEn,
};

export function getTeamMembers(locale: Locale): TeamMember[] {
  return teamMembersByLocale[locale];
}
