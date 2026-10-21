export const PORTFOLIO_DATA = {
  profile: {
    name: "Muhammad Yaseen",
    monogram: "MY",
    title: "Full-Stack Web & Mobile Developer",
    subtitle: "CS Researcher • MERN Architect • AI & Workflow Automation Specialist",
    university: "Kohat University of Science and Technology (KUST)",
    degree: "BS Computer Science",
    location: "Kohat, Khyber Pakhtunkhwa, Pakistan",
    email: "yaseenn2917@gmail.com",
    github: "https://github.com/muhammadyaseen",
    status: "Available for Full-Stack Roles, Research & Freelance Systems",
    bio: "Computer Science scholar at KUST and full-stack software engineer specializing in the MERN stack, relational database architecture, PHP/MySQL systems, Linux administration, and n8n workflow automation. Currently leading a Final Year Project on Adaptive Explainable AI (XAI) interfaces for non-technical financial users.",
    QuickStats: [
      { label: "Core Stack", value: "MERN + PHP/MySQL" },
      { label: "Production Projects", value: "6+ Systems" },
      { label: "Research Focus", value: "HCI & Explainable AI" },
      { label: "OS Environment", value: "Linux & Windows" },
    ],
  },

  projects: [
    {
      id: "fyp-xai",
      title: "Adaptive HCI Explainable AI (XAI) Financial Interface",
      subtitle: "Final Year Project (FYP) • Adaptive Decision Support System",
      category: "AI & Research",
      period: "2026 – Present",
      featured: true,
      collaborators: ["Farishta Hidayat", "Hasnat SaifUllah"],
      tech: ["React.js", "Vite", "Tailwind CSS", "Python", "SHAP / LIME", "HCI Heuristics"],
      summary:
        "An adaptive Human-Computer Interaction interface that translates complex black-box financial AI predictions into progressive, plain-language visual explanations tailored for non-technical users.",
      highlights: [
        "Designed multi-tiered explanation views that dynamically adapt to the user's cognitive load and financial literacy.",
        "Integrated feature-attribution visualizations replacing opaque probability scores with interactive counterfactual sliders.",
        "Co-researched and architected alongside academic project partners Farishta Hidayat and Hasnat SaifUllah.",
      ],
      metrics: "Cognitive Load Reduction & Trust Calibration in Financial AI",
    },
    {
      id: "labrkp",
      title: "LABRKP (WorkForce-KPK / Digital Kohat)",
      subtitle: "On-Demand Skilled Worker & Service Marketplace Platform",
      category: "MERN Stack",
      period: "2026",
      featured: true,
      collaborators: [],
      tech: ["MongoDB", "Express.js", "React.js", "Node.js", "Tailwind CSS", "Relational Schemas"],
      summary:
        "A regional on-demand marketplace connecting households and businesses across Kohat and KPK with verified local technicians, electricians, plumbers, and skilled laborers.",
      highlights: [
        "Engineered hybrid data schemas combining Mongoose document models with structured relational booking workflows.",
        "Built role-based dashboards for customers, verified workers, and regional administrators.",
        "Implemented service area filtering, transparent rate cards, and job status tracking.",
      ],
      metrics: "Full-Stack Regional Service Marketplace Architecture",
    },
    {
      id: "educonnect",
      title: "EduConnect",
      subtitle: "Geolocation-Based Student & Educator Connection Platform",
      category: "MERN Stack",
      period: "2026",
      featured: true,
      collaborators: [],
      tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Socket.IO", "Leaflet Maps"],
      summary:
        "Full-stack educational platform connecting students with verified local tutors and educators using interactive map discovery, radius filtering, and real-time messaging.",
      highlights: [
        "Integrated geolocation radius queries and interactive map pins for hyper-local tutor discovery.",
        "Built real-time bidirectional chat and session scheduling using Socket.IO.",
        "Created subject, fee-range, and qualification filters with responsive Tailwind UI.",
      ],
      metrics: "Real-Time Socket.IO Messaging + Geolocation Filtering",
    },
    {
      id: "fazal-invoice",
      title: "Fazal Mobile Center Automated Invoice System",
      subtitle: "Point-of-Sale & Custom Print Billing Web Application",
      category: "Web & Business Systems",
      period: "July 2026",
      featured: false,
      collaborators: [],
      tech: ["HTML5", "CSS3", "JavaScript (ES6+)", "Print Media CSS", "LocalStorage"],
      summary:
        "Custom billing and automated invoice generation system engineered for Fazal Mobile Center with instant IMEI/serial logging, dynamic tax/discount calculation, and print-ready formatting.",
      highlights: [
        "Engineered dedicated @media print stylesheets for one-click clean thermal and A4 invoice printing.",
        "Automated line-item totals, warranty notes, and customer receipt serial numbering.",
        "Zero-latency client-side execution tailored for rapid retail counter operations.",
      ],
      metrics: "Deployed Retail Billing & Print Automation System",
    },
    {
      id: "rizwan-fabrics",
      title: "Rizwan Fabrics E-Commerce Platform",
      subtitle: "Full-Featured Textile & Apparel Online Storefront",
      category: "Web & Business Systems",
      period: "February 2026",
      featured: false,
      collaborators: [],
      tech: ["PHP", "MySQL", "JavaScript", "HTML5", "CSS3"],
      summary:
        "End-to-end e-commerce platform built for Rizwan Fabrics featuring seasonal catalog management, fabric filtering, shopping cart persistence, and order checkout.",
      highlights: [
        "Designed normalized MySQL database tables for products, fabric categories, inventory, and customer orders.",
        "Built an administrative backend in PHP for catalog uploads and order fulfillment tracking.",
        "Implemented responsive product galleries and client-side cart validation.",
      ],
      metrics: "Dynamic PHP/MySQL Retail Storefront & Admin Panel",
    },
    {
      id: "kust-cms",
      title: "Web-Based Course Management System (CMS)",
      subtitle: "Academic Portal & LaTeX Technical Documentation",
      category: "Web & Business Systems",
      period: "February 2026",
      featured: false,
      collaborators: [],
      tech: ["PHP", "MySQL", "HTML/CSS", "JavaScript", "LaTeX"],
      summary:
        "Comprehensive academic course management system supporting course registration, faculty material distribution, and student grade tracking, accompanied by a formal LaTeX report.",
      highlights: [
        "Implemented role-based authentication for Administrators, Faculty, and Students.",
        "Authored complete software engineering documentation, ER diagrams, and schema specifications in LaTeX.",
        "Streamlined assignment tracking and course enrollment workflows.",
      ],
      metrics: "Full PHP/MySQL Portal + Complete LaTeX Specification",
    },
  ],

  research: [
    {
      id: "lakki-marwat-education",
      title: "Examining the Rural Education Gap in Serai Naurang, District Lakki Marwat",
      type: "Empirical Socio-Educational Research Proposal",
      date: "February 2026",
      tools: ["LaTeX", "Quantitative & Qualitative Survey Design", "Regional Policy Analysis"],
      collaborators: ["Muhammad Yaseen"],
      abstract:
        "A structured research proposal investigating infrastructural, socio-economic, and digital divide factors contributing to the rural education gap in Serai Naurang, District Lakki Marwat. Formulated with rigorous methodology, sampling frameworks, and policy recommendations typeset in LaTeX.",
      bibtex: `@techreport{yaseen2026rural,
  author      = {Muhammad Yaseen},
  title       = {Examining the Rural Education Gap in Serai Naurang, District Lakki Marwat},
  institution = {Kohat University of Science and Technology (KUST)},
  year        = {2026},
  month       = {February},
  note        = {Typeset in LaTeX}
}`,
    },
    {
      id: "hci-xai-finance",
      title: "Adaptive Human-Computer Interaction for Explainable AI in Non-Technical Financial Systems",
      type: "Final Year Project (FYP) Research Thesis",
      date: "September – October 2026",
      tools: ["Explainable AI (XAI)", "Adaptive UI", "React.js", "LaTeX"],
      collaborators: ["Muhammad Yaseen", "Farishta Hidayat", "Hasnat SaifUllah"],
      abstract:
        "Investigates how adaptive user interfaces can bridge the interpretability gap between complex machine learning credit/risk models and everyday non-technical financial users through progressive disclosure and visual explanation metaphors.",
      bibtex: `@misc{yaseen2026adaptive,
  author       = {Muhammad Yaseen and Farishta Hidayat and Hasnat SaifUllah},
  title        = {Adaptive HCI Explainable AI Interface for Non-Technical Financial Users},
  howpublished = {Final Year Project, Dept. of Computer Science, KUST},
  year         = {2026}
}`,
    },
  ],

  skills: [
    {
      category: "MERN & Modern Web",
      items: [
        { name: "React.js & Vite", level: 95 },
        { name: "Tailwind CSS", level: 95 },
        { name: "Node.js & Express.js", level: 90 },
        { name: "MongoDB & Mongoose", level: 90 },
        { name: "Socket.IO (Real-Time)", level: 85 },
        { name: "JavaScript (ES6+) / HTML5 / CSS3", level: 95 },
      ],
    },
    {
      category: "Backend, Mobile & Core Languages",
      items: [
        { name: "PHP & MySQL", level: 92 },
        { name: "Python", level: 85 },
        { name: "Kotlin (Android)", level: 80 },
        { name: "C# & .NET Fundamentals", level: 80 },
        { name: "C++ (OOP & DSA)", level: 88 },
        { name: "x86 Assembly Language", level: 78 },
      ],
    },
    {
      category: "Linux, DevOps & Automation",
      items: [
        { name: "Linux SysAdmin & Bash CLI", level: 92 },
        { name: "n8n Workflow & API Automation", level: 90 },
        { name: "Git & GitHub Workflows", level: 92 },
        { name: "Package Managers (pnpm, npm, apt, snap)", level: 95 },
      ],
    },
    {
      category: "Academic & Creative AI Media",
      items: [
        { name: "LaTeX (Academic Reports & Proposals)", level: 94 },
        { name: "AI Video & 3D Prompt Engineering (Veo)", level: 90 },
        { name: "Architectural Time-Lapse & Visual Restyling", level: 88 },
        { name: "Digital Content Curation & Strategy", level: 90 },
      ],
    },
  ],

  timeline: [
    {
      period: "2026 – Present",
      role: "Final Year Project Lead Researcher & Developer",
      org: "Department of Computer Science, KUST",
      description:
        "Leading the architecture and HCI evaluation of an Adaptive Explainable AI (XAI) financial platform alongside project partners Farishta Hidayat and Hasnat SaifUllah.",
    },
    {
      period: "2025 – Present",
      role: "BS Computer Science Scholar",
      org: "Kohat University of Science and Technology (KUST)",
      description:
        "Focusing on full-stack software engineering, relational database systems, assembly language, human-computer interaction, and empirical academic research.",
    },
    {
      period: "Up to April 2026",
      role: "Chairman",
      org: "Kurram Students Union",
      description:
        "Led student welfare initiatives, academic representation, community coordination, and organizational governance before stepping down in April 2026 to focus on software engineering and research.",
    },
    {
      period: "2025 – 2026",
      role: "Digital Media Creator & Page Manager",
      org: "My Hourse Hub & AI Visual Production",
      description:
        "Managed digital equestrian media publishing and engineered viral 3D character animations and architectural transformation videos using generative AI workflows.",
    },
  ],
};
