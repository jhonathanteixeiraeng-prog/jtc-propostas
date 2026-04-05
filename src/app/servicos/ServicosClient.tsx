'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Plus, Search, Briefcase, Clock, DollarSign, FileText, Edit2, Tag } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { formatCurrency } from '@/lib/utils'

interface Service {
  id: string
  titulo: string
  descricao: string
  categoria: string
  prazoPadrao: string
  valorBase: number | null
  _count: { proposals: number }
}

const categoryColors: Record<string, string> = {
  Projetos: 'bg-blue-50 text-blue-700 border-blue-200',
  'Laudos Técnicos': 'bg-purple-50 text-purple-700 border-purple-200',
  Regularização: 'bg-orange-50 text-orange-700 border-orange-200',
  Manutenção: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Consultoria: 'bg-amber-50 text-amber-700 border-amber-200',
  Geral: 'bg-slate-50 text-slate-600 border-slate-200',
}

export function ServicosClient({ services }: { services: Service[] }) {
  const [search, setSearch] = useState('')
  const [filterCat, setFilterCat] = useState('')

  const categories = Array.from(new Set(services.map((s) => s.categoria)))

  const filtered = services.filter((s) => {
    const matchSearch =
      s.titulo.toLowerCase().includes(search.toLowerCase()) ||
      s.descricao.toLowerCase().includes(search.toLowerCase()) ||
      s.categoria.toLowerCase().includes(search.toLowerCase())
    const matchCat = !filterCat || s.categoria === filterCat
    return matchSearch && matchCat
  })

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="page-header">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-jtc-navy">Serviços</h1>
            <p className="text-slate-500 text-sm mt-1">
              Biblioteca de {services.length} serviço{services.length !== 1 ? 's' : ''} cadastrado{services.length !== 1 ? 's' : ''}
            </p>
          </div>
          <Link href="/servicos/novo">
            <Button variant="orange" id="btn-novo-servico">
              <Plus className="w-4 h-4" />
              Novo Serviço
            </Button>
          </Link>
        </div>
      </div>

      <div className="p-8 space-y-6">
        {/* Filters */}
        <div className="flex items-center gap-3 flex-wrap">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Buscar serviço..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 pr-4 h-10 rounded-lg border border-slate-200 bg-white text-sm text-slate-800 w-64 focus:outline-none focus:ring-2 focus:ring-jtc-blue/20 focus:border-jtc-blue transition-all"
              id="search-servicos"
            />
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setFilterCat('')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${!filterCat ? 'bg-jtc-blue text-white' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'}`}
            >
              Todos
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilterCat(cat === filterCat ? '' : cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${filterCat === cat ? 'bg-jtc-blue text-white' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Services Grid */}
        {filtered.length === 0 ? (
          <div className="card-premium p-12 text-center">
            <Briefcase className="w-12 h-12 text-slate-200 mx-auto mb-3" />
            <p className="text-slate-400 font-medium">Nenhum serviço encontrado</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-5">
            {filtered.map((service) => (
              <div key={service.id} className="card-premium group overflow-hidden">
                <div className="p-5">
                  {/* Category badge */}
                  <div className="flex items-center justify-between mb-3">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium border ${categoryColors[service.categoria] || categoryColors.Geral}`}>
                      <Tag className="w-3 h-3" />
                      {service.categoria}
                    </span>
                    <Link href={`/servicos/${service.id}`}>
                      <button className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg hover:bg-slate-100 transition-all" id={`edit-service-${service.id}`}>
                        <Edit2 className="w-3.5 h-3.5 text-slate-500" />
                      </button>
                    </Link>
                  </div>

                  {/* Title */}
                  <h3 className="font-semibold text-slate-800 text-base mb-2">{service.titulo}</h3>
                  <p className="text-sm text-slate-500 line-clamp-2 leading-relaxed">{service.descricao}</p>

                  {/* Metadata */}
                  <div className="mt-4 pt-4 border-t border-slate-50 grid grid-cols-2 gap-3">
                    <div className="flex items-center gap-1.5 text-xs text-slate-500">
                      <Clock className="w-3.5 h-3.5 text-slate-300" />
                      <span>{service.prazoPadrao}</span>
                    </div>
                    {service.valorBase && (
                      <div className="flex items-center gap-1.5 text-xs text-emerald-600 font-medium">
                        <DollarSign className="w-3.5 h-3.5" />
                        <span>{formatCurrency(service.valorBase)}</span>
                      </div>
                    )}
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <span className="flex items-center gap-1 text-xs text-slate-400">
                      <FileText className="w-3 h-3 text-jtc-blue" />
                      <span className="font-medium text-jtc-blue">{service._count.proposals}</span>
                      <span>uso{service._count.proposals !== 1 ? 's' : ''}</span>
                    </span>
                    <Link href={`/propostas/nova?serviceId=${service.id}`}>
                      <Button size="sm" variant="outline" id={`usar-servico-${service.id}`}>
                        <Plus className="w-3 h-3" />
                        Usar em Proposta
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
