interface Props {
  synced: boolean;
  onNew: () => void;
}

export default function Header({ synced, onNew }: Props) {
  const badge = synced
    ? 'bg-emerald-50 text-emerald-700 ring-emerald-200'
    : 'bg-red-50 text-red-700 ring-red-200';
  const dot = synced ? 'bg-emerald-500' : 'bg-red-500';

  return (
    <header className="sticky top-0 z-30 bg-white/85 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-[1720px] mx-auto px-4 py-2.5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <img src="/logo.png" alt="Masitech Installation" className="h-14 w-auto select-none" draggable={false} />
          <div className="hidden sm:block h-10 w-px bg-slate-200" />
          <div className="hidden sm:block">
            <h1 className="text-base font-bold text-masiNavy leading-tight">Painel de Produção</h1>
            <p className="text-xs text-slate-500">Acompanhamento das ordens de serviço</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold ring-1 ${badge}`}>
            <span className="relative flex w-2 h-2">
              <span className={`absolute inline-flex h-full w-full rounded-full opacity-60 animate-ping ${dot}`} />
              <span className={`relative inline-flex w-2 h-2 rounded-full ${dot}`} />
            </span>
            <span>{synced ? 'Sincronizado' : 'Sem conexão'}</span>
          </div>
          <button
            onClick={onNew}
            className="inline-flex items-center gap-1.5 bg-gradient-to-r from-masiTeal to-teal-600 hover:from-teal-700 hover:to-teal-700 text-white px-4 py-2 rounded-xl font-semibold text-sm shadow-soft transition"
          >
            <span className="text-lg leading-none">+</span> Nova Atividade
          </button>
        </div>
      </div>
      <div className="h-0.5 bg-gradient-to-r from-masiNavy via-masiTeal to-masiNavy opacity-80" />
    </header>
  );
}
