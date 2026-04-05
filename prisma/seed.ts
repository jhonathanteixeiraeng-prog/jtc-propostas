import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Iniciando seed do banco de dados...')

  // Limpar dados existentes
  await prisma.proposalBlock.deleteMany()
  await prisma.proposal.deleteMany()
  await prisma.client.deleteMany()
  await prisma.service.deleteMany()

  // ===========================
  // CLIENTES DE EXEMPLO
  // ===========================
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
      observacoes: 'Necessita regularização urgente das instalações elétricas conforme NR-10.',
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
      observacoes: 'Grande cliente. Demanda anual de manutenção preventiva e laudos periódicos.',
    },
  })

  console.log('✅ Clientes criados:', { client1: client1.razaoSocial, client2: client2.razaoSocial, client3: client3.razaoSocial })

  // ===========================
  // SERVIÇOS / MODELOS
  // ===========================
  const service1 = await prisma.service.create({
    data: {
      titulo: 'Projeto Elétrico Completo',
      categoria: 'Projetos',
      descricao: 'Elaboração de projeto elétrico completo conforme ABNT NBR 5410, incluindo dimensionamento de cargas, proteções, quadros elétricos e especificações técnicas.',
      escopoDetalhado: `O presente serviço compreende a elaboração do Projeto Elétrico Completo da edificação, abrangendo:

• Levantamento e análise das cargas elétricas instaladas e previstas
• Dimensionamento dos circuitos de iluminação e tomadas
• Dimensionamento dos circuitos de força (equipamentos especiais)
• Projeto dos Quadros de Distribuição (QD) e Quadro Geral de Baixa Tensão (QGBT)
• Memorial descritivo e especificação de materiais
• Diagrama unifilar geral e parciais
• Planta baixa com locação dos pontos elétricos
• Cálculo de curto-circuito e seletividade
• ART de projeto registrada no CREA`,
      entregaveis: `• Projeto elétrico completo em formato PDF e DWG
• Memorial de cálculo
• Memorial descritivo
• Diagrama unifilar
• Lista de materiais quantificada
• ART do projeto (Anotação de Responsabilidade Técnica)`,
      prazoPadrao: '25 dias úteis',
      valorBase: 8500.00,
      metodologia: `Nossa metodologia de projeto segue rigorosamente as normas técnicas brasileiras vigentes (ABNT NBR 5410, NBR 14136, NBR IEC 60364) e as diretrizes da concessionária local. 

O processo inclui reunião inicial para levantamento de dados, análise do memorial arquitetônico, desenvolvimento do anteprojeto para validação e elaboração do projeto executivo final.`,
      termos: `• O prazo de execução inicia após o recebimento de toda documentação necessária e aprovação do briefing técnico
• Eventuais alterações de projeto solicitadas após aprovação do anteprojeto poderão implicar em ajuste de prazo e valor
• A JTC Engenharia não se responsabiliza por informações incorretas fornecidas pelo contratante
• O projeto entregue é de propriedade intelectual da JTC Engenharia até o pagamento integral`,
    },
  })

  const service2 = await prisma.service.create({
    data: {
      titulo: 'Laudo Técnico de SPDA',
      categoria: 'Laudos Técnicos',
      descricao: 'Inspeção, avaliação e emissão de laudo técnico do Sistema de Proteção contra Descargas Atmosféricas (SPDA / para-raios), conforme ABNT NBR 5419.',
      escopoDetalhado: `O presente serviço compreende a avaliação técnica completa do Sistema de Proteção contra Descargas Atmosféricas (SPDA) da edificação, incluindo:

• Inspeção visual detalhada de todos os captores, descidas e malha de terra
• Medição de resistência de aterramento (norma < 10 Ω)
• Verificação da continuidade elétrica de todo o sistema
• Análise das condições de fixação e estado de conservação
• Verificação da conformidade com a ABNT NBR 5419:2015
• Identificação de não conformidades e riscos
• Emissão de laudo técnico assinado por engenheiro habilitado`,
      entregaveis: `• Laudo Técnico completo com fotos e análises
• Relatório de medições com resultados e limites normativos
• ART do laudo registrada no CREA
• Planta de locação do SPDA (quando disponível)
• Recomendações técnicas para correção de não conformidades`,
      prazoPadrao: '10 dias úteis',
      valorBase: 3500.00,
      metodologia: `A inspeção é realizada por engenheiro eletricista habilitado, utilizando equipamentos calibrados e certificados (terrômetro Minipa ET-4300 ou similar). Seguimos protocolo de inspeção visual, instrumental e documental, conforme diretrizes da ABNT NBR 5419:2015 e IEC 62305.`,
      termos: `• O laudo tem validade de 12 meses a partir da data de emissão
• Acesso às áreas de inspeção deve ser providenciado pelo contratante
• Medições realizadas conforme condições da planta na data da visita
• Eventuais ocultações de estrutura (laje, paredes) podem limitar a inspeção`,
    },
  })

  const service3 = await prisma.service.create({
    data: {
      titulo: 'Prontuário de Instalações Elétricas – NR-10',
      categoria: 'Regularização',
      descricao: 'Elaboração do Prontuário de Instalações Elétricas exigido pela Norma Regulamentadora NR-10, garantindo conformidade legal e segurança dos trabalhadores.',
      escopoDetalhado: `Elaboração do Prontuário de Instalações Elétricas conforme exigência da NR-10 (Segurança em Instalações e Serviços em Eletricidade), contemplando:

• Projeto atualizado das instalações elétricas (ou levantamento em campo)
• Especificação dos equipamentos de proteção coletiva e individual
• Procedimentos de segurança para trabalhos em eletricidade
• Diagrama unifilar das instalações
• Laudo de inspeção das instalações elétricas
• Certificados dos equipamentos de proteção
• Controle de manutenção periódica
• Identificação e sinalização de áreas e equipamentos
• ART de elaboração registrada no CREA`,
      entregaveis: `• Prontuário NR-10 completo em pasta/binder organizado
• Arquivo digital completo (PDF)
• Planta das instalações elétricas atualizada
• Memorial descritivo das condições de segurança
• ART registrada no CREA
• Checklist de verificação mensal`,
      prazoPadrao: '20 dias úteis',
      valorBase: 5500.00,
      metodologia: `Realizamos visita técnica inicial para levantamento as-built das instalações. Com base nos dados coletados, elaboramos toda a documentação exigida pela NR-10, revisamos com o cliente e entregamos o prontuário completo, pronto para apresentação em fiscalização.`,
      termos: `• Documentos a serem fornecidos pelo contratante: CNPJ, planta baixa, licença de funcionamento
• O prontuário deve ser revisado anualmente ou a cada alteração significativa nas instalações
• A JTC Engenharia disponibiliza suporte técnico por 90 dias após entrega`,
    },
  })

  const service4 = await prisma.service.create({
    data: {
      titulo: 'Inspeção e Diagnóstico Elétrico',
      categoria: 'Manutenção',
      descricao: 'Inspeção técnica completa das instalações elétricas com uso de termografia infravermelha, análise de qualidade de energia e emissão de relatório de diagnóstico.',
      escopoDetalhado: `Serviço de inspeção técnica especializada incluindo:

• Termografia infravermelha em quadros, painéis e conexões
• Medição de qualidade de energia (tensão, corrente, harmônicos, fator de potência)
• Verificação visual de fiação, calhas, dutos e equipamentos
• Testes de funcionamento dos dispositivos de proteção (DRs, disjuntores)
• Verificação do sistema de aterramento
• Análise de sobrecargas e dimensionamento inadequado
• Identificação de riscos de incêndio e choque elétrico
• Relatório fotográfico completo com classificação de criticidade`,
      entregaveis: `• Relatório de Diagnóstico Elétrico com fotos termográficas
• Relatório de qualidade de energia (quando incluído)
• Planilha de não conformidades por criticidade (alta/média/baixa)
• Orçamento estimado para correções
• ART de inspeção registrada no CREA`,
      prazoPadrao: '7 dias úteis',
      valorBase: 4200.00,
      metodologia: `Utilizamos câmera termográfica FLIR T400 (ou similar), analisador de qualidade de energia Fluke 435 e demais instrumentos calibrados. A inspeção é conduzida com a instalação em operação normal para capturar condições reais de funcionamento.`,
      termos: `• Acesso às áreas elétricas e autorização de operação da planta são de responsabilidade do contratante
• Inspeção realizada conforme condições da planta na data da visita
• Relatório entregue em até 5 dias úteis após a inspeção`,
    },
  })

  const service5 = await prisma.service.create({
    data: {
      titulo: 'Consultoria em Eficiência Energética',
      categoria: 'Consultoria',
      descricao: 'Análise da matriz energética da empresa, identificação de oportunidades de redução de custos e implantação de medidas de eficiência energética.',
      escopoDetalhado: `Consultoria técnica especializada em eficiência energética, com foco em redução de custos operacionais:

• Análise das faturas de energia dos últimos 12 meses
• Auditoria energética das instalações (iluminação, ar-condicionado, motores)
• Análise do enquadramento tarifário (THS, HFP, HP)
• Identificação de penalidades por fator de potência
• Levantamento de cargas e perfil de consumo
• Simulação de cenários de economia
• Proposta de banco de capacitores (correção do fator de potência)
• Proposta de substituição de iluminação por LED
• Análise de viabilidade para geração solar fotovoltaica`,
      entregaveis: `• Relatório de Auditoria Energética
• Análise tarifária com potencial de economia
• Planilha de ROI das medidas propostas
• Relatório de simulação solar (quando aplicável)
• Especificação técnica dos equipamentos recomendados
• Plano de ação priorizado`,
      prazoPadrao: '30 dias úteis',
      valorBase: 7800.00,
      metodologia: `Iniciamos com coleta de dados históricos de consumo e visita técnica de auditoria. Utilizamos software especializado de análise energética para modelagem do consumo e simulação de cenários. Apresentamos relatório executivo com retorno esperado de investimento (ROI) para cada medida proposta.`,
      termos: `• Acesso às faturas de energia e documentos da instalação são necessários para início do serviço
• As estimativas de economia são baseadas nas condições levantadas durante a auditoria
• Acompanhamento pós-implantação disponível como serviço adicional`,
    },
  })

  console.log('✅ Serviços criados:', {
    s1: service1.titulo,
    s2: service2.titulo,
    s3: service3.titulo,
    s4: service4.titulo,
    s5: service5.titulo,
  })

  // ===========================
  // PROPOSTA DE EXEMPLO
  // ===========================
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
      observacoesInternas: 'Cliente estratégico. Desconto de 10% já aplicado no valor final. Possibilidade de ampliar para consultoria de eficiência energética após aprovação desta proposta.',
      clientId: client1.id,
      serviceId: service1.id,
      blocks: {
        create: [
          {
            tipo: 'apresentacao',
            ordem: 1,
            titulo: 'Apresentação da JTC Engenharia',
            conteudo: `A **JTC Engenharia** é uma empresa especializada em engenharia elétrica e soluções técnicas corporativas, com sólida atuação em projetos de grande porte para o setor industrial, comercial e de serviços.

Com uma equipe formada por engenheiros e técnicos com vasta experiência de mercado, a JTC Engenharia oferece soluções completas que unem rigor técnico, conformidade normativa e excelência na entrega.

**Nossos diferenciais:**
• Engenheiros registrados no CREA com habilitação plena
• Metodologia de trabalho estruturada e documentada
• Prazo de entrega cumprido em 98% dos projetos
• Suporte técnico pós-entrega incluído
• Mais de 500 projetos entregues nos últimos 10 anos`,
            visivel: true,
          },
          {
            tipo: 'objetivo',
            ordem: 2,
            titulo: 'Objetivo da Proposta',
            conteudo: `A presente proposta técnico-comercial tem por objetivo apresentar à **Construtora Horizonte S.A.** as condições técnicas e comerciais para a prestação dos serviços de **Elaboração do Projeto Elétrico Completo** do empreendimento localizado na Av. Paulista, São Paulo/SP.

O projeto será desenvolvido em estrita conformidade com:
• **ABNT NBR 5410** – Instalações elétricas de baixa tensão
• **ABNT NBR 14136** – Plugues e tomadas
• **Portaria INMETRO** vigente sobre eficiência energética
• **Requisitos da concessionária ENEL/SP**`,
            visivel: true,
          },
          {
            tipo: 'escopo',
            ordem: 3,
            titulo: 'Escopo dos Serviços',
            conteudo: `Os serviços contratados compreenderão as seguintes atividades:

**1. LEVANTAMENTO DE DADOS**
Reunião técnica inicial para coleta de informações do empreendimento, análise dos projetos arquitetônicos e complementares disponíveis.

**2. ANTEPROJETO ELÉTRICO**
Desenvolvimento do conceito elétrico, prévia de layouts de quadros e principais circuitos para validação antes da execução final.

**3. PROJETO EXECUTIVO COMPLETO**
• Plantas baixas com locação de todos os pontos elétricos
• Diagrama unifilar geral e diagramas parciais dos quadros
• Dimensionamento de todos os circuitos (iluminação, tomadas e força)
• Projeto do QGBT e Quadros de Distribuição
• Memorial de cálculo completo
• Memorial descritivo e especificação de materiais

**4. ART E ENTREGÁVEIS**
Emissão da ART de projeto no CREA e entrega de todos os arquivos em formato PDF e DWG.`,
            visivel: true,
          },
          {
            tipo: 'metodologia',
            ordem: 4,
            titulo: 'Metodologia de Execução',
            conteudo: `Nossa metodologia é estruturada em fases claras e transparentes:

**FASE 1 – Kickoff e Levantamento** (Dias 1-3)
Reunião inicial, coleta de documentos, definição de premissas técnicas e assinatura do briefing.

**FASE 2 – Desenvolvimento do Anteprojeto** (Dias 4-12)
Desenvolvimento técnico do conceito, cálculos preliminares e apresentação para aprovação do cliente.

**FASE 3 – Projeto Executivo** (Dias 13-22)
Desenvolvimento completo de todas as pranchas, memoriais e documentação técnica.

**FASE 4 – Revisão e Entrega** (Dias 23-25)
Revisão interna de qualidade, consolidação dos entregáveis e entrega formal ao cliente.`,
            visivel: true,
          },
          {
            tipo: 'investimento',
            ordem: 5,
            titulo: 'Investimento',
            conteudo: `| Descrição | Valor |
|-----------|-------|
| Projeto Elétrico Completo – Empreendimento Av. Paulista | R$ 45.000,00 |
| **TOTAL** | **R$ 45.000,00** |

*Valores em Reais (R$). Impostos inclusos conforme legislação vigente.*`,
            visivel: true,
          },
          {
            tipo: 'condicoes',
            ordem: 6,
            titulo: 'Condições Comerciais',
            conteudo: `**Forma de Pagamento:**
• 40% na assinatura do contrato – R$ 18.000,00
• 30% na aprovação do anteprojeto – R$ 13.500,00
• 30% na entrega final do projeto – R$ 13.500,00

**Prazo de Execução:** 25 dias úteis após aprovação do briefing técnico e recebimento do sinal.

**Validade da Proposta:** 30 (trinta) dias corridos.

**Responsável Técnico:** Eng. João T. Corrêa – CREA/SP 123.456`,
            visivel: true,
          },
          {
            tipo: 'encerramento',
            ordem: 7,
            titulo: 'Considerações Finais',
            conteudo: `A JTC Engenharia coloca-se à disposição para quaisquer esclarecimentos técnicos ou comerciais necessários.

Estamos confiantes de que nossa proposta atende plenamente às necessidades da Construtora Horizonte S.A., e temos a certeza de que nossa expertise em projetos de engenharia elétrica contribuirá significativamente para o sucesso do empreendimento.

Aguardamos o retorno de V.Sas. para darmos início ao desenvolvimento deste importante projeto.

**JTC Engenharia – Soluções Técnicas de Alta Performance**`,
            visivel: true,
          },
        ],
      },
    },
  })

  console.log('✅ Proposta de exemplo criada:', proposal.numero)
  console.log('\n🎉 Seed concluído com sucesso!')
  console.log('📊 Resumo:')
  console.log('   - 3 clientes cadastrados')
  console.log('   - 5 serviços cadastrados')
  console.log('   - 1 proposta completa criada')
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
