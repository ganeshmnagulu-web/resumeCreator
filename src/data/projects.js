// Mock projects. Replace image URLs & links with real ones.
const projects = [
  {
    id: 1,
    title: "Student Management System",
    description:
      "A full-stack CRUD app to manage student records, marks, and attendance with role-based access.",
    image:
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=60",
    tech: ["Java", "Spring Boot", "MySQL", "React"],
    category: "Java",
    github: "https://github.com/ganeshmnagulu-web//student-management",
    demo: "#",
    featured: true,
  },
  {
    id: 2,
    title: "Expense Tracker",
    description:
      "Track daily income and expenses with beautiful charts, categories, and monthly summaries.",
    image:
      "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=800&q=60",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    category: "React",
    github: "https://github.com/ganeshmnagulu-web//expense-tracker",
    demo: "#",
    featured: true,
  },
  {
    id: 3,
    title: "Movie Database",
    description:
      "Browse trending movies with search, filters, watchlist, and detailed cast information via TMDB API.",
    image:
      "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=60",
    tech: ["React", "REST API", "CSS"],
    category: "React",
    github: "https://github.com/ganeshmnagulu-web//movie-db",
    demo: "#",
    featured: true,
  },
  {
    id: 4,
    title: "Personal Portfolio",
    description:
      "The website you are on right now. Built with React 19, Framer Motion, and vanilla CSS.",
    image:
      "https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?auto=format&fit=crop&w=800&q=60",
    tech: ["React", "Framer Motion", "CSS", "Vite"],
    category: "Portfolio",
    github: "https://github.com/ganeshmnagulu-web//portfolio",
    demo: "#",
    featured: true,
  },
  {
    id: 5,
    title: "Task Manager",
    description:
      "Kanban-style task management app with drag-and-drop, priorities, deadlines, and dark mode.",
    image:
      "https://images.unsplash.com/photo-1611224923853-80b023f02d71?auto=format&fit=crop&w=800&q=60",
    tech: ["React", "Node.js", "MongoDB"],
    category: "React",
    github: "https://github.com/ganeshmnagulu-web//task-manager",
    demo: "#",
  },
  {
    id: 6,
    title: "Employee Management System",
    description:
      "Enterprise-style HR system with departments, payroll basics, and REST APIs secured with JWT.",
    image:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=800&q=60",
    tech: ["Java", "Spring Boot", "MySQL"],
    category: "Java",
    github: "https://github.com/ganeshmnagulu-web//employee-management",
    demo: "#",
  },
  {
    id: 7,
    title: "Weather App",
    description:
      "Real-time weather app with 5-day forecast, geolocation, and animated weather icons.",
    image:
      "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?auto=format&fit=crop&w=800&q=60",
    tech: ["JavaScript", "REST API", "CSS"],
    category: "JavaScript",
    github: "https://github.com/ganeshmnagulu-web//weather-app",
    demo: "#",
  },
  {
    id: 8,
    title: "Notes App",
    description:
      "Minimal notes app with markdown support, tags, search, and local storage persistence.",
    image:
      "https://images.unsplash.com/photo-1512314889357-e157c22f938d?auto=format&fit=crop&w=800&q=60",
    tech: ["React", "LocalStorage"],
    category: "React",
    github: "https://github.com/ganeshmnagulu-web//notes-app",
    demo: "#",
  },
  {
    id: 9,
    title: "Authentication System",
    description:
      "Secure login/signup flow with JWT, bcrypt, email verification, and password reset.",
    image:
      "https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=800&q=60",
    tech: ["Node.js", "Express", "MongoDB", "JWT"],
    category: "Node",
    github: "https://github.com/ganeshmnagulu-web//auth-system",
    demo: "#",
  },
  {
    id: 10,
    title: "Library Management (SQL)",
    description:
      "Database-heavy library system with stored procedures, triggers, and analytics dashboards.",
    image:
      "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=800&q=60",
    tech: ["MySQL", "Java", "JDBC"],
    category: "SQL",
    github: "https://github.com/ganeshmnagulu-web//library-sql",
    demo: "#",
  },
];

export default projects;

export const projectCategories = [
  "All",
  "Java",
  "React",
  "Node",
  "JavaScript",
  "SQL",
  "Portfolio",
];
