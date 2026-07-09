import type { Itinerario } from "./types";

/**
 * Roteiro embutido — espelho de backend/app/data.py. Serve de fallback quando
 * o backend não está no ar (ex.: build estático no celular), então a
 * experiência nunca depende da rede.
 */
export const FALLBACK: Itinerario = {
  trip: {
    cidade: "Teresópolis",
    regiao: "Serra dos Órgãos · RJ",
    titulo: "Teresópolis",
    subtitulo: "Roteiro na serra",
    periodo: "9 – 14 de julho de 2026",
    estacao: "Inverno",
    marco: "Dedo de Deus",
    nota_estacao:
      "Inverno na serra: dias frios e secos, névoa nos picos ao amanhecer e noites geladas — leve casaco, e as noites pedem fondue e vinho.",
  },
  periodos: [
    { id: "diurno", label: "Diurno", faixa: "Manhã", resumo: "Trilhas, parque e mirantes com o dia claro." },
    { id: "tarde", label: "Tarde", faixa: "Tarde", resumo: "Cafés, feirinha, pôr do sol e ritmo leve." },
    { id: "noturno", label: "Noturno", faixa: "Noite", resumo: "Jantares na serra — o que já está combinado." },
  ],
  legenda: [
    { id: "confirmado", label: "Confirmado", descricao: "Combinado — é isso." },
    { id: "sugestao", label: "Sugestão", descricao: "Proposta editável para o dia." },
    { id: "a-definir", label: "A definir", descricao: "Vago reservado a preencher." },
    { id: "livre", label: "Livre", descricao: "Folga, sem programa." },
  ],
  dias: [
    {
      key: "qui", semana: "Quinta", data: "09/07", iso: "2026-07-09",
      titulo: "Chegada & aclimatação", folga: true,
      periodos: {
        diurno: [{ nome: "Chegada em Teresópolis", tipo: "Deslocamento", status: "livre", nota: "Subida da serra e check-in. Dia de pegar leve e sentir o ar de montanha." }],
        tarde: [
          { nome: "Colina dos Mirantes", tipo: "Mirante", status: "sugestao", nota: "Vista 360° da cidade encaixada nos picos — ótima primeira foto da serra." },
          { nome: "Volta pelo Centro / Alto", tipo: "Passeio", status: "sugestao", nota: "Reconhecer o Alto, tomar um café e ver onde é a Feirinha." },
        ],
        noturno: [{ nome: "Noite livre", tipo: "Folga", status: "livre", nota: "Descanso da viagem. Sem programa marcado." }],
      },
    },
    {
      key: "sex", semana: "Sexta", data: "10/07", iso: "2026-07-10",
      titulo: "Serra dos Órgãos", folga: false,
      periodos: {
        diurno: [{ nome: "PARNASO — Parque Nacional", tipo: "Parque · Trilha", status: "sugestao", nota: "Sede Teresópolis: trilhas leves, piscinas naturais e o Cartão-Postal com o Dedo de Deus. Chegue cedo para o parque mais vazio." }],
        tarde: [{ nome: "Mirante do Soberbo", tipo: "Mirante", status: "sugestao", hora: "17h", nota: "O pôr do sol clássico da cidade, com o Dedo de Deus recortado no horizonte." }],
        noturno: [{ nome: "Viva Itália", tipo: "Restaurante · Cantina", status: "confirmado", fixado: true, nota: "Jantar italiano na serra. Já combinado." }],
      },
    },
    {
      key: "sab", semana: "Sábado", data: "11/07", iso: "2026-07-11",
      titulo: "Cachoeiras & feirinha", folga: false,
      periodos: {
        diurno: [{ nome: "Vale dos Frades — cachoeiras", tipo: "Trilha · Cachoeira", status: "sugestao", nota: "Poço Verde e Cachoeira dos Frades: água cristalina entre a mata. Trilhas curtas e fáceis. (Água gelada no inverno — mais para contemplar.)" }],
        tarde: [{ nome: "Feirinha de Teresópolis (Alto)", tipo: "Feira · Gastronomia", status: "sugestao", nota: "A feira de fim de semana: artesanato, comidinhas e fondue de rua. Fim de tarde é o melhor horário." }],
        noturno: [{ nome: "A definir", tipo: "Noturno", status: "a-definir", nota: "Vago reservado — ainda vamos preencher esta noite." }],
      },
    },
    {
      key: "dom", semana: "Domingo", data: "12/07", iso: "2026-07-12",
      titulo: "Vales & vida rural", folga: false,
      periodos: {
        diurno: [{ nome: "Granja Comary & Vale do Bonsucesso", tipo: "Passeio · Rural", status: "sugestao", nota: "Passar na Granja Comary (CBF) e seguir pelo vale, estrada bonita e clima de roça na montanha." }],
        tarde: [{ nome: "Café colonial no vale", tipo: "Café colonial", status: "sugestao", nota: "Mesa farta de fim de tarde — queijos, pães e doces da serra para aquecer." }],
        noturno: [{ nome: "Imbuhy", tipo: "Restaurante · Bistrô", status: "confirmado", fixado: true, nota: "Jantar no Imbuhy. Já combinado." }],
      },
    },
    {
      key: "seg", semana: "Segunda", data: "13/07", iso: "2026-07-13",
      titulo: "Rochas & centro", folga: false,
      periodos: {
        diurno: [{ nome: "Mirante da Mulher de Pedra", tipo: "Mirante", status: "sugestao", nota: "A formação rochosa mais famosa depois do Dedo de Deus, na estrada rumo a Nova Friburgo. Vista aberta da serra." }],
        tarde: [{ nome: "Cervejaria artesanal & compras", tipo: "Gastronomia · Compras", status: "sugestao", nota: "Fim de tarde na cena cervejeira local e uma volta pelas lojinhas do centro." }],
        noturno: [{ nome: "Recanto Fondue", tipo: "Restaurante · Fondue", status: "confirmado", fixado: true, nota: "Fondue na serra para fechar a noite fria. Já combinado." }],
      },
    },
    {
      key: "ter", semana: "Terça", data: "14/07", iso: "2026-07-14",
      titulo: "Despedida", folga: true,
      periodos: {
        diurno: [{ nome: "Café da manhã sem pressa & check-out", tipo: "Deslocamento", status: "livre", nota: "Última vista da serra antes de descer. Dia de folga e retorno." }],
        tarde: [{ nome: "Retorno", tipo: "Deslocamento", status: "livre", nota: "Descida da serra e volta." }],
        noturno: [{ nome: "Noite livre", tipo: "Folga", status: "livre", nota: "Sem programa marcado." }],
      },
    },
  ],
};

export async function fetchItinerario(): Promise<Itinerario> {
  try {
    const res = await fetch("/api/itinerary");
    if (!res.ok) throw new Error(String(res.status));
    return (await res.json()) as Itinerario;
  } catch {
    return FALLBACK;
  }
}
