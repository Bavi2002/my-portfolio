"use client";

interface StackBlock {
  section: string;
  items: string[];
}

interface StackCard {
  filename: string;
  badge: string;
  blocks: StackBlock[];
}

const stackCards: StackCard[] = [
  {
    filename: "backend.java.apis",
    badge: "Java & Backend",
    blocks: [
      {
        section: "java.spring.ecosystem",
        items: [
          "Java (17 / 21) & OOP Design",
          "Spring Boot & Spring Data JPA",
          "Spring Security & JWT Auth",
          "Microservices & RESTful APIs",
        ],
      },
      {
        section: "node.mern.backend",
        items: [
          "Node.js & Express.js",
          "API Gateways & Webhooks",
          "Payment & External Integrations",
          "Event-Driven Architecture",
        ],
      },
    ],
  },
  {
    filename: "frontend.architecture",
    badge: "React & Next.js",
    blocks: [
      {
        section: "react.nextjs.core",
        items: [
          "Next.js (App Router / SSR)",
          "React.js & Component Design",
          "TypeScript (Strict Typing)",
          "Tailwind CSS & UI Systems",
        ],
      },
      {
        section: "web.engineering",
        items: [
          "State Management & Hooks",
          "Responsive & Accessible UI",
          "Performance & Core Web Vitals",
          "SEO & Production Bundling",
        ],
      },
    ],
  },
  {
    filename: "databases.aws.cloud",
    badge: "Data & AWS",
    blocks: [
      {
        section: "databases.persistence",
        items: [
          "PostgreSQL & SQL Modeling",
          "MongoDB (MERN Stack)",
          "MySQL & Prisma ORM",
          "Redis Caching & Queues",
        ],
      },
      {
        section: "aws.cloud.services",
        items: [
          "AWS EC2 & Load Balancing",
          "AWS ECR & Container Registry",
          "AWS Lambda (Serverless)",
          "AWS Amplify, S3 & IAM",
        ],
      },
    ],
  },
  {
    filename: "devops.ai.systems",
    badge: "Infra & AI",
    blocks: [
      {
        section: "devops.containers",
        items: [
          "Docker & Multi-Stage Builds",
          "CI/CD (GitHub Actions)",
          "System Design & Scalability",
          "Linux, Nginx & Vercel",
        ],
      },
      {
        section: "ai.automation",
        items: [
          "OpenAI, DeepSeek & Gemini APIs",
          "Multi-Agent LLM Workflows",
          "Python & FastAPI Services",
          "Document Parsing & Automation",
        ],
      },
    ],
  },
];

function TerminalCard({ card }: { card: StackCard }) {
  return (
    <div className="h-full flex flex-col rounded-2xl border border-ink/10 bg-white overflow-hidden shadow-xs hover:border-ink/25 transition-colors">
      <div className="flex items-center justify-between gap-2 px-5 py-3 border-b border-ink/10 bg-ink/5">
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-2.5 h-2.5 rounded-full bg-red-400 flex-shrink-0" />
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-400 flex-shrink-0" />
          <span className="w-2.5 h-2.5 rounded-full bg-green-400 flex-shrink-0" />
          <span className="ml-2 text-xs font-mono text-muted truncate">
            {card.filename}
          </span>
        </div>
        <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-white text-ink/70 border border-ink/10 flex-shrink-0">
          {card.badge}
        </span>
      </div>

      <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-6 flex-1">
        {card.blocks.map((block) => (
          <div key={block.section} className="flex flex-col">
            <div className="text-ink mb-3 font-mono text-xs font-semibold flex items-center">
              <span className="text-lime bg-ink px-1.5 py-0.5 rounded mr-2 text-[10px]">
                ▶
              </span>
              <span className="opacity-80 truncate">{block.section}</span>
            </div>

            <div className="pl-2 flex flex-col gap-2 text-muted font-mono text-xs sm:text-[13px]">
              {block.items.map((item) => (
                <div key={item} className="flex items-start gap-2">
                  <span className="text-ink/30 mt-0.5 flex-shrink-0">•</span>
                  <span className="hover:text-ink transition leading-snug">{item}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="py-20 sm:py-24 lg:py-28 px-4 sm:px-6" style={{ background: "var(--warm)" }}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-10">
          <span className="section-label">Engineering Stack</span>
          <div className="flex-1 h-px bg-ink/10" />
        </div>

        <div className="mb-12 sm:mb-14">
          <h2
            className="font-sans font-bold text-ink"
            style={{
              fontSize: "clamp(2rem,4vw,3.5rem)",
              letterSpacing: "-0.04em",
              lineHeight: "1.05",
            }}
          >
            Full-stack{" "}
            <span className="italic text-muted font-normal">
              engineering mindset.
            </span>
          </h2>
        </div>

        {/* Symmetrical 2x2 Terminal Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {stackCards.map((card) => (
            <TerminalCard key={card.filename} card={card} />
          ))}
        </div>
      </div>
    </section>
  );
}
