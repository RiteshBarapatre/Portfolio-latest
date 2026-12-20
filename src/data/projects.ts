import rawProjects from './projects.json'

export interface ProjectInput {
  title: string
  slug?: string
  category: string
  description: string
  technologies: string[]
  features: string[]
  image: string
  githubUrl?: string
  liveUrl?: string
}

export interface Project extends ProjectInput {
  slug: string
}

/**
 * To add a new project, simply append a JSON object to `src/data/projects.json`.
 * `slug` (the large card number) is auto-generated as "01", "02", "03"... if omitted.
 *
 * Commented-out demo projects (JSON doesn't support comments, so they're kept here
 * for easy reuse — copy any object into `src/data/projects.json` when needed):
 *
 * {
 *   "title": "CloudPulse",
 *   "category": "DevOps Monitoring Dashboard",
 *   "description": "Dummy project — A real-time infrastructure and API observability dashboard for tracking service uptime, latency spikes, and container metrics across environments.",
 *   "technologies": ["TypeScript", "React", "Node.js", "Docker", "Nginx", "Redis", "PostgreSQL"],
 *   "features": [
 *     "Live uptime and response-time telemetry charts",
 *     "Automated latency threshold alert rules",
 *     "Container health overview and log streaming",
 *     "Multi-environment status pages",
 *     "Incident timeline tracking and root-cause notes"
 *   ],
 *   "image": "/project-cloudpulse-placeholder.svg",
 *   "githubUrl": "https://github.com/RiteshBarapatre",
 *   "liveUrl": "https://example.com/"
 * },
 * {
 *   "title": "DocuMind RAG",
 *   "category": "Generative AI Assistant",
 *   "description": "Dummy project — A context-aware knowledge assistant that indexes PDFs, markdown docs, and codebases using Retrieval-Augmented Generation for instant cited answers.",
 *   "technologies": ["Python", "React", "LangChain", "LangGraph", "RAG", "Vector DB", "FastAPI"],
 *   "features": [
 *     "Semantic document chunking and hybrid vector search",
 *     "Inline source citations for every generated answer",
 *     "Multi-document workspace collections",
 *     "Streaming chat interface with conversation memory",
 *     "Custom prompt templates for summarizing and QA"
 *   ],
 *   "image": "/project-documind-placeholder.svg",
 *   "githubUrl": "https://github.com/RiteshBarapatre",
 *   "liveUrl": "https://example.com/"
 * },
 * {
 *   "title": "AlgoArena",
 *   "category": "Competitive Coding Platform",
 *   "description": "Dummy project — A collaborative DSA practice and contest tracker featuring spaced-repetition problem lists, performance analytics, and timed mock rounds.",
 *   "technologies": ["React", "Redux Toolkit", "Express.js", "MongoDB", "JWT", "Tailwind CSS"],
 *   "features": [
 *     "Topic-wise mastery heatmap and streak tracking",
 *     "Timed mock coding sessions with split editor view",
 *     "Bookmark and spaced-repetition revision queues",
 *     "Peer leaderboard and contest history breakdown",
 *     "JWT + HTTP-only cookie authentication"
 *   ],
 *   "image": "/project-algoarena-placeholder.svg",
 *   "githubUrl": "https://github.com/RiteshBarapatre"
 * }
 */
export const projects: Project[] = (rawProjects as ProjectInput[]).map(
  (project, index) => ({
    ...project,
    slug: project.slug ?? String(index + 1).padStart(2, '0'),
  }),
)
