import { Scissors } from "@phosphor-icons/react";

import { cn } from "@/lib/utils";

export function AppLogo({ className }: { className?: string }) {
  return (
    <div className={cn("inline-flex items-center gap-1.5 bg-gray-600 rounded-br-[28px] pl-6 pr-8 py-5", className)}>
      <h1 className="text-xl font-sans text-yellow leading-none flex items-center">
        <span className="font-normal opacity-90 tracking-wide">Hair</span>
        <span className="font-bold tracking-tight">Day</span>
      </h1>
      <Scissors size={22} className="text-yellow ml-0.5 -scale-x-100" />
    </div>
  );
}
