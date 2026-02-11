export interface Project {
  name: string;
  isActive: boolean;
  description: string;
  highlights: string[];
  stack: Record<string, string>;
  url: string;
  github?: string;
}

export const projects: Project[] = [
  {
    name: "Dopper",
    isActive: true,
    description: "Sustainable brand focused on reusable water bottles and environmental impact awareness. E-commerce store combined with storytelling platform about sustainability.",
    highlights: [
      "🌱 Sustainable brand platform",
      "🛒 E-commerce store",
      "📖 Content marketing & storytelling",
      "✨ Modern Next.js architecture"
    ],
    stack: {
      "Next.js": "simple-icons:nextdotjs",
      "Styled Components": "simple-icons:styledcomponents",
      "Storyblok": "simple-icons:storyblok",
      "Node.js": "ri:nodejs-line"
    },
    url: "https://www.dopper.com/"
  },
  {
    name: "Relode.se",
    isActive: true,
    description: "Swedish activewear brand offering stylish, functional training apparel and accessories for both women and men. Clean, intuitive UX optimized for product discovery.",
    highlights: [
      "👕 Activewear e-commerce",
      "🎯 Product discovery optimization",
      "📱 Clean & intuitive UX",
      "🛒 Rich visuals & navigation"
    ],
    stack: {
      "Shopify": "simple-icons:shopify",
      "Swiper.js": "simple-icons:swiper",
      "Cloudflare": "simple-icons:cloudflare",
      "Yoast SEO": "simple-icons:yoast",
      "Mustache": "simple-icons:javascript",
      "Gorgias": "simple-icons:chatbot"
    },
    url: "https://relode.se/"
  },
  {
    name: "Kaze.fi",
    isActive: true,
    description: "Advanced decentralized exchange (DEX) platform built on Ethereum Layer 2 networks including Arbitrum. Enables seamless crypto trading with low gas fees, high-speed transactions, and deep liquidity across multiple chains.",
    highlights: [
      "⚡ Layer 2 DEX platform",
      "🔗 Multi-chain support (Arbitrum, Ethereum)",
      "💨 Low gas fees & fast transactions",
      "🔄 Real-time trading interface",
      "📊 Advanced charting & analytics",
      "🛡️ Secure smart contract integration"
    ],
    stack: {
      "React": "simple-icons:react",
      "Next.js": "simple-icons:nextdotjs",
      "TypeScript": "simple-icons:typescript",
      "Web3.js": "simple-icons:web3dotjs",
      "Solidity": "simple-icons:solidity",
      "Tailwind CSS": "mdi:tailwind"
    },
    url: "https://kaze.fi/trade/BTC-USD"
  },
  {
    name: "Houdini Swap",
    isActive: true,
    description: "Market-leading private, compliant, non-custodial cross-chain DEX aggregator. Processed over $2.3B in volume across 100+ chains with true privacy features. Enables untraceable swaps without wallet connection.",
    highlights: [
      "🔒 Private & compliant swaps",
      "🌐 100+ chain support",
      "💰 $2.3B+ trading volume",
      "🚀 No wallet connect required",
      "🛡️ MEV protection",
      "⚡ Automated routing & best rates",
      "🔐 Fresh wallet delivery per transaction"
    ],
    stack: {
      "React": "simple-icons:react",
      "Next.js": "simple-icons:nextdotjs",
      "TypeScript": "simple-icons:typescript",
      "Web3.js": "simple-icons:web3dotjs",
      "Ethereum": "simple-icons:ethereum",
      "Solana": "simple-icons:solana",
      "Node.js": "ri:nodejs-line"
    },
    url: "https://houdiniswap.com/"
  },
  {
    name: "Chefmade.dk",
    isActive: true,
    description: "Premium Danish platform bringing restaurant experience to your home. Founded in 2018, specializing in private dining with professional chefs including Michelin-star chefs.",
    highlights: [
      "🍽️ Private dining platform",
      "⭐ Michelin-star chefs",
      "🏠 Restaurant experience at home",
      "🧹 Full service cooking & cleanup"
    ],
    stack: {
      "Alpine.js": "simple-icons:alpinedotjs",
      "Python": "simple-icons:python",
      "Django": "simple-icons:django",
      "HTMX": "simple-icons:htmx"
    },
    url: "https://chefmade.dk/"
  },
  {
    name: "JSON Viewer",
    isActive: true,
    description: "Simple and elegant JSON viewer tool that allows you to view and format JSON files from local files or by URL. Built with modern web technologies for a fast and smooth user experience.",
    highlights: [
      "📄 View JSON from local files",
      "🔗 Load JSON from URL",
      "🎨 Clean & intuitive interface",
      "⚡ Fast and lightweight",
      "✨ Syntax highlighting & formatting"
    ],
    stack: {
      "React": "simple-icons:react",
      "Vite": "simple-icons:vite",
      "TypeScript": "simple-icons:typescript",
      "Tailwind CSS": "mdi:tailwind"
    },
    url: "https://json-viewer-ruddy-seven.vercel.app/"
  },
  {
    name: "Swom Travel",
    isActive: true,
    description: "Full-featured world travel platform built with a team of five developers using modern full-stack technologies.",
    highlights: [
      "🌍 World travel platform",
      "👥 Team collaboration",
      "⚡ Performance focused"
    ],
    github: "https://github.com/linus5304/swom-travel",
    stack: {
      "Next.js": "simple-icons:nextdotjs",
      "TypeScript": "simple-icons:typescript",
      "shadcn/ui": "simple-icons:shadcnui",
      "Node.js": "ri:nodejs-line"
    },
    url: "https://swom.travel/"
  },
  {
    name: "CAFU",
    isActive: true,
    description: "UAE-based vehicle services platform. Improved web and mobile apps by upgrading React to v18 and adding smooth animations.",
    highlights: [
      "🚗 Vehicle services platform",
      "📱 Web and mobile apps",
      "✨ React v18 upgrade & animations"
    ],
    stack: {
      "Next.js": "simple-icons:nextdotjs",
      "TypeScript": "simple-icons:typescript",
      "Tailwind CSS": "mdi:tailwind",
      "Node.js": "ri:nodejs-line",
      "Framer Motion": "simple-icons:framer"
    },
    url: "https://www.cafu.com/"
  }
];
