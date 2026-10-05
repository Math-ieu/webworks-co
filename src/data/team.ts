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
  github: string;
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
    github: "https://github.com/derbyneon",
    bio: "Ingénieur Full-Stack & Cyberdéfense certifié (Meta, Google, Cisco). Conception de solutions logicielles et sécurisation d'architectures web et cloud.",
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
    github: "https://github.com/Joach27",
    bio: "Ingénieur Full-Stack & Big Data certifié (IBM, Meta). Spécialiste de l'architecture logicielle, du machine learning et des applications réactives.",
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
    github: "https://github.com/Math-ieu",
    bio: "Ingénieur Full-Stack & expert sécurité certifié (Meta, IBM, Cisco). Conception d'écosystèmes digitaux innovants, d'IA et d'infrastructures résilientes.",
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

export const teamMembers: TeamMember[] = teamMembersFr;

export function getTeamMembers(): TeamMember[] {
  return teamMembers;
}

