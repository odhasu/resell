export default function FinalCTA() {
  return (
    <section className="relative overflow-hidden text-center" style={{ padding: "48px 0" }}>
      {/* Decorative glow */}
      <div className="absolute inset-0 pointer-events-none" style={{
        background: "radial-gradient(rgba(255,255,255,0.04) 0%, rgba(0,0,0,0) 60%)"
      }} />

      <div className="container-site relative">
        <h2 className="text-white font-black" style={{
          fontSize: "35.2px", fontFamily: "Inter, sans-serif"
        }}>
          Start{" "}
          <span className="accent-gradient" style={{
            fontSize: "35.2px", fontWeight: 900
          }}>Today</span>
        </h2>
        <p style={{
          fontSize: "15.2px", lineHeight: "25.84px", color: "rgb(102,102,102)",
          fontFamily: "Inter, sans-serif", marginTop: "16px"
        }}>
          Get instant access to all 14 modules, templates, supplier lists, and community.
          <br />
          One-time payment. Lifetime access.
        </p>
        <a
          href="https://whop.com/jacob-resells/reselling-mastery1/"
          className="btn-gold inline-block no-underline"
          style={{
            fontSize: "14.4px", fontWeight: 800, letterSpacing: "1.152px",
            textTransform: "uppercase", padding: "18px 36px",
            marginTop: "28px"
          }}
        >
          GET STARTED NOW
        </a>
      </div>
    </section>
  );
}
