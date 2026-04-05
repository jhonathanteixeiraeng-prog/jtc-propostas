'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  Users,
  Plus,
  Search,
  Phone,
  Mail,
  Building2,
  MapPin,
  FileText,
  MoreVertical,
  Edit2,
} from 'lucide-react'
import { Button } from '@/components/ui/button'

interface Client {
  id: string
  razaoSocial: string
  nomeFantasia: string | null
  cnpj: string | null
  responsavel: string
  telefone: string | null
  email: string | null
  cidade: string | null
  estado: string | null
  segmento: string | null
  _count: { proposals: number }
}

export function ClientesClient({ clients }: { clients: Client[] }) {
  const [search, setSearch] = useState('')

  const filtered = clients.filter(
    (c) =>
      c.razaoSocial.toLowerCase().includes(search.toLowerCase()) ||
      (c.nomeFantasia?.toLowerCase().includes(search.toLowerCase()) ?? false) ||
      (c.segmento?.toLowerCase().includes(search.toLowerCase()) ?? false)
  )

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="page-header">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-jtc-navy">Clientes</h1>
            <p className="text-slate-500 text-sm mt-1">
              {clients.length} cliente{clients.length !== 1 ? 's' : ''} cadastrado{clients.length !== 1 ? 's' : ''}
            </p>
          </div>
          <Link href="/clientes/novo">
            <Button variant="orange" id="btn-novo-cliente">
              <Plus className="w-4 h-4" />
              Novo Cliente
            </Button>
          </Link>
        </div>
      </div>

      <div className="p-8 space-y-6">
        {/* Search */}
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Buscar por nome, fantasia ou segmento..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 h-10 rounded-lg border border-slate-200 bg-white text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-jtc-blue/20 focus:border-jtc-blue transition-all"
            id="search-clientes"
          />
        </div>

        {/* Clients Grid */}
        {filtered.length === 0 ? (
          <div className="card-premium p-12 text-center">
            <Users className="w-12 h-12 text-slate-200 mx-auto mb-3" />
            <p className="text-slate-400 font-medium">Nenhum cliente encontrado</p>
            {search ? (
              <p className="text-slate-300 text-sm mt-1">Tente outro termo de busca</p>
            ) : (
              <Link href="/clientes/novo" className="mt-4 inline-block">
                <Button variant="orange" size="sm">
                  <Plus className="w-4 h-4" /> Cadastrar Cliente
                </Button>
              </Link>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-5">
            {filtered.map((client) => (
              <div key={client.id} className="card-premium group">
                <div className="p-5">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-jtc-blue to-jtc-navy flex items-center justify-center text-white font-bold text-base flex-shrink-0">
                        {(client.nomeFantasia || client.razaoSocial).charAt(0).toUpperCase()}
                      </div>
                      <div className="min-w-0">
                        <p className="font-semibold text-slate-800 text-sm leading-tight truncate">
                          {client.nomeFantasia || client.razaoSocial}
                        </p>
                        {client.nomeFantasia && (
                          <p className="text-xs text-slate-400 truncate mt-0.5">{client.razaoSocial}</p>
                        )}
                      </div>
                    </div>
                    <Link href={`/clientes/${client.id}`}>
                      <button className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg hover:bg-slate-100 transition-all" id={`edit-client-${client.id}`}>
                        <Edit2 className="w-3.5 h-3.5 text-slate-500" />
                      </button>
                    </Link>
                  </div>

                  {/* Info */}
                  <div className="space-y-2">
                    {client.responsavel && (
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <Users className="w-3.5 h-3.5 text-slate-300" />
                        <span>{client.responsavel}</span>
                      </div>
                    )}
                    {client.telefone && (
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <Phone className="w-3.5 h-3.5 text-slate-300" />
                        <span>{client.telefone}</span>
                      </div>
                    )}
                    {client.email && (
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <Mail className="w-3.5 h-3.5 text-slate-300" />
                        <span className="truncate">{client.email}</span>
                      </div>
                    )}
                    {(client.cidade || client.estado) && (
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <MapPin className="w-3.5 h-3.5 text-slate-300" />
                        <span>{[client.cidade, client.estado].filter(Boolean).join(' – ')}</span>
                      </div>
                    )}
                  </div>

                  {/* Footer */}
                  <div className="mt-4 pt-4 border-t border-slate-50 flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      {client.segmento && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-slate-100 rounded-full text-[10px] font-medium text-slate-500">
                          <Building2 className="w-2.5 h-2.5" />
                          {client.segmento}
                        </span>
                      )}
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                      <FileText className="w-3 h-3 text-jtc-blue" />
                      <span className="font-medium text-jtc-blue">{client._count.proposals}</span>
                      <span>proposta{client._count.proposals !== 1 ? 's' : ''}</span>
                    </span>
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
