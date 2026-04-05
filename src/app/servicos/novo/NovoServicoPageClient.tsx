'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Save, Briefcase, FileText, Clock, DollarSign, Tag } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { useToast } from '@/hooks/use-toast'

const categorias = ['Projetos', 'Laudos Técnicos', 'Regularização', 'Manutenção', 'Consultoria', 'Geral']

export function NovoServicoPageClient() {
  const router = useRouter()
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    titulo: '',
    categoria: 'Geral',
    descricao: '',
    escopoDetalhado: '',
    entregaveis: '',
    metodologia: '',
    prazoPadrao: '30 dias',
    valorBase: '',
    termos: '',
    observacoes: '',
  })

  const set = (field: string, value: string) => setForm((prev) => ({ ...prev, [field]: value }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.titulo || !form.descricao) {
      toast({ title: 'Campos obrigatórios', description: 'Título e descrição são obrigatórios.', variant: 'destructive' })
      return
    }
    setLoading(true)
    try {
      const resp = await fetch('/api/servicos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, valorBase: form.valorBase ? parseFloat(form.valorBase) : null }),
      })
      if (!resp.ok) throw new Error()
      toast({ title: '✅ Serviço cadastrado!', variant: 'success' as any })
      router.push('/servicos')
    } catch {
      toast({ title: 'Erro ao salvar serviço', variant: 'destructive' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div className="flex items-center gap-4">
          <Link href="/servicos">
            <button className="w-9 h-9 rounded-lg border border-slate-200 flex items-center justify-center hover:bg-slate-50 transition-colors" id="btn-voltar-servicos">
              <ArrowLeft className="w-4 h-4 text-slate-600" />
            </button>
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-jtc-navy">Novo Serviço</h1>
            <p className="text-slate-500 text-sm mt-1">Adicione um novo serviço à biblioteca</p>
          </div>
        </div>
      </div>

      <div className="p-8">
        <form onSubmit={handleSubmit} className="max-w-3xl space-y-5">
          {/* Identificação */}
          <div className="form-section">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-8 h-8 rounded-lg bg-jtc-blue/10 flex items-center justify-center">
                <Briefcase className="w-4 h-4 text-jtc-blue" />
              </div>
              <h2 className="text-base font-semibold text-slate-800">Identificação</h2>
            </div>
            <div className="space-y-4">
              <div>
                <Label htmlFor="titulo" className="mb-1.5 block">Título do Serviço *</Label>
                <Input id="titulo" placeholder="Ex: Projeto Elétrico Completo" value={form.titulo} onChange={e => set('titulo', e.target.value)} required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="categoria" className="mb-1.5 block">Categoria</Label>
                  <select id="categoria" value={form.categoria} onChange={e => set('categoria', e.target.value)}
                    className="flex h-10 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-jtc-blue/20 focus:border-jtc-blue transition-all cursor-pointer">
                    {categorias.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <Label htmlFor="prazoPadrao" className="mb-1.5 block">Prazo Padrão</Label>
                  <Input id="prazoPadrao" placeholder="Ex: 30 dias úteis" value={form.prazoPadrao} onChange={e => set('prazoPadrao', e.target.value)} />
                </div>
              </div>
              <div>
                <Label htmlFor="valorBase" className="mb-1.5 block">Valor Base (R$)</Label>
                <Input id="valorBase" type="number" step="0.01" placeholder="Ex: 5000.00" value={form.valorBase} onChange={e => set('valorBase', e.target.value)} />
              </div>
              <div>
                <Label htmlFor="descricao" className="mb-1.5 block">Descrição Resumida *</Label>
                <Textarea id="descricao" placeholder="Breve descrição do serviço para listagem e proposta..." value={form.descricao} onChange={e => set('descricao', e.target.value)} rows={3} required />
              </div>
            </div>
          </div>

          {/* Conteúdo técnico */}
          <div className="form-section">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-8 h-8 rounded-lg bg-jtc-blue/10 flex items-center justify-center">
                <FileText className="w-4 h-4 text-jtc-blue" />
              </div>
              <h2 className="text-base font-semibold text-slate-800">Conteúdo Técnico</h2>
            </div>
            <div className="space-y-4">
              <div>
                <Label htmlFor="escopoDetalhado" className="mb-1.5 block">Escopo Detalhado</Label>
                <Textarea id="escopoDetalhado" placeholder="Descreva detalhadamente o que o serviço inclui..." value={form.escopoDetalhado} onChange={e => set('escopoDetalhado', e.target.value)} rows={8} />
              </div>
              <div>
                <Label htmlFor="entregaveis" className="mb-1.5 block">Entregáveis</Label>
                <Textarea id="entregaveis" placeholder="Liste os entregáveis (use • para bullets)..." value={form.entregaveis} onChange={e => set('entregaveis', e.target.value)} rows={5} />
              </div>
              <div>
                <Label htmlFor="metodologia" className="mb-1.5 block">Metodologia</Label>
                <Textarea id="metodologia" placeholder="Como o serviço é executado..." value={form.metodologia} onChange={e => set('metodologia', e.target.value)} rows={4} />
              </div>
              <div>
                <Label htmlFor="termos" className="mb-1.5 block">Termos e Condições Padrão</Label>
                <Textarea id="termos" placeholder="Termos comerciais padrão para este serviço..." value={form.termos} onChange={e => set('termos', e.target.value)} rows={4} />
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <Button type="submit" variant="orange" size="lg" disabled={loading} id="btn-salvar-servico">
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Salvando...
                </span>
              ) : (
                <><Save className="w-4 h-4" />Salvar Serviço</>
              )}
            </Button>
            <Link href="/servicos">
              <Button type="button" variant="outline" size="lg">Cancelar</Button>
            </Link>
          </div>
        </form>
      </div>
    </div>
  )
}
