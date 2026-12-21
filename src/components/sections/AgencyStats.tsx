const stats = [
  { value: "700+", label: "Projects delivered" },
  { value: "4.9", label: "Client rating" },
  { value: "9", label: "Platforms we build on" },
];

export default function AgencyStats() {
  return (
    <section
      aria-label="Techlyser agency stats"
      className="border-y border-white/10 bg-[#050505] px-4 py-10 sm:py-14"
    >
      <div className="mx-auto grid max-w-3xl grid-cols-3">
        {stats.map((stat, index) => (
          <div
            key={stat.label}
            className={`px-2 text-center sm:px-6 ${
              index > 0 ? "border-l border-white/10" : ""
            }`}
          >
            <p className="font-heading text-[1.7rem] font-black tracking-tight text-white sm:text-5xl">
              {stat.value}
            </p>
            <p className="mt-2 flex items-center justify-center gap-1.5 text-[9px] font-medium uppercase tracking-[0.12em] text-white/45 sm:text-xs sm:tracking-[0.16em]">
              {index === 0 ? (
                <span
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400"
                  aria-hidden
                />
              ) : null}
              {stat.label}
            </p>
          </div>
        ))}
      </div>
      <p className="mt-6 flex items-center justify-center gap-2 text-xs text-white/55 sm:mt-7 sm:text-sm">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden />
        Reply within 24 hours
      </p>
    </section>
  );
}
