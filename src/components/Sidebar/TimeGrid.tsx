import { PERIODS } from "@/utils/periods";
import { TimeSelect } from "./TimeSelect";
import type { Period } from "@/utils/periods";

interface TimeGridProps {
  selectedTime: string;
  onTimeSelect: (time: string) => void;
  disabledTimes?: string[];
}

export function TimeGrid({ selectedTime, onTimeSelect, disabledTimes = [] }: TimeGridProps) {
  return (
    <div className="space-y-6">
      {(Object.entries(PERIODS) as [Period, typeof PERIODS[Period]][]).map(([key, period]) => (
        <div key={key} className="space-y-3">
          <h3 className="text-gray-200 text-sm font-bold tracking-wider border-b border-gray-600 pb-2 flex items-center gap-2">
            {period.label} <span className="text-gray-400 font-normal">{period.range}</span>
          </h3>
          
          <div className="flex flex-wrap gap-2">
            {/* Array map() exigido no PRD para os botões de horário */}
            {period.hours.map(hour => {
              const timeStr = `${hour.toString().padStart(2, '0')}:00`;
              return (
                <TimeSelect
                  key={timeStr}
                  time={timeStr}
                  selected={selectedTime === timeStr}
                  disabled={disabledTimes.includes(timeStr)}
                  onClick={onTimeSelect}
                />
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
