import { prisma } from '@/lib/prisma'
import { notFound } from 'next/navigation'
import { ProposalDetailClient } from './ProposalDetailClient'

export default async function ProposalDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const proposal = await prisma.proposal.findUnique({
    where: { id },
    include: {
      client: true,
      service: true,
      blocks: { orderBy: { ordem: 'asc' } },
    },
  })

  if (!proposal) notFound()

  return <ProposalDetailClient proposal={proposal} />
}
