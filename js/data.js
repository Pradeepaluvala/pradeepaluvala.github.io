/**
 * js/data.js
 * Single source of truth for Pradeep Aluvala's engineering portfolio.
 * Contains only grounded facts and clearly scoped project/upcoming items.
 */
window.PORTFOLIO_DATA = {
  profile: {
    username: "pradeep",
    hostname: "sre",
    fullName: "Pradeep Aluvala",
    headline: "IT Infrastructure & Automation Engineer",
    location: "Schmalkalden, Germany",
    availability: "Werkstudent available Jan/Feb 2027",
    intro:
      "M.Sc. Applied Computer Science student at Hochschule Schmalkalden in Germany with over two years of enterprise IT experience at CtrlS Datacenters across Linux and Windows administration, Zabbix monitoring, incident troubleshooting, and automation scripting.",
    aboutText:
      "After completing my B.Tech in Information Technology (Honors in Data Science) in India and gaining over two years of operational experience at CtrlS Datacenters, I moved to Germany for an M.Sc. in Applied Computer Science at Hochschule Schmalkalden. I am looking for a Werkstudent role starting January or February 2027.",
    tags: ["Infrastructure", "Linux", "Automation", "Cloud", "Reliability"],
    avatarPath: "assets/images/avatar.jpeg",
    resumePath: "resume.pdf",
    curlCommand: "curl -fLO https://pradeepaluvala.github.io/resume.pdf",
    email: "aluvalapradeep9@gmail.com",
    github: "https://github.com/Pradeepaluvala",
    linkedin: "https://www.linkedin.com/in/pradeep-aluvala-943260213/"
  },

  education: [
    {
      degree: "M.Sc. in Applied Computer Science",
      institution: "Hochschule Schmalkalden, Germany",
      period: "2026 – Present",
      summary: "Graduate study in applied computer science alongside practical infrastructure and automation work."
    },
    {
      degree: "B.Tech in Information Technology (Honors in Data Science)",
      institution: "Anurag University, India",
      period: "2020 – 2024",
      summary: "CGPA: 8.78/10. Foundations in programming, databases, data analysis, and computing systems."
    }
  ],

  /* Consolidated progression at CtrlS Datacenters */
  experience: {
    organization: "CtrlS Datacenters",
    span: "Feb 2024 – Sep 2026",
    stages: [
      {
        role: "Engineer – FCRT",
        period: "Jul 2026 – Sep 2026",
        detail: "Production incident investigation using logs and telemetry, operational scripting in Python, Bash, and Ansible, and cross-team runbook and root-cause collaboration."
      },
      {
        role: "Associate Engineer",
        period: "Jun 2024 – Jun 2026",
        detail: "Zabbix monitoring and alerting across enterprise servers, Linux and Windows Server administration across performance, storage, and network issues, and working with Git, CI/CD, Docker, and cloud provisioning templates."
      },
      {
        role: "Managed Services Intern",
        period: "Feb 2024 – May 2024",
        detail: "Daily infrastructure health checks, log reviews, and procedural incident escalation."
      }
    ]
  },

  /* Individual project entries; status is only shown when confirmed */
  existingProjects: [
    {
      id: "portfolio-v2",
      title: "Personal Engineering Portfolio",
      origin: "Personal Project",
      status: "Active",
      description:
        "Modular portfolio website built with semantic HTML, standard CSS, and vanilla JavaScript, pairing a conventional recruiter view with a simulated terminal.",
      stack: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
      repoUrl: "https://github.com/Pradeepaluvala/pradeepaluvala.github.io"
    },
    {
      id: "zabbix-realtime-monitoring",
      title: "Zabbix Real-time Monitoring",
      origin: "Personal / Operational Work",
      status: "",
      description:
        "Repository exploring host and service monitoring and alerting workflows with Zabbix.",
      stack: ["Zabbix", "Monitoring", "Linux"],
      repoUrl: "https://github.com/Pradeepaluvala"
    },
    {
      id: "digital-certificate-system",
      title: "Digital Certificate System",
      origin: "Academic / Code Project",
      status: "",
      description:
        "Repository exploring certificate issuance, verification, or management workflows.",
      stack: ["Python", "Git"],
      repoUrl: "https://github.com/Pradeepaluvala"
    },
    {
      id: "fraud-detection-sandbox",
      title: "Fraud Detection Sandbox",
      origin: "Academic Project",
      status: "",
      description:
        "Repository exploring data analysis and anomaly or fraud detection experiments.",
      stack: ["Python", "SQL", "Data Science"],
      repoUrl: "https://github.com/Pradeepaluvala"
    }
  ],

  /* Compact upcoming projects without fabricated details */
  upcomingProjects: [
    {
      id: "observability-lab",
      title: "Observability Lab",
      summary: "Planned local environment for experimenting with metrics, logs, and traces."
    },
    {
      id: "chaos-lab",
      title: "ChaosLab",
      summary: "Planned local resilience testing workspace for controlled fault scenarios."
    }
  ],

  /* Proficiency levels: "professional" | "project" | "learning" */
  skillCategories: [
    {
      category: "Operating Systems & Infrastructure",
      items: [
        { name: "Linux (RHEL, Rocky Linux, Ubuntu)", level: "professional" },
        { name: "Windows Server", level: "professional" },
        { name: "Data Centre & Infrastructure Operations", level: "professional" }
      ]
    },
    {
      category: "Networking & Security",
      items: [
        { name: "TCP/IP, DNS & Network Troubleshooting", level: "professional" },
        { name: "Network Defense & Security Fundamentals", level: "project" }
      ]
    },
    {
      category: "Programming & Automation",
      items: [
        { name: "Python", level: "project" },
        { name: "Bash Scripting", level: "project" },
        { name: "Ansible", level: "project" }
      ]
    },
    {
      category: "Databases, Cloud & Monitoring",
      items: [
        { name: "SQL (MySQL / MariaDB)", level: "project" },
        { name: "Git & GitHub", level: "project" },
        { name: "Zabbix", level: "professional" },
        { name: "Docker, CI/CD, Terraform, Kubernetes, AWS, Azure, Prometheus, Grafana & OpenTelemetry", level: "learning" }
      ]
    }
  ],

  certifications: [
    { name: "AWS Academy Cloud Foundations", issuer: "AWS Academy" },
    { name: "Cisco CCNA: Introduction to Networks", issuer: "Cisco Networking Academy" },
    { name: "Programming Essentials in Python", issuer: "Cisco Networking Academy" },
    { name: "Database Programming with SQL", issuer: "Oracle Academy" },
    { name: "Network Defense Essentials", issuer: "EC-Council" },
    { name: "Cybersecurity Essentials", issuer: "Cisco Networking Academy" }
  ],

  journalNotes: [
    "Modularizing a Portfolio Website with Semantic HTML, CSS, and Vanilla JS",
    "Git & GitHub Pages Workflow: Branches, Commits, and Clean File Naming",
    "Practical Linux Diagnostics & Log Analysis Notes",
    "Preparing a Local Observability Lab with Metrics, Logs, and Traces"
  ]
};
