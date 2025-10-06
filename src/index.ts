// app.ts
import promptSync from "prompt-sync";
const prompt = promptSync({ sigint: true });

// -------------------------------
// Constantes válidas
// -------------------------------
const ESTADOS_VALIDOS: string[] = ["Pendiente", "En curso", "Terminada", "Cancelada"];
const DIFICULTADES_VALIDAS: string[] = ["Fácil", "Medio", "Difícil"];

// -------------------------------
// Tipos de datos (estructurado, sin OOP)
// -------------------------------
type Tarea = {
  id: number;
  titulo: string;
  descripcion: string;
  estado: string;
  dificultad: string;
  fechaCreacion: Date;
  ultimaEdicion: Date;
  vencimiento: Date | null;
};

