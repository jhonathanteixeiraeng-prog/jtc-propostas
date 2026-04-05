import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

function generateNumber(): string {
  const year = new Date().getFullYear()
  const num = Math.floor(Math.random() * 900) + 100
  return `JTC-${year}-${String(num).padStart(3, '0')}`
}

export async function POST(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id: proposalId } = await params
  try {
    const original = await prisma.proposal.findUnique({
      where: { id: proposalId },
      include: { blocks: { orderBy: { ordem: 'asc' } } },
    })

    if (!original) return NextResponse.json({ error: 'Proposta não encontrada' }, { status: 404 })

    let numero = generateNumber()
    while (await prisma.proposal.findUnique({ where: { numero } })) {
      numero = generateNumber()
    }

    const { id, createdAt, updatedAt, blocks, ...rest } = original

    const duplicated = await prisma.proposal.create({
      data: {
        ...rest,
        numero,
        titulo: `${rest.titulo} (Cópia)`,
        status: 'RASCUNHO',
        dataProposta: new Date(),
        blocks: {
          create: blocks.map(({ id: _id, proposalId: _pid, ...block }) => block),
        },
      },
    })

    return NextResponse.json(duplicated, { status: 201 })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: 'Erro ao duplicar proposta' }, { status: 500 })
  }
}
