import { ArrowRight } from "lucide-react";

export function ArrowButton({onClick, className, nextPage}: {onClick: () => void, className?: string, nextPage: boolean}) {
  return (
    <button
      className={className}
      type="button"
      onClick={onClick}
    >
      <div
        className={`w-14 h-14 ${
          nextPage
            ? "bg-red-500 text-white"
            : "bg-white text-slate-200 border border-slate-200"
        } rounded-xl flex justify-center items-center`}
      >
        <ArrowRight />
      </div>
    </button>
  );
}
