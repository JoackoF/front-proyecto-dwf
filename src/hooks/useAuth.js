// Reexport del hook que vive en el contexto.
// Mantengo este archivo para no romper imports antiguos; el contrato real
// está en src/context/AuthContext.jsx.
export { useAuth } from "@/context/AuthContext";
