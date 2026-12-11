export const STAGES = [
  'Preparo do Material',
  'Corte',
  'Montagem',
  'Soldagem',
  'Acabamento',
  'Pintura',
  'Pronto para Entrega',
  'Conclusão'
] as const;

export type Stage = (typeof STAGES)[number];
export type Priority = 'Baixa' | 'Média' | 'Alta';

export interface Activity {
  id: string;
  code: string;
  name: string;
  client: string | null;
  stage: Stage;
  priority: Priority;
  material: string | null;
  orderNumber: string | null;
  quantityTotal: number | null;
  quantityDelivered: number | null;
  /** Data de entrega (ISO vindo da API, ou AAAA-MM-DD logo após editar). */
  dueDate: string | null;
  notes: string | null;
  createdAt: string;
}

export interface NewActivity {
  name: string;
  code: string;
  client: string;
  stage: Stage;
  priority: Priority;
  material: string;
  orderNumber: string;
  quantityTotal: number | null;
  quantityDelivered: number | null;
  /** AAAA-MM-DD, ou null sem data. */
  dueDate: string | null;
  notes: string;
}

export type ActivityAction =
  | ({ action: 'CREATE' } & Partial<NewActivity>)
  | ({ action: 'UPDATE'; id: string } & Partial<NewActivity>)
  | { action: 'UPDATE_STAGE'; id: string; stage: Stage }
  | { action: 'DELETE'; id: string };

export interface StageStyle {
  label: string;
  title: string;
  border: string;
  text: string;
  metric: string;
  /** Cor sólida (bolinha, barra de destaque). */
  dot: string;
  /** Fundo suave para o número da etapa e contadores. */
  soft: string;
}

export const STAGE_STYLES: Record<Stage, StageStyle> = {
  'Preparo do Material': { label: 'Preparo', title: 'Preparo Material', border: 'border-amber-300', text: 'text-amber-700', metric: 'border-l-amber-500', dot: 'bg-amber-500', soft: 'bg-amber-50 text-amber-700 ring-amber-200' },
  'Corte': { label: 'Corte', title: 'Corte', border: 'border-lime-300', text: 'text-lime-700', metric: 'border-l-lime-500', dot: 'bg-lime-500', soft: 'bg-lime-50 text-lime-700 ring-lime-200' },
  'Montagem': { label: 'Montagem', title: 'Montagem', border: 'border-blue-300', text: 'text-blue-700', metric: 'border-l-blue-500', dot: 'bg-blue-500', soft: 'bg-blue-50 text-blue-700 ring-blue-200' },
  'Soldagem': { label: 'Soldagem', title: 'Soldagem', border: 'border-indigo-300', text: 'text-indigo-700', metric: 'border-l-indigo-500', dot: 'bg-indigo-500', soft: 'bg-indigo-50 text-indigo-700 ring-indigo-200' },
  'Acabamento': { label: 'Acabamento', title: 'Acabamento', border: 'border-purple-300', text: 'text-purple-700', metric: 'border-l-purple-500', dot: 'bg-purple-500', soft: 'bg-purple-50 text-purple-700 ring-purple-200' },
  'Pintura': { label: 'Pintura', title: 'Pintura', border: 'border-sky-300', text: 'text-sky-700', metric: 'border-l-sky-500', dot: 'bg-sky-500', soft: 'bg-sky-50 text-sky-700 ring-sky-200' },
  'Pronto para Entrega': { label: 'P/ Entrega', title: 'Pronto para Entrega', border: 'border-orange-300', text: 'text-orange-700', metric: 'border-l-orange-500', dot: 'bg-orange-500', soft: 'bg-orange-50 text-orange-700 ring-orange-200' },
  'Conclusão': { label: 'Conclusão', title: 'Conclusão', border: 'border-emerald-300', text: 'text-emerald-700', metric: 'border-l-emerald-500', dot: 'bg-emerald-500', soft: 'bg-emerald-50 text-emerald-700 ring-emerald-200' }
};

export const PRIORITY_STYLES: Record<Priority, string> = {
  Alta: 'bg-red-50 text-red-700 ring-red-200',
  'Média': 'bg-amber-50 text-amber-700 ring-amber-200',
  Baixa: 'bg-emerald-50 text-emerald-700 ring-emerald-200'
};
