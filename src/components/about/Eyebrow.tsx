import type { ReactNode } from "react";


export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="mb-5 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-neutral-400">
      <span className="h-px w-7 bg-neutral-400" />
      {children}
    </p>
  );
}