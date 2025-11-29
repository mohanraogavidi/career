import { useState } from "react";

/**
 * Career.jsx
 * - Single-file component
 * - Fully inline styles
 * - LOHS brand: #B32020 (red), #F4B321 (yellow)
 * - Clean white cards, gradient buttons, top-image layout
 */

export default function Career() {
  const [query, setQuery] = useState("");
  const [selectedJob, setSelectedJob] = useState(null);
  const [hoverIndex, setHoverIndex] = useState(null);

  const BRAND_RED = "#B32020";
  const BRAND_YELLOW = "#F4B321";

  const JOBS = [
    {
      id: 1,
      title: "Software Developer",
      subtitle: "React · Node · Python",
      location: "Hybrid",
      type: "Full-time",
      stipend: "Stipend available",
      summary:
        "Build resilient front-end features, integrate APIs, and optimize performance for real products.",
      details: [
        "Develop React components & pages",
        "Integrate Node backends and APIs",
        "Write tests, follow clean code standards",
      ],
      image:
        "https://images.unsplash.com/photo-1587620962725-abab7fe55159?q=80&w=1200&auto=format&fit=crop",
    },
    {
      id: 2,
      title: "Mobile App Developer",
      subtitle: "Flutter · React Native",
      location: "Remote",
      type: "Internship",
      stipend: "Stipend available",
      summary:
        "Ship beautiful cross-platform mobile features with smooth performance and great UX.",
      details: [
        "Build feature modules in Flutter/React Native",
        "Collaborate with designers for pixel-perfect UI",
        "Optimize app performance",
      ],
      image:
        "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=1200&auto=format&fit=crop",
    },
    {
      id: 3,
      title: "UI / UX Designer",
      subtitle: "Figma · Adobe XD",
      location: "On-site",
      type: "Part-time",
      stipend: "Certificate",
      summary:
        "Design product flows, prototypes and work closely with engineering to deliver delightful experiences.",
      details: [
        "Create wireframes & high-fidelity prototypes",
        "Run quick user tests",
        "Handoff specs to engineering",
      ],
      image:
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1200&auto=format&fit=crop",
    },
    {
      id: 4,
      title: "QA Tester / Automation Engineer",
      subtitle: "Selenium · Jest",
      location: "Hybrid",
      type: "Full-time",
      stipend: "Certificate",
      summary:
        "Design and run manual & automated tests to keep product quality high across releases.",
      details: [
        "Write E2E and unit tests",
        "Design test plans",
        "Track and verify bugs",
      ],
      image:
        "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80",
    },
    {
      id: 5,
      title: "Product Manager",
      subtitle: "Roadmap · Strategy",
      location: "Remote",
      type: "Full-time",
      stipend: "Experience letter",
      summary:
        "Define product vision, prioritize roadmap and coordinate cross-functional teams.",
      details: [
        "Define roadmaps and OKRs",
        "Coordinate across design & engineering",
        "Collect user & stakeholder feedback",
      ],
      image:
        "https://images.unsplash.com/photo-1556157382-97eda2d62296?q=80&w=1200&auto=format&fit=crop",
    },
  ];

  const filtered = JOBS.filter(
    (j) =>
      j.title.toLowerCase().includes(query.toLowerCase()) ||
      j.subtitle.toLowerCase().includes(query.toLowerCase()) ||
      j.summary.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div
      style={{
        width:"100vw", minHeight: "100vh", fontFamily: "'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial",
        background: `radial-gradient(circle at 10% 20%, rgba(199, 111, 17, 0.15), rgba(244,179,33,0.06)), linear-gradient(180deg,#fffaf6,#fffefc)`,
        padding: "40px 18px", display: "flex", justifyContent: "center", overflowX: "hidden", }}
    >
      <style>{`
        @keyframes floatUp { 0%{transform:translateY(0)}50%{transform:translateY(-6px)}100%{transform:translateY(0)} }
        @keyframes fadeInUp { from{opacity:0;transform:translateY(10px)} to{opacity:1;transform:translateY(0)} }
      `}</style>

      <div style={{ width: "100%", maxWidth: 1200, display: "flex", flexDirection: "column", gap: 36,}} >
        {/* HERO */}
        <header
          style={{
            display: "flex", gap: 24,alignItems: "center", padding: 28, borderRadius: 20, background: "#fff", boxShadow: `0 12px 40px rgba(179,32,32,0.06)`, animation: "fadeInUp .45s ease both", flexWrap: "wrap",
          }}
        >
          <div style={{ flex: "1 1 420px", minWidth: 320 }}>
            <div
              style={{ display: "inline-block",  padding: "8px 14px", borderRadius: 999, background: "#fff7ef", color: BRAND_RED, fontWeight: 800, fontSize: 13, boxShadow: "0 6px 18px rgba(179,32,32,0.04)", marginBottom: 12,}}
            >
              🚀 LOHS • Product Based • Careers
            </div>

            <h1 style={{ margin: "8px 0 12px", fontSize: 40, lineHeight: 1.04, color: BRAND_RED, fontWeight: 900, }} >
              Start Your LOHS Career Journey
            </h1>

            <p style={{ color: "#333", lineHeight: 1.6, fontSize: 16 }}>
              Join a friendly team where creativity meets technology. At LOHS you’ll work on real features used by
              actual users — practical development, clean standards, and teamwork that helps you grow.
            </p>

            {/* no-bullets list rendered as simple lines */}
            <div style={{ marginTop: 16, color: "#333", lineHeight: 1.7 }}>
              <div>✅ Real-world product experience</div>
              <div>✅ Clean coding & industry-level practices</div>
              <div>✅ Internship certificate & experience letter (when applicable)</div>
            </div>

            <div style={{ marginTop: 18, display: "flex", gap: 12, flexWrap: "wrap" }}>
              <button
                onClick={() => setSelectedJob(JOBS[0])}
                style={{
                  padding: "12px 18px", borderRadius: 999,  border: "none",  color: "#111", fontWeight: 800, cursor: "pointer", background: `linear-gradient(90deg, ${BRAND_RED}, ${BRAND_YELLOW})`, boxShadow: `0 10px 30px rgba(179,32,32,0.12)`,
                }}
              >
                View Openings
              </button>

              <button style={{ padding: "12px 18px", borderRadius: 999, border: `1px solid rgba(0,0,0,0.06)`,  background: "transparent",  color: BRAND_RED, fontWeight: 800,  cursor: "pointer", }} >
                Learn More
              </button>
            </div>
          </div>

          {/* Right Image */}
          <div
            style={{
              width: "100%", maxWidth: 420, minWidth: 260, flexShrink: 0, borderRadius: 16,  padding: 12, background: "linear-gradient(180deg,#fff,#fff)",  display: "flex", alignItems: "center", justifyContent: "center",              boxShadow: "0 18px 40px rgba(0,0,0,0.08)",
              animation: "floatUp 5s ease-in-out infinite",
            }}
          >
            <img
              alt="developer"
              src="https://images.unsplash.com/photo-1587620962725-abab7fe55159?q=80&w=1200&auto=format&fit=crop"
              style={{ width: "100%",height: 240, objectFit: "cover", borderRadius: 12, boxShadow: "0 16px 36px rgba(0,0,0,0.12)", }}
            />
          </div>
        </header>

        {/* OPEN POSITIONS */}
        <section style={{background: "#fff", borderRadius: 18, padding: 20, boxShadow: "0 10px 40px rgba(179,32,32,0.04)", animation: "fadeInUp .45s ease both", }} >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              gap: 12,
              alignItems: "center",
              marginBottom: 14,
              flexWrap: "wrap",
            }}
          >
            <div>
              <h2 style={{ margin: 0, color: BRAND_RED, fontSize: 22 }}>🔓 Open Careers @ LOHS</h2>
              <div style={{ marginTop: 10 }}>
                <span
                  style={{
                    display: "inline-block",
                    padding: "7px 12px",
                    borderRadius: 999,
                    background: "#fff8ec",
                    color: "#c96e00",
                    fontWeight: 700,
                    fontSize: 12,
                    marginRight: 8,
                  }}
                >
                  On-site / Hybrid
                </span>
                <span
                  style={{
                    display: "inline-block",
                    padding: "7px 12px",
                    borderRadius: 999,
                    background: "#e9fbf0",
                    color: "#2e7d32",
                    fontWeight: 700,
                    fontSize: 12,
                    marginRight: 8,
                  }}
                >
                  Internship
                </span>
                <span
                  style={{
                    display: "inline-block",
                    padding: "7px 12px",
                    borderRadius: 999,
                    background: "#fff6e6",
                    color: BRAND_RED,
                    fontWeight: 700,
                    fontSize: 12,
                  }}
                >
                  Stipend
                </span>
              </div>
            </div>

            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search roles, skills, keywords..."
                style={{
                  padding: "10px 14px",
                  borderRadius: 12,
                  border: "1px solid rgba(0,0,0,0.06)",
                  outline: "none",
                  width: 300,
                  background: "#fff",
                }}
              />
              <div
                style={{
                  padding: "8px 12px",
                  borderRadius: 999,
                  background: "#fff",
                  boxShadow: "0 6px 18px rgba(0,0,0,0.04)",
                }}
              >
                <strong style={{ color: BRAND_RED }}>Applications Open Now</strong>
              </div>
            </div>
          </div>

          {/* Friendly card grid (top-image cards) */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: 24,
              marginTop: 8,
            }}
          >
            {filtered.map((job, idx) => (
              <article
                key={job.id}
                role="button"
                onMouseEnter={() => setHoverIndex(idx)}
                onMouseLeave={() => setHoverIndex(null)}
                onClick={() => setSelectedJob(job)}
                style={{
                  cursor: "pointer",
                  borderRadius: 18,
                  padding: 18,
                  background: "#fff",
                  boxShadow: hoverIndex === idx ? "0 20px 50px rgba(179,32,32,0.08)" : "0 8px 30px rgba(0,0,0,0.06)",
                  transform: hoverIndex === idx ? "translateY(-6px)" : "none",
                  transition: "all 220ms ease",
                  display: "flex",
                  flexDirection: "column",
                  textAlign: "left",
                  overflow: "hidden",
                }}
              >
                {/* Top image */}
                <div
                  style={{
                    width: "100%",
                    height: 160,
                    borderRadius: 12,
                    overflow: "hidden",
                    boxShadow: "0 12px 24px rgba(0,0,0,0.08)",
                    marginBottom: 14,
                  }}
                >
                  <img
                    src={job.image}
                    alt={job.title}
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                  />
                </div>

                <div style={{ flex: "1 1 auto" }}>
                  <h3 style={{ margin: "0 0 6px", fontSize: 18, color: "#111", fontWeight: 800 }}>{job.title}</h3>
                  <div style={{ fontSize: 13, color: "#666", marginBottom: 10 }}>{job.subtitle}</div>

                  <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 12 }}>
                    <span style={{ padding: "6px 10px", borderRadius: 999, background: "#fff7ef", color: "#c96e00", fontWeight: 700, fontSize: 12 }}>
                      {job.location}
                    </span>
                    <span style={{ padding: "6px 10px", borderRadius: 999, background: "#e9fbf0", color: "#2e7d32", fontWeight: 700, fontSize: 12 }}>
                      {job.type}
                    </span>
                    <span style={{ padding: "6px 10px", borderRadius: 999, background: "#fff6e6", color: BRAND_RED, fontWeight: 700, fontSize: 12 }}>
                      {job.stipend}
                    </span>
                  </div>

                  <p style={{ margin: 0, color: "#444", lineHeight: 1.5, minHeight: 56 }}>{job.summary}</p>
                </div>

                <div style={{ display: "flex", gap: 12, marginTop: 16 }}>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedJob(job);
                    }}
                    style={{
                      padding: "10px 14px",
                      borderRadius: 999,
                      border: "none",
                      background: `linear-gradient(90deg, ${BRAND_RED}, ${BRAND_YELLOW})`,
                      color: "#111",
                      fontWeight: 800,
                      cursor: "pointer",
                      flex: "1 1 auto",
                    }}
                  >
                    View Details
                  </button>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      alert("Apply flow: integrate backend to accept applications.");
                    }}
                    style={{
                      padding: "10px 14px",
                      borderRadius: 999,
                      border: `1px solid rgba(0,0,0,0.06)`,
                      background: "#fff",
                      color: BRAND_RED,
                      fontWeight: 800,
                      cursor: "pointer",
                      minWidth: 120,
                    }}
                  >
                    Apply Now
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* WHY WORK WITH US */}
        <section
          style={{
            padding: 22,
            borderRadius: 16,
            background: "#fff",
            boxShadow: "0 12px 40px rgba(0,0,0,0.05)",
            display: "flex",
            gap: 18,
            alignItems: "center",
            flexWrap: "wrap",
          }}
        >
          <div style={{ flex: "1 1 420px" }}>
            <h2 style={{ margin: 0, color: BRAND_RED }}>Why Work With Us?</h2>
            <p style={{ marginTop: 10, color: "#444", lineHeight: 1.6 }}>
              Growth-focused environment, friendly & supportive teammates, opportunity to work on real product features,
              flexible hours and recognition programs.
            </p>

            {/* render as simple lines (no bullets) */}
            <div style={{ marginTop: 12, color: "#444", lineHeight: 1.6 }}>
              <div style={{ marginBottom: 6 }}>🌱 Growth-focused environment</div>
              <div style={{ marginBottom: 6 }}>🤝 Friendly & supportive team</div>
              <div style={{ marginBottom: 6 }}>🚀 Work on real products</div>
              <div style={{ marginBottom: 6 }}>⏰ Flexible working hours</div>
              <div style={{ marginBottom: 6 }}>🏆 Rewards & recognition</div>
            </div>
          </div>

          {/* 3 small icon cards */}
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap", justifyContent: "center" }}>
            {[
              { img: "https://cdn-icons-png.flaticon.com/512/4228/4228641.png", label: "Growth" },
              { img: "https://cdn-icons-png.flaticon.com/512/847/847969.png", label: "Team" },
              { img: "https://cdn-icons-png.flaticon.com/512/3209/3209265.png", label: "Impact" },
            ].map((c, i) => (
              <div
                key={i}
                style={{
                  width: 160,
                  padding: 16,
                  borderRadius: 12,
                  background: "#fff",
                  boxShadow: "0 12px 30px rgba(0,0,0,0.06)",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    width: 72,
                    height: 72,
                    borderRadius: 12,
                    margin: "0 auto 8px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: "#fff7ef",
                  }}
                >
                  <img src={c.img} alt={c.label} style={{ width: 40, height: 40 }} />
                </div>
                <div style={{ fontWeight: 800, color: "#333" }}>{c.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT / REGISTER (dark contrast footer) */}
        
      </div>

      {/* Floating Apply button */}
      <button
        onClick={() => setSelectedJob(JOBS[0])}
        style={{
          position: "fixed",
          right: 24,
          bottom: 24,
          padding: "14px 18px",
          borderRadius: 999,
          border: "none",
          background: `linear-gradient(90deg, ${BRAND_RED}, ${BRAND_YELLOW})`,
          color: "#111",
          fontWeight: 900,
          boxShadow: `0 18px 40px rgba(179,32,32,0.18)`,
          cursor: "pointer",
          zIndex: 999,
        }}
      >
        APPLY
      </button>

      {/* Job modal */}
      {selectedJob && (
        <div
          onClick={() => setSelectedJob(null)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(6,8,15,0.45)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            padding: 18,
            zIndex: 9999,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: 820,
              maxWidth: "98%",
              borderRadius: 12,
              padding: 20,
              display: "flex",
              gap: 18,
              boxShadow: "0 30px 90px rgba(10,8,30,0.6)",
              background: `radial-gradient(circle at 10% 20%, rgba(199, 111, 17, 0.15), rgba(244,179,33,0.06)), linear-gradient(180deg,#fffaf6,#fffefc)`,
            }}
          >
            <div style={{ flex: "1 1 420px" }}>
              <h2 style={{ marginTop: 0, color: BRAND_RED }}>{selectedJob.title}</h2>
              <p style={{ color: "#444" }}>
                <strong>{selectedJob.subtitle}</strong> • {selectedJob.location} • {selectedJob.type}
              </p>

              <p style={{ marginTop: 12, color: "#333" }}>{selectedJob.summary}</p>

              <h4 style={{ marginTop: 12 }}>What you'll work on</h4>
              <div style={{ color: "#444" }}>
                {selectedJob.details.map((d, i) => (
                  <div key={i} style={{ marginBottom: 6 }}>
                    • {d}
                  </div>
                ))}
              </div>

              <h4 style={{ marginTop: 12 }}>Apply</h4>
              <div style={{ display: "grid", gap: 10 }}>
                <input placeholder="Your name" style={{ padding: 10, borderRadius: 8, border: "1px solid #ececec" }} />
                <input placeholder="Email" style={{ padding: 10, borderRadius: 8, border: "1px solid #ececec" }} />
                <textarea placeholder="Why you're a good fit" style={{ padding: 10, borderRadius: 8, border: "1px solid #ececec", minHeight: 90 }} />
                <div style={{ display: "flex", gap: 10 }}>
                  <button
                    onClick={() => alert("Application submitted (demo).")}
                    style={{
                      background: `linear-gradient(90deg, ${BRAND_RED}, ${BRAND_YELLOW})`,
                      color: "#111",
                      padding: "10px 14px",
                      borderRadius: 10,
                      border: "none",
                      fontWeight: 800,
                      cursor: "pointer",
                    }}
                  >
                    Submit Application
                  </button>

                  <button
                    onClick={() => setSelectedJob(null)}
                    style={{
                      background: "transparent",
                      color: "#333",
                      padding: "10px 14px",
                      borderRadius: 10,
                      border: "1px solid rgba(0,0,0,0.08)",
                      fontWeight: 800,
                      cursor: "pointer",
                    }}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>

            {/* right image */}
            <div style={{ width: 300, flexShrink: 0 }}>
              <div style={{ width: "100%", height: 220, borderRadius: 12, overflow: "hidden", boxShadow: "0 14px 40px rgba(0,0,0,0.12)" }}>
                <img src={selectedJob.image} alt={selectedJob.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>

              <div style={{ marginTop: 12, display: "flex", gap: 10 }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12, color: "#666" }}>Stipend</div>
                  <div style={{ fontWeight: 700 }}>{selectedJob.stipend}</div>
                </div>

                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12, color: "#666" }}>Type</div>
                  <div style={{ fontWeight: 700 }}>{selectedJob.type}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
