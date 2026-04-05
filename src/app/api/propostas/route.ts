import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

function generateNumber(): string {
  const year = new Date().getFullYear()
  const num = Math.floor(Math.random() * 900) + 100
  return `JTC-${year}-${String(num).padStart(3, '0')}`
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status') || undefined

    const proposals = await prisma.proposal.findMany({
      where: status ? { status: status as any } : undefined,
      orderBy: { createdAt: 'desc' },
      include: { client: true, service: true },
    })
    return NextResponse.json(proposals)
  } catch {
    return NextResponse.json({ error: 'Erro ao buscar propostas' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      titulo, clientId, serviceId, status, responsavelComercial,
      valor, prazo, formaPagamento, validade, observacoesInternas,
      escopo, entregaveis, metodologia, termos, apresentacaoEmpresa,
    } = body

    if (!clientId || !serviceId || !valor) {
      return NextResponse.json({ error: 'Cliente, serviço e valor são obrigatórios' }, { status: 400 })
    }

    // Generate unique number
    let numero = generateNumber()
    while (await prisma.proposal.findUnique({ where: { numero } })) {
      numero = generateNumber()
    }

    const service = await prisma.service.findUnique({ where: { id: serviceId } })
    const client = await prisma.client.findUnique({ where: { id: clientId } })

    const proposal = await prisma.proposal.create({
      data: {
        numero,
        titulo: titulo || `Proposta – ${service?.titulo}`,
        status: status || 'RASCUNHO',
        responsavelComercial: responsavelComercial || 'Engenharia JTC',
        valor: parseFloat(valor),
        prazo: prazo || service?.prazoPadrao || '30 dias',
        formaPagamento: formaPagamento || '50% entrada + 50% entrega',
        validade: validade || '30 dias',
        observacoesInternas,
        clientId,
        serviceId,
        blocks: {
          create: [
            {
              tipo: 'apresentacao',
              ordem: 1,
              titulo: 'Apresentação da JTC Engenharia',
              conteudo: apresentacaoEmpresa || '',
              visivel: true,
            },
            {
              tipo: 'objetivo',
              ordem: 2,
              titulo: 'Objetivo da Proposta',
              conteudo: `A presente proposta técnico-comercial tem por objetivo apresentar à **${client?.nomeFantasia || client?.razaoSocial}** as condições técnicas e comerciais para a prestação dos serviços de **${service?.titulo}**.\n\nO serviço será desenvolvido em estrita conformidade com as normas técnicas brasileiras vigentes e melhores práticas do mercado.`,
              visivel: true,
            },
            {
              tipo: 'escopo',
              ordem: 3,
              titulo: 'Escopo dos Serviços',
              conteudo: escopo || service?.escopoDetalhado || '',
              visivel: true,
            },
            ...(metodologia || service?.metodologia ? [{
              tipo: 'metodologia',
              ordem: 4,
              titulo: 'Metodologia de Execução',
              conteudo: metodologia || service?.metodologia || '',
              visivel: true,
            }] : []),
            {
              tipo: 'entregaveis',
              ordem: 5,
              titulo: 'Entregáveis',
              conteudo: entregaveis || service?.entregaveis || '',
              visivel: true,
            },
            {
              tipo: 'investimento',
              ordem: 6,
              titulo: 'Investimento',
              conteudo: `Valor total: ${valor}`,
              visivel: true,
            },
            ...(termos || service?.termos ? [{
              tipo: 'termos',
              ordem: 7,
              titulo: 'Termos e Condições',
              conteudo: termos || service?.termos || '',
              visivel: true,
            }] : []),
            {
              tipo: 'encerramento',
              ordem: 8,
              titulo: 'Considerações Finais',
              conteudo: `A JTC Engenharia coloca-se à disposição para quaisquer esclarecimentos técnicos ou comerciais necessários.\n\nEstamos confiantes de que nossa proposta atende plenamente às necessidades da ${client?.nomeFantasia || client?.razaoSocial}, e temos a certeza de que nossa expertise contribuirá significativamente para o sucesso do projeto.\n\nAguardamos o retorno de V.Sas. para darmos início a este importante trabalho.\n\n**JTC Engenharia – Soluções Técnicas de Alta Performance**`,
              visivel: true,
            },
          ],
        },
      },
    })

    return NextResponse.json(proposal, { status: 201 })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: 'Erro ao criar proposta' }, { status: 500 })
  }
}
