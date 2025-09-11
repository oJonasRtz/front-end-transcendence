import type React from "react";
import { useTheme } from "../context/theme";
import type { comumValues } from "../types";

export function Box({ children, className }: { children?: React.ReactNode } & { className?: string }) {
	const theme: comumValues = useTheme();

	return (
		<div className={`${theme.box} ${className} flex flex-col bg-black/30 rounded-md shadow-sm backdrop-blur-sm gap-6 p-4 ${theme.fontColour2}`}>
			{children}
		</div>
	);
}