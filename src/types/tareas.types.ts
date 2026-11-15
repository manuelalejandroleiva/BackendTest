export type EstadoTarea = 'pendiente' | 'en curso' | 'hecha';

export interface CrearTareaDTO {
  titulo: string;
  estado?: EstadoTarea;
  responsable: string;
}

export interface ActualizarTareaDTO {
  titulo: string;
  estado: EstadoTarea;
  responsable: string;
}

export interface CambiarEstadoDTO {
  estado: EstadoTarea;
}