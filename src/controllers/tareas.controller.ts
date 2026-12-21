import { Request, Response } from 'express';

const tareas = [
  { id: 1, titulo: "Estudiar pruebas", completada: false, descripcion: "Estudiar pruebas unitarias con Jest" },
  { id: 2, titulo: "Hacer ejercicio", completada: true, descripcion: "Correr 30 minutos al aire libre" },
];

export const obtenerTareas = (req: Request, res: Response) => {
  res.json(tareas);
};
