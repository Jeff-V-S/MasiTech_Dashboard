import { useState } from 'react';
import type { Activity } from '../types';

interface Props {
  activity: Activity;
  onPrev?: () => void;
  onNext?: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

export default function ActivityCard({ activity, onPrev, onNext, onEdit, onDelete }: Props) {
  const [dragging, setDragging] = useState(false);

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
      className={`bg-white p-3.5 rounded-xl shadow-sm border border-slate-200 hover:shadow-md transition cursor-grab active:cursor-grabbing ${dragging ? 'opacity-40' : ''}`}
    >
      <div className="flex justify-between items-start">
        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-600">{activity.code || 'MST'}</span>
        <span className="text-[10px] font-bold text-amber-600">{activity.priority || 'Média'}</span>
      </div>
      <h4 className="font-bold text-slate-800 text-sm mt-1.5">{activity.name}</h4>
      <p className="text-xs text-slate-500">{activity.client || 'Sem cliente'}</p>
      {/* Os botões não devem abrir a OS ao serem clicados. */}
      <div onClick={e => e.stopPropagation()} className="flex justify-between items-center mt-3 pt-2 border-t border-slate-100">
        <div className="flex items-center gap-3">
          <button onClick={onEdit} className="text-xs text-masiTeal hover:text-teal-800 font-medium">Editar</button>
          <button onClick={onDelete} className="text-xs text-red-500 hover:text-red-700 font-medium">Excluir</button>
        </div>
        <div className="flex space-x-1">
          {onPrev && (
            <button onClick={onPrev} aria-label="Etapa anterior" className="p-1 rounded bg-slate-100 hover:bg-slate-200 text-xs font-bold">←</button>
          )}
          {onNext && (
            <button onClick={onNext} aria-label="Próxima etapa" className="p-1 rounded bg-masiTeal text-white text-xs font-bold">→</button>
          )}
        </div>
      </div>
    </div>
  );
}
