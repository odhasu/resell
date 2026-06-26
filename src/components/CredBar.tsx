export function CredBar() {
  return (
    <section className="cred-bar relative z-[1]">
      <div className="container-site">
        <div className="flex flex-col gap-[12px]">
          {/* Cred Block 1 */}
          <div
            className="rounded-[18px] border border-[rgba(255,255,255,0.07)] relative"
            style={{
              backgroundColor: "rgb(14,14,14)",
              transition: "border-color 0.2s",
            }}
          >
            {/* Text area */}
            <div
              className="flex flex-col gap-[4px]"
              style={{ padding: "20px 20px 18px" }}
            >
              <span
                className="block font-black pb-[4px]"
                style={{
                  fontSize: "25.6px",
                  lineHeight: "29.44px",
                  letterSpacing: "-1.024px",
                  background:
                    "linear-gradient(135deg, #ffe580 0%, #f0a500 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  fontFamily: "Inter, sans-serif",
                }}
              >
                £100,000+
              </span>
              <span
                className="block"
                style={{
                  fontSize: "13.6px",
                  lineHeight: "21.76px",
                  color: "rgb(102,102,102)",
                  fontFamily: "Inter, sans-serif",
                }}
              >
                Generated in 2025 using what&apos;s inside
              </span>
            </div>
            {/* Image area */}
            <div
              className="relative overflow-hidden z-[1]"
              style={{ borderRadius: "0 0 18px 18px" }}
            >
              <img
                src="/images/six-figures-screenshot.jpg"
                alt="Six figures proof"
                className="w-full max-w-full block object-cover"
              />
              {/* Fade overlay at bottom */}
              <div
                className="absolute bottom-0 left-0 right-0"
                style={{
                  height: "60px",
                  background:
                    "linear-gradient(to top, rgb(14,14,14) 0%, rgba(0,0,0,0) 100%)",
                }}
              />
            </div>
          </div>

          {/* Cred Block 2 */}
          <div
            className="rounded-[18px] border border-[rgba(255,255,255,0.07)] relative"
            style={{
              backgroundColor: "rgb(14,14,14)",
              transition: "border-color 0.2s",
            }}
          >
            {/* Text area */}
            <div
              className="flex flex-col gap-[4px]"
              style={{ padding: "20px 20px 18px" }}
            >
              <span
                className="block font-black pb-[4px]"
                style={{
                  fontSize: "25.6px",
                  lineHeight: "29.44px",
                  letterSpacing: "-1.024px",
                  background:
                    "linear-gradient(135deg, #ffe580 0%, #f0a500 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  fontFamily: "Inter, sans-serif",
                }}
              >
                £17,000 Month
              </span>
              <span
                className="block"
                style={{
                  fontSize: "13.6px",
                  lineHeight: "21.76px",
                  color: "rgb(102,102,102)",
                  fontFamily: "Inter, sans-serif",
                }}
              >
                Following the Reselling Mastery Framework
              </span>
            </div>
            {/* Image area */}
            <div
              className="relative overflow-hidden z-[1]"
              style={{ borderRadius: "0 0 18px 18px" }}
            >
              <img
                src="/images/17k-month-screenshot.jpg"
                alt="£17k month proof"
                className="w-full max-w-full block object-cover"
              />
              <div
                className="absolute bottom-0 left-0 right-0"
                style={{
                  height: "60px",
                  background:
                    "linear-gradient(to top, rgb(14,14,14) 0%, rgba(0,0,0,0) 100%)",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
