'use client'

import Link from 'next/link'
import {
  FileText,
  Users,
  Briefcase,
  TrendingUp,
  Plus,
  ArrowRight,
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Send,
  DollarSign,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { formatCurrency, formatDate, statusLabel, statusClass } from '@/lib/utils'

interface DashboardData {
  stats: {
    total: number
    rascunho: number
    enviada: number
    aprovada: number
    recusada: number
    vencida: number
    clients: number
  }
  recentProposals: Array<{
    id: string
    numero: string
    titulo: string
    status: string
    valor: number
    dataProposta: Date
    client: { razaoSocial: string; nomeFantasia: string | null }
    service: { titulo: string }
  }>
  totalApprovedValue: number
}

const statusIcons: Record<string, React.ReactNode> = {
  RASCUNHO: <Clock className="w-3 h-3" />,
  ENVIADA: <Send className="w-3 h-3" />,
  APROVADA: <CheckCircle2 className="w-3 h-3" />,
  RECUSADA: <XCircle className="w-3 h-3" />,
  VENCIDA: <AlertCircle className="w-3 h-3" />,
}

export function DashboardClient({ data }: { data: DashboardData }) {
  const { stats, recentProposals, totalApprovedValue } = data

  const statCards = [
    {
      label: 'Total de Propostas',
      value: stats.total,
      icon: FileText,
      color: 'text-jtc-blue',
      bg: 'bg-blue-50',
      border: 'border-blue-100',
    },
    {
      label: 'Clientes Cadastrados',
      value: stats.clients,
      icon: Users,
      color: 'text-purple-600',
      bg: 'bg-purple-50',
      border: 'border-purple-100',
    },
    {
      label: 'Propostas Aprovadas',
      value: stats.aprovada,
      icon: CheckCircle2,
      color: 'text-emerald-600',
      bg: 'bg-emerald-50',
      border: 'border-emerald-100',
    },
    {
      label: 'Total em Aprovações',
      value: formatCurrency(totalApprovedValue),
      icon: DollarSign,
      color: 'text-jtc-orange',
      bg: 'bg-orange-50',
      border: 'border-orange-100',
      isValue: true,
    },
  ]

  const statusCards = [
    { label: 'Rascunhos', value: stats.rascunho, class: 'badge-rascunho', dot: 'bg-slate-400' },
    { label: 'Enviadas', value: stats.enviada, class: 'badge-enviada', dot: 'bg-blue-500' },
    { label: 'Aprovadas', value: stats.aprovada, class: 'badge-aprovada', dot: 'bg-emerald-500' },
    { label: 'Recusadas', value: stats.recusada, class: 'badge-recusada', dot: 'bg-red-500' },
    { label: 'Vencidas', value: stats.vencida, class: 'badge-vencida', dot: 'bg-amber-500' },
  ]

  const quickActions = [
    {
      title: 'Nova Proposta',
      description: 'Criar proposta com wizard guiado',
      href: '/propostas/nova',
      icon: Plus,
      color: 'bg-jtc-orange',
      primary: true,
    },
    {
      title: 'Novo Cliente',
      description: 'Cadastrar cliente no sistema',
      href: '/clientes/novo',
      icon: Users,
      color: 'bg-jtc-blue',
    },
    {
      title: 'Novo Serviço',
      description: 'Adicionar serviço à biblioteca',
      href: '/servicos/novo',
      icon: Briefcase,
      color: 'bg-purple-600',
    },
    {
      title: 'Todas as Propostas',
      description: 'Ver histórico completo',
      href: '/propostas',
      icon: TrendingUp,
      color: 'bg-emerald-600',
    },
  ]

  return (
    <div className="animate-fade-in">
      {/* Page Header */}
      <div className="page-header">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-jtc-navy">Dashboard</h1>
            <p className="text-slate-500 text-sm mt-1">
              Visão geral das propostas e atividades da JTC Engenharia
            </p>
          </div>
          <Link href="/propostas/nova">
            <Button variant="orange" size="lg" id="btn-nova-proposta-dashboard">
              <Plus className="w-4 h-4" />
              Nova Proposta
            </Button>
          </Link>
        </div>
      </div>

      <div className="p-8 space-y-8">
        {/* Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {statCards.map((card, i) => (
            <div key={i} className={`stat-card border ${card.border} group hover:-translate-y-0.5 hover:shadow-card-hover transition-all duration-300`}>
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-slate-500 text-sm font-medium">{card.label}</p>
                  <p className={`mt-2 font-bold text-jtc-navy ${card.isValue ? 'text-xl' : 'text-3xl'}`}>
                    {card.value}
                  </p>
                </div>
                <div className={`w-11 h-11 rounded-xl ${card.bg} flex items-center justify-center border ${card.border}`}>
                  <card.icon className={`w-5 h-5 ${card.color}`} />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* Status breakdown */}
          <div className="card-premium p-6">
            <h2 className="text-base font-semibold text-slate-800 mb-4">Por Status</h2>
            <div className="space-y-3">
              {statusCards.map((s, i) => (
                <div key={i} className="flex items-center justify-between py-2 border-b border-slate-50 last:border-0">
                  <div className="flex items-center gap-2.5">
                    <span className={`w-2 h-2 rounded-full ${s.dot}`} />
                    <span className="text-sm text-slate-600">{s.label}</span>
                  </div>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${s.class}`}>
                    {s.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="card-premium p-6 col-span-2">
            <h2 className="text-base font-semibold text-slate-800 mb-4">Ações Rápidas</h2>
            <div className="grid grid-cols-2 gap-3">
              {quickActions.map((action, i) => (
                <Link key={i} href={action.href} id={`quick-action-${action.title.toLowerCase().replace(/\s+/g, '-')}`}>
                  <div className={`p-4 rounded-xl border transition-all duration-200 cursor-pointer group
                    ${action.primary
                      ? 'border-orange-200 bg-orange-50 hover:bg-orange-100'
                      : 'border-slate-100 bg-slate-50 hover:bg-slate-100'
                    }`}>
                    <div className="flex items-center gap-3 mb-2">
                      <div className={`w-8 h-8 rounded-lg ${action.color} flex items-center justify-center`}>
                        <action.icon className="w-4 h-4 text-white" />
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-slate-500 group-hover:translate-x-1 transition-all ml-auto" />
                    </div>
                    <p className="font-semibold text-sm text-slate-800">{action.title}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{action.description}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Proposals */}
        <div className="card-premium">
          <div className="p-6 border-b border-slate-50 flex items-center justify-between">
            <h2 className="text-base font-semibold text-slate-800">Propostas Recentes</h2>
            <Link href="/propostas">
              <Button variant="ghost" size="sm">
                Ver todas <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </Button>
            </Link>
          </div>
          {recentProposals.length === 0 ? (
            <div className="p-12 text-center">
              <FileText className="w-12 h-12 text-slate-200 mx-auto mb-3" />
              <p className="text-slate-400 font-medium">Nenhuma proposta gerada ainda</p>
              <p className="text-slate-300 text-sm mt-1">Clique em "Nova Proposta" para começar</p>
            </div>
          ) : (
            <div className="divide-y divide-slate-50">
              {recentProposals.map((proposal) => (
                <Link key={proposal.id} href={`/propostas/${proposal.id}`}>
                  <div className="p-5 hover:bg-slate-50/80 transition-colors cursor-pointer flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-jtc-blue/10 flex items-center justify-center flex-shrink-0">
                      <FileText className="w-4.5 h-4.5 text-jtc-blue" style={{ width: 18, height: 18 }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-medium text-jtc-blue bg-blue-50 px-2 py-0.5 rounded">
                          {proposal.numero}
                        </span>
                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium border ${statusClass(proposal.status)}`}>
                          {statusIcons[proposal.status]}
                          {statusLabel(proposal.status)}
                        </span>
                      </div>
                      <p className="text-sm font-medium text-slate-800 mt-1 truncate">{proposal.titulo}</p>
                      <p className="text-xs text-slate-400 mt-0.5">
                        {proposal.client.nomeFantasia || proposal.client.razaoSocial} · {proposal.service.titulo}
                      </p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="font-semibold text-slate-800 text-sm">{formatCurrency(proposal.valor)}</p>
                      <p className="text-xs text-slate-400 mt-0.5">{formatDate(proposal.dataProposta)}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
