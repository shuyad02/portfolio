export const portfolioData = {
  personalInfo: {
    name: "Shubhash Yadav",
    title: "Front-End Developer",
    tagline: "Frontend Developer skilled in React.js, JavaScript, Tailwind CSS, and modern UI development. Passionate about creating clean user experiences and scalable frontend solutions.",
    resumeUrl: "/Shubhash_Yadav_Resume.pdf", 
    socials: {
      github: "https://github.com/shuyad02",
      linkedin: "https://www.linkedin.com/in/shubhashyadav26",
      email: "shubhashy750@gmail.com"
    },
    location: "Mumbai, Maharashtra, India",
    email: "shubhashy750@gmail.com",
    phone: "+91 9226045648",
    stats: [
      { label: "Core Projects", value: "2" },
      { label: "Certifications", value: "2" },
      { label: "B.Sc. IT", value: "2026" },
      { label: "Coding Profiles", value: "Active" }
    ]
  },
  
  heroPhrases: [
    "Front-End Developer",
    "React.js Developer",
    "UI/UX Enthusiast",
    "JavaScript Developer"
  ],

  about: {
    intro: "I am a dedicated Front-End Developer with a strong foundation in building responsive, user-friendly, and interactive web applications. Having completed my Bachelor of Science in Information Technology at VIVA College (University of Mumbai), I am passionate about crafting modern glassmorphic UIs and scalable frontend solutions. I focus on clean code, component reusability, and smooth animations.",
    objective: "Seeking a frontend developer role where I can utilize my expertise in React.js, Tailwind CSS, and JavaScript, while adapting to new technologies and collaborating effectively in team environments.",
    qualifications: [
      "Passionate frontend developer focused on building responsive and user-friendly web applications.",
      "Knowledge of performance optimization, reusable UI components, and modern frontend workflows.",
      "Quick learner with the ability to adapt to new technologies and collaborate effectively in team environments."
    ],
    education: [
      {
        degree: "Bachelor of Science in Information Technology",
        institution: "VIVA College, University of Mumbai | Mumbai, Maharashtra",
        duration: "2023 - 2026",
        score: "Completed"
      },
      {
        degree: "Higher Secondary Certificate (HSC)",
        institution: "VIVA Junior College | Mumbai, Maharashtra",
        duration: "2021 - 2023",
        score: "Percentage: 64%"
      },
      {
        degree: "Secondary School Certificate (SSC)",
        institution: "Lokmanya High School",
        duration: "2021",
        score: "Percentage: 78%"
      }
    ]
  },

  skills: {
    frontend: [
      { name: "React.js", level: 90, icon: "React" },
      { name: "JavaScript", level: 85, icon: "JS" },
      { name: "Tailwind CSS", level: 90, icon: "Tailwind" },
      { name: "HTML5 & CSS3", level: 92, icon: "HTML" },
      { name: "Bootstrap", level: 80, icon: "Bootstrap" }
    ],
    backend: [
      { name: "Python", level: 75, icon: "Python" },
      { name: "MySQL", level: 80, icon: "MySQL" },
      { name: "Java", level: 70, icon: "Java" },
      { name: "API Integration", level: 85, icon: "API" }
    ],
    tools: [
      { name: "Git & GitHub", level: 85, icon: "Git" },
      { name: "VS Code", level: 92, icon: "VSCode" },
      { name: "IntelliJ IDEA", level: 80, icon: "IntelliJ" },
      { name: "Vite", level: 88, icon: "Vite" }
    ]
  },

  projects: [
    {
      id: "event-discovery",
      title: "Event Discovery",
      description: "A responsive Event Discovery web app designed for finding and registering for hackathons and workshops. Featuring custom countdown timers, category search filters, and local storage state persistence.",
      points: [
        "Developed a responsive Event Discovery web app for finding and registering for hackathons and workshops.",
        "Built a modern glassmorphic UI with light/dark mode, search, category filters, and countdown timers.",
        "Implemented dashboard features with local storage support for registered and bookmarked events.",
        "Designed a fully responsive and interactive frontend using React.js and Tailwind CSS."
      ],
      technologies: ["React.js", "Vite", "Tailwind CSS", "React Router", "Framer Motion", "LocalStorage"],
      githubUrl: "https://github.com/shuyad02", // Project directory
      liveUrl: "https://event-discovery-xi.vercel.app",
      image: "event_discovery_project"
    },
    {
      id: "nexus",
      title: "Nexus – Social Media Platform",
      description: "A fully responsive social media application loaded with user interaction features, global state contexts, and seamless page navigations.",
      points: [
        "Developed Nexus, a responsive social media platform using React.js, Vite, Tailwind CSS, and Framer Motion.",
        "Implemented features like authentication, post creation, likes/saves, messaging, notifications, and explore feed.",
        "Used React Context API with local Storage for global state management and data persistence.",
        "Deployed the project on Vercel with GitHub-based CI/CD integration."
      ],
      technologies: ["React.js", "Vite", "Tailwind CSS", "Framer Motion", "Context API", "LocalStorage"],
      githubUrl: "https://github.com/shuyad02",
      liveUrl: "https://frontend-eight-blond-32.vercel.app",
      image: "nexus_project"
    }
  ],

  achievements: [
    {
      title: "Website UI/UX Designing using ChatGPT",
      organization: "Simplilearn SkillUp",
      date: "2024",
      description: "Acquired modern UI/UX principles, wireframing guidelines, and user persona creations, integrating AI-driven prompt engineering strategies."
    },
    {
      title: "Java Programming",
      organization: "Great Learning",
      date: "2024",
      description: "Comprehensive study covering Object-Oriented Programming (OOP) concepts, arrays, strings, algorithms, and logical structures in Java."
    }
  ]
};
