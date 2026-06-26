"use client";

export default function StudentResults() {
  return (
    <section style={{ padding: "36px 0 56px" }}>
      <div className="container-site">
        <h2 className="text-white font-black mb-6" style={{
          fontSize: "28px", fontFamily: "Inter, sans-serif"
        }}>Student Results</h2>

        {/* YouTube Embed */}
        <div className="relative overflow-hidden mb-8" style={{
          backgroundColor: "rgb(10,10,10)", borderRadius: "18px",
          border: "1px solid rgba(255,255,255,0.07)", aspectRatio: "16/9"
        }}>
          <iframe
            src="https://www.youtube.com/embed/5cSzGTADpiU"
            title="How Theo Made £11k in 6 weeks"
            className="absolute inset-0 w-full h-full"
            style={{ border: "none" }}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        {/* Theo Result Block */}
        <div className="mb-10">
          <h3 className="text-white font-bold mb-4" style={{
            fontSize: "16px", fontFamily: "Inter, sans-serif"
          }}>How Theo made £11k in 6 weeks at 18</h3>
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-lg overflow-hidden">
              <img src="/images/theo-1.jpg" alt="Theo result 1" className="w-full h-auto object-cover" />
            </div>
            <div className="rounded-lg overflow-hidden">
              <img src="/images/theo-2.jpg" alt="Theo result 2" className="w-full h-auto object-cover" />
            </div>
            <div className="rounded-lg overflow-hidden">
              <img src="/images/theo-3.jpg" alt="Theo result 3" className="w-full h-auto object-cover" />
            </div>
          </div>
        </div>

        {/* Elliot Result Block */}
        <div className="mb-10">
          <h3 className="text-white font-bold mb-4" style={{
            fontSize: "16px", fontFamily: "Inter, sans-serif"
          }}>Elliot scaled from his bedroom to a unit</h3>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-lg overflow-hidden">
              <img src="/images/elliot-1.jpg" alt="Elliot result 1" className="w-full h-auto object-cover" />
            </div>
            <div className="rounded-lg overflow-hidden">
              <img src="/images/elliot-2.jpg" alt="Elliot result 2" className="w-full h-auto object-cover" />
            </div>
          </div>
        </div>

        {/* More Results — MP4 videos */}
        <div>
          <h3 className="text-white font-bold mb-4" style={{
            fontSize: "16px", fontFamily: "Inter, sans-serif"
          }}>More Student Results</h3>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-lg overflow-hidden">
              <video
                src="/videos/before-after-1.mp4"
                autoPlay loop muted playsInline
                className="w-full h-auto"
                style={{ borderRadius: "8px" }}
              />
            </div>
            <div className="rounded-lg overflow-hidden">
              <video
                src="/videos/before-after-2.mp4"
                autoPlay loop muted playsInline
                className="w-full h-auto"
                style={{ borderRadius: "8px" }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
