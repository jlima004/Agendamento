import { useState } from "react";
import { Sidebar } from "./components/Sidebar/Sidebar";
import { Agenda } from "./components/Agenda/Agenda";
import { useAppointments } from "./hooks/useAppointments";

function App() {
  const { appointments, addAppointment, removeAppointment } = useAppointments();
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-900 overflow-x-hidden antialiased text-gray-100">
      <Sidebar 
        onAddAppointment={addAppointment} 
        existingAppointments={appointments} 
      />
      
      {/* Container flex-1 permite que a Agenda preencha todo espaço restante */}
      <Agenda 
        selectedDate={selectedDate}
        setSelectedDate={setSelectedDate}
        appointments={appointments}
        onRemoveAppointment={removeAppointment}
      />
    </div>
  );
}

export default App;
