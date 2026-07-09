import { activeServices } from "@/data/services";

/**
 * Rotated neon services ticker (prototype marquee divider).
 * Items come from the services data — never hardcoded.
 */
const NeonMarquee = () => {
  const items = activeServices.map((s) => s.title);
  // Track is duplicated so the -50% translate loops seamlessly
  const track = [...items, ...items];

  return (
    <div className="relative z-10 -mx-4 my-8 md:my-12 -rotate-2 scale-[1.03] overflow-hidden bg-primary text-primary-foreground border-y-4 border-primary-foreground">
      <div className="marquee flex w-max whitespace-nowrap py-3 md:py-4">
        {track.map((label, i) => (
          <span
            key={i}
            className="flex items-center font-display text-xl md:text-3xl font-black uppercase"
          >
            <span className="mx-6 md:mx-8">{label}</span>
            <span aria-hidden="true">•</span>
          </span>
        ))}
      </div>
    </div>
  );
};

export default NeonMarquee;
