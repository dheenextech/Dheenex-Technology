/**
 * The courses DHEENEX TECHNOLOGIES teaches. The website shows this list while loading and if the API can't be reached
 * (the live list is edited in admin → Course Plans; keep ids the same), and it feeds the search-engine data (lib/seo.js).
 * Prices stay in the admin (for the enquiry's fee) and are not shown on the website.
 */
export const COURSES = [
  { id: "ai-fullstack", title: "AI with Full Stack Development", category: "Full Stack", icon: "globe", duration: "6 months", popular: true, topics: ["Frontend with React & Next.js", "Backend with Node.js, Express & databases", "AI features with LLM APIs: chatbots, smart search, automation", "Deploy AI-powered apps to the cloud", "Live projects, certificate & internship"] },
  { id: "mern", title: "MERN Stack Development", category: "Full Stack", icon: "layers", duration: "4 months", topics: ["MongoDB, Express, React, Node.js", "REST APIs & authentication", "Live projects + deployment", "Certificate & internship"] },
  { id: "java", title: "Java Programming", category: "Programming", icon: "coffee", duration: "3 months", topics: ["Core Java & OOP", "Collections, exceptions & multithreading", "JDBC, Spring Boot basics & projects", "Course certificate"] },
  { id: "python", title: "Python Programming", category: "Programming", icon: "code", duration: "2 months", topics: ["Python basics to advanced", "File handling & libraries", "Mini projects", "Course certificate"] },
  { id: "react", title: "React & Next.js", category: "Web & Mobile", icon: "atom", duration: "3 months", topics: ["HTML, CSS & modern JavaScript", "React hooks, state & routing", "Next.js App Router, server components & SEO", "Deploy real projects", "Course certificate"] },
  { id: "react-native", title: "React Native App Development", category: "Web & Mobile", icon: "smartphone", duration: "2.5 months", topics: ["React Native & Expo", "Navigation, state & APIs", "Android & iOS app project", "Course certificate"] },
  { id: "dsa", title: "Data Structures & Algorithms (DSA)", category: "Programming", icon: "binary", duration: "2 months", topics: ["Arrays, linked lists, trees, graphs", "Sorting, searching & DP", "Interview problem solving", "Course certificate"] },
  { id: "ai-ml", title: "Artificial Intelligence & Machine Learning (AI/ML)", category: "AI & Data", icon: "cpu", duration: "4 months", topics: ["Python, NumPy & Pandas", "Supervised & unsupervised learning", "Deep learning with neural networks", "Build & deploy ML models", "Course certificate"] },
  { id: "data-science", title: "Data Science", category: "AI & Data", icon: "database", duration: "4 months", topics: ["Statistics & data analysis with Python", "Data cleaning & visualisation", "SQL, Excel & dashboards", "Machine learning for predictions", "Capstone project & certificate"] },
  { id: "agentic-ai", title: "Agentic AI", category: "AI & Data", icon: "server", duration: "2 months", topics: ["How AI agents plan, use tools & take actions", "LLM APIs, prompts & function calling", "Multi-step & multi-agent workflows", "Connect agents to real apps & data", "Course certificate"] },
  { id: "gen-ai", title: "Generative AI (Gen AI)", category: "AI & Data", icon: "palette", duration: "2 months", topics: ["How large language models work", "Prompt engineering", "Chatbots & RAG apps on your own data", "Image & content generation tools", "Course certificate"] },
];
