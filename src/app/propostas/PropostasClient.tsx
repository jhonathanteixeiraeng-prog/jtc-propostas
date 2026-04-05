'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  Plus, Search, FileText, Clock, CheckCircle2, XCircle, AlertCircle, Send,
  Filter, Eye, Copy, Edit2, Trash2, ArrowUpDown, ChevronDown,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { formatCurrency, formatDate, statusLabel, statusClass } from '@/lib/utils'
import { useToast } from '@/hooks/use-toast'

interface Proposal {
  id: string
  numero: string
  titulo: string
  status: string
  valor: number
  dataProposta: Date
  prazo: string
  responsavelComercial: string
  client: { razaoSocial: string; nomeFantasia: string | null }
  service: { titulo: string; categoria: string }
}

const statusOptions = [
  { value: '', label: 'Todos os Status' },
  { value: 'RASCUNHO', label: 'Rascunho' },
  { value: 'ENVIADA', label: 'Enviada' },
  { value: 'APROVADA', label: 'Aprovada' },
  { value: 'RECUSADA', label: 'Recusada' },
  { value: 'VENCIDA', label: 'Vencida' },
]

const statusIcons: Record<string, React.ReactNode> = {
  RASCUNHO: <Clock className="w-3.5 h-3.5" />,
  ENVIADA: <Send className="w-3.5 h-3.5" />,
  APROVADA: <CheckCircle2 className="w-3.5 h-3.5" />,
  RECUSADA: <XCircle className="w-3.5 h-3.5" />,
  VENCIDA: <AlertCircle className="w-3.5 h-3.5" />,
}

