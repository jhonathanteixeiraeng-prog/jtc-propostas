const { PrismaClient } = require('@prisma/client')
const bcrypt = require('bcryptjs')

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Iniciando seed do banco de dados...')

  await prisma.proposalBlock.deleteMany()
  await prisma.proposal.deleteMany()
  await prisma.client.deleteMany()
  await prisma.service.deleteMany()
  await prisma.user.deleteMany()

  // USUÁRIO ADMIN
  const senhaHash = await bcrypt.hash('jtc2024', 10)
  const admin = await prisma.user.create({
    data: {
      nome: 'Administrador JTC',
      email: 'admin@jtcengenharia.com.br',
      senha: senhaHash,
      cargo: 'Administrador',
    }
  })
  console.log('✅ Usuário admin criado')

  // CLIENTES
  const client1 = await prisma.client.create({
    data: {
      razaoSocial: 'Construtora Horizonte S.A.',
      nomeFantasia: 'Horizonte Construtora',
      cnpj: '12.345.678/0001-90',
      responsavel: 'Eng. Ricardo Almeida',
      telefone: '(11) 3456-7890',
      email: 'engenharia@horizonteconstrutora.com.br',
      endereco: 'Av. Paulista, 2500, 10º andar',
      cidade: 'São Paulo',
      estado: 'SP',
      segmento: 'Construção Civil',
      observacoes: 'Cliente estratégico. Obras de grande porte na região metropolitana.',
    },
  })

  const client2 = await prisma.client.create({
    data: {
      razaoSocial: 'Metalúrgica Fortes Ltda.',
      nomeFantasia: 'Fortes Metal',
      cnpj: '98.765.432/0001-11',
      responsavel: 'Paulo Fortes',
      telefone: '(11) 2345-6789',
      email: 'contato@fortesmetal.com.br',
      endereco: 'Rod. Anhanguera, km 45, Galpão Ind. 3',
      cidade: 'Campinas',
      estado: 'SP',
      segmento: 'Indústria Metalúrgica',
    },
  })

  const client3 = await prisma.client.create({
    data: {
      razaoSocial: 'Shopping Center Vitória S.A.',
      nomeFantasia: 'Shopping Vitória',
      cnpj: '45.678.901/0001-22',
      responsavel: 'Dra. Fernanda Costa',
      telefone: '(27) 3344-5566',
      email: 'operacoes@shoppingvitoria.com.br',
      endereco: 'Av. Nossa Senhora da Penha, 1500',
      cidade: 'Vitória',
      estado: 'ES',
      segmento: 'Comércio / Varejo',
    },
  })

  console.log('✅ Clientes criados')

  // SERVIÇOS
  const service1 = await prisma.service.create({
    data: {
      titulo: 'Projeto Elétrico Completo',
      categoria: 'Projetos',
      descricao: 'Elaboração de projeto elétrico completo conforme ABNT NBR 5410, incluindo dimensionamento de cargas, proteções, quadros elétricos e especificações técnicas.',
      escopoDetalhado: `O presente serviço compreende a elaboração do Projeto Elétrico Completo da edificação, abrangendo:\n\n• Levantamento e análise das cargas elétricas instaladas e previstas\n• Dimensionamento dos circuitos de iluminação e tomadas\n• Dimensionamento dos circuitos de força (equipamentos especiais)\n• Projeto dos Quadros de Distribuição (QD) e Quadro Geral de Baixa Tensão (QGBT)\n• Memorial descritivo e especificação de materiais\n• Diagrama unifilar geral e parciais\n• Planta baixa com locação dos pontos elétricos\n• Cálculo de curto-circuito e seletividade\n• ART de projeto registrada no CREA`,
      entregaveis: `• Projeto elétrico completo em formato PDF e DWG\n• Memorial de cálculo\n• Memorial descritivo\n• Diagrama unifilar\n• Lista de materiais quantificada\n• ART do projeto (Anotação de Responsabilidade Técnica)`,
      prazoPadrao: '25 dias úteis',
      valorBase: 8500.00,
      metodologia: `Nossa metodologia de projeto segue rigorosamente as normas técnicas brasileiras vigentes (ABNT NBR 5410, NBR 14136, NBR IEC 60364) e as diretrizes da concessionária local.\n\nO processo inclui reunião inicial para levantamento de dados, análise do memorial arquitetônico, desenvolvimento do anteprojeto para validação e elaboração do projeto executivo final.`,
      termos: `• O prazo de execução inicia após o recebimento de toda documentação necessária e aprovação do briefing técnico\n• Eventuais alterações de projeto solicitadas após aprovação do anteprojeto poderão implicar em ajuste de prazo e valor\n• A JTC Engenharia não se responsabiliza por informações incorretas fornecidas pelo contratante`,
    },
  })

  const service2 = await prisma.service.create({
    data: {
      titulo: 'Laudo Técnico de SPDA',
      categoria: 'Laudos Técnicos',
      descricao: 'Inspeção, avaliação e emissão de laudo técnico do Sistema de Proteção contra Descargas Atmosféricas (SPDA / para-raios), conforme ABNT NBR 5419.',
      escopoDetalhado: `O presente serviço compreende a avaliação técnica completa do SPDA, incluindo:\n\n• Inspeção visual detalhada de todos os captores, descidas e malha de terra\n• Medição de resistência de aterramento (norma < 10 Ω)\n• Verificação da continuidade elétrica de todo o sistema\n• Análise das condições de fixação e estado de conservação\n• Verificação da conformidade com a ABNT NBR 5419:2015\n• Identificação de não conformidades e riscos\n• Emissão de laudo técnico assinado por engenheiro habilitado`,
      entregaveis: `• Laudo Técnico completo com fotos e análises\n• Relatório de medições com resultados e limites normativos\n• ART do laudo registrada no CREA\n• Recomendações técnicas para correção de não conformidades`,
      prazoPadrao: '10 dias úteis',
      valorBase: 3500.00,
      metodologia: `A inspeção é realizada por engenheiro eletricista habilitado, utilizando equipamentos calibrados e certificados. Seguimos protocolo de inspeção visual, instrumental e documental, conforme diretrizes da ABNT NBR 5419:2015.`,
      termos: `• O laudo tem validade de 12 meses a partir da data de emissão\n• Acesso às áreas de inspeção deve ser providenciado pelo contratante`,
    },
  })

  const service3 = await prisma.service.create({
    data: {
      titulo: 'Prontuário de Instalações Elétricas – NR-10',
      categoria: 'Regularização',
      descricao: 'Elaboração do Prontuário de Instalações Elétricas exigido pela NR-10, garantindo conformidade legal e segurança dos trabalhadores.',
      escopoDetalhado: `Elaboração do Prontuário de Instalações Elétricas conforme NR-10, contemplando:\n\n• Projeto atualizado das instalações elétricas\n• Especificação dos equipamentos de proteção coletiva e individual\n• Procedimentos de segurança para trabalhos em eletricidade\n• Diagrama unifilar das instalações\n• Laudo de inspeção das instalações elétricas\n• Certificados dos equipamentos de proteção\n• Controle de manutenção periódica\n• ART de elaboração registrada no CREA`,
      entregaveis: `• Prontuário NR-10 completo em pasta organizada\n• Arquivo digital completo (PDF)\n• Planta das instalações elétricas atualizada\n• ART registrada no CREA`,
      prazoPadrao: '20 dias úteis',
      valorBase: 5500.00,
      metodologia: `Realizamos visita técnica inicial para levantamento as-built das instalações. Com base nos dados coletados, elaboramos toda a documentação exigida pela NR-10.`,
      termos: `• Documentos a serem fornecidos pelo contratante: CNPJ, planta baixa, licença de funcionamento\n• O prontuário deve ser revisado anualmente`,
    },
  })

  const service4 = await prisma.service.create({
    data: {
      titulo: 'Inspeção e Diagnóstico Elétrico',
      categoria: 'Manutenção',
      descricao: 'Inspeção técnica completa com termografia infravermelha, análise de qualidade de energia e relatório de diagnóstico com criticidade.',
      escopoDetalhado: `Serviço de inspeção técnica especializada incluindo:\n\n• Termografia infravermelha em quadros, painéis e conexões\n• Medição de qualidade de energia (tensão, corrente, harmônicos)\n• Verificação visual de fiação, calhas, dutos e equipamentos\n• Testes de funcionamento dos dispositivos de proteção\n• Verificação do sistema de aterramento\n• Relatório fotográfico com classificação de criticidade`,
      entregaveis: `• Relatório de Diagnóstico Elétrico com fotos termográficas\n• Planilha de não conformidades por criticidade\n• Orçamento estimado para correções\n• ART de inspeção registrada no CREA`,
      prazoPadrao: '7 dias úteis',
      valorBase: 4200.00,
      metodologia: `Utilizamos câmera termográfica e analisador de qualidade de energia calibrados. A inspeção é conduzida com a instalação em operação normal.`,
      termos: `• Acesso às áreas elétricas é de responsabilidade do contratante\n• Relatório entregue em até 5 dias úteis após a inspeção`,
    },
  })

  const service5 = await prisma.service.create({
    data: {
      titulo: 'Consultoria em Eficiência Energética',
      categoria: 'Consultoria',
      descricao: 'Análise da matriz energética, identificação de oportunidades de redução de custos e implantação de medidas de eficiência energética.',
      escopoDetalhado: `Consultoria técnica especializada em eficiência energética:\n\n• Análise das faturas de energia dos últimos 12 meses\n• Auditoria energética das instalações\n• Análise do enquadramento tarifário\n• Levantamento de cargas e perfil de consumo\n• Proposta de banco de capacitores\n• Proposta de substituição de iluminação por LED\n• Análise de viabilidade para geração solar fotovoltaica`,
      entregaveis: `• Relatório de Auditoria Energética\n• Análise tarifária com potencial de economia\n• Planilha de ROI das medidas propostas\n• Plano de ação priorizado`,
      prazoPadrao: '30 dias úteis',
      valorBase: 7800.00,
      metodologia: `Iniciamos com coleta de dados históricos de consumo e visita técnica de auditoria. Utilizamos software especializado para modelagem e simulação de cenários.`,
      termos: `• Acesso às faturas de energia e documentos da instalação são necessários\n• As estimativas de economia são baseadas nas condições levantadas durante a auditoria`,
    },
  })

  console.log('✅ Serviços criados')

  // PROPOSTA DE EXEMPLO
  const proposal = await prisma.proposal.create({
    data: {
      numero: 'JTC-2024-001',
      titulo: 'Proposta Técnico-Comercial – Projeto Elétrico Completo',
      status: 'ENVIADA',
      responsavelComercial: 'Eng. João T. Corrêa',
      valor: 45000.00,
      prazo: '25 dias úteis após aprovação',
      formaPagamento: '40% na assinatura do contrato, 30% na entrega do anteprojeto, 30% na entrega final',
      validade: '30 dias',
      dataProposta: new Date('2024-11-15'),
      observacoesInternas: 'Cliente estratégico. Desconto de 10% já aplicado. Possibilidade de ampliar para consultoria de eficiência energética.',
      clientId: client1.id,
      serviceId: service1.id,
      blocks: {
        create: [
          {
            tipo: 'apresentacao',
            ordem: 1,
            titulo: 'Apresentação da JTC Engenharia',
            conteudo: `A **JTC Engenharia** é uma empresa especializada em engenharia elétrica e soluções técnicas corporativas, com sólida atuação em projetos de grande porte para o setor industrial, comercial e de serviços.\n\nCom uma equipe formada por engenheiros e técnicos com vasta experiência de mercado, a JTC Engenharia oferece soluções completas que unem rigor técnico, conformidade normativa e excelência na entrega.\n\n**Nossos diferenciais:**\n• Engenheiros registrados no CREA com habilitação plena\n• Metodologia de trabalho estruturada e documentada\n• Prazo de entrega cumprido em 98% dos projetos\n• Suporte técnico pós-entrega incluído\n• Mais de 500 projetos entregues nos últimos 10 anos`,
            visivel: true,
          },
          {
            tipo: 'objetivo',
            ordem: 2,
            titulo: 'Objetivo da Proposta',
            conteudo: `A presente proposta técnico-comercial tem por objetivo apresentar à **Construtora Horizonte S.A.** as condições técnicas e comerciais para a prestação dos serviços de **Elaboração do Projeto Elétrico Completo** do empreendimento localizado na Av. Paulista, São Paulo/SP.\n\nO projeto será desenvolvido em estrita conformidade com:\n• **ABNT NBR 5410** – Instalações elétricas de baixa tensão\n• **ABNT NBR 14136** – Plugues e tomadas\n• **Requisitos da concessionária ENEL/SP**`,
            visivel: true,
          },
          {
            tipo: 'escopo',
            ordem: 3,
            titulo: 'Escopo dos Serviços',
            conteudo: `Os serviços contratados compreenderão:\n\n**1. LEVANTAMENTO DE DADOS**\nReunião técnica inicial para coleta de informações do empreendimento, análise dos projetos arquitetônicos e complementares disponíveis.\n\n**2. ANTEPROJETO ELÉTRICO**\nDesenvolvimento do conceito elétrico e prévia de layouts de quadros para validação.\n\n**3. PROJETO EXECUTIVO COMPLETO**\n• Plantas baixas com locação de todos os pontos elétricos\n• Diagrama unifilar geral e diagramas parciais dos quadros\n• Dimensionamento de todos os circuitos\n• Projeto do QGBT e Quadros de Distribuição\n• Memorial de cálculo completo\n\n**4. ART E ENTREGÁVEIS**\nEmissão da ART de projeto no CREA e entrega em PDF e DWG.`,
            visivel: true,
          },
          {
            tipo: 'metodologia',
            ordem: 4,
            titulo: 'Metodologia de Execução',
            conteudo: `**FASE 1 – Kickoff e Levantamento** (Dias 1-3)\nReunião inicial, coleta de documentos, definição de premissas técnicas.\n\n**FASE 2 – Anteprojeto** (Dias 4-12)\nDesenvolvimento técnico e apresentação para aprovação do cliente.\n\n**FASE 3 – Projeto Executivo** (Dias 13-22)\nDesenvolvimento completo de todas as pranchas e documentação.\n\n**FASE 4 – Revisão e Entrega** (Dias 23-25)\nRevisão interna de qualidade e entrega formal.`,
            visivel: true,
          },
          {
            tipo: 'investimento',
            ordem: 5,
            titulo: 'Investimento',
            conteudo: `Valor total: 45000`,
            visivel: true,
          },
          {
            tipo: 'condicoes',
            ordem: 6,
            titulo: 'Condições Comerciais',
            conteudo: `**Forma de Pagamento:**\n• 40% na assinatura do contrato – R$ 18.000,00\n• 30% na aprovação do anteprojeto – R$ 13.500,00\n• 30% na entrega final do projeto – R$ 13.500,00\n\n**Prazo de Execução:** 25 dias úteis após aprovação do briefing técnico.\n\n**Validade da Proposta:** 30 (trinta) dias corridos.\n\n**Responsável Técnico:** Eng. João T. Corrêa – CREA/SP 123.456`,
            visivel: true,
          },
          {
            tipo: 'encerramento',
            ordem: 7,
            titulo: 'Considerações Finais',
            conteudo: `A JTC Engenharia coloca-se à disposição para quaisquer esclarecimentos técnicos ou comerciais necessários.\n\nEstamos confiantes de que nossa proposta atende plenamente às necessidades da Construtora Horizonte S.A.\n\n**JTC Engenharia – Soluções Técnicas de Alta Performance**`,
            visivel: true,
          },
        ],
      },
    },
  })

  console.log('✅ Proposta de exemplo criada:', proposal.numero)
  console.log('\n🎉 Seed concluído com sucesso!')
  console.log('   - 3 clientes cadastrados')
  console.log('   - 5 serviços cadastrados')
  console.log('   - 1 proposta completa criada')
}

main()
  .then(async () => { await prisma.$disconnect() })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
