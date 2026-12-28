// Keep all editable portfolio content in this file.
export const profile = {
  firstName: "Krishna",
  lastName: "Umradiya",
  fullName: "Krishna Umradiya",
  title: "Full-Stack Developer",
  location: "Junagadh, Gujarat, India",
  availability: "Open for Full-Stack / MERN Roles · Gujarat, India",
  email: "krishnaumradiya81@gmail.com", // Replace with your preferred public email.
  github: "https://github.com/KrishnaUmradiya",
  linkedin: "https://www.linkedin.com/in/krishna-umradiya-1093303a6/",
  summary:
    "Crafting fast, scalable web applications with clean architecture and thoughtful UI polish.",
  about:
    "I'm Krishna Umradiya, a passionate Full-Stack Developer based in Junagadh, Gujarat. I love turning complex ideas into crisp, responsive, and maintainable web applications—from interactive React interfaces to RESTful Node/Express APIs backed by databases.",
  aboutExtra:
    "I enjoy building reusable components, managing dynamic application state, and creating responsive layouts that work seamlessly across desktop and mobile devices.",
  education: [
    {
      label: "BCA",
      status: "Completed",
      institution: "Bhakta Kavi Narsinh Mehta University (BKNMU)",
      type: "Undergraduate",
      description:
        "Built a foundation in programming fundamentals, web technologies, and relational and NoSQL databases.",
    },
    {
      label: "MCA",
      status: "Pursuing",
      institution: "Mangalayatan University (Online)",
      type: "Postgraduate · External Mode",
      description:
        "Continuing postgraduate study in computer applications and software development.",
    },
  ],
  experience: [
    {
      role: "React Developer Intern",
      company: "TechRover Solutions",
      status: "Internship · Completed",
      meta: "Certificate Earned",
      description:
        "Built reusable React components, integrated REST APIs, and crafted responsive interfaces using modern JavaScript, hooks, and state management practices.",
    },
    {
      role:"Full-Stack Developer Trainee",
      company:"StackCode Training Institute",
      status:"Training · In Progress",
      meta:"Hands-on Training",
      description:"Gaining practical experience in building full-stack applications with React, Node.js, Express, and MongoDB, focusing on component design, API integration, and responsive UI development.",
    }
  ],
  focusTags: ["Problem Solver", "Clean Code", "Responsive UI", "MERN Stack"],
  stats: [
    { label: "EDUCATION", value: "BCA", detail: "Completed · BKNMU University", tone: "amber" },
    { label: "PURSUING", value: "MCA", detail: "Mangalayatan University (Online)", tone: "teal" },
    { label: "EXPERIENCE", value: "TechRover", detail: "React Developer Intern", tone: "teal" },
    { label: "FOCUS", value: "4+ Apps", detail: "Full-Stack & React Projects", tone: "amber" },
  ],
};

export const roles = [
  "Full-Stack Developer",
  "MERN Stack",  
];

export const skills = [
  { name: "React.js", category: "frontend", level: 90, tag: "Library", accent: "teal" },
  { name: "JavaScript (ES6+)", category: "frontend", level: 88, tag: "Language", accent: "amber" },
  { name: "HTML5", category: "frontend", level: 95, tag: "Markup", accent: "teal" },
  { name: "CSS3", category: "frontend", level: 92, tag: "Styling", accent: "teal" },
  { name: "Node.js", category: "backend", level: 82, tag: "Runtime", accent: "amber" },
  { name: "Express.js", category: "backend", level: 80, tag: "Framework", accent: "teal" },
  { name: "REST APIs", category: "backend", level: 85, tag: "Architecture", accent: "teal" },
  { name: "MongoDB", category: "tools", level: 78, tag: "Database", accent: "amber" },
  { name: "PostgreSQL", category: "frontend", level: 90, tag: "Utility CSS", accent: "teal" },
  { name: "Bootstrap", category: "frontend", level: 86, tag: "UI Kit", accent: "amber" },
  { name: "Git & GitHub", category: "tools", level: 85, tag: "Version Control", accent: "teal" },
  { name: "Vite", category: "tools", level: 82, tag: "Build Tool", accent: "amber" },
];

