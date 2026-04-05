import { prisma } from '@/lib/prisma'
import { ClientesClient } from './ClientesClient'

export default async function ClientesPage() {
  const clients = await prisma.client.findMany({
    orderBy: { createdAt: 'desc' },
    include: {
      _count: { select: { proposals: true } },
    },
  })
  return <ClientesClient clients={clients} />
}
