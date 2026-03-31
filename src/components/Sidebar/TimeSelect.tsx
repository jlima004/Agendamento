import { cn } from "@/lib/utils";

interface TimeSelectProps {
  time: string;
  selected?: boolean;
  disabled?: boolean;
  onClick: (time: string) => void;
}

export function TimeSelect({ time, selected, disabled, onClick }: TimeSelectProps) {
  return (
    <button
      type="button"
      onClick={() => onClick(time)}
      disabled={disabled}
      className={cn(
        "flex items-center justify-center w-[78.5px] h-10 rounded-md border transition-all text-sm font-medium",
        disabled 
          ? "border-transparent bg-gray-600/50 text-gray-400 opacity-50 cursor-not-allowed" 
          : selected
            ? "bg-yellow border-yellow text-gray-900 shadow-sm cursor-pointer"
            : "border-gray-500 bg-gray-600 text-gray-100 hover:border-gray-400 hover:bg-gray-600/80 cursor-pointer"
      )}
    >
      {time}
    </button>
  );
}
