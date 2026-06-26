"use client";

import { useState } from "react";

const FAQS = [
  { question: "Do I need experience to start?", answer: "No experience needed. The course is designed for complete beginners and walks you through every step from sourcing your first items to making consistent sales." },
  { question: "How much money do I need to start?", answer: "You can start with as little as £100-200. The course teaches you how to scale from small investments and reinvest profits to grow your inventory." },
  { question: "How long does it take to see results?", answer: "Most students see their first sales within 2-4 weeks of applying the methods. Results vary based on effort, but the frameworks are designed for quick wins." },
  { question: "Is this still working in 2026?", answer: "Yes — reselling is thriving in 2026. More people are buying second-hand than ever before, and the strategies taught in the course are regularly updated." },
  { question: "What if I don't live in the UK?", answer: "While the course focuses on UK suppliers, the strategies and frameworks work internationally. Many students operate successfully from Europe and beyond using local suppliers." }
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section style={{ padding: "28px 0 48px" }}>
      <div className="container-site">
        <h2 className="text-white font-black mb-[24px]" style={{
          fontSize: "28px", fontFamily: "Inter, sans-serif"
        }}>FAQs</h2>
        <div className="flex flex-col gap-[8px]">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.question}
                className="rounded-[14px] border border-[rgba(255,255,255,0.07)] overflow-hidden"
                style={{ backgroundColor: "rgb(14,14,14)" }}
              >
                <button
                  onClick={() => toggle(index)}
                  className="w-full flex items-center justify-between text-left cursor-pointer"
                  style={{
                    padding: "20px", fontSize: "14.4px", fontWeight: 600,
                    color: "rgb(255,255,255)", fontFamily: "Inter, sans-serif",
                    background: "transparent", border: "none"
                  }}
                >
                  <span>{faq.question}</span>
                  <svg
                    viewBox="0 0 24 24" fill="none" stroke="currentColor"
                    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                    style={{
                      width: "20px", height: "20px", flexShrink: 0,
                      marginLeft: "12px",
                      transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                      transition: "transform 0.25s ease"
                    }}
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </button>
                <div
                  style={{
                    maxHeight: isOpen ? "300px" : "0px",
                    overflow: "hidden",
                    transition: "max-height 0.3s ease",
                    padding: isOpen ? "0 20px 20px" : "0px"
                  }}
                >
                  <p style={{
                    fontSize: "13.6px", lineHeight: "21.76px",
                    color: "rgb(102,102,102)", fontFamily: "Inter, sans-serif"
                  }}>{faq.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
