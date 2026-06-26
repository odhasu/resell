import { cn } from "@/lib/utils";

export function SiteHeader() {
  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-[100]",
        "pt-4 pb-5",
        "bg-transparent"
      )}
    >
      <div className="container-site">
        <p
          className={cn(
            "font-serif text-white uppercase",
            "opacity-[0.92]",
            "leading-[1.6]",
            "tracking-[0.15em]"
          )}
          style={{ fontSize: "10.88px" }}
        >
          RESELLING{" "}
          <span
            className={cn(
              "inline-block text-white",
              "animate-[spark-pulse_2s_ease-in-out_infinite]"
            )}
            style={{ fontSize: "0.75em" }}
          >
            ✦
          </span>{" "}
          MASTERY
        </p>
      </div>
    </header>
  );
}
