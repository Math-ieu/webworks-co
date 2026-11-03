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
    role: "Ingénieur Développement Web & Mobile",
    fullRole: "Ingénieur en Développement Web & Applications Mobiles",
    img: "/img/Jacob.jpg",
    linkedin: "https://www.linkedin.com/in/sewah-akouete-jacob-wilson/",
    github: "https://github.com/derbyneon",
    bio: "Ingénieur certifié en Développement Web & Applications Mobiles (Meta, IBM, Cisco). Conception d'architectures web réactives, d'applications iOS & Android et de solutions cloud sécurisées.",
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
    skills: ["React/Next.js", "React Native", "Node.js", "TypeScript", "Cloud Architecture", "SQL/NoSQL"],
    professionalSkills: [
      { name: "React / Next.js", percentage: 90, description: "Maîtrise du développement d'applications web modernes et performantes." },
      { name: "React Native & Mobile", percentage: 85, description: "Conception d'applications mobiles iOS & Android multiplateformes fluides et réactives." },
      { name: "Node.js & TypeScript", percentage: 85, description: "Architecture backend, APIs scalables et logique serveur haute disponibilité." },
      { name: "Python", percentage: 80, description: "Développement de microservices, automatisation et scripts d'intégration." },
      { name: "Cloud & DevOps", percentage: 80, description: "Déploiement continu, conteneurisation Docker et hébergement cloud." },
      { name: "SQL/NoSQL", percentage: 85, description: "Conception et optimisation de bases de données relationnelles et non-relationnelles." }
    ]
  },
  {
    slug: "komivi-agbeviade",
    name: "Komivi AGBEVIADE",
    role: "Ingénieur IA & Logiciels Métiers",
    fullRole: "Ingénieur en Intelligence Artificielle & Logiciels Métiers",
    img: "/img/Jo.jpg",
    linkedin: "https://www.linkedin.com/in/j-komivi-agbeviade/",
    github: "https://github.com/Joach27",
    bio: "Ingénieur certifié en IA & Big Data (IBM, Meta). Spécialiste de l'architecture logicielle, du traitement de données massives et de l'intégration de modèles d'IA générative.",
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
    skills: ["Machine Learning & LLM", "Big Data (Spark/Hadoop)", "Python", "Logiciels Métiers", "Next.js", "Docker"],
    professionalSkills: [
      { name: "Python & Machine Learning", percentage: 92, description: "Conception, entraînement et intégration de modèles de Machine Learning et d'IA générative." },
      { name: "Big Data (Hadoop / Spark)", percentage: 88, description: "Traitement massif et analyse de flux de données complexes à grande échelle." },
      { name: "Logiciels Métiers & APIs", percentage: 85, description: "Développement de logiciels d'entreprise sur mesure et automatisation de processus métiers." },
      { name: "React / Next.js", percentage: 82, description: "Interfaces dashboards décisionnels interactifs et applications web analytiques." },
      { name: "Power BI & Data Viz", percentage: 85, description: "Création de tableaux de bord décisionnels interactifs pour le pilotage d'entreprise." },
      { name: "Docker & Cloud", percentage: 80, description: "Conteneurisation et déploiement d'environnements data et IA réplicables." }
    ]
  },
  {
    slug: "mathieu-akakpo-djakpata",
    name: "Mathieu AKAKPO-DJAKPATA",
    role: "Ingénieur Audit & Cybersécurité",
    fullRole: "Ingénieur en Audit, Cybersécurité & DevSecOps",
    img: "/img/Mathieu.jpg",
    linkedin: "https://www.linkedin.com/in/mathieu-akakpo-djakpata",
    github: "https://github.com/Math-ieu",
    bio: "Ingénieur certifié en Cybersécurité & Audit (Cisco, Google, ISC2). Spécialiste en tests d'intrusion (pentest), durcissement d'infrastructures et conformité OWASP Top 10.",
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
    skills: ["Audit & Pentest", "Cybersécurité OWASP", "DevSecOps", "Django / Python", "Sécurité Cloud", "Next.js"],
    professionalSkills: [
      { name: "Audit & Pentest (Tests d'intrusion)", percentage: 92, description: "Évaluation offensive, détection des vulnérabilités critiques et conformité OWASP Top 10." },
      { name: "Sécurité Applicative & Hardening", percentage: 90, description: "Sécurisation en profondeur des architectures logicielles, PKI et cryptographie." },
      { name: "Python & Django REST", percentage: 88, description: "Développement d'architectures backend sécurisées et d'APIs résilientes." },
      { name: "DevSecOps & CI/CD Sécurisé", percentage: 85, description: "Intégration continue de contrôles de sécurité et durcissement de pipelines de production." },
      { name: "Gouvernance & ISO 27001 (EBIOS)", percentage: 85, description: "Analyse des risques d'information et conformité aux standards internationaux." },
      { name: "Docker & Cloud Security", percentage: 80, description: "Gestion de conteneurs sécurisés et protection d'environnements cloud." }
    ]
  }
];

export const teamMembers: TeamMember[] = teamMembersFr;

export function getTeamMembers(): TeamMember[] {
  return teamMembers;
}

