export const profile = {
  name: ['Mishal', 'Khalid'],
  email: 'mishal.khalid.tech@gmail.com',
  github: 'https://github.com/MishalKhalid02',
  linkedin: 'https://www.linkedin.com/in/mishal-khalid-0a281a310/',
  location: 'Karachi, Pakistan',
  headline: 'Software engineer building AI-powered apps, from résumé matching to live dashboards.',
  about:
    'I’m a computer science undergraduate at Mohammad Ali Jinnah University in Karachi, with hands-on experience building software, AI-based systems and mobile apps. I work in C++, Python, C#, JavaScript and React Native, and I’m comfortable with machine learning, Docker and CI/CD workflows.',
  facts: [
    { value: '3.73', label: 'CGPA' },
    { value: '7th', label: 'semester, in progress' },
    { value: '2027', label: 'expected graduation' },
  ],
};

export type Project = { title: string; stack: string; points: string[] };
export const projects: Project[] = [
  { title: 'HireLink', stack: 'React Native · Node.js · MongoDB Atlas · ML', points: [
    'AI-powered resume and job matching system that scores candidate-job fit using NLP and machine learning.',
    'Applied TF-IDF and cosine similarity for feature extraction, then trained a Random Forest model to generate match scores.',
    'Built screens for job feed, job details, resume upload, recommendations and application tracking.',
    'Developed backend services with Node.js/Express and MongoDB Atlas, with JWT-based authentication.' ] },
  { title: 'SSGC Dashboard', stack: 'React Native (Expo) · Node.js · Express · MySQL · JWT', points: [
    'Mobile dashboard application with a Node.js/Express backend and MySQL database.',
    'User sign up and login with JWT, plus a cascading selection interface that loads the relevant dashboards dynamically.',
    'Dashboards with pie charts, trend and line graphs, and tables, with Excel and CSV export.',
    'Integrated a RAG-based chatbot that accepts text and voice-to-text input.' ] },
  { title: 'Interactive Shell with AI', stack: 'C# · Gemini API · Operating Systems', points: [
    'Command-line shell that parses and validates input, flagging errors and suggesting corrections in real time.',
    'Undo/redo mechanism and a local suggestion engine built on common commands and user history.',
    'Gemini API integration for context-aware, AI-generated command suggestions alongside the local ones.' ] },
  { title: 'Muze', stack: 'C# · .NET WinForms · SQL Server', points: [
    'Desktop shopping management application with a database structure for users, products, orders and cart management.',
    'CRUD operations and database-driven workflows on SQL Server.' ] },
  { title: 'Mobile apps', stack: 'React Native (Expo) · Firebase', points: [
    'Car Sales Management App and Smart Student Assistant App, with navigation, API integration, local storage and CRUD operations.' ] },
  { title: 'DevOps and CI/CD', stack: 'Docker · GitHub CI/CD · Vitest', points: [
    'Containerized applications with Docker and set up GitHub-based CI/CD workflows with automated Vitest testing.' ] },
];

export const skills: { label: string; items: string[] }[] = [
  { label: 'Languages', items: ['C++', 'Python', 'C#', 'JavaScript', 'PHP', 'HTML/CSS', 'Node.js', 'Express'] },
  { label: 'Frameworks', items: ['.NET WinForms', 'React Native (Expo)', 'Firebase'] },
  { label: 'AI and ML', items: ['NLP', 'TF-IDF', 'Cosine similarity', 'Random Forest', 'Regression', 'Decision trees', 'KNN'] },
  { label: 'Databases', items: ['SQL Server', 'MySQL', 'MongoDB'] },
  { label: 'Data and visualization', items: ['Power BI'] },
  { label: 'Tools', items: ['Git', 'GitHub', 'Docker', 'GitHub CI/CD', 'Vitest'] },
];

export const internship = {
  title: 'IT Intern, Sui Southern Gas Company (SSGC)',
  meta: 'Head Office, Karachi · 2026 · 6-week internship',
  points: [
    'Rotated across Cybersecurity, ERP, DMS, Data Center, and Data and Analytics departments.',
    'Set up and configured the MISP threat intelligence platform on a virtual machine.',
    'Gained practical exposure to enterprise IT infrastructure, cybersecurity, ERP systems and document management.',
  ],
};

export const education = [
  { title: 'BS Computer Science', meta: 'Mohammad Ali Jinnah University, Karachi · Expected 2027 · CGPA 3.73 · Currently in 7th semester' },
  { title: 'Intermediate', meta: 'Khursheed Government Girls College · 2023' },
  { title: 'Matriculation', meta: 'Ghazi Charter School · 2021' },
];

export const certifications = [
  'AWS Artificial Intelligence Practitioner, Coursera',
  'Technology Job Simulation, Deloitte',
  'Industrial Networking Essentials, Cisco Networking Academy',
  'Git and GitHub Workshop ’24, Microsoft',
];

export const navLinks = [
  { href: '#about', label: 'About' }, { href: '#work', label: 'Projects' },
  { href: '#skills', label: 'Skills' }, { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
];
