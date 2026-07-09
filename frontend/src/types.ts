export type Status = "confirmado" | "sugestao" | "a-definir" | "livre";

export interface Programa {
  nome: string;
  tipo: string;
  nota?: string;
  status: Status;
  fixado?: boolean;
  hora?: string;
}

export interface Periodo {
  id: "diurno" | "tarde" | "noturno";
  label: string;
  faixa: string;
  resumo: string;
  accent?: string;
}

export interface Dia {
  key: string;
  semana: string;
  data: string;
  iso: string;
  titulo: string;
  folga: boolean;
  periodos: Record<string, Programa[]>;
}

export interface Trip {
  cidade: string;
  regiao: string;
  titulo: string;
  subtitulo: string;
  periodo: string;
  estacao: string;
  marco: string;
  nota_estacao: string;
}

export interface LegendaItem {
  id: Status;
  label: string;
  descricao: string;
}

export interface Itinerario {
  trip: Trip;
  periodos: Periodo[];
  dias: Dia[];
  legenda: LegendaItem[];
}
