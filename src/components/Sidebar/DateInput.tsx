import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { CalendarBlank, CaretDown } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useState } from "react";

interface DateInputProps {
  date: Date | undefined;
  setDate: (date: Date | undefined) => void;
  className?: string;
  variant?: "sidebar" | "agenda"; 
}

export function DateInput({ date, setDate, className, variant = "sidebar" }: DateInputProps) {
  const [open, setOpen] = useState(false);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className={cn(
            "h-12 w-full justify-between text-left font-normal bg-gray-600 border-gray-500 hover:bg-gray-600/80 hover:border-gray-400 text-gray-100 focus:ring-1 focus:ring-yellow focus:border-yellow transition-all",
            !date && "text-gray-300",
            variant === "agenda" && "w-auto md:w-[152px] h-10 bg-gray-600 border border-gray-500 hover:bg-gray-600/80 hover:border-gray-400",
            className
          )}
        >
          <div className="flex items-center gap-2">
            <CalendarBlank size={20} className="text-yellow" />
            {date ? format(date, "dd/MM/yyyy") : <span>Selecione a data</span>}
          </div>
          <CaretDown size={20} className="text-gray-400" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className={cn("p-0 bg-gray-700 border border-gray-500 text-gray-100", variant === "sidebar" ? "w-[var(--radix-popover-trigger-width)]" : "w-auto")} align="start">
        <Calendar
          className="w-full"
          mode="single"
          selected={date}
          onSelect={(newDate) => {
            setDate(newDate);
            setOpen(false);
          }}
          initialFocus
          locale={ptBR}
        />
      </PopoverContent>
    </Popover>
  );
}
