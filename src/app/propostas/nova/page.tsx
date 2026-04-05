import { prisma } from '@/lib/prisma'
import { ProposalWizardClient } from './ProposalWizardClient'

export default async function NovaPropostaPage() {
  const [clients, services] = await Promise.all([
    prisma.client.findMany({ orderBy: { razaoSocial: 'asc' } }),
    prisma.service.findMany({ where: { ativo: true }, orderBy: { titulo: 'asc' } }),
  ])
  return <ProposalWizardClient clients={clients} services={services} />
}
