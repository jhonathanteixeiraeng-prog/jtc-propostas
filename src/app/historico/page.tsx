import { prisma } from '@/lib/prisma'
import { HistoricoClient } from './HistoricoClient'

export default async function HistoricoPage() {
  const proposals = await prisma.proposal.findMany({
    orderBy: { createdAt: 'desc' },
    include: { client: true, service: true },
  })
  return <HistoricoClient proposals={proposals} />
}
