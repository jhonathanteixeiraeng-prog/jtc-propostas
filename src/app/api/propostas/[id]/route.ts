import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  try {
    const proposal = await prisma.proposal.findUnique({
      where: { id },
      include: { client: true, service: true, blocks: { orderBy: { ordem: 'asc' } } },
    })
    if (!proposal) return NextResponse.json({ error: 'Não encontrado' }, { status: 404 })
    return NextResponse.json(proposal)
  } catch {
    return NextResponse.json({ error: 'Erro ao buscar proposta' }, { status: 500 })
  }
}

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  try {
    const body = await request.json()
    const proposal = await prisma.proposal.update({
      where: { id },
      data: body,
    })
    return NextResponse.json(proposal)
  } catch {
    return NextResponse.json({ error: 'Erro ao atualizar proposta' }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  try {
    await prisma.proposal.delete({ where: { id } })
    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json({ error: 'Erro ao excluir proposta' }, { status: 500 })
  }
}
