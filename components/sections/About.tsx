export default function About() {
  return (
    <section id="about" className="py-20 sm:py-24 lg:py-28 px-4 sm:px-6 bg-paper">
      <div className="max-w-7xl mx-auto">

        {/* Section header */}
        <div className="flex items-center gap-4 mb-16 sr">
          <span className="section-label">About me</span>
          <div className="flex-1 max-w-xs h-px bg-ink/10" />
        </div>

        {/* Asymmetric grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

          {/* Big text block — spans 7 cols */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-10">
            <h2
              className="sr font-sans font-bold text-ink"
              style={{fontSize:"clamp(2.2rem,4.5vw,4rem)", letterSpacing:"-0.04em", lineHeight:"1.05"}}
            >
              I turn{" "}
              <span className="italic font-normal" style={{color:"var(--muted)"}}>
                ambitious ideas
              </span>{" "}
              into software that delivers results.
            </h2>

            <div className="sr d2 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <p className="font-body text-base text-muted leading-relaxed">
                I build full-stack web applications, Java &amp; Spring Boot backends, and scalable SaaS systems that solve real problems. From database design to cloud deployment, I focus on clean, reliable software.
              </p>
              <p className="font-body text-base text-muted leading-relaxed">
                Working primarily with React, Next.js, TypeScript, Java, PostgreSQL, and AWS, I enjoy turning complex engineering requirements into fast, maintainable production systems.
              </p>
            </div>

            {/* Education card */}
            <div className="sr d3 p-5 sm:p-6 rounded-2xl bg-white border border-ink/8">
              <div className="grid grid-cols-[auto_1fr_auto] items-center sm:items-start gap-x-3.5 sm:gap-x-4 gap-y-3">
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-ink grid place-items-center flex-shrink-0">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C8F135" strokeWidth="2">
                    <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
                    <path d="M6 12v5c3 3 9 3 12 0v-5"/>
                  </svg>
                </div>

                <div className="col-span-3 row-start-2 sm:col-span-1 sm:col-start-2 sm:row-start-1 min-w-0">
                  <h3 className="font-sans font-semibold text-ink text-base sm:text-lg leading-snug">
                    BSc (Hons) in Information Technology
                  </h3>
                  <p className="font-body text-sm text-muted mt-1 leading-snug">
                    Specializing in Software Engineering · SLIIT · 2023–2026
                  </p>
                </div>

                <span className="col-start-3 row-start-1 justify-self-end chip !bg-warm !text-ink !border-ink/10 font-medium whitespace-nowrap">
                  GPA 3.2 / 4.0
                </span>
              </div>

              <div className="mt-4 pt-3.5 border-t border-ink/8 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-lime text-ink font-mono text-[11px] font-semibold whitespace-nowrap">
                  <span className="w-1.5 h-1.5 rounded-full bg-ink flex-shrink-0" />
                  Completed
                </span>
                <span className="font-mono text-xs text-muted">
                  Awaiting Graduation
                </span>
              </div>
            </div>
          </div>

          {/* Right column — stats bento */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            {[
              { num: "15+", label: "Projects\nBuilt", bg: "bg-ink text-paper", accent: "" },
              { num: "6", label: "Live Platforms\n& Apps", bg: "bg-lime text-ink", accent: "" },
              { num: "2", label: "Industry\nRoles", bg: "bg-white text-ink", accent: "" },
              { num: "AI", label: "& Cloud\nProduction Stack", bg: "bg-white text-ink", accent: "" },
            ].map((s, i) => (
              <div
                key={i}
                className={`sr d${i+2} ${s.bg} rounded-2xl p-6 flex flex-col justify-between min-h-[160px] border border-ink/6`}
              >
                <div className="stat-num" style={{color:"inherit"}}>{s.num}</div>
                <div className="font-body text-sm opacity-60 whitespace-pre-line leading-snug">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

     
      </div>
    </section>
  );
}
