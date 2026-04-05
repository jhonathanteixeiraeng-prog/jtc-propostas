import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    const clients = await prisma.client.findMany({
      orderBy: { razaoSocial: 'asc' },
      include: { _count: { select: { proposals: true } } },
    })
    return NextResponse.json(clients)
  } catch {
    return NextResponse.json({ error: 'Erro ao buscar clientes' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { razaoSocial, responsavel, ...rest } = body

    if (!razaoSocial || !responsavel) {
      return NextResponse.json({ error: 'Razão social e responsável são obrigatórios' }, { status: 400 })
    }

    const client = await prisma.client.create({
      data: { razaoSocial, responsavel, ...rest },
    })

    return NextResponse.json(client, { status: 201 })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: 'Erro ao criar cliente' }, { status: 500 })
  }
}
