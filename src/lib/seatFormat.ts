// El backend valida seatNumber con regex ^[0-9]{1,3}[A-Z]$ (ej. "1A", "12B", "100C").
// El grid del avión maneja IDs numéricos 1..N (6 columnas A..F).
// Estos helpers traducen entre las tres representaciones.

const LETTERS = ["A", "B", "C", "D", "E", "F"];
const COLS = LETTERS.length;

/**
 * Convierte el ID numérico del grid a formato del backend.
 * 1 → "1A", 6 → "1F", 7 → "2A", 36 → "6F".
 */
export function gridIdToBackendSeat(num: number): string {
  const idx = num - 1;
  const row = Math.floor(idx / COLS) + 1;
  const letter = LETTERS[idx % COLS];
  return `${row}${letter}`;
}

/**
 * Etiqueta visual (la que ya usaba la UI original).
 * 1 → "A1", 6 → "F1", 7 → "A2", 36 → "F6".
 */
export function gridIdToDisplay(num: number): string {
  const idx = num - 1;
  const row = Math.floor(idx / COLS) + 1;
  const letter = LETTERS[idx % COLS];
  return `${letter}${row}`;
}

/**
 * Inverso de gridIdToBackendSeat. "1A" → 1, "2C" → 9. Retorna null si formato inválido.
 */
export function backendSeatToGridId(seat: string): number | null {
  const match = /^([0-9]{1,3})([A-Z])$/.exec(seat);
  if (!match) return null;
  const row = Number(match[1]);
  const letterIdx = LETTERS.indexOf(match[2]);
  if (letterIdx === -1 || row < 1) return null;
  return (row - 1) * COLS + letterIdx + 1;
}

/**
 * Convierte "1A" → "A1" para la UI.
 */
export function backendSeatToDisplay(seat: string): string {
  const id = backendSeatToGridId(seat);
  return id ? gridIdToDisplay(id) : seat;
}
