import { STAGES, STAGE_STYLES } from '../types';
import type { Activity } from '../types';

export default function Metrics({ activities }: { activities: Activity[] }) {
  const done = activities.filter(a => a.stage === 'Conclusão').length;
  const pct = activities.length ? Math.round((done / activities.length) * 100) : 0;

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-9 gap-3">
      {STAGES.map(stage => {
        const style = STAGE_STYLES[stage];
        const count = activities.filter(a => a.stage === stage).length;
        return (
          <div
            key={stage}
            className="relative overflow-hidden bg-white rounded-2xl p-4 shadow-soft ring-1 ring-slate-200/70"
          >
            <span className={`absolute inset-x-0 top-0 h-1 ${style.dot}`} />
            <div className="flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full ${style.dot}`} />
              <p className="text-[11px] text-slate-500 font-semibold uppercase tracking-wider">{style.label}</p>
            </div>
            <p className="text-3xl font-extrabold text-slate-800 mt-2 tabular-nums">{count}</p>
          </div>
        );
      })}
      <div className="col-span-2 sm:col-span-4 lg:col-span-1 rounded-2xl p-4 text-white shadow-lift bg-gradient-to-br from-masiNavy via-[#14395f] to-masiTeal flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <p className="text-[11px] text-teal-200 font-semibold uppercase tracking-wider">Progresso</p>
          <p className="text-[11px] text-teal-100/80 tabular-nums">{done}/{activities.length}</p>
        </div>
        <div>
          <p className="text-3xl font-extrabold mt-2 tabular-nums">{pct}%</p>
          <div className="w-full bg-white/15 h-1.5 rounded-full mt-2 overflow-hidden">
            <div className="bg-teal-300 h-full rounded-full transition-all duration-500" style={{ width: `${pct}%` }} />
          </div>
        </div>
      </div>
    </div>
  );
}
