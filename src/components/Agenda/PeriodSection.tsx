import { SunHorizon, CloudSun, MoonStars } from "@phosphor-icons/react";
import { AppointmentCard } from "./AppointmentCard";
import { EmptyState } from "./EmptyState";
import type { Appointment } from "@/types/appointment";
import type { Period } from "@/utils/periods";
import { PERIODS } from "@/utils/periods";

interface PeriodSectionProps {
  period: Period;
  appointments: Appointment[];
  onRemoveAppointment: (id: string) => void;
}

const icons = {
  morning: SunHorizon,
  afternoon: CloudSun,
  night: MoonStars,
};

export function PeriodSection({ period, appointments, onRemoveAppointment }: PeriodSectionProps) {
  const Icon = icons[period];
  const periodInfo = PERIODS[period];

  return (
    <section className="mb-6 rounded-lg border border-gray-600/50 bg-gray-800 overflow-hidden">
      <div className="flex items-center justify-between pb-3 px-5 border-b border-gray-600/50 pt-4 h-11">
        <div className="flex items-center gap-[12px]">
          {Icon && <Icon size={20} className="text-yellow" />}
          <h2 className="text-base font-bold text-gray-100 tracking-wide">{periodInfo.label}</h2>
        </div>
        <span className="text-gray-400 text-sm font-normal">{periodInfo.range}</span>
      </div>

      <div className="flex flex-col gap-1 px-3 py-2">
        {appointments.length > 0 ? (
          appointments.map((appt) => (
            <AppointmentCard 
              key={appt.id} 
              data={appt} 
              onRemove={onRemoveAppointment} 
            />
          ))
        ) : (
          <EmptyState />
        )}
      </div>
    </section>
  );
}
