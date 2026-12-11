/** Récords vivos de una sede: ver `logrosService` en el backend. */

export type IdRecord =
  | "goles_liga"
  | "goles_sesion"
  | "menos_recibidos"
  | "menos_recibidos_jornada"
  | "racha_marcando"
  | "gol_rapido"
  | "goles_playoffs"
  | "goles_partido_playoff"
  | "partidos_playoff"
  | "penales"
  | "penales_atajados"
  | "amarillas"
  | "rojas"
  | "puntos_liga"
  | "menos_puntos_liga"
  | "puntos_jornada"
  | "menos_puntos_jornada"
  | "racha_victorias"
  | "racha_invicto"
  | "racha_derrotas"
  | "racha_sin_ganar"
  | "goles_favor"
  | "menos_goles_contra"
  | "goleada_playoff"
  | "goles_equipo_playoff"
  | "final_mas_goles";

export interface Marca {
  /** Empatados comparten puesto: 1, 1, 3. */
  posicion: number;
  valor: number;
  jugador: { slug: string | null; nombre: string; foto_archivo: string | null } | null;
  equipo: { nombre: string; color_hex: string | null } | null;
  edicion: number | null;
  numero_sede: number | null;
  jornada: number | null;
  ronda: string | null;
  /** Marcador y rival en los récords de un partido: «11–2 a Greenworld». */
  detalle?: string | null;
  /** Partidos jugados en esa marca, cuando sirve para desempatar. */
  partidos: number | null;
}

export interface RecordVivo {
  id: IdRecord;
  familia: "jugador" | "equipo";
  ascendente: boolean;
  marcas: Marca[];
}

/** El equipo ideal de una temporada: arquero primero, luego los cinco de campo. */
export interface DreamTeam {
  edicion: number;
  numero_sede: number;
  formato: Formato;
  jugadores: {
    slug: string;
    nombre: string;
    apodo: string | null;
    foto_archivo: string | null;
    arquero: boolean;
    equipo: { nombre: string; color_hex: string | null } | null;
  }[];
}

/** Ligas y copas no se mezclan: cada formato tiene sus récords. */
export type Formato = "liga" | "copa";

export interface LogrosSede {
  sede_id: string;
  formato: Formato;
  /** Formatos que ha jugado la sede: sin copas, no hay nada que elegir. */
  formatos: Formato[];
  records: RecordVivo[];
}
