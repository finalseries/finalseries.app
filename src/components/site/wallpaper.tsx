import { cn } from "@/lib/utils";

const orb = (dx: string, dy: string, t: string) =>
  ({ "--dx": dx, "--dy": dy, "--t": t }) as React.CSSProperties;

/** The desktop behind the glass. Colour on this site appears only here, so that the glass has something to show. */
export function Wallpaper({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn("absolute inset-0 overflow-hidden bg-linear-135 from-[#1b3a8f] to-[#e79cc4]", className)}
    >
      <div
        className="orb -top-[12%] -left-[14%] aspect-square w-[58%] bg-linear-145 from-[#35d0ba] to-[#1557c0]"
        style={orb("8%", "10%", "17s")}
      />
      <div
        className="orb top-[2%] -right-[8%] aspect-square w-[52%] bg-linear-145 from-[#ffb347] to-[#e8436e]"
        style={orb("-12%", "12%", "21s")}
      />
      <div
        className="orb -bottom-[24%] left-[18%] aspect-square w-[62%] bg-linear-145 from-[#7b4dff] to-[#22c1f1]"
        style={orb("10%", "-12%", "24s")}
      />
    </div>
  );
}