export const projects = [
  {
    id: "bookhub",
    title: "BookHub — Online Bookstore",
    category: "react",
    categoryLabel: "React · E-Commerce",
    summary: "A bookstore application with a searchable catalog, category filters, role-based experiences and cart workflows.",
    image:"images/bookhub.png",
    tech: ["React", "JavaScript", "CSS3"],
    gradient: "mint",
    badge: "📚 Storefront UI",
    features: [
      "Book browsing and category filtering",
      "Role-based reader, author, vendor and admin areas",
      "Cart and demo checkout workflow",
      "Responsive layouts across mobile and desktop",
    ],
    architecture: "Built with modular React components, reusable UI elements, application state and separated data modules.",
    outcome: "A practical full-featured frontend project demonstrating component design and multi-role workflows.",
    demo: "",
    source: "https://github.com/KrishnaUmradiya/bookhub",
  },
  {
    id: "nexora",
    title: "Nexora AI — AI Chatbot",
    category: "fullstack",
    categoryLabel: "Full-Stack · AI",
    summary: "An AI chat interface built with React and a Node/Express backend integrated with the Google Gemini API.",
    image:"/images/nexoraAI.png",
    tech: ["React", "Node.js", "Express.js", "Gemini API", "CSS"],
    gradient: "sand",
    badge: "✦ AI Assistant",
    features: [
      "AI conversations powered by Google Gemini",
      "React frontend connected to Express API routes",
      "Light and dark themes",
      "Responsive chat interface",
    ],
    architecture: "A React client communicates with a Node.js and Express backend, which calls the Gemini API.",
    outcome: "A learning and portfolio project demonstrating frontend/backend integration with an AI API.",
    demo: "https://nexora-ai-chatbot-nine.vercel.app",
    source: "https://github.com/KrishnaUmradiya/NexoraAI-Chatbot",
  },
  {
  id: "blog-management",
  title: "Blog Post Management System",
  category: "fullstack",
  categoryLabel: "Full-Stack · Web Application",
  summary: "A blog management platform developed during my internship at TechRover, allowing users to manage blog posts, organize favourites, and track content performance through analytics.",
  image:"images/BlogPost.png",
  tech: ["React", "JavaScript", "CSS", "REST API"],
  gradient: "sand",
  badge: "✦ Content Management",
  features: [
    "View and manage blog posts",
    "Add, edit, and delete blog posts",
    "Save and manage favourite blog posts",
    "Analytics dashboard to monitor blog performance",
    "Organized and responsive user interface",
  ],
  architecture: "A React-based frontend that manages blog content, user interactions, favourites, and analytics through the application's data management layer.",
  outcome: "Developed during my internship at TechRover to gain practical experience in React development, CRUD operations, state management, and building interactive web applications.",
  demo: "https://blogpost-management.vercel.app",
  source: "https://github.com/KrishnaUmradiya/blogpost-management",
},
  {
  id: "tripadvisor",
  title: "Tripadvisor Clone",
  category: "uiux",
  categoryLabel: "UI / Frontend · Travel",
  summary:
    "A frontend-only Tripadvisor website clone built using HTML5 and CSS3, recreating the visual experience of a travel discovery platform with a clean layout and responsive design.",
    image:"images/tripAdvisor.png",
  tech: ["HTML5", "CSS3"],
  gradient: "peach",
  badge: "✈️ Travel Website",
  features: [
    "Tripadvisor-inspired homepage design",
    "Travel destination and attraction sections",
    "Clean navigation and structured layouts",
    "Custom styling using HTML and CSS",
    "Responsive frontend design",
    "Travel-focused UI components",
  ],
  architecture:
    "A static frontend website developed using HTML5 for page structure and CSS3 for styling, layouts, and visual presentation. No JavaScript functionality or backend integration.",
  outcome:
    "Practiced frontend development fundamentals by recreating a real-world travel platform interface, focusing on layout design, styling, and user interface presentation.",
  demo: "https://tripadvisor-krishna.netlify.app/",
  source: "https://github.com/KrishnaUmradiya/TripAdvisor",
},
];

export const projectFilters = [
  { label: "All", value: "all" },
  { label: "Full-Stack", value: "fullstack" },
  { label: "React", value: "react" },
  { label: "UI / Frontend", value: "uiux" },
];

export const skillFilters = [
  { label: "All", value: "all" },
  { label: "Frontend", value: "frontend" },
  { label: "Backend", value: "backend" },
  { label: "Database & Tools", value: "tools" },
];

export const navigation = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];
