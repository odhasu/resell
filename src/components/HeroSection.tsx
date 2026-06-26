"use client"

import { cn } from "@/lib/utils"

export function HeroSection() {
  return (
    <section
      className="relative overflow-hidden z-[1]"
      style={{ padding: "80px 0 24px" }}
    >
      {/* Decorative glow */}
      <div
        className="absolute z-0"
        style={{
          width: "1200px",
          height: "900px",
          top: "-240px",
          right: "-950px",
          left: "250px",
          transform: "translateX(-600px)",
          background:
            "radial-gradient(at 50% 18%, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.1) 20%, rgba(255,255,255,0.04) 40%, rgba(255,255,255,0.016) 55%, rgba(255,255,255,0.004) 65%, rgba(0,0,0,0) 75%)",
        }}
      />

      <div className="container-site relative z-[2]">
        {/* H1 Headline */}
        <h1
          className="text-white font-black relative z-[2]"
          style={{
            fontSize: "33.6px",
            lineHeight: "36.288px",
            letterSpacing: "-1.176px",
            maxWidth: "780px",
            fontFamily: "Inter, sans-serif",
          }}
        >
          The Exact Blueprint
          <br />
          That Turns{" "}
          <span
            className="accent-gradient"
            style={{
              fontSize: "38.64px",
              lineHeight: "41.7312px",
              fontWeight: 900,
            }}
          >
            £500
          </span>
          <br />
          Into{" "}
          <span
            className="accent-gradient"
            style={{
              fontSize: "38.64px",
              lineHeight: "41.7312px",
              fontWeight: 900,
            }}
          >
            £10,000/Month
          </span>
          <br />
          Reselling Clothes
        </h1>

        {/* Sub-badge with recording dot */}
        <div
          className="inline-flex items-center"
          style={{
            fontSize: "10.4px",
            fontWeight: 500,
            lineHeight: "16.64px",
            letterSpacing: "0.624px",
            color: "rgba(255,255,255,0.65)",
            backgroundColor: "rgba(255,255,255,0.04)",
            padding: "4px 10px",
            marginTop: "14px",
            borderRadius: "999px",
            border: "1px solid rgba(255,255,255,0.12)",
          }}
        >
          Watch the video below to learn how
          <span
            className="rec-dot"
            style={{
              display: "inline-block",
              width: "6px",
              height: "6px",
              backgroundColor: "rgb(255,59,59)",
              borderRadius: "50%",
              marginLeft: "6px",
              position: "relative",
              top: "-1px",
              animation: "rec-pulse 1.5s ease-in-out infinite",
            }}
          />
        </div>

        {/* Video placeholder */}
        <div
          className="relative overflow-hidden"
          style={{
            backgroundColor: "rgb(10,10,10)",
            borderRadius: "18px",
            border: "1px solid rgba(255,255,255,0.07)",
            marginTop: "40px",
            maxWidth: "760px",
            width: "100%",
            aspectRatio: "16/9",
          }}
        >
          <img
            src="/images/wistia-thumbnail.webp"
            alt="Video Thumbnail"
            className="absolute inset-0 w-full h-full object-cover"
          />
          {/* Play button overlay */}
          <div className="absolute inset-0 flex items-center justify-center bg-black/30 cursor-pointer">
            <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm">
              <div className="w-0 h-0 border-t-[12px] border-t-transparent border-b-[12px] border-b-transparent border-l-[22px] border-l-white ml-1" />
            </div>
          </div>
        </div>

        {/* CTA Button */}
        <a
          href="https://whop.com/jacob-resells/reselling-mastery1/"
          className="btn-gold relative z-[2] inline-block"
          style={{
            fontSize: "14.4px",
            fontWeight: 800,
            letterSpacing: "1.152px",
            textTransform: "uppercase",
            padding: "18px 36px",
            marginTop: "28px",
            marginBottom: "24px",
            background:
              "linear-gradient(135deg, #f5c842 0%, #d4920a 100%)",
            border: "1px solid rgba(255,220,100,0.6)",
            borderRadius: "8px",
            color: "#000",
            textDecoration: "none",
            boxShadow:
              "0 0 18px rgba(245,200,66,0.40), 0 8px 24px rgba(245,200,66,0.28), inset 0 1px 0 rgba(255,255,255,0.25)",
            transition: "transform 0.18s ease, box-shadow 0.18s ease",
          }}
        >
          GET STARTED NOW
        </a>
      </div>
    </section>
  )
}
