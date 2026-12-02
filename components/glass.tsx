/* 深色底上的玻璃面板 */
export const glassDark =
  "relative overflow-hidden border border-white/15 bg-white/[0.06] backdrop-blur-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_20px_60px_-20px_rgba(0,0,0,0.5)]";

/* 淺色底上的玻璃面板 */
export const glassLight =
  "relative overflow-hidden border border-white/70 bg-white/45 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_20px_50px_-25px_rgba(14,36,25,0.35)]";

/* 玻璃表面的斜向反光 */
export function Sheen() {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute inset-0 rounded-[inherit] bg-[linear-gradient(125deg,rgba(255,255,255,0.22)_0%,rgba(255,255,255,0.04)_38%,transparent_60%)]"
    />
  );
}
