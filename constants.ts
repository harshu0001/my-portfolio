
import { Experience, Project, SkillCategory } from './types.ts';

export const PERSONAL_INFO = {
  name: "Harsh Pratap Singh",
  title: "Full-Stack Developer & CSS Specialist",
  education: {
    institution: "Indian Institute of Information Technology, Ranchi",
    degree: "B.Tech (Computer Science and Engineering)",
    period: "2022-2026",
    cgpa: "8.35"
  },
  contact: {
    phone: "+91-8630989515",
    email: "prataph229@gmail.com",
    collegeEmail: "harsh.2022UG1011@iiitranchi.ac.in",
    github: "https://github.com",
    linkedin: "https://linkedin.com"
  }
};

export const EXPERIENCES: Experience[] = [
  {
    company: "Einstein’s Square",
    role: "Python Instructor",
    period: "March 2025 - Present",
    location: "Remote",
    achievements: [
      "Taught US students coding in Python with a focus on core programming logic.",
      "Curated Academic Materials, Assignments, and Tests to ensure conceptual understanding."
    ]
  },
  {
    company: "Codingal",
    role: "Backend Developer",
    period: "April 2024 - March 2025",
    location: "Remote",
    achievements: [
      "Developed the LMS for the EdTech platform using modern backend technologies.",
      "Implemented pencil space, Teacher-Dashboard Calendar, and student join interfaces.",
      "Optimized database queries for improved performance across the platform."
    ]
  },
  {
    company: "CodePen.io",
    role: "Front-End Developer (CSS Specialist)",
    period: "August 2023 - December 2024",
    location: "Remote",
    achievements: [
      "Developed new UI components for the platform emphasizing sleek design.",
      "Implemented and scripted advanced CSS styles for direct community usage.",
      "Contributed to the design system and accessibility improvements."
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    title: "EduTech - LMS",
    description: "A comprehensive full-stack learning management system.",
    technologies: ["ReactJS", "Next.js", "Node.js", "ExpressJS", "MongoDB", "OAuth", "Framer Motion"],
    details: [
      "Designed and developed a full-stack LMS enabling course creation and student progress tracking.",
      "Integrated secure authentication via OAuth and built a scalable backend architecture.",
      "Features role-based access for Admin, Instructors, and Students."
    ]
  },
  {
    title: "Airline Reservation System",
    description: "Robust backend system for airline operations.",
    technologies: ["MERN Stack", "MongoDB", "ExpressJS", "ReactJS", "NodeJS"],
    details: [
      "Developed flight search, booking, cancellations, and passenger management modules.",
      "Integrated external APIs for payment processing and flight data syncing.",
      "Ensured data integrity and efficient database design using MongoDB."
    ]
  },
  {
    title: "Mega Blog WebApp",
    description: "Feature-rich blogging platform with Appwrite backend.",
    technologies: ["ReactJS", "Tailwind CSS", "Redux", "Appwrite"],
    details: [
      "Engineered a feature-rich blog application with dynamic routing and CRUD operations.",
      "Leveraged Appwrite for backend services including authentication and file storage.",
      "Created an intuitive user interface using Tailwind CSS and Redux for state management."
    ]
  }
];

export const SKILLS: SkillCategory[] = [
  {
    name: "Languages",
    skills: ["C", "C++", "JavaScript", "Python"]
  },
  {
    name: "Frameworks",
    skills: ["ReactJS", "Next.js", "ExpressJS", "Tailwind CSS", "Redux"]
  },
  {
    name: "Backend & Cloud",
    skills: ["Node.js", "MongoDB", "MySQL", "Appwrite", "RESTful APIs"]
  },
  {
    name: "Tools",
    skills: ["Git", "GitHub", "VS Code", "Framer Motion"]
  }
];
