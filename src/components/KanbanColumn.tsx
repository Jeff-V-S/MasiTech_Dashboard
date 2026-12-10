import { useState } from 'react';
import { STAGES } from '../types';
import type { Activity, Stage, StageStyle } from '../types';
import ActivityCard from './ActivityCard';

interface Props {
  stage: Stage;
  style: StageStyle;
  activities: Activity[];
  onMove: (id: string, stage: Stage) => void;
  onEdit: (activity: Activity) => void;
  onDelete: (id: string) => void;
}

export default function KanbanColumn({ stage, style, activities, onMove, onEdit, onDelete }: Props) {
  const [over, setOver] = useState(false);
  const idx = STAGES.indexOf(stage);
  // Prioridade Alta sempre no topo da coluna; as demais mantêm a ordem de criação.
  const sorted = [...activities].sort((a, b) => Number(b.priority === 'Alta') - Number(a.priority === 'Alta'));

  return (
    <div
      onDragOver={e => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
        setOver(true);
      }}
      onDragLeave={e => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOver(false);
      }}
      onDrop={e => {
        e.preventDefault();
        setOver(false);
        const id = e.dataTransfer.getData('text/plain');
        if (id) onMove(id, stage);
      }}
      className={`kanban-col flex-1 rounded-2xl p-3 border-2 transition-colors ${
        over ? 'bg-teal-50/80 border-masiTeal border-dashed' : 'bg-slate-100/70 border-transparent'
      }`}
    >
      <div className="flex items-center justify-between mb-3 px-1">
        <div className="flex items-center gap-2 min-w-0">
          <span className={`flex items-center justify-center w-6 h-6 rounded-lg text-[11px] font-bold ring-1 ${style.soft}`}>
            {idx + 1}
          </span>
          <span className="font-semibold text-sm text-slate-700 truncate">{style.title}</span>
        </div>
        <span className="text-xs font-semibold text-slate-500 bg-white ring-1 ring-slate-200 rounded-full px-2 py-0.5 tabular-nums">
          {activities.length}
        </span>
      </div>
      <div className="space-y-2.5 min-h-[300px]">
        {activities.length === 0 && (
          <div className="h-24 rounded-xl border-2 border-dashed border-slate-200 flex items-center justify-center text-xs text-slate-400">
            Arraste uma OS para cá
          </div>
        )}
        {sorted.map(act => (
          <ActivityCard
            key={act.id}
            activity={act}
            onPrev={idx > 0 ? () => onMove(act.id, STAGES[idx - 1]) : undefined}
            onNext={idx < STAGES.length - 1 ? () => onMove(act.id, STAGES[idx + 1]) : undefined}
            onEdit={() => onEdit(act)}
            onDelete={() => onDelete(act.id)}
          />
        ))}
      </div>
    </div>
  );
}
