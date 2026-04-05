export default function ConfiguracoesPage() {
  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <h1 className="text-2xl font-bold text-jtc-navy">Configurações</h1>
        <p className="text-slate-500 text-sm mt-1">Configurações do sistema JTC Engenharia</p>
      </div>
      <div className="p-8">
        <div className="card-premium p-8 max-w-2xl">
          <h2 className="text-lg font-semibold text-slate-800 mb-6">Identidade da Empresa</h2>
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-jtc-navy to-jtc-blue flex items-center justify-center">
                <span className="text-white font-bold text-lg">JTC</span>
              </div>
              <div>
                <p className="font-bold text-jtc-navy text-lg">JTC Engenharia</p>
                <p className="text-slate-500 text-sm">Soluções Técnicas de Alta Performance</p>
                <p className="text-slate-400 text-xs mt-1">Sistema Gerador de Propostas v1.0</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 mt-4">
              <div className="p-4 rounded-xl border border-slate-100">
                <p className="text-xs text-slate-400 mb-1">Cor Principal</p>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded" style={{ background: '#0F2D6B' }} />
                  <span className="text-sm font-mono text-slate-700">#0F2D6B</span>
                </div>
              </div>
              <div className="p-4 rounded-xl border border-slate-100">
                <p className="text-xs text-slate-400 mb-1">Cor de Destaque</p>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded" style={{ background: '#F97316' }} />
                  <span className="text-sm font-mono text-slate-700">#F97316</span>
                </div>
              </div>
            </div>
          </div>
          <p className="text-sm text-slate-400 mt-6 p-4 bg-amber-50 rounded-xl border border-amber-100">
            ⚙️ Configurações avançadas como edição do cabeçalho padrão, responsáveis e dados da empresa serão disponibilizadas em versões futuras.
          </p>
        </div>
      </div>
    </div>
  )
}
