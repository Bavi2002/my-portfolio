"use client";

const services = [
  {
    title: "Full-Stack Web Engineering",
    desc: "Production-ready web platforms, Next.js App Router applications, SSR/SSG rendering, and scalable UI architecture.",
    deliverable: "Next.js · React · TypeScript",
  },
  {
    title: "Java & Spring Boot Systems",
    desc: "Enterprise backend services, microservices, Spring Security/JPA, concurrency-safe REST APIs, and clean OOP architecture.",
    deliverable: "Java · Spring Boot · Microservices",
  },
  {
    title: "MERN & Node.js Applications",
    desc: "End-to-end JavaScript and TypeScript web applications, Express services, webhooks, and real-time operational dashboards.",
    deliverable: "MongoDB · Express · React · Node",
  },
  {
    title: "Database & API Architecture",
    desc: "Relational and NoSQL schema design, SQL optimization, Prisma ORM, JWT/OAuth flows, and reliable payment integrations.",
    deliverable: "PostgreSQL · Prisma · REST APIs",
  },
  {
    title: "Cloud, Containers & CI/CD",
    desc: "Containerized deployments and cloud hosting across AWS EC2, ECR, Lambda, and Amplify with automated build pipelines.",
    deliverable: "AWS · Docker · CI/CD",
  },
  {
    title: "System Design & Performance",
    desc: "Maintainable full-stack architecture, Redis caching, rate limiting, and Core Web Vitals optimization for reliable scale.",
    deliverable: "Redis · Caching · System Design",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="relative py-20 sm:py-24 lg:py-28 px-4 sm:px-6 overflow-hidden"
      style={{ background: "var(--warm)" }}
    >
      <div className="max-w-7xl mx-auto relative">
        {/* Header: Label + Same-level Heading & Description */}
        <div className="flex items-center gap-4 mb-8 sm:mb-10">
          <span className="section-label">Core Capabilities</span>
          <div className="flex-1 max-w-xs h-px bg-ink/10" />
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14">
          <h2
            className="font-sans font-bold text-ink"
            style={{
              fontSize: "clamp(2.1rem,4.2vw,3.75rem)",
              letterSpacing: "-0.04em",
              lineHeight: "1.05",
            }}
          >
            Engineering built{" "}
            <br />
            <span className="italic font-normal text-ink/50">
              around real impact
            </span>
          </h2>

          <p className="font-body text-sm sm:text-base max-w-md text-ink/70 leading-relaxed lg:text-right">
            End-to-end product engineering across Java &amp; Spring Boot backends, React/Next.js applications, databases, and AWS cloud infrastructure.
          </p>
        </div>

        {/* 3x2 Grid — Clean Cards with Hover Animation */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s) => (
            <div
              key={s.title}
              className="group relative p-6 sm:p-7 rounded-2xl border bg-white text-ink border-ink/10 hover:border-ink/25 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl overflow-hidden"
            >
              <div className="font-mono text-xs text-muted mb-4">
                {s.deliverable}
              </div>

              <h3 className="font-sans font-bold text-lg sm:text-xl text-ink mb-3 tracking-tight">
                {s.title}
              </h3>

              <p className="font-body text-sm leading-relaxed text-zinc-600">
                {s.desc}
              </p>

              {/* Hover glow */}
              <div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition duration-300 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(circle at top left, rgba(200,241,53,0.18), transparent 60%)",
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
