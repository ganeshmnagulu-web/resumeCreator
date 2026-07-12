// Mock certificates. Replace with real certificate images / drive URLs.
const certificates = [
  {
    id: 1,
    name: "Java Programming — Basic",
    issuer: "HackerRank",
    date: "Mar 2024",
    credentialId: "HR-JAVA-BASIC-2024-001",
    category: "Java",
    image:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=60",
    url: "https://drive.google.com/file/d/PLACEHOLDER1/view",
  },
  {
    id: 2,
    name: "Problem Solving — Intermediate",
    issuer: "HackerRank",
    date: "Apr 2024",
    credentialId: "HR-PS-INT-2024-002",
    category: "Programming",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=60",
    url: "https://drive.google.com/file/d/PLACEHOLDER2/view",
  },
  {
    id: 3,
    name: "React — The Complete Guide",
    issuer: "Udemy",
    date: "May 2024",
    credentialId: "UD-REACT-2024-003",
    category: "React",
    image:
      "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=800&q=60",
    url: "https://drive.google.com/file/d/PLACEHOLDER3/view",
  },
  {
    id: 4,
    name: "Node.js Backend Development",
    issuer: "Coursera",
    date: "Jun 2024",
    credentialId: "CO-NODE-2024-004",
    category: "Node",
    image:
      "https://images.unsplash.com/photo-1627398242454-45a1465c2479?auto=format&fit=crop&w=800&q=60",
    url: "https://drive.google.com/file/d/PLACEHOLDER4/view",
  },
  {
    id: 5,
    name: "MySQL Database Design",
    issuer: "Infosys Springboard",
    date: "Jul 2024",
    credentialId: "IN-SQL-2024-005",
    category: "Database",
    image:
      "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&w=800&q=60",
    url: "https://drive.google.com/file/d/PLACEHOLDER5/view",
  },
  {
    id: 6,
    name: "Software Testing Foundations",
    issuer: "NPTEL",
    date: "Aug 2024",
    credentialId: "NP-QA-2024-006",
    category: "Testing",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=60",
    url: "https://drive.google.com/file/d/PLACEHOLDER6/view",
  },
  {
    id: 7,
    name: "Git & GitHub Essentials",
    issuer: "Coursera",
    date: "Sep 2024",
    credentialId: "CO-GIT-2024-007",
    category: "Git",
    image:
      "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?auto=format&fit=crop&w=800&q=60",
    url: "https://drive.google.com/file/d/PLACEHOLDER7/view",
  },
  {
    id: 8,
    name: "AWS Cloud Practitioner Essentials",
    issuer: "Amazon Web Services",
    date: "Oct 2024",
    credentialId: "AWS-CP-2024-008",
    category: "Cloud",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=60",
    url: "https://drive.google.com/file/d/PLACEHOLDER8/view",
  },
  {
    id: 9,
    name: "Introduction to Generative AI",
    issuer: "Google Cloud",
    date: "Nov 2024",
    credentialId: "GC-GENAI-2024-009",
    category: "AI",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=60",
    url: "https://drive.google.com/file/d/PLACEHOLDER9/view",
  },
  {
    id: 10,
    name: "Advanced Nuke Compositing",
    issuer: "The Foundry",
    date: "Feb 2022",
    credentialId: "TF-NUKE-2022-010",
    category: "VFX",
    image:
      "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=60",
    url: "https://drive.google.com/file/d/PLACEHOLDER10/view",
  },
  {
    id: 11,
    name: "Full Stack Web Development Internship",
    issuer: "TechieHub Solutions",
    date: "Dec 2024",
    credentialId: "TH-INT-2024-011",
    category: "Programming",
    image:
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=60",
    url: "https://drive.google.com/file/d/PLACEHOLDER11/view",
  },
  {
    id: 12,
    name: "React Frontend Workshop",
    issuer: "GDG Chennai",
    date: "Jan 2025",
    credentialId: "GDG-REACT-2025-012",
    category: "React",
    image:
      "https://images.unsplash.com/photo-1587620962725-abab7fe55159?auto=format&fit=crop&w=800&q=60",
    url: "https://drive.google.com/file/d/PLACEHOLDER12/view",
  },
];

export default certificates;

export const certificateCategories = [
  "All",
  "Programming",
  "Java",
  "React",
  "Node",
  "Database",
  "Testing",
  "Git",
  "Cloud",
  "AI",
  "VFX",
];
