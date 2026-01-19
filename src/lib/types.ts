// Tipos para noticias
export interface Noticia {
  id: string;
  titulo: string;
  descripcion: string;
  url: string;
  urlImagen: string | null;
  fuente: string;
  fechaPublicacion: string;
}

// Tipos para focos de incendio (NASA FIRMS)
export interface FocoIncendio {
  latitude: number;
  longitude: number;
  brightness: number;
  scan: number;
  track: number;
  acq_date: string;
  acq_time: string;
  satellite: string;
  confidence: string | number;
  version: string;
  bright_t31: number;
  frp: number;
  daynight: string;
}

// Tipos para estadísticas
export interface Estadisticas {
  focosActivos: number;
  hectareasAfectadas: number;
  regionesAfectadas: string[];
  ultimaActualizacion: string;
}

// Tipos para alertas
export interface Alerta {
  id: string;
  tipo: 'emergencia' | 'alerta' | 'informacion';
  titulo: string;
  descripcion: string;
  fecha: string;
  activa: boolean;
}

// Tipos para organizaciones de ayuda
export interface OrganizacionAyuda {
  nombre: string;
  descripcion: string;
  url: string;
  tipo: 'donacion' | 'voluntariado' | 'emergencia' | 'informacion';
  telefono?: string;
}

// Respuesta de API de noticias
export interface NoticiasResponse {
  noticias: Noticia[];
  total: number;
  fuentes: string[];
}

// Respuesta de API de incendios
export interface IncendiosResponse {
  focos: FocoIncendio[];
  total: number;
  ultimaActualizacion: string;
}
