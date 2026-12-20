export interface SkillCategory { title: string; items: string[] }

export const skillCategories: SkillCategory[] = [
  { title: 'Languages', items: ['JavaScript', 'TypeScript', 'Java', 'C++', 'Python', 'SQL', 'HTML', 'CSS'] },
  { title: 'Frontend', items: ['React.js', 'Redux', 'Redux Toolkit', 'Chakra UI'] },
  { title: 'Backend', items: ['Node.js', 'Express.js', 'REST APIs', 'Firebase'] },
  { title: 'Database', items: ['MongoDB', 'MongoDB Atlas', 'Redis', 'SQL'] },
  { title: 'Authentication', items: ['JWT', 'HTTP-only Cookies', 'Authorization'] },
  { title: 'Developer Tools', items: ['Git', 'GitHub', 'Postman', 'Chrome DevTools', 'VS Code'] },
  { title: 'DevOps', items: ['Docker', 'Docker Compose', 'Nginx', 'AWS Fundamentals', 'CI/CD'] },
  { title: 'AI / Development', items: ['Generative AI APIs', 'LangChain', 'LangGraph', 'RAG', 'MCP'] },
]
