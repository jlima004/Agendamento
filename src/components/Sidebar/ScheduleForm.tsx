import { useState } from "react";
import { UserSquare } from "@phosphor-icons/react";
import { format } from "date-fns";
import { TimeGrid } from "./TimeGrid";
import { DateInput } from "./DateInput";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { Appointment } from "@/types/appointment";

interface ScheduleFormProps {
  onAddAppointment: (appointment: Omit<Appointment, 'id'>) => void;
  existingAppointments: Appointment[];
}

export function ScheduleForm({ onAddAppointment, existingAppointments }: ScheduleFormProps) {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [time, setTime] = useState<string>("");
  const [clientName, setClientName] = useState<string>("");

  const formattedDate = date ? format(date, "yyyy-MM-dd") : "";

  // Desabilitar horários que já foram agendados para este dia
  const disabledTimes = existingAppointments
    .filter(appt => appt.date === formattedDate)
    .map(appt => appt.time);

  const isFormValid = !!(date && time && clientName.trim().length > 0);

  const handleSchedule = () => {
    if (!isFormValid || !date) return;
    
    onAddAppointment({
      date: formattedDate,
      time,
      clientName: clientName.trim(),
    });

    // Reset nos campos após salvamento
    setTime("");
    setClientName("");
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-[2px]">
        <h2 className="text-[1.75rem] leading-tight font-bold tracking-tight">Agende um atendimento</h2>
        <p className="text-gray-200 text-sm font-normal pr-4">Selecione data, horário e informe o nome do cliente para criar o agendamento</p>
      </div>

      <div className="space-y-6 mt-1">
        <div className="space-y-2">
          <label className="text-sm font-bold text-gray-200">Data</label>
          <DateInput date={date} setDate={setDate} />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-bold text-gray-200">Horários</label>
          <TimeGrid
            selectedTime={time}
            onTimeSelect={setTime}
            disabledTimes={disabledTimes}
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-bold text-gray-200">Cliente</label>
          <div className="relative group">
            <UserSquare 
              size={20} 
              className="absolute left-4 top-1/2 -translate-y-1/2 transition-colors text-yellow"
              weight="regular"
            />
            <Input 
              placeholder="Nome do cliente" 
              value={clientName}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setClientName(e.target.value)}
              className="pl-12 h-12 bg-gray-600 border border-gray-500 text-gray-100 placeholder:text-gray-300 focus-visible:ring-1 focus-visible:ring-yellow focus-visible:border-yellow transition-colors"
            />
          </div>
        </div>

        <Button
          onClick={handleSchedule}
          disabled={!isFormValid}
          className="w-full h-14 bg-yellow text-gray-900 font-bold uppercase cursor-pointer tracking-wider hover:bg-yellow-dark disabled:opacity-50 rounded-lg transition-colors mt-6"
        >
          AGENDAR
        </Button>
      </div>
    </div>
  );
}
