import type React from "react";
import { useTheme } from "../context/theme";
import type { comumValues } from "../types";

export function Header({ children }: { children?: React.ReactNode }) {
	const theme: comumValues = useTheme();

  return (
    <>
      <div className={`absolute top-0 left-0 w-full flex p-4 shadow-md`}>
        <img src={theme.logo} alt="Logo"/>
        <h1 className={`${theme.titleFormat} ${theme.headerTextColour} ${theme.center} w-screen`}>TRANSCENDENCE</h1>
      </div>
      {children}
    </>
  );
}
