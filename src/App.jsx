import Header from "./components/Header";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import { BookingProvider } from "./context/BookingContext";
import Hero from "./sections/Hero";
import Sobre from "./sections/Sobre";
import Quartos from "./sections/Quartos";
import Comodidades from "./sections/Comodidades";
import Reserva from "./sections/Reserva";
import Avaliacoes from "./sections/Avaliacoes";
import Informacoes from "./sections/Informacoes";
import Contactos from "./sections/Contactos";

export default function App() {
  return (
    <BookingProvider>
      <Header />
      <main className="overflow-x-clip">
        <Hero />
        <Sobre />
        <Quartos />
        <Comodidades />
        <Reserva />
        <Avaliacoes />
        <Informacoes />
        <Contactos />
      </main>
      <Footer />
      <WhatsAppButton />
    </BookingProvider>
  );
}
