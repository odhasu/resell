"use client";

export function ModulesSection() {
  return (
    <section
      className="relative z-[1]"
      style={{
        padding: "32px 0 20px",
        borderTop: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      <div className="container-site">
        <h2
          className="text-white font-black mb-[24px]"
          style={{
            fontSize: "28px",
            fontFamily: "Inter, sans-serif",
          }}
        >
          Inside Reselling Mastery
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-[10px]">
          {/* Card 1 */}
          <div
            className="group rounded-[14px] border border-[rgba(255,255,255,0.07)] transition-colors duration-[250ms]"
            style={{ backgroundColor: "rgb(14,14,14)", padding: "22px 20px" }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "rgb(19,19,19)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "rgb(14,14,14)";
            }}
          >
            <div className="text-[18.4px] mb-1">🎥</div>
            <h3
              className="text-white font-bold"
              style={{ fontSize: "14.4px", fontFamily: "Inter, sans-serif" }}
            >
              14 Modules
            </h3>
            <p
              style={{
                fontSize: "13.2px",
                lineHeight: "20.46px",
                color: "rgb(102,102,102)",
                fontFamily: "Inter, sans-serif",
              }}
            >
              8+ hours of content covering everything
            </p>
          </div>

          {/* Card 2 */}
          <div
            className="group rounded-[14px] border border-[rgba(255,255,255,0.07)] transition-colors duration-[250ms]"
            style={{ backgroundColor: "rgb(14,14,14)", padding: "22px 20px" }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "rgb(19,19,19)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "rgb(14,14,14)";
            }}
          >
            <div className="text-[18.4px] mb-1">📦</div>
            <h3
              className="text-white font-bold"
              style={{ fontSize: "14.4px", fontFamily: "Inter, sans-serif" }}
            >
              25+ UK &amp; EU Suppliers
            </h3>
            <p
              style={{
                fontSize: "13.2px",
                lineHeight: "20.46px",
                color: "rgb(102,102,102)",
                fontFamily: "Inter, sans-serif",
              }}
            >
              The most comprehensive list of wholesale suppliers
            </p>
          </div>

          {/* Card 3 */}
          <div
            className="group rounded-[14px] border border-[rgba(255,255,255,0.07)] transition-colors duration-[250ms]"
            style={{ backgroundColor: "rgb(14,14,14)", padding: "22px 20px" }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "rgb(19,19,19)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "rgb(14,14,14)";
            }}
          >
            <div className="text-[18.4px] mb-1">💵</div>
            <h3
              className="text-white font-bold"
              style={{ fontSize: "14.4px", fontFamily: "Inter, sans-serif" }}
            >
              What to Buy
            </h3>
            <p
              style={{
                fontSize: "13.2px",
                lineHeight: "20.46px",
                color: "rgb(102,102,102)",
                fontFamily: "Inter, sans-serif",
              }}
            >
              Learn how to find niche unsaturated profitable items to sell
            </p>
          </div>

          {/* Card 4 */}
          <div
            className="group rounded-[14px] border border-[rgba(255,255,255,0.07)] transition-colors duration-[250ms]"
            style={{ backgroundColor: "rgb(14,14,14)", padding: "22px 20px" }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "rgb(19,19,19)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "rgb(14,14,14)";
            }}
          >
            <div className="text-[18.4px] mb-1">📊</div>
            <h3
              className="text-white font-bold"
              style={{ fontSize: "14.4px", fontFamily: "Inter, sans-serif" }}
            >
              Spreadsheet System
            </h3>
            <p
              style={{
                fontSize: "13.2px",
                lineHeight: "20.46px",
                color: "rgb(102,102,102)",
                fontFamily: "Inter, sans-serif",
              }}
            >
              Built in formulas to track sales, inventory, and profit
            </p>
          </div>

          {/* Card 5 */}
          <div
            className="group rounded-[14px] border border-[rgba(255,255,255,0.07)] transition-colors duration-[250ms]"
            style={{ backgroundColor: "rgb(14,14,14)", padding: "22px 20px" }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "rgb(19,19,19)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "rgb(14,14,14)";
            }}
          >
            <div className="text-[18.4px] mb-1">📸</div>
            <h3
              className="text-white font-bold"
              style={{ fontSize: "14.4px", fontFamily: "Inter, sans-serif" }}
            >
              How to Photograph
            </h3>
            <p
              style={{
                fontSize: "13.2px",
                lineHeight: "20.46px",
                color: "rgb(102,102,102)",
                fontFamily: "Inter, sans-serif",
              }}
            >
              Video walkthrough of every item
            </p>
          </div>

          {/* Card 6 */}
          <div
            className="group rounded-[14px] border border-[rgba(255,255,255,0.07)] transition-colors duration-[250ms]"
            style={{ backgroundColor: "rgb(14,14,14)", padding: "22px 20px" }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "rgb(19,19,19)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "rgb(14,14,14)";
            }}
          >
            <div className="text-[18.4px] mb-1">💬</div>
            <h3
              className="text-white font-bold"
              style={{ fontSize: "14.4px", fontFamily: "Inter, sans-serif" }}
            >
              Community Access
            </h3>
            <p
              style={{
                fontSize: "13.2px",
                lineHeight: "20.46px",
                color: "rgb(102,102,102)",
                fontFamily: "Inter, sans-serif",
              }}
            >
              Connect with other profitable resellers
            </p>
          </div>

          {/* Card 7 */}
          <div
            className="group rounded-[14px] border border-[rgba(255,255,255,0.07)] transition-colors duration-[250ms] md:col-span-2"
            style={{ backgroundColor: "rgb(14,14,14)", padding: "22px 20px" }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "rgb(19,19,19)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "rgb(14,14,14)";
            }}
          >
            <div className="text-[18.4px] mb-1">📋</div>
            <h3
              className="text-white font-bold"
              style={{ fontSize: "14.4px", fontFamily: "Inter, sans-serif" }}
            >
              Listing Templates
            </h3>
            <p
              style={{
                fontSize: "13.2px",
                lineHeight: "20.46px",
                color: "rgb(102,102,102)",
                fontFamily: "Inter, sans-serif",
              }}
            >
              Copy-paste templates for every item type and so much more
              inside...
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
