import { ScheduleForm } from "./ScheduleForm";
import { AppLogo } from "../AppLogo";
import type { Appointment } from "@/types/appointment";

interface SidebarProps {
  onAddAppointment: (appointment: Omit<Appointment, 'id'>) => void;
  existingAppointments: Appointment[];
}

export function Sidebar({ onAddAppointment, existingAppointments }: SidebarProps) {
  return (
    <aside className="w-[498px] relative shrink-0 min-h-screen bg-gray-700 flex flex-col border-r border-gray-600 overflow-y-auto hidden md:flex">
      <div className="absolute top-0 left-0">
        <AppLogo />
      </div>
      
      <div className="flex-1 w-full px-[80px] pt-[80px]">
        <ScheduleForm
          onAddAppointment={onAddAppointment}
          existingAppointments={existingAppointments}
        />
      </div>
    </aside>
  );
}
