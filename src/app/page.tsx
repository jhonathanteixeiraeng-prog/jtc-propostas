import { prisma } from '@/lib/prisma'
import { DashboardClient } from './DashboardClient'

async function getDashboardData() {
  const [total, rascunho, enviada, aprovada, recusada, vencida, recentProposals, clients] =
    await Promise.all([
      prisma.proposal.count(),
      prisma.proposal.count({ where: { status: 'RASCUNHO' } }),
      prisma.proposal.count({ where: { status: 'ENVIADA' } }),
      prisma.proposal.count({ where: { status: 'APROVADA' } }),
      prisma.proposal.count({ where: { status: 'RECUSADA' } }),
      prisma.proposal.count({ where: { status: 'VENCIDA' } }),
      prisma.proposal.findMany({
        take: 5,
        orderBy: { createdAt: 'desc' },
        include: { client: true, service: true },
      }),
      prisma.client.count(),
    ])

  // Calculate total approved value
  const approvedProposals = await prisma.proposal.findMany({
    where: { status: 'APROVADA' },
    select: { valor: true },
  })
  const totalApprovedValue = approvedProposals.reduce((acc, p) => acc + p.valor, 0)

  return {
    stats: { total, rascunho, enviada, aprovada, recusada, vencida, clients },
    recentProposals,
    totalApprovedValue,
  }
}

export default async function Home() {
  const data = await getDashboardData()
  return <DashboardClient data={data} />
}
