'use client'

import { useState, useRef } from 'react'
import Link from 'next/link'
import {
  ArrowLeft, Download, Send, Copy, Edit2, CheckCircle2, Clock,
  XCircle, AlertCircle, Printer, ChevronDown, FileText, Building, Calendar,
  DollarSign, User, Shield
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { formatCurrency, formatDateLong, formatDate, statusLabel, statusClass } from '@/lib/utils'
import { useToast } from '@/hooks/use-toast'

interface Block {
  id: string; tipo: string; ordem: number; titulo: string; conteudo: string; visivel: boolean
}
interface ProposalDetailProps {
  proposal: {
    id: string; numero: string; titulo: string; status: string;
    responsavelComercial: string; valor: number; prazo: string;
    formaPagamento: string; validade: string; dataProposta: Date;
    observacoesInternas: string | null;
    client: {
      id: string; razaoSocial: string; nomeFantasia: string | null; cnpj: string | null;
      responsavel: string; email: string | null; telefone: string | null;
      endereco: string | null; cidade: string | null; estado: string | null
    };
    service: { id: string; titulo: string; categoria: string };
    blocks: Block[];
  }
}

// Render markdown-like text simply
function renderContent(text: string) {
  const lines = text.split('\n')
  return lines.map((line, i) => {
    if (line.startsWith('**') && line.endsWith('**')) {
      return <p key={i} className="font-semibold text-slate-800 mb-1">{line.slice(2, -2)}</p>
    }
    if (line.startsWith('• ')) {
      return <li key={i} className="list-none flex items-start gap-2 mb-1">
        <span className="text-jtc-orange mt-1 flex-shrink-0">▸</span>
        <span>{line.slice(2)}</span>
      </li>
    }
    if (line.startsWith('**') && line.includes('**')) {
      const parts = line.split('**')
      return <p key={i} className="mb-1">
        {parts.map((part, j) => j % 2 === 1 ? <strong key={j}>{part}</strong> : part)}
      </p>
    }
    if (line.trim() === '') return <div key={i} className="h-2" />
    return <p key={i} className="mb-1 text-slate-600">{line}</p>
  })
}

// Table renderer for investimento block
function renderInvestimento(content: string, valor: number) {
  return (
    <div>
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr style={{ backgroundColor: '#0F2D6B' }}>
            <th className="text-left px-4 py-3 text-white font-semibold">Descrição</th>
            <th className="text-right px-4 py-3 text-white font-semibold">Valor</th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-b border-slate-100">
            <td className="px-4 py-3 text-slate-700">Serviços conforme escopo apresentado</td>
            <td className="px-4 py-3 text-right font-semibold text-slate-800">{formatCurrency(valor)}</td>
          </tr>
        </tbody>
        <tfoot>
          <tr style={{ backgroundColor: '#F8FAFC' }}>
            <td className="px-4 py-3 font-bold text-slate-800">TOTAL</td>
            <td className="px-4 py-3 text-right font-bold text-xl" style={{ color: '#F97316' }}>
              {formatCurrency(valor)}
            </td>
          </tr>
        </tfoot>
      </table>
      <p className="text-xs text-slate-400 mt-2">*Valores em Reais (R$). Impostos inclusos conforme legislação vigente.</p>
    </div>
  )
}

export function ProposalDetailClient({ proposal }: ProposalDetailProps) {
  const { toast } = useToast()
  const [currentStatus, setCurrentStatus] = useState(proposal.status)
  const [showStatusMenu, setShowStatusMenu] = useState(false)
  const [printing, setPrinting] = useState(false)
  const printRef = useRef<HTMLDivElement>(null)

  const handlePrint = () => {
    window.print()
  }

  const handleDownloadPDF = async () => {
    setPrinting(true)
    try {
      // Dynamic import to avoid SSR issues
      const jsPDF = (await import('jspdf')).default
      const html2canvas = (await import('html2canvas')).default

      const element = printRef.current
      if (!element) return

      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff',
      })

      const imgData = canvas.toDataURL('image/png')
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
      })

      const pdfWidth = pdf.internal.pageSize.getWidth()
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width
      const pageHeight = pdf.internal.pageSize.getHeight()
      let heightLeft = pdfHeight
      let position = 0

      pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, pdfHeight)
      heightLeft -= pageHeight

      while (heightLeft >= 0) {
        position = heightLeft - pdfHeight
        pdf.addPage()
        pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, pdfHeight)
        heightLeft -= pageHeight
      }

      pdf.save(`Proposta_${proposal.numero}_JTC_Engenharia.pdf`)
      toast({ title: '✅ PDF gerado!', description: 'O arquivo foi baixado com sucesso.', variant: 'success' as any })
    } catch (err) {
      toast({ title: 'Erro ao gerar PDF', description: 'Tente usar a opção de impressão.', variant: 'destructive' })
    } finally {
      setPrinting(false)
    }
  }

  const handleChangeStatus = async (newStatus: string) => {
    try {
      await fetch(`/api/propostas/${proposal.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      })
      setCurrentStatus(newStatus)
      setShowStatusMenu(false)
      toast({ title: '✅ Status atualizado!' })
    } catch {
      toast({ title: 'Erro ao atualizar status', variant: 'destructive' })
    }
  }

  const statusOptions = [
    { value: 'RASCUNHO', label: 'Rascunho' },
    { value: 'ENVIADA', label: 'Enviada' },
    { value: 'APROVADA', label: 'Aprovada' },
    { value: 'RECUSADA', label: 'Recusada' },
    { value: 'VENCIDA', label: 'Vencida' },
  ]

  const blocksByType = Object.fromEntries(proposal.blocks.map((b) => [b.tipo, b]))

  return (
    <div className="animate-fade-in">
      {/* Toolbar */}
      <div className="page-header no-print">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/propostas">
              <button className="w-9 h-9 rounded-lg border border-slate-200 flex items-center justify-center hover:bg-slate-50 transition-colors" id="btn-voltar-lista">
                <ArrowLeft className="w-4 h-4 text-slate-600" />
              </button>
            </Link>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-base font-bold text-jtc-blue">{proposal.numero}</span>
                <div className="relative">
                  <button
                    onClick={() => setShowStatusMenu(!showStatusMenu)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border cursor-pointer ${statusClass(currentStatus)}`}
                    id="btn-status-menu"
                  >
                    {statusLabel(currentStatus)}
                    <ChevronDown className="w-3 h-3" />
                  </button>
                  {showStatusMenu && (
                    <div className="absolute left-0 top-full mt-1 z-30 bg-white rounded-xl border border-slate-200 shadow-modal py-1 min-w-40">
                      {statusOptions.map((opt) => (
                        <button
                          key={opt.value}
                          onClick={() => handleChangeStatus(opt.value)}
                          className={`w-full text-left px-4 py-2 text-sm transition-colors hover:bg-slate-50 ${currentStatus === opt.value ? 'font-semibold text-jtc-blue' : 'text-slate-600'}`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              <p className="text-slate-500 text-sm mt-0.5 truncate max-w-sm">{proposal.titulo}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={handlePrint} id="btn-imprimir">
              <Printer className="w-3.5 h-3.5" />
              Imprimir
            </Button>
            <Button
              variant="default"
              size="sm"
              onClick={handleDownloadPDF}
              disabled={printing}
              id="btn-download-pdf"
            >
              {printing ? (
                <span className="flex items-center gap-2">
                  <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Gerando PDF...
                </span>
              ) : (
                <>
                  <Download className="w-3.5 h-3.5" />
                  Baixar PDF
                </>
              )}
            </Button>
          </div>
        </div>
      </div>

      <div className="p-8">
        <div className="flex gap-8">
          {/* Proposal Document */}
          <div className="flex-1 max-w-4xl mx-auto">
            <div ref={printRef} className="proposal-paper">
              {/* ===== CAPA ===== */}
              <div
                className="relative overflow-hidden"
                style={{
                  background: 'linear-gradient(135deg, #0F2D6B 0%, #1E4BAE 50%, #0F2D6B 100%)',
                  minHeight: 320,
                  padding: '48px 56px',
                }}
              >
                {/* Decorative circles */}
                <div className="absolute top-0 right-0 w-72 h-72 rounded-full opacity-5" style={{ background: 'white', transform: 'translate(40%, -40%)' }} />
                <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full opacity-5" style={{ background: 'white', transform: 'translate(-30%, 30%)' }} />

                {/* Logo area */}
                <div className="relative mb-8">
                  <div className="bg-white p-5 rounded-2xl shadow-xl inline-flex flex-col items-center justify-center overflow-hidden">
                    <img src="/logo.png" alt="JTC Engenharia" className="object-contain w-auto h-16 transform scale-[2.2]" crossOrigin="anonymous" />
                  </div>
                </div>

                {/* Title */}
                <div className="relative">
                  <p className="text-white/50 text-xs font-semibold uppercase tracking-widest mb-3">Proposta Técnico-Comercial</p>
                  <h1 className="text-white font-bold leading-tight mb-6" style={{ fontSize: 26, fontFamily: 'Playfair Display, serif' }}>
                    {proposal.titulo}
                  </h1>
                  <div className="flex flex-wrap gap-4">
                    <div className="flex items-center gap-2">
                      <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold" style={{ background: 'rgba(249,115,22,0.2)', color: '#FF9457', border: '1px solid rgba(249,115,22,0.3)' }}>
                        {proposal.numero}
                      </span>
                    </div>
                    <span className="text-white/60 text-sm">{formatDateLong(proposal.dataProposta)}</span>
                  </div>
                </div>

                {/* Bottom info strip */}
                <div className="relative flex items-center justify-between mt-10 pt-6 border-t border-white/10">
                  <div>
                    <p className="text-white/40 text-xs">Preparado para</p>
                    <p className="text-white font-semibold">{proposal.client.nomeFantasia || proposal.client.razaoSocial}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-white/40 text-xs">Responsável</p>
                    <p className="text-white font-semibold">{proposal.responsavelComercial}</p>
                  </div>
                </div>
              </div>

              {/* ===== DADOS DO CLIENTE ===== */}
              <div className="px-14 py-10 border-b border-slate-100">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-1 rounded-full" style={{ background: '#F97316' }} />
                  <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Dados do Cliente</h2>
                </div>
                <div className="grid grid-cols-2 gap-x-12 gap-y-4">
                  <DataField label="Razão Social" value={proposal.client.razaoSocial} />
                  {proposal.client.nomeFantasia && <DataField label="Nome Fantasia" value={proposal.client.nomeFantasia} />}
                  {proposal.client.cnpj && <DataField label="CNPJ" value={proposal.client.cnpj} />}
                  <DataField label="Responsável" value={proposal.client.responsavel} />
                  {proposal.client.telefone && <DataField label="Telefone" value={proposal.client.telefone} />}
                  {proposal.client.email && <DataField label="E-mail" value={proposal.client.email} />}
                  {proposal.client.cidade && <DataField label="Cidade / Estado" value={`${proposal.client.cidade} – ${proposal.client.estado}`} />}
                </div>
              </div>

              {/* ===== BLOCKS ===== */}
              {proposal.blocks.filter(b => b.visivel).map((block) => (
                <div key={block.id} className="px-14 py-10 border-b border-slate-100">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-8 h-1 rounded-full" style={{ background: '#1E4BAE' }} />
                    <h2 className="text-sm font-bold uppercase tracking-widest" style={{ color: '#64748B' }}>{block.titulo}</h2>
                  </div>
                  <div className="text-sm leading-relaxed text-slate-600">
                    {block.tipo === 'investimento'
                      ? renderInvestimento(block.conteudo, proposal.valor)
                      : renderContent(block.conteudo)
                    }
                  </div>
                </div>
              ))}

              {/* ===== CONDIÇÕES COMERCIAIS (always shown) ===== */}
              {!blocksByType['condicoes'] && (
                <div className="px-14 py-10 border-b border-slate-100">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-8 h-1 rounded-full" style={{ background: '#1E4BAE' }} />
                    <h2 className="text-sm font-bold uppercase tracking-widest" style={{ color: '#64748B' }}>Condições Comerciais</h2>
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="p-4 rounded-xl border border-slate-100 bg-slate-50">
                      <p className="text-xs font-semibold text-slate-400 uppercase mb-2">Investimento Total</p>
                      <p className="text-2xl font-bold" style={{ color: '#0F2D6B' }}>{formatCurrency(proposal.valor)}</p>
                    </div>
                    <div className="p-4 rounded-xl border border-slate-100 bg-slate-50">
                      <p className="text-xs font-semibold text-slate-400 uppercase mb-2">Prazo de Execução</p>
                      <p className="text-base font-bold text-slate-700">{proposal.prazo}</p>
                    </div>
                    <div className="col-span-2 p-4 rounded-xl border border-slate-100 bg-slate-50">
                      <p className="text-xs font-semibold text-slate-400 uppercase mb-2">Forma de Pagamento</p>
                      <p className="text-sm text-slate-700">{proposal.formaPagamento}</p>
                    </div>
                    <div className="p-4 rounded-xl border border-slate-100 bg-slate-50">
                      <p className="text-xs font-semibold text-slate-400 uppercase mb-2">Validade da Proposta</p>
                      <p className="text-sm font-semibold text-slate-700">{proposal.validade}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* ===== ASSINATURA ===== */}
              <div className="px-14 py-10">
                <div className="grid grid-cols-2 gap-12 mt-4">
                  <div>
                    <div className="h-px bg-slate-200 mb-3" />
                    <p className="text-sm font-semibold text-slate-700">{proposal.responsavelComercial}</p>
                    <p className="text-xs text-slate-400">JTC Engenharia – Responsável Técnico</p>
                    <p className="text-xs text-slate-400 mt-1">{formatDate(proposal.dataProposta)}</p>
                  </div>
                  <div>
                    <div className="h-px bg-slate-200 mb-3" />
                    <p className="text-sm font-semibold text-slate-700">{proposal.client.responsavel}</p>
                    <p className="text-xs text-slate-400">{proposal.client.nomeFantasia || proposal.client.razaoSocial}</p>
                    <p className="text-xs text-slate-400 mt-1">Cliente / Responsável</p>
                  </div>
                </div>

                {/* Footer */}
                <div className="mt-10 pt-6 border-t border-slate-100 flex items-center justify-between text-xs text-slate-300">
                  <span>{proposal.numero} · JTC Engenharia</span>
                  <span>Proposta válida por {proposal.validade} a partir de {formatDate(proposal.dataProposta)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Side metadata panel */}
          <div className="hidden xl:block w-64 flex-shrink-0 no-print">
            <div className="sticky top-24 space-y-4">
              <div className="card-premium p-5">
                <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-3">Detalhes</h3>
                <div className="space-y-3">
                  <MetaItem icon={FileText} label="Número" value={proposal.numero} />
                  <MetaItem icon={Building} label="Cliente" value={proposal.client.nomeFantasia || proposal.client.razaoSocial} />
                  <MetaItem icon={Shield} label="Serviço" value={proposal.service.titulo} />
                  <MetaItem icon={Calendar} label="Data" value={formatDate(proposal.dataProposta)} />
                  <MetaItem icon={DollarSign} label="Valor" value={formatCurrency(proposal.valor)} highlight />
                  <MetaItem icon={User} label="Responsável" value={proposal.responsavelComercial} />
                </div>
              </div>

              {proposal.observacoesInternas && (
                <div className="card-premium p-5 border-amber-100">
                  <h3 className="text-xs font-semibold text-amber-600 uppercase tracking-wide mb-2">🔒 Obs. Internas</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{proposal.observacoesInternas}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function DataField({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs text-slate-400 mb-0.5">{label}</p>
      <p className="text-sm font-medium text-slate-700">{value}</p>
    </div>
  )
}

function MetaItem({ icon: Icon, label, value, highlight }: { icon: any; label: string; value: string; highlight?: boolean }) {
  return (
    <div className="flex items-start gap-2.5">
      <Icon className="w-3.5 h-3.5 text-slate-300 mt-0.5 flex-shrink-0" />
      <div className="min-w-0">
        <p className="text-xs text-slate-400">{label}</p>
        <p className={`text-xs font-semibold truncate ${highlight ? 'text-jtc-blue' : 'text-slate-700'}`}>{value}</p>
      </div>
    </div>
  )
}
