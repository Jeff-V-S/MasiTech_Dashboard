import { useState } from 'react';
import { PRIORITY_STYLES } from '../types';
import type { Activity } from '../types';
import { daysUntil, formatDate } from '../dates';

/** Texto e cor da data de entrega: atrasada (vermelho), perto (amarelo) ou normal. */
function dueInfo(activity: Activity) {
  const days = daysUntil(activity.dueDate);
  if (days === null) return null;
  const date = formatDate(activity.dueDate);
  if (activity.stage === 'Conclusão') return { text: date, tone: 'bg-slate-50 text-slate-500 ring-slate-200' };
  if (days < 0) return { text: `${date} · atrasada ${-days} ${-days === 1 ? 'dia' : 'dias'}`, tone: 'bg-red-50 text-red-700 ring-red-200' };
  if (days === 0) return { text: `${date} · hoje`, tone: 'bg-amber-50 text-amber-700 ring-amber-200' };
  if (days <= 3) return { text: `${date} · em ${days} ${days === 1 ? 'dia' : 'dias'}`, tone: 'bg-amber-50 text-amber-700 ring-amber-200' };
  return { text: date, tone: 'bg-slate-50 text-slate-600 ring-slate-200' };
}

interface Props {
  activity: Activity;
  onPrev?: () => void;
  onNext?: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

export default function ActivityCard({ activity, onPrev, onNext, onEdit, onDelete }: Props) {
  const [dragging, setDragging] = useState(false);
  const priority = activity.priority || 'Média';
  const due = dueInfo(activity);
  const urgent = priority === 'Alta';

  return (
    <div
      draggable
      onDragStart={e => {
        e.dataTransfer.setData('text/plain', activity.id);
        e.dataTransfer.effectAllowed = 'move';
        setDragging(true);
      }}
      onDragEnd={() => setDragging(false)}
      onClick={onEdit}
      title="Clique para abrir a OS"
      className={`group p-3.5 rounded-xl shadow-soft ${
        urgent
          ? 'bg-red-50 ring-2 ring-red-400 border-l-4 border-red-500 hover:ring-red-500'
          : 'bg-white ring-1 ring-slate-200/80 hover:ring-masiTeal/40'
      } hover:shadow-lift hover:-translate-y-0.5 transition-all duration-150 cursor-pointer active:cursor-grabbing ${dragging ? 'opacity-40 rotate-1' : ''}`}
    >
      <div className="flex justify-between items-center gap-2">
        <span className="text-[11px] font-semibold font-mono px-2 py-0.5 rounded-md bg-masiNavy/5 text-masiNavy">
          {activity.code || 'MST'}
        </span>
        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ring-1 ${
          urgent ? 'bg-red-600 text-white ring-red-600' : PRIORITY_STYLES[priority] ?? PRIORITY_STYLES['Média']
        }`}>
          {priority}
        </span>
      </div>
      <h4 className="font-semibold text-slate-800 text-sm mt-2 leading-snug">{activity.name}</h4>
      <p className="flex items-center gap-1 text-xs text-slate-500 mt-1">
        <svg aria-hidden="true" viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5 text-slate-400 shrink-0">
          <path fillRule="evenodd" d="M4 16.5V4.75A1.75 1.75 0 0 1 5.75 3h5.5A1.75 1.75 0 0 1 13 4.75V8h1.25A1.75 1.75 0 0 1 16 9.75v6.75h.25a.75.75 0 0 1 0 1.5H3.75a.75.75 0 0 1 0-1.5H4Zm2.5-10a.75.75 0 0 0 0 1.5h1a.75.75 0 0 0 0-1.5h-1Zm0 3a.75.75 0 0 0 0 1.5h1a.75.75 0 0 0 0-1.5h-1Zm3-3a.75.75 0 0 0 0 1.5h1a.75.75 0 0 0 0-1.5h-1Zm0 3a.75.75 0 0 0 0 1.5h1a.75.75 0 0 0 0-1.5h-1Z" clipRule="evenodd" />
        </svg>
        <span className="truncate">{activity.client || 'Sem obra'}</span>
      </p>
      <div className="mt-2">
        {due ? (
          <span className={`inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-md ring-1 ${due.tone}`}>
            <svg aria-hidden="true" viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5 shrink-0">
              <path fillRule="evenodd" d="M5.75 2a.75.75 0 0 1 .75.75V4h7V2.75a.75.75 0 0 1 1.5 0V4h.25A2.75 2.75 0 0 1 18 6.75v8.5A2.75 2.75 0 0 1 15.25 18H4.75A2.75 2.75 0 0 1 2 15.25v-8.5A2.75 2.75 0 0 1 4.75 4H5V2.75A.75.75 0 0 1 5.75 2Zm-1 5.5c-.69 0-1.25.56-1.25 1.25v6.5c0 .69.56 1.25 1.25 1.25h10.5c.69 0 1.25-.56 1.25-1.25v-6.5c0-.69-.56-1.25-1.25-1.25H4.75Z" clipRule="evenodd" />
            </svg>
            Entrega: {due.text}
          </span>
        ) : (
          <span className="text-[11px] text-slate-400 italic">Sem data de entrega</span>
        )}
      </div>
      {/* Os botões não devem abrir a OS ao serem clicados. */}
      <div onClick={e => e.stopPropagation()} className={`flex justify-between items-center mt-3 pt-2.5 border-t ${urgent ? 'border-red-200' : 'border-slate-100'}`}>
        <div className="flex items-center gap-1">
          <button onClick={onEdit} className="text-xs font-medium text-masiTeal hover:bg-teal-50 px-2 py-1 rounded-md transition">Editar</button>
          <button onClick={onDelete} className="text-xs font-medium text-slate-400 hover:text-red-600 hover:bg-red-50 px-2 py-1 rounded-md transition">Excluir</button>
        </div>
        <div className="flex gap-1">
          {onPrev && (
            <button onClick={onPrev} aria-label="Etapa anterior" title="Etapa anterior"
              className="w-7 h-7 flex items-center justify-center rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-bold transition">←</button>
          )}
          {onNext && (
            <button onClick={onNext} aria-label="Próxima etapa" title="Próxima etapa"
              className="w-7 h-7 flex items-center justify-center rounded-lg bg-masiTeal hover:bg-teal-700 text-white text-xs font-bold transition">→</button>
          )}
        </div>
      </div>
    </div>
  );
}
