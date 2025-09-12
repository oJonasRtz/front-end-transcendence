import { useTheme } from "../context/theme";

export function TextButton({
  children,
  className,
  onClick,
}: {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <button
      className={`${className} text-white text-sm h-full hover:underline`}
      type={"button"}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
