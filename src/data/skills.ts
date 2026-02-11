export interface Skill {
  name: string;
  icon?: string;
  category: string;
}

export const skills: Skill[] = [
  // Frontend Development
  { name: "React", category: "Frontend Development", icon: "FaReact" },
  { name: "Next.js", category: "Frontend Development", icon: "SiNextdotjs" },
  { name: "Astro", category: "Frontend Development", icon: "SiAstro" },
  { name: "Vue.js", category: "Frontend Development", icon: "FaVuejs" },
  { name: "Nuxt.js", category: "Frontend Development", icon: "SiNuxtdotjs" },
  { name: "Svelte", category: "Frontend Development", icon: "SiSvelte" },
  { name: "Fast API", category: "Frontend Development", icon: "SiFastapi" },
  { name: "Tailwind CSS", category: "Frontend Development", icon: "SiTailwindcss" },
  { name: "Styled Components", category: "Frontend Development", icon: "SiStyledcomponents" },
  { name: "Material UI", category: "Frontend Development", icon: "SiMui" },
  { name: "Chakra UI", category: "Frontend Development", icon: "SiChakraui" },
  { name: "Vuetify", category: "Frontend Development", icon: "SiVuedotjs" },
  
  // Backend Development
  { name: "Node.js", category: "Backend Development", icon: "FaNodeJs" },
  { name: "ExpressJS", category: "Backend Development", icon: "SiExpress" },
  { name: "Nest.js", category: "Backend Development", icon: "SiNestjs" },
  { name: "Python", category: "Backend Development", icon: "FaPython" },
  { name: "Django", category: "Backend Development", icon: "SiDjango" },
  { name: "PHP", category: "Backend Development", icon: "FaPhp" },
  { name: "PostgreSQL", category: "Backend Development", icon: "SiPostgresql" },
  { name: "MySQL", category: "Backend Development", icon: "SiMysql" },
  { name: "MongoDB", category: "Backend Development", icon: "SiMongodb" },
  { name: "DynamoDB", category: "Backend Development", icon: "SiAmazondynamodb" },
  { name: "TypeORM", category: "Backend Development", icon: "SiTypeorm" },
  { name: "AWS", category: "Backend Development", icon: "FaAws" },
  { name: "GCP", category: "Backend Development", icon: "SiGooglecloud" },
  { name: "DigitalOcean", category: "Backend Development", icon: "SiDigitalocean" },
  { name: "Docker", category: "Backend Development", icon: "FaDocker" },
  { name: "CI/CD", category: "Backend Development", icon: "SiCircleci" },
  
  // Blockchain & Web3
  { name: "Web3", category: "Blockchain & Web3", icon: "SiWeb3Dotjs" },
  { name: "Ethereum", category: "Blockchain & Web3", icon: "SiEthereum" },
  { name: "Binance Smart Chain", category: "Blockchain & Web3", icon: "SiBinance" },
  { name: "Solana", category: "Blockchain & Web3", icon: "SiSolana" },
  { name: "Solana Web3.js", category: "Blockchain & Web3", icon: "SiWeb3Dotjs" },
  { name: "Raydium", category: "Blockchain & Web3", icon: "SiSolana" },
  { name: "Algorand", category: "Blockchain & Web3", icon: "SiAlgorand" },
  { name: "Polygon", category: "Blockchain & Web3", icon: "SiPolygon" },
  { name: "Solidity", category: "Blockchain & Web3", icon: "SiSolidity" },
  { name: "Smart Contracts", category: "Blockchain & Web3", icon: "SiEthereum" },
  
  // AI & Automation
  { name: "Zapier", category: "AI & Automation", icon: "SiZapier" },
  { name: "n8n", category: "AI & Automation", icon: "SiN8N" },
  { name: "Make.com", category: "AI & Automation", icon: "SiZapier" },
  { name: "OpenAI", category: "AI & Automation", icon: "SiOpenai" },
  { name: "Gemini", category: "AI & Automation", icon: "SiGooglegemini" },
  { name: "AI Chatbot", category: "AI & Automation", icon: "SiOpenai" },
  
  // Additional Capabilities
  { name: "Discord Bot", category: "Additional Capabilities", icon: "FaDiscord" },
  { name: "AWS Configuration", category: "Additional Capabilities", icon: "FaAws" },
  { name: "Figma", category: "Additional Capabilities", icon: "SiFigma" },
  { name: "GitHub", category: "Additional Capabilities", icon: "FaGithub" },
  { name: "GitLab", category: "Additional Capabilities", icon: "FaGitlab" },
  { name: "Bitbucket", category: "Additional Capabilities", icon: "FaBitbucket" },
  { name: "Jira", category: "Additional Capabilities", icon: "SiJira" },
  { name: "Trello", category: "Additional Capabilities", icon: "SiTrello" },
  { name: "ClickUp", category: "Additional Capabilities", icon: "SiClickup" },
  { name: "Asana", category: "Additional Capabilities", icon: "SiAsana" },
];

export const skillCategories = [
  "Frontend Development",
  "Backend Development",
  "Blockchain & Web3",
  "AI & Automation",
  "Additional Capabilities",
];
