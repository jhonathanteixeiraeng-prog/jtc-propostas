'use client'

import Link from 'next/link'
import { History, FileText, TrendingUp, TrendingDown, Minus } from 'lucide-react'
import { formatCurrency, formatDate, statusLabel, statusClass } from '@/lib/utils'

interface Proposal {
  id: string; numero: string; titulo: string; status: string; valor: number;
  dataProposta: Date; createdAt: Date;
  client: { razaoSocial: string; nomeFantasia: string | null }
  service: { titulo: string }
}

export function HistoricoClient({ proposals }: { proposals: Proposal[] }) {
  // Group by month
  const grouped = proposals.reduce((acc, p) => {
    const date = new Date(p.createdAt)
    const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
    const label = date.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })
    if (!acc[key]) acc[key] = { label, items: [] }
    acc[key].items.push(p)
    return acc
  }, {} as Record<string, { label: string; items: Proposal[] }>)

  const totalValor = proposals.reduce((acc, p) => acc + p.valor, 0)
  const aprovadas = proposals.filter(p => p.status === 'APROVADA')
  const taxaAprovacao = proposals.length > 0 ? Math.round((aprovadas.length / proposals.length) * 100) : 0

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="text-2xl font-bold text-jtc-navy">Histórico</h1>
          <p className="text-slate-500 text-sm mt-1">Linha do tempo de todas as propostas</p>
        </div>
      </div>

      <div className="p-8 space-y-6">
        {/* Summary stats */}
        <div className="grid grid-cols-3 gap-4">
          <div className="stat-card">
            <p className="text-slate-500 text-sm">Total em Propostas</p>
            <p className="text-2xl font-bold text-jtc-navy mt-1">{formatCurrency(totalValor)}</p>
          </div>
          <div className="stat-card">
            <p className="text-slate-500 text-sm">Taxa de Aprovação</p>
            <div className="flex items-center gap-2 mt-1">
              <p className="text-2xl font-bold text-jtc-navy">{taxaAprovacao}%</p>
              {taxaAprovacao >= 50 ? <TrendingUp className="w-4 h-4 text-emerald-500" /> : <TrendingDown className="w-4 h-4 text-red-500" />}
            </div>
          </div>
          <div className="stat-card">
            <p className="text-slate-500 text-sm">Ticket Médio</p>
            <p className="text-2xl font-bold text-jtc-navy mt-1">
              {proposals.length > 0 ? formatCurrency(totalValor / proposals.length) : 'R$ —'}
            </p>
          </div>
        </div>

        {/* Timeline */}
        {Object.keys(grouped).sort().reverse().map((key) => {
          const { label, items } = grouped[key]
          const monthTotal = items.reduce((acc, p) => acc + p.valor, 0)
          return (
            <div key={key} className="card-premium overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-50 flex items-center justify-between bg-slate-50/50">
                <div className="flex items-center gap-2">
                  <History className="w-4 h-4 text-slate-400" />
                  <h2 className="font-semibold text-slate-700 capitalize">{label}</h2>
                  <span className="text-xs text-slate-400 bg-white px-2 py-0.5 rounded-full border border-slate-200">
                    {items.length} proposta{items.length !== 1 ? 's' : ''}
                  </span>
                </div>
                <span className="text-sm font-semibold text-slate-600">{formatCurrency(monthTotal)}</span>
              </div>
              <div className="divide-y divide-slate-50">
                {items.map((p) => (
                  <Link key={p.id} href={`/propostas/${p.id}`}>
                    <div className="px-6 py-4 hover:bg-slate-50/80 transition-colors flex items-center gap-4">
                      <div className="w-2 h-2 rounded-full bg-slate-200 flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs text-jtc-blue font-medium">{p.numero}</span>
                          <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${statusClass(p.status)}`}>
                            {statusLabel(p.status)}
                          </span>
                        </div>
                        <p className="text-sm text-slate-700 mt-0.5 truncate">{p.client.nomeFantasia || p.client.razaoSocial}</p>
                        <p className="text-xs text-slate-400">{p.service.titulo}</p>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <p className="font-semibold text-slate-700">{formatCurrency(p.valor)}</p>
                        <p className="text-xs text-slate-400 mt-0.5">{formatDate(p.dataProposta)}</p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )
        })}

        {proposals.length === 0 && (
          <div className="card-premium p-12 text-center">
            <History className="w-12 h-12 text-slate-200 mx-auto mb-3" />
            <p className="text-slate-400 font-medium">Nenhuma proposta no histórico</p>
          </div>
        )}
      </div>
    </div>
  )
}
