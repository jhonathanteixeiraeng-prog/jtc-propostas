import { prisma } from '@/lib/prisma'
import { PropostasClient } from './PropostasClient'

export default async function PropostasPage() {
  const proposals = await prisma.proposal.findMany({
    orderBy: { createdAt: 'desc' },
    include: { client: true, service: true },
  })
  return <PropostasClient proposals={proposals} />
}
