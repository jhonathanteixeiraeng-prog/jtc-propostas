'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  User,
  Briefcase,
  DollarSign,
  Edit3,
  Send,
  FileText,
  ChevronRight,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { useToast } from '@/hooks/use-toast'
import { formatCurrency, generateProposalNumber } from '@/lib/utils'

interface Client {
  id: string; razaoSocial: string; nomeFantasia: string | null; responsavel: string; cidade: string | null; estado: string | null
}
interface Service {
  id: string; titulo: string; categoria: string; descricao: string; escopoDetalhado: string; entregaveis: string; prazoPadrao: string; valorBase: number | null; metodologia: string | null; termos: string | null
}

interface ProposalData {
  numero: string
  titulo: string
  clientId: string
  serviceId: string
  responsavelComercial: string
  escopo: string
  entregaveis: string
  metodologia: string
  valor: string
  prazo: string
  formaPagamento: string
  validade: string
  termos: string
  observacoesInternas: string
  apresentacaoEmpresa: string
}

const steps = [
  { id: 1, label: 'Cliente', icon: User, description: 'Selecione o cliente' },
  { id: 2, label: 'Serviço', icon: Briefcase, description: 'Escolha o serviço' },
  { id: 3, label: 'Valores', icon: DollarSign, description: 'Defina o investimento' },
  { id: 4, label: 'Revisão', icon: Edit3, description: 'Revise e edite' },
  { id: 5, label: 'Finalizar', icon: Send, description: 'Salvar e gerar' },
]

const APRESENTACAO_JTC = `A **JTC Engenharia** é uma empresa especializada em engenharia elétrica e soluções técnicas corporativas, com sólida atuação em projetos de grande porte para o setor industrial, comercial e de serviços.

Com uma equipe formada por engenheiros e técnicos com vasta experiência de mercado, a JTC Engenharia oferece soluções completas que unem rigor técnico, conformidade normativa e excelência na entrega.

**Nossos diferenciais:**
• Engenheiros registrados no CREA com habilitação plena
• Metodologia de trabalho estruturada e documentada
• Prazo de entrega cumprido em 98% dos projetos
• Suporte técnico pós-entrega incluído
• Mais de 500 projetos entregues nos últimos 10 anos`

