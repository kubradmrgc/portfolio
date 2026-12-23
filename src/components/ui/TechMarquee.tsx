import { cn } from "@/lib/utils";
import { toneAt, toneStyles } from "@/lib/tones";

interface TechMarqueeProps {
  items: string[];
  label: string;
}

function Track({
  items,
  reverse = false,
  variant,
}: {
  items: string[];
  reverse?: boolean;
  variant: "front" | "back";
}) {
  // Liste iki kez yan yana dizilir; animasyon -%50'ye kayınca başa döndüğü fark edilmez.
  const loop = [...items, ...items];

  return (
    <div className="flex overflow-hidden">
      <ul
        className={cn("animate-marquee flex w-max shrink-0 items-center", reverse && "animate-marquee-reverse")}
        aria-hidden
      >
        {loop.map((item, index) => (
          <li key={`${item}-${index}`} className="flex items-center">
            <span
              className={cn(
                "whitespace-nowrap px-5 font-display font-semibold",
                variant === "front" ? "text-xl text-bg md:text-2xl" : "text-lg italic text-ink/70 md:text-xl",
              )}
            >
              {item}
            </span>
            <span
              className={cn(
                "inline-block h-2.5 w-2.5 rotate-45 rounded-[3px]",
                variant === "front" ? toneStyles[toneAt(index)].solid : "bg-ink/25",
              )}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}

export function TechMarquee({ items, label }: TechMarqueeProps) {
  const backItems = [...items].reverse();

  return (
    <section aria-label={label} className="marquee-group relative isolate my-6 overflow-x-clip py-10 md:my-10 md:py-14">
      <p className="sr-only">{items.join(", ")}</p>
      <div className="absolute inset-x-[-5%] top-1/2 -translate-y-1/2 rotate-[6deg] bg-lavender-soft md:rotate-[2.5deg] py-3 shadow-soft">
        <Track items={backItems} variant="back" reverse />
      </div>
      <div className="relative -mx-[5%] -rotate-[3deg] bg-ink py-4 shadow-lift md:-rotate-[1.5deg] md:py-5">
        <Track items={items} variant="front" />
      </div>
    </section>
  );
}
