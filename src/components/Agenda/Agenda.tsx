import { useMemo } from "react";
import { format } from "date-fns";
import { PeriodSection } from "./PeriodSection";
import { DateInput } from "../Sidebar/DateInput";
import type { Appointment } from "@/types/appointment";
import { getPeriodForHour, type Period } from "@/utils/periods";

interface AgendaProps {
  selectedDate: Date | undefined;
  setSelectedDate: (date: Date | undefined) => void;
  appointments: Appointment[];
  onRemoveAppointment: (id: string) => void;
}

export function Agenda({ selectedDate, setSelectedDate, appointments, onRemoveAppointment }: AgendaProps) {
  // Método filter obrigatório do item 10: Filtrar apenas pela data selecionada.
  const formattedSelectedDate = selectedDate ? format(selectedDate, "yyyy-MM-dd") : "";
  const filteredAppointments = useMemo(() => {
    return appointments.filter(appt => appt.date === formattedSelectedDate);
  }, [appointments, formattedSelectedDate]);

  // Método reduce obrigatório do item 10: agrupar agendamentos por período
  const groupedAppointments = useMemo(() => {
    return filteredAppointments.reduce(
      (acc, appt) => {
        const period = getPeriodForHour(appt.time);
        if (period) {
          acc[period].push(appt);
        }
        return acc;
      },
      { morning: [], afternoon: [], night: [] } as Record<Period, Appointment[]>
    );
  }, [filteredAppointments]);

  return (
    <main className="flex-1 bg-gray-800 pt-[80px] md:pl-[112px] md:pr-[112px] min-h-screen overflow-y-auto w-full">
      <div className="w-full max-w-[682px]">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div className="space-y-1">
            <h1 className="text-[1.75rem] font-bold text-gray-100 tracking-tight">Sua agenda</h1>
            <p className="text-sm text-gray-200 hidden md:block">Consulte os seus cortes de cabelo agendados por dia</p>
          </div>
          <DateInput 
            date={selectedDate} 
            setDate={setSelectedDate} 
            variant="agenda"
          />
        </header>
        
        <div className="space-y-4">
        <PeriodSection 
          period="morning" 
          appointments={groupedAppointments.morning} 
          onRemoveAppointment={onRemoveAppointment}
        />
        <PeriodSection 
          period="afternoon" 
          appointments={groupedAppointments.afternoon} 
          onRemoveAppointment={onRemoveAppointment}
        />
        <PeriodSection 
          period="night" 
          appointments={groupedAppointments.night} 
          onRemoveAppointment={onRemoveAppointment}
        />
        </div>
      </div>
    </main>
  );
}
