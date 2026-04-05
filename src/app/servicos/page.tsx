import { prisma } from '@/lib/prisma'
import { ServicosClient } from './ServicosClient'

export default async function ServicosPage() {
  const services = await prisma.service.findMany({
    where: { ativo: true },
    orderBy: { createdAt: 'desc' },
    include: {
      _count: { select: { proposals: true } },
    },
  })
  return <ServicosClient services={services} />
}
