import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    const services = await prisma.service.findMany({
      where: { ativo: true },
      orderBy: { titulo: 'asc' },
      include: { _count: { select: { proposals: true } } },
    })
    return NextResponse.json(services)
  } catch {
    return NextResponse.json({ error: 'Erro ao buscar serviços' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { titulo, descricao, escopoDetalhado, entregaveis, ...rest } = body

    if (!titulo || !descricao) {
      return NextResponse.json({ error: 'Título e descrição são obrigatórios' }, { status: 400 })
    }

    const service = await prisma.service.create({
      data: { titulo, descricao, escopoDetalhado: escopoDetalhado || '', entregaveis: entregaveis || '', ...rest },
    })

    return NextResponse.json(service, { status: 201 })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: 'Erro ao criar serviço' }, { status: 500 })
  }
}
