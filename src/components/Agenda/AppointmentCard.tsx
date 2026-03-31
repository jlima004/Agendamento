import { Trash } from "@phosphor-icons/react";
import type { Appointment } from "@/types/appointment";

interface AppointmentCardProps {
  data: Appointment;
  onRemove: (id: string) => void;
}

export function AppointmentCard({ data, onRemove }: AppointmentCardProps) {
  return (
    <div className="flex items-center justify-between py-1 group hover:bg-gray-700/30 rounded-lg transition-colors min-h-[32px]">
      <div className="flex items-center gap-5">
        <span className="font-bold text-gray-100 shrink-0 w-11">{data.time}</span>
        <span className="text-gray-200">{data.clientName}</span>
      </div>
      
      <button 
        type="button"
        onClick={() => onRemove(data.id)}
        className="text-yellow cursor-pointer hover:text-red-400 transition-colors w-8 h-8 flex items-center justify-center rounded-md hover:bg-gray-600/80"
        aria-label="Remover agendamento"
      >
        <Trash size={16} />
      </button>
    </div>
  );
}