export function ProposalWizardClient({ clients, services }: { clients: Client[]; services: Service[] }) {
  const router = useRouter()
  const { toast } = useToast()
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [selectedClient, setSelectedClient] = useState<Client | null>(null)
  const [selectedService, setSelectedService] = useState<Service | null>(null)

  const [data, setData] = useState<ProposalData>({
    numero: generateProposalNumber(),
    titulo: '',
    clientId: '',
    serviceId: '',
    responsavelComercial: 'Eng. João T. Corrêa',
    escopo: '',
    entregaveis: '',
    metodologia: '',
    valor: '',
    prazo: '',
    formaPagamento: '50% na assinatura do contrato e 50% na entrega',
    validade: '30 dias',
    termos: '',
    observacoesInternas: '',
    apresentacaoEmpresa: APRESENTACAO_JTC,
  })

  const set = (field: keyof ProposalData, value: string) => {
    setData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSelectClient = (client: Client) => {
    setSelectedClient(client)
    set('clientId', client.id)
    if (!data.titulo) {
      set('titulo', `Proposta Técnica – ${client.nomeFantasia || client.razaoSocial}`)
    }
  }

  const handleSelectService = (service: Service) => {
    setSelectedService(service)
    set('serviceId', service.id)
    set('escopo', service.escopoDetalhado)
    set('entregaveis', service.entregaveis)
    set('metodologia', service.metodologia || '')
    set('termos', service.termos || '')
    set('prazo', service.prazoPadrao)
    if (service.valorBase) set('valor', service.valorBase.toString())
    
    // Update title with service name
    const clientName = selectedClient ? (selectedClient.nomeFantasia || selectedClient.razaoSocial) : ''
    set('titulo', `Proposta Técnico-Comercial – ${service.titulo}${clientName ? ` – ${clientName}` : ''}`)
  }

  const canProceed = () => {
    if (step === 1) return !!data.clientId
    if (step === 2) return !!data.serviceId
    if (step === 3) return !!data.valor && !!data.prazo
    return true
  }

  const handleFinish = async (status: 'RASCUNHO' | 'ENVIADA') => {
    if (!data.clientId || !data.serviceId || !data.valor) {
      toast({ title: 'Campos incompletos', description: 'Preencha todos os campos obrigatórios.', variant: 'destructive' })
      return
    }
    setLoading(true)
    try {
      const response = await fetch('/api/propostas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, status, valor: parseFloat(data.valor) }),
      })
      if (!response.ok) throw new Error('Erro ao salvar')
      const saved = await response.json()
      toast({ title: '✅ Proposta criada!', description: `Proposta ${saved.numero} salva com sucesso.`, variant: 'success' as any })
      router.push(`/propostas/${saved.id}`)
    } catch (err) {
      toast({ title: 'Erro', description: 'Não foi possível salvar a proposta.', variant: 'destructive' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="page-header">
        <div className="flex items-center gap-4">
          <Link href="/propostas">
            <button className="w-9 h-9 rounded-lg border border-slate-200 flex items-center justify-center hover:bg-slate-50 transition-colors" id="btn-voltar-propostas">
              <ArrowLeft className="w-4 h-4 text-slate-600" />
            </button>
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-jtc-navy">Nova Proposta</h1>
            <p className="text-slate-500 text-sm mt-1">Número: <span className="font-mono font-medium text-jtc-blue">{data.numero}</span></p>
          </div>
        </div>
      </div>

      <div className="p-8">
        {/* Step Indicator */}
        <div className="flex items-center mb-8">
          {steps.map((s, i) => (
            <div key={s.id} className="flex items-center">
              <div
                className="flex items-center gap-2.5 cursor-pointer group"
                onClick={() => s.id < step && setStep(s.id)}
                id={`wizard-step-${s.id}`}
              >
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all ${
                  step === s.id ? 'bg-jtc-blue text-white shadow-lg shadow-jtc-blue/25' :
                  step > s.id ? 'bg-jtc-blue/20 text-jtc-blue' :
                  'bg-slate-100 text-slate-400'
                }`}>
                  {step > s.id ? <Check className="w-4 h-4" /> : <s.icon className="w-4 h-4" />}
                </div>
                <div className="hidden sm:block">
                  <p className={`text-xs font-semibold ${step === s.id ? 'text-jtc-blue' : step > s.id ? 'text-slate-600' : 'text-slate-300'}`}>
                    {s.label}
                  </p>
                </div>
              </div>
              {i < steps.length - 1 && (
                <div className={`flex-1 h-px mx-3 transition-all ${step > s.id ? 'bg-jtc-blue/30' : 'bg-slate-100'}`} style={{ minWidth: 24 }} />
              )}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="xl:col-span-2">
            {/* Step 1: Client */}
            {step === 1 && (
              <div className="form-section animate-fade-in">
                <h2 className="text-lg font-semibold text-slate-800 mb-1">Selecione o Cliente</h2>
                <p className="text-sm text-slate-500 mb-5">Escolha o cliente para esta proposta</p>
                
                <div className="space-y-2">
                  {clients.map((client) => (
                    <div
                      key={client.id}
                      onClick={() => handleSelectClient(client)}
                      className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                        data.clientId === client.id
                          ? 'border-jtc-blue bg-blue-50/50'
                          : 'border-slate-100 hover:border-slate-200 hover:bg-slate-50/50'
                      }`}
                      id={`select-client-${client.id}`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-jtc-blue to-jtc-navy flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                          {(client.nomeFantasia || client.razaoSocial).charAt(0)}
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-slate-800">{client.nomeFantasia || client.razaoSocial}</p>
                          {client.nomeFantasia && <p className="text-xs text-slate-400">{client.razaoSocial}</p>}
                          <div className="flex items-center gap-3 mt-1">
                            <span className="text-xs text-slate-400">{client.responsavel}</span>
                            {client.cidade && (
                              <span className="text-xs text-slate-400">· {client.cidade}/{client.estado}</span>
                            )}
                          </div>
                        </div>
                        {data.clientId === client.id && (
                          <div className="w-6 h-6 rounded-full bg-jtc-blue flex items-center justify-center flex-shrink-0">
                            <Check className="w-3.5 h-3.5 text-white" />
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 pt-4 border-t border-slate-100">
                  <Link href="/clientes/novo">
                    <Button variant="outline" size="sm">
                      <User className="w-3.5 h-3.5" /> Cadastrar novo cliente
                    </Button>
                  </Link>
                </div>
              </div>
            )}

            {/* Step 2: Service */}
            {step === 2 && (
              <div className="form-section animate-fade-in">
                <h2 className="text-lg font-semibold text-slate-800 mb-1">Selecione o Serviço</h2>
                <p className="text-sm text-slate-500 mb-5">Os textos e escopos serão pré-preenchidos automaticamente</p>
                
                <div className="space-y-2">
                  {services.map((service) => (
                    <div
                      key={service.id}
                      onClick={() => handleSelectService(service)}
                      className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                        data.serviceId === service.id
                          ? 'border-jtc-blue bg-blue-50/50'
                          : 'border-slate-100 hover:border-slate-200 hover:bg-slate-50/50'
                      }`}
                      id={`select-service-${service.id}`}
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-xl bg-jtc-orange/10 flex items-center justify-center flex-shrink-0">
                          <Briefcase className="w-4.5 h-4.5 text-jtc-orange" style={{ width: 18, height: 18 }} />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <p className="font-medium text-slate-800">{service.titulo}</p>
                            <span className="text-xs bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full">{service.categoria}</span>
                          </div>
                          <p className="text-sm text-slate-500 mt-1 line-clamp-2">{service.descricao}</p>
                          <div className="flex items-center gap-3 mt-2">
                            <span className="text-xs text-slate-400">⏱ {service.prazoPadrao}</span>
                            {service.valorBase && (
                              <span className="text-xs text-emerald-600 font-medium">
                                A partir de {formatCurrency(service.valorBase)}
                              </span>
                            )}
                          </div>
                        </div>
                        {data.serviceId === service.id && (
                          <div className="w-6 h-6 rounded-full bg-jtc-blue flex items-center justify-center flex-shrink-0">
                            <Check className="w-3.5 h-3.5 text-white" />
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Step 3: Values */}
            {step === 3 && (
              <div className="space-y-5 animate-fade-in">
                <div className="form-section">
                  <h2 className="text-lg font-semibold text-slate-800 mb-5">Investimento e Condições</h2>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="valor" className="mb-1.5 block">Valor Total (R$) *</Label>
                      <Input
                        id="valor"
                        type="number"
                        step="0.01"
                        placeholder="Ex: 45000.00"
                        value={data.valor}
                        onChange={(e) => set('valor', e.target.value)}
                      />
                      {data.valor && (
                        <p className="text-sm text-emerald-600 font-medium mt-1.5">
                          = {formatCurrency(parseFloat(data.valor) || 0)}
                        </p>
                      )}
                    </div>
                    <div>
                      <Label htmlFor="prazo" className="mb-1.5 block">Prazo de Execução *</Label>
                      <Input
                        id="prazo"
                        placeholder="Ex: 25 dias úteis após aprovação"
                        value={data.prazo}
                        onChange={(e) => set('prazo', e.target.value)}
                      />
                    </div>
                    <div>
                      <Label htmlFor="formaPagamento" className="mb-1.5 block">Forma de Pagamento</Label>
                      <Textarea
                        id="formaPagamento"
                        placeholder="Descreva as condições de pagamento..."
                        value={data.formaPagamento}
                        onChange={(e) => set('formaPagamento', e.target.value)}
                        rows={3}
                      />
                    </div>
                    <div>
                      <Label htmlFor="validade" className="mb-1.5 block">Validade da Proposta</Label>
                      <Input
                        id="validade"
                        placeholder="Ex: 30 dias"
                        value={data.validade}
                        onChange={(e) => set('validade', e.target.value)}
                      />
                    </div>
                    <div>
                      <Label htmlFor="responsavel" className="mb-1.5 block">Responsável Comercial</Label>
                      <Input
                        id="responsavel"
                        placeholder="Ex: Eng. João Corrêa"
                        value={data.responsavelComercial}
                        onChange={(e) => set('responsavelComercial', e.target.value)}
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 4: Review */}
            {step === 4 && (
              <div className="space-y-5 animate-fade-in">
                <div className="form-section">
                  <h2 className="text-lg font-semibold text-slate-800 mb-1">Título da Proposta</h2>
                  <Input
                    id="titulo"
                    value={data.titulo}
                    onChange={(e) => set('titulo', e.target.value)}
                    className="mt-4"
                  />
                </div>

                <div className="form-section">
                  <h2 className="text-lg font-semibold text-slate-800 mb-4">Apresentação da Empresa</h2>
                  <Textarea
                    id="apresentacao"
                    value={data.apresentacaoEmpresa}
                    onChange={(e) => set('apresentacaoEmpresa', e.target.value)}
                    rows={8}
                  />
                </div>

                <div className="form-section">
                  <h2 className="text-lg font-semibold text-slate-800 mb-4">Escopo dos Serviços</h2>
                  <Textarea
                    id="escopo"
                    value={data.escopo}
                    onChange={(e) => set('escopo', e.target.value)}
                    rows={12}
                  />
                </div>

                <div className="form-section">
                  <h2 className="text-lg font-semibold text-slate-800 mb-4">Entregáveis</h2>
                  <Textarea
                    id="entregaveis"
                    value={data.entregaveis}
                    onChange={(e) => set('entregaveis', e.target.value)}
                    rows={6}
                  />
                </div>

                <div className="form-section">
                  <h2 className="text-lg font-semibold text-slate-800 mb-4">Metodologia</h2>
                  <Textarea
                    id="metodologia"
                    value={data.metodologia}
                    onChange={(e) => set('metodologia', e.target.value)}
                    rows={6}
                  />
                </div>

                <div className="form-section">
                  <h2 className="text-lg font-semibold text-slate-800 mb-4">Termos e Condições</h2>
                  <Textarea
                    id="termos"
                    value={data.termos}
                    onChange={(e) => set('termos', e.target.value)}
                    rows={5}
                  />
                </div>
              </div>
            )}

            {/* Step 5: Finalize */}
            {step === 5 && (
              <div className="space-y-5 animate-fade-in">
                <div className="form-section">
                  <h2 className="text-lg font-semibold text-slate-800 mb-4">Observações Internas</h2>
                  <p className="text-sm text-slate-500 mb-3">Estas notas são apenas internas e não aparecem na proposta enviada ao cliente.</p>
                  <Textarea
                    id="observacoesInternas"
                    placeholder="Anotações internas, descontos aplicados, estratégia comercial..."
                    value={data.observacoesInternas}
                    onChange={(e) => set('observacoesInternas', e.target.value)}
                    rows={4}
                  />
                </div>

                {/* Summary */}
                <div className="form-section bg-gradient-to-br from-jtc-navy to-jtc-blue text-white">
                  <h2 className="text-lg font-semibold mb-4">Resumo da Proposta</h2>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center py-2 border-b border-white/10">
                      <span className="text-white/70 text-sm">Número</span>
                      <span className="font-mono font-medium">{data.numero}</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-white/10">
                      <span className="text-white/70 text-sm">Cliente</span>
                      <span className="font-medium">{selectedClient?.nomeFantasia || selectedClient?.razaoSocial}</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-white/10">
                      <span className="text-white/70 text-sm">Serviço</span>
                      <span className="font-medium">{selectedService?.titulo}</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-white/10">
                      <span className="text-white/70 text-sm">Prazo</span>
                      <span className="font-medium">{data.prazo}</span>
                    </div>
                    <div className="flex justify-between items-center py-2">
                      <span className="text-white/70 text-sm">Valor Total</span>
                      <span className="text-xl font-bold text-jtc-orange">
                        {data.valor ? formatCurrency(parseFloat(data.valor)) : '—'}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={() => handleFinish('RASCUNHO')}
                    disabled={loading}
                    id="btn-salvar-rascunho"
                  >
                    <FileText className="w-4 h-4" />
                    Salvar como Rascunho
                  </Button>
                  <Button
                    variant="orange"
                    size="lg"
                    onClick={() => handleFinish('ENVIADA')}
                    disabled={loading}
                    id="btn-gerar-proposta"
                  >
                    {loading ? (
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Gerando...
                      </span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Gerar Proposta
                      </>
                    )}
                  </Button>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar summary */}
          <div className="hidden xl:block">
            <div className="sticky top-24 space-y-4">
              <div className="card-premium p-5">
                <h3 className="text-sm font-semibold text-slate-700 mb-3 uppercase tracking-wide">Resumo</h3>
                <div className="space-y-2.5">
                  <SummaryItem label="Número" value={data.numero} mono />
                  <SummaryItem label="Cliente" value={selectedClient ? (selectedClient.nomeFantasia || selectedClient.razaoSocial) : '—'} />
                  <SummaryItem label="Serviço" value={selectedService?.titulo || '—'} />
                  <SummaryItem label="Responsável" value={data.responsavelComercial || '—'} />
                  {data.valor && (
                    <div className="pt-2 mt-2 border-t border-slate-100">
                      <p className="text-xs text-slate-500">Valor Total</p>
                      <p className="text-lg font-bold text-jtc-blue mt-0.5">
                        {formatCurrency(parseFloat(data.valor) || 0)}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Steps mini nav */}
              <div className="card-premium p-5">
                <h3 className="text-sm font-semibold text-slate-700 mb-3 uppercase tracking-wide">Progresso</h3>
                <div className="space-y-2">
                  {steps.map((s) => (
                    <div
                      key={s.id}
                      className={`flex items-center gap-2 p-2 rounded-lg cursor-pointer transition-all ${
                        step === s.id ? 'bg-blue-50' : step > s.id ? 'opacity-70' : 'opacity-40'
                      }`}
                      onClick={() => s.id < step && setStep(s.id)}
                    >
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                        step > s.id ? 'bg-jtc-blue text-white' : step === s.id ? 'bg-jtc-blue text-white' : 'bg-slate-200 text-slate-500'
                      }`}>
                        {step > s.id ? <Check className="w-3 h-3" /> : s.id}
                      </div>
                      <span className={`text-xs font-medium ${step === s.id ? 'text-jtc-blue' : 'text-slate-500'}`}>
                        {s.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        {step < 5 && (
          <div className="flex items-center justify-between mt-6 pt-6 border-t border-slate-100">
            <Button
              variant="outline"
              onClick={() => setStep((s) => s - 1)}
              disabled={step === 1}
              id="btn-wizard-prev"
            >
              <ArrowLeft className="w-4 h-4" />
              Anterior
            </Button>
            <Button
              variant="default"
              onClick={() => setStep((s) => s + 1)}
              disabled={!canProceed()}
              id="btn-wizard-next"
            >
              Próximo
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}

function SummaryItem({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div>
      <p className="text-xs text-slate-400">{label}</p>
      <p className={`text-sm font-medium text-slate-700 truncate ${mono ? 'font-mono text-jtc-blue' : ''}`}>
        {value || '—'}
      </p>
    </div>
  )
}
