import type React from "react";

export function Footer({ children }: { children?: React.ReactNode }) {
  return (
    <>
      {children}
      <footer className="w-full text-white text-center text-sm mt-auto border-t border-slate-400/50">
        © 2025 Transcendence. All rights reserved.
      </footer>
    </>
  );
}
