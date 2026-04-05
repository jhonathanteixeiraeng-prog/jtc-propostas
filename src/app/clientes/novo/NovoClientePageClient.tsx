'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Save, User, Building2, Phone, Mail, MapPin, FileText } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { useToast } from '@/hooks/use-toast'

const estados = [
  'AC','AL','AP','AM','BA','CE','DF','ES','GO','MA','MT','MS',
  'MG','PA','PB','PR','PE','PI','RJ','RN','RS','RO','RR','SC',
  'SP','SE','TO'
]

const segmentos = [
  'Construção Civil',
  'Indústria',
  'Indústria Metalúrgica',
  'Comércio / Varejo',
  'Shopping Center',
  'Hospitalar / Saúde',
  'Educação',
  'Hotelaria / Turismo',
  'Logística / Transporte',
  'Agronegócio',
  'Óleo e Gás',
  'Serviços',
  'Outro',
]

export function NovoClientePageClient() {
  const router = useRouter()
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    razaoSocial: '',
    nomeFantasia: '',
    cnpj: '',
    responsavel: '',
    telefone: '',
    email: '',
    endereco: '',
    cidade: '',
    estado: '',
    segmento: '',
    observacoes: '',
  })

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.razaoSocial || !form.responsavel) {
      toast({ title: 'Campos obrigatórios', description: 'Preencha a razão social e o responsável.', variant: 'destructive' })
      return
    }
    setLoading(true)
    try {
      const response = await fetch('/api/clientes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!response.ok) throw new Error('Erro ao salvar')
      const data = await response.json()
      toast({ title: '✅ Cliente cadastrado!', description: `${form.razaoSocial} foi adicionado com sucesso.`, variant: 'success' as any })
      router.push('/clientes')
    } catch (err) {
      toast({ title: 'Erro', description: 'Não foi possível salvar o cliente.', variant: 'destructive' })
    } finally {
      setLoading(false)
    }
  }

  const sections = [
    {
      title: 'Dados da Empresa',
      icon: Building2,
      fields: [
        { label: 'Razão Social *', field: 'razaoSocial', placeholder: 'Ex: Construtora ABC Ltda.', required: true },
        { label: 'Nome Fantasia', field: 'nomeFantasia', placeholder: 'Ex: Construtora ABC', colSpan: '1' },
        { label: 'CNPJ', field: 'cnpj', placeholder: '00.000.000/0001-00' },
        { label: 'Segmento', field: 'segmento', isSelect: true, options: segmentos },
      ],
    },
    {
      title: 'Contato',
      icon: User,
      fields: [
        { label: 'Responsável / Contato *', field: 'responsavel', placeholder: 'Ex: Eng. João Silva', required: true },
        { label: 'Telefone', field: 'telefone', placeholder: '(11) 9999-9999' },
        { label: 'E-mail', field: 'email', placeholder: 'contato@empresa.com.br', type: 'email', full: true },
      ],
    },
    {
      title: 'Endereço',
      icon: MapPin,
      fields: [
        { label: 'Endereço Completo', field: 'endereco', placeholder: 'Rua, número, complemento, bairro', full: true },
        { label: 'Cidade', field: 'cidade', placeholder: 'São Paulo' },
        { label: 'Estado', field: 'estado', isSelect: true, options: estados },
      ],
    },
  ]

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="page-header">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/clientes">
              <button className="w-9 h-9 rounded-lg border border-slate-200 flex items-center justify-center hover:bg-slate-50 transition-colors" id="btn-voltar-clientes">
                <ArrowLeft className="w-4 h-4 text-slate-600" />
              </button>
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-jtc-navy">Novo Cliente</h1>
              <p className="text-slate-500 text-sm mt-1">Preencha os dados do cliente</p>
            </div>
          </div>
        </div>
      </div>

      <div className="p-8">
        <form onSubmit={handleSubmit} className="max-w-3xl space-y-6">
          {sections.map((section) => (
            <div key={section.title} className="form-section">
              <div className="flex items-center gap-2.5 mb-5">
                <div className="w-8 h-8 rounded-lg bg-jtc-blue/10 flex items-center justify-center">
                  <section.icon className="w-4 h-4 text-jtc-blue" />
                </div>
                <h2 className="text-base font-semibold text-slate-800">{section.title}</h2>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {section.fields.map((fieldBase) => {
                  const field = fieldBase as any;
                  return (
                    <div key={field.field} className={field.full ? 'col-span-2' : ''}>
                      <Label htmlFor={`field-${field.field}`} className="mb-1.5 block">
                        {field.label}
                      </Label>
                      {field.isSelect ? (
                        <select
                          id={`field-${field.field}`}
                          value={(form as any)[field.field]}
                          onChange={(e) => handleChange(field.field, e.target.value)}
                          className="flex h-10 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-jtc-blue/20 focus:border-jtc-blue transition-all cursor-pointer"
                        >
                          <option value="">Selecionar...</option>
                          {field.options?.map((opt: string) => (
                            <option key={opt} value={opt}>{opt}</option>
                          ))}
                        </select>
                      ) : (
                        <Input
                          id={`field-${field.field}`}
                          type={field.type || 'text'}
                          placeholder={field.placeholder}
                          value={(form as any)[field.field]}
                          onChange={(e) => handleChange(field.field, e.target.value)}
                          required={field.required}
                        />
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          ))}

          {/* Observations */}
          <div className="form-section">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-8 h-8 rounded-lg bg-jtc-blue/10 flex items-center justify-center">
                <FileText className="w-4 h-4 text-jtc-blue" />
              </div>
              <h2 className="text-base font-semibold text-slate-800">Observações Internas</h2>
            </div>
            <Textarea
              id="field-observacoes"
              placeholder="Informações importantes sobre este cliente (uso interno, não aparece nas propostas)..."
              value={form.observacoes}
              onChange={(e) => handleChange('observacoes', e.target.value)}
              rows={4}
            />
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3 pt-2">
            <Button type="submit" variant="orange" size="lg" disabled={loading} id="btn-salvar-cliente">
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Salvando...
                </span>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  Salvar Cliente
                </>
              )}
            </Button>
            <Link href="/clientes">
              <Button type="button" variant="outline" size="lg">
                Cancelar
              </Button>
            </Link>
          </div>
        </form>
      </div>
    </div>
  )
}
