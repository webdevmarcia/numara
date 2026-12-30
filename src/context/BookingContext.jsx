import { createContext, useContext, useState } from "react";

const BookingContext = createContext(null);

export function BookingProvider({ children }) {
  const [reserva, setReserva] = useState({
    checkIn: "",
    checkOut: "",
    adultos: 2,
    criancas: 0,
    quartoId: "",
  });

  const atualizar = (dados) => setReserva((r) => ({ ...r, ...dados }));

  const irParaReserva = (dados = {}) => {
    atualizar(dados);
    document.getElementById("reservar")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <BookingContext.Provider value={{ reserva, atualizar, irParaReserva }}>
      {children}
    </BookingContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export const useBooking = () => useContext(BookingContext);
