"use client";

const FAIL_CARDS = [
  {
    icon: "❌",
    title: "Buying The Wrong Stock",
    description: "They buy whatever \"looks good\" instead of understanding demand, margins, and what actually sells quickly."
  },
  {
    icon: "❌",
    title: "No Supplier Relationships",
    description: "Stuck buying from the wrong suppliers who overcharge for poor quality items."
  },
  {
    icon: "❌",
    title: "Terrible Photos & Pricing",
    description: "Rubbish photos, missing details, wrong pricing — their items sit for weeks with no views or offers."
  }
];

export default function FailSection() {
  return (
    <section style={{ padding: "48px 0 28px" }}>
      <div className="container-site">
        <h2 className="text-white font-black mb-[24px]" style={{
          fontSize: "28px", fontFamily: "Inter, sans-serif"
        }}>Why Most Resellers Fail</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[10px]">
          {FAIL_CARDS.map((card) => (
            <div
              key={card.title}
              className="rounded-[14px] border border-[rgba(255,255,255,0.07)] transition-colors duration-[250ms]"
              style={{ backgroundColor: "rgb(14,14,14)", padding: "22px 20px" }}
              onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = "rgb(19,19,19)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = "rgb(14,14,14)"; }}
            >
              <div className="text-[18.4px] mb-1">{card.icon}</div>
              <h3 className="text-white font-bold" style={{
                fontSize: "14.4px", fontFamily: "Inter, sans-serif"
              }}>{card.title}</h3>
              <p style={{
                fontSize: "13.2px", lineHeight: "21.12px", color: "rgb(102,102,102)",
                fontFamily: "Inter, sans-serif"
              }}>{card.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
