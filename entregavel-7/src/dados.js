import incolor from './assets/incolor.png'

export const projetos = [
  {
    id: 1,
    titulo: 'Desenvolvedor de Visão Computacional - Granorte S.A.',
    periodo: 'abr. 2026 - jun. 2026',
    descricao:
      'Desenvolvimento de um sistema de visão computacional para reconhecimento automático de placas veiculares (ANPR), aplicado ao controle de entrada e saída de caminhões na empresa. Responsável pela coleta e rotulagem de imagens (dataset), treinamento e ajuste de modelo de detecção utilizando Roboflow, e execução/testes do modelo em ambiente Google Colab.',
    tags: ['Visão computacional', 'Roboflow'],
  },
  {
    id: 2,
    titulo: 'Projeto Adequa - STC MA',
    periodo: 'fev. 2026 - abr. 2026',
    descricao:
      'Participação no desenvolvimento do Adequa, uma plataforma voltada à centralização e organização de dados pessoais para apoiar a empresa na adequação à LGPD (Lei Geral de Proteção de Dados). Atuação no design de interface utilizando Figma e na construção da lógica do sistema em Python, contribuindo para a estruturação de fluxos de coleta, tratamento e centralização de informações sensíveis dentro dos princípios da lei.',
    tags: ['Python', 'Figma'],
  },
  {
    id: 3,
    titulo: 'Incolor',
    descricao: 'Jogo que eu fiz. Atuei na música e na ideia de game design.',
    tags: ['Game design', 'Música'],
    imagem: incolor,
  },
]