export function PropostasClient({ proposals: initialProposals }: { proposals: Proposal[] }) {
  const router = useRouter()
  const { toast } = useToast()
  const [proposals, setProposals] = useState(initialProposals)
  const [search, setSearch] = useState('')
  const [filterStatus, setFilterStatus] = useState('')
  const [sortBy, setSortBy] = useState<'date' | 'value'>('date')

  const filtered = proposals
    .filter((p) => {
      const matchSearch =
        p.numero.toLowerCase().includes(search.toLowerCase()) ||
        p.titulo.toLowerCase().includes(search.toLowerCase()) ||
        p.client.razaoSocial.toLowerCase().includes(search.toLowerCase()) ||
        (p.client.nomeFantasia?.toLowerCase().includes(search.toLowerCase()) ?? false)
      const matchStatus = !filterStatus || p.status === filterStatus
      return matchSearch && matchStatus
    })
    .sort((a, b) => {
      if (sortBy === 'value') return b.valor - a.valor
      return new Date(b.dataProposta).getTime() - new Date(a.dataProposta).getTime()
    })

  const handleDuplicate = async (proposal: Proposal) => {
    try {
      const response = await fetch(`/api/propostas/${proposal.id}/duplicate`, { method: 'POST' })
      if (!response.ok) throw new Error()
      const newProposal = await response.json()
      toast({ title: '✅ Proposta duplicada!', description: `Nova proposta ${newProposal.numero} criada.`, variant: 'success' as any })
      router.refresh()
    } catch {
      toast({ title: 'Erro', description: 'Não foi possível duplicar a proposta.', variant: 'destructive' })
    }
  }

  const handleChangeStatus = async (id: string, status: string) => {
    try {
      await fetch(`/api/propostas/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      })
      setProposals((prev) => prev.map((p) => p.id === id ? { ...p, status } : p))
      toast({ title: '✅ Status atualizado!' })
    } catch {
      toast({ title: 'Erro ao atualizar status', variant: 'destructive' })
    }
  }

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="page-header">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-jtc-navy">Propostas</h1>
            <p className="text-slate-500 text-sm mt-1">
              {proposals.length} proposta{proposals.length !== 1 ? 's' : ''} no total
            </p>
          </div>
          <Link href="/propostas/nova">
            <Button variant="orange" id="btn-nova-proposta">
              <Plus className="w-4 h-4" />
              Nova Proposta
            </Button>
          </Link>
        </div>
      </div>

      <div className="p-8 space-y-5">
        {/* Filters */}
        <div className="flex items-center gap-3 flex-wrap">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Buscar proposta ou cliente..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 pr-4 h-10 rounded-lg border border-slate-200 bg-white text-sm text-slate-800 w-72 focus:outline-none focus:ring-2 focus:ring-jtc-blue/20 focus:border-jtc-blue transition-all"
              id="search-propostas"
            />
          </div>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="h-10 px-3 rounded-lg border border-slate-200 bg-white text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-jtc-blue/20 focus:border-jtc-blue transition-all cursor-pointer"
            id="filter-status"
          >
            {statusOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
          <button
            onClick={() => setSortBy(sortBy === 'date' ? 'value' : 'date')}
            className="flex items-center gap-2 h-10 px-3 rounded-lg border border-slate-200 bg-white text-sm text-slate-600 hover:bg-slate-50 transition-all"
            id="btn-sort"
          >
            <ArrowUpDown className="w-3.5 h-3.5" />
            Ordenar por {sortBy === 'date' ? 'Valor' : 'Data'}
          </button>
        </div>

        {/* Table */}
        {filtered.length === 0 ? (
          <div className="card-premium p-12 text-center">
            <FileText className="w-12 h-12 text-slate-200 mx-auto mb-3" />
            <p className="text-slate-400 font-medium">Nenhuma proposta encontrada</p>
            {!search && !filterStatus && (
              <Link href="/propostas/nova" className="mt-4 inline-block">
                <Button variant="orange" size="sm">
                  <Plus className="w-4 h-4" /> Criar Primeira Proposta
                </Button>
              </Link>
            )}
          </div>
        ) : (
          <div className="card-premium overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-100">
                    <th className="text-left px-5 py-3.5 text-xs font-semibold text-slate-500 uppercase tracking-wide">Proposta</th>
                    <th className="text-left px-5 py-3.5 text-xs font-semibold text-slate-500 uppercase tracking-wide">Cliente</th>
                    <th className="text-left px-5 py-3.5 text-xs font-semibold text-slate-500 uppercase tracking-wide">Serviço</th>
                    <th className="text-left px-5 py-3.5 text-xs font-semibold text-slate-500 uppercase tracking-wide">Status</th>
                    <th className="text-right px-5 py-3.5 text-xs font-semibold text-slate-500 uppercase tracking-wide">Valor</th>
                    <th className="text-left px-5 py-3.5 text-xs font-semibold text-slate-500 uppercase tracking-wide">Data</th>
                    <th className="px-5 py-3.5"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {filtered.map((proposal) => (
                    <tr key={proposal.id} className="hover:bg-slate-50/80 transition-colors group">
                      <td className="px-5 py-4">
                        <Link href={`/propostas/${proposal.id}`}>
                          <div>
                            <span className="font-mono text-xs font-semibold text-jtc-blue bg-blue-50 px-2 py-0.5 rounded">
                              {proposal.numero}
                            </span>
                            <p className="text-sm font-medium text-slate-800 mt-1 line-clamp-1">{proposal.titulo}</p>
                          </div>
                        </Link>
                      </td>
                      <td className="px-5 py-4">
                        <p className="text-sm text-slate-700">{proposal.client.nomeFantasia || proposal.client.razaoSocial}</p>
                      </td>
                      <td className="px-5 py-4">
                        <p className="text-sm text-slate-500">{proposal.service.titulo}</p>
                        <span className="text-xs text-slate-400">{proposal.service.categoria}</span>
                      </td>
                      <td className="px-5 py-4">
                        <div className="relative group/status">
                          <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border cursor-pointer ${statusClass(proposal.status)}`}>
                            {statusIcons[proposal.status]}
                            {statusLabel(proposal.status)}
                            <ChevronDown className="w-3 h-3 ml-0.5" />
                          </span>
                          <div className="absolute left-0 top-full mt-1 z-20 hidden group-hover/status:block">
                            <div className="bg-white rounded-lg border border-slate-200 shadow-modal py-1 min-w-36">
                              {statusOptions.filter(o => o.value).map((opt) => (
                                <button
                                  key={opt.value}
                                  onClick={() => handleChangeStatus(proposal.id, opt.value)}
                                  className="w-full text-left px-3 py-1.5 text-xs text-slate-600 hover:bg-slate-50 transition-colors"
                                >
                                  {opt.label}
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-4 text-right">
                        <span className="font-semibold text-slate-800 text-sm">{formatCurrency(proposal.valor)}</span>
                      </td>
                      <td className="px-5 py-4">
                        <span className="text-sm text-slate-500">{formatDate(proposal.dataProposta)}</span>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Link href={`/propostas/${proposal.id}`}>
                            <button className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 transition-colors" title="Visualizar" id={`view-${proposal.id}`}>
                              <Eye className="w-3.5 h-3.5" />
                            </button>
                          </Link>
                          <button
                            onClick={() => handleDuplicate(proposal)}
                            className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 transition-colors"
                            title="Duplicar"
                            id={`duplicate-${proposal.id}`}
                          >
                            <Copy className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
