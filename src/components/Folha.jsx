// Folha do logótipo, usada como ornamento (herda a cor do texto)
export default function Folha({ className = "h-5 w-5" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path fill="currentColor" d="M1.5 21.6C4 19 5.200 16.800 6 14.900c3.200-.8 9.200-3.500 12.700-9.100-2.600 5.900-7.600 9.500-11.600 11.100 5.300 2.300 14.400-1.400 15.400-15.400C12.500 1.900 4.600 5.600 5 14.200 4 16.700 2.700 18.900.9 20.900Z" />
    </svg>
  );
}
