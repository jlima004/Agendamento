import { useState } from 'react';
import type { Appointment } from '../types/appointment';

export function useAppointments() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);

  const addAppointment = (appointment: Omit<Appointment, 'id'>) => {
    const newAppointment: Appointment = {
      ...appointment,
      id: crypto.randomUUID(),
    };

    setAppointments((prev) => {
      const newList = [...prev, newAppointment];
      // Regra 4: Agendamentos ordenados por horário crescente
      return newList.sort((a, b) => a.time.localeCompare(b.time));
    });
  };

  const removeAppointment = (id: string) => {
    // Uso obrigatório do método filter.
    setAppointments((prev) => prev.filter((appt) => appt.id !== id));
  };

  const getAppointmentsByDate = (date: string) => {
    // Uso obrigatório do filter.
    return appointments.filter((appt) => appt.date === date);
  };

  return {
    appointments,
    addAppointment,
    removeAppointment,
    getAppointmentsByDate,
  };
}
