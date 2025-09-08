import type React from "react";
import { useTheme } from "../context/theme";
import type { comumValues } from "../types";
import { useState } from "react";

export function Button({
  children,
  className,
  onClick,
}: {
  children?: React.ReactNode;
  className?: string;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
}) {
  const theme: comumValues = useTheme();
  const [hover, setHover] = useState<boolean>(false);

  return (
    <button
      className={`${
        theme.buttonColour
      } ${className} h-10 w-50 font-bold border border-white text-xl rounded-md shadow-md ${
        hover ? "bg-white text-slate-800" : "text-white"
      }`}
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      {children}
    </button>
  );
}
