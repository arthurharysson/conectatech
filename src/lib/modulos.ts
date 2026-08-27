export type Questao = {
  pergunta: string
  alternativas: string[]
  correta: number
}

export type Modulo = {
  id: number
  titulo: string
  descricao: string
  videoUrl: string
  fotos: string[]
  quiz: Questao[]
}

export const modulos: Modulo[] = [
  {
    id: 1,
    titulo: 'Introdução à Informática',
    descricao:
      'Conheça a história dos computadores, os tipos existentes e como a tecnologia evoluiu ao longo dos anos.',
    videoUrl: 'https://www.youtube.com/embed/YLBSMJ13ZqI',
    fotos: ['/fotos/modulo1-historia.jpg', '/fotos/modulo1-tipos.jpg'],
    quiz: [
      {
        pergunta: 'Qual foi o primeiro computador eletrônico de grande escala?',
        alternativas: ['ENIAC', 'Apple I', 'IBM PC', 'Commodore 64'],
        correta: 0,
      },
      {
        pergunta: 'O que significa a sigla "CPU"?',
        alternativas: [
          'Central Processing Unit',
          'Computer Power Unit',
          'Control Processing Unit',
          'Core Processor Unit',
        ],
        correta: 0,
      },
      {
        pergunta: 'Qual desses é um exemplo de computador pessoal (PC)?',
        alternativas: ['Desktop', 'Mainframe', 'Supercomputador', 'Servidor'],
        correta: 0,
      },
      {
        pergunta: 'Em que década surgiram os primeiros computadores pessoais?',
        alternativas: ['1970', '1950', '1990', '2000'],
        correta: 0,
      },
      {
        pergunta: 'O que é o "bit"?',
        alternativas: [
          'A menor unidade de informação digital',
          'Um tipo de processador',
          'Um programa de computador',
          'Um tipo de memória',
        ],
        correta: 0,
      },
    ],
  },
  {
    id: 2,
    titulo: 'Processador (CPU)',
    descricao:
      'Entenda o que é o processador, como ele funciona, os principais modelos e as gerações de CPUs.',
    videoUrl: 'https://www.youtube.com/embed/0TV0uB0gQwQ',
    fotos: ['/fotos/modulo2-cpu.jpg', '/fotos/modulo2-socket.jpg'],
    quiz: [
      {
        pergunta: 'Qual é a função principal do processador (CPU)?',
        alternativas: [
          'Processar e executar instruções do computador',
          'Armazenar dados permanentemente',
          'Conectar dispositivos externos',
          'Controlar a alimentação elétrica',
        ],
        correta: 0,
      },
      {
        pergunta: 'O que significa "GHz" na especificação de um processador?',
        alternativas: [
          'Gigahertz — frequência de operação',
          'Gigabytes — capacidade de armazenamento',
          'Gigawatts — consumo de energia',
          'Gigatransistores — quantidade de núcleos',
        ],
        correta: 0,
      },
      {
        pergunta: 'Quais são as duas principais fabricantes de processadores para PCs?',
        alternativas: ['Intel e AMD', 'Samsung e LG', 'Apple e Microsoft', 'Nvidia e AMD'],
        correta: 0,
      },
      {
        pergunta: 'O que é um "núcleo" (core) no processador?',
        alternativas: [
          'Uma unidade de processamento independente dentro do chip',
          'O dissipador de calor do processador',
          'A velocidade máxima do processador',
          'O encaixe do processador na placa-mãe',
        ],
        correta: 0,
      },
      {
        pergunta: 'O que é a memória cache do processador?',
        alternativas: [
          'Uma memória ultrarrápida dentro do processador para dados frequentes',
          'Um tipo de memória RAM',
          'O armazenamento interno do processador',
          'O barramento de comunicação do processador',
        ],
        correta: 0,
      },
    ],
  },
  {
    id: 3,
    titulo: 'Memória RAM e Armazenamento',
    descricao:
      'Aprenda a diferença entre RAM, HD e SSD, e como escolher a capacidade certa para seu uso.',
    videoUrl: 'https://www.youtube.com/embed/vMNb-QGdQ9g',
    fotos: ['/fotos/modulo3-ram.jpg', '/fotos/modulo3-ssd-hd.jpg'],
    quiz: [
      {
        pergunta: 'O que significa a sigla "RAM"?',
        alternativas: [
          'Random Access Memory (Memória de Acesso Aleatório)',
          'Read And Memory',
          'Rapid Action Module',
          'Runtime Application Memory',
        ],
        correta: 0,
      },
      {
        pergunta: 'Qual é a principal diferença entre HD e SSD?',
        alternativas: [
          'SSD usa memória flash (sem partes móveis), HD usa discos magnéticos',
          'HD é mais rápido que SSD',
          'SSD armazena mais dados que o HD',
          'HD não precisa de energia para funcionar',
        ],
        correta: 0,
      },
      {
        pergunta: 'O que acontece com os dados da RAM quando o computador é desligado?',
        alternativas: [
          'São apagados permanentemente',
          'São salvos automaticamente no HD',
          'Ficam armazenados até a próxima liga',
          'São transferidos para o processador',
        ],
        correta: 0,
      },
      {
        pergunta: 'Qual unidade é usada para medir a capacidade de armazenamento?',
        alternativas: [
          'Gigabyte (GB) e Terabyte (TB)',
          'Gigahertz (GHz)',
          'Watts (W)',
          'Milissegundos (ms)',
        ],
        correta: 0,
      },
      {
        pergunta: 'Para um computador mais rápido no dia a dia, qual é mais importante?',
        alternativas: [
          'Ter SSD em vez de HD',
          'Ter mais portas USB',
          'Ter uma placa de vídeo melhor',
          'Ter um monitor maior',
        ],
        correta: 0,
      },
    ],
  },
  {
    id: 4,
    titulo: 'Placa-mãe e Conectores',
    descricao:
      'Conheça a placa-mãe, seus slots, portas, chipset e como o BIOS controla o hardware.',
    videoUrl: 'https://www.youtube.com/embed/1BGfTS1L2vk',
    fotos: ['/fotos/modulo4-placa-mae.jpg', '/fotos/modulo4-conectores.jpg'],
    quiz: [
      {
        pergunta: 'Qual é a função da placa-mãe no computador?',
        alternativas: [
          'Conectar e permitir comunicação entre todos os componentes do PC',
          'Armazenar os dados do sistema operacional',
          'Processar os gráficos do computador',
          'Controlar a energia do computador',
        ],
        correta: 0,
      },
      {
        pergunta: 'O que é o "socket" da placa-mãe?',
        alternativas: [
          'O encaixe onde o processador é instalado',
          'A entrada para o cabo de energia',
          'O slot para a memória RAM',
          'A porta para o monitor',
        ],
        correta: 0,
      },
      {
        pergunta: 'O que é o BIOS/UEFI?',
        alternativas: [
          'Firmware que inicializa o hardware antes do sistema operacional',
          'Um programa antivírus',
          'Um tipo de memória RAM',
          'Um conector de vídeo',
        ],
        correta: 0,
      },
      {
        pergunta: 'Para que serve o slot PCIe (PCI Express) na placa-mãe?',
        alternativas: [
          'Para instalar placas de vídeo e outros dispositivos de expansão',
          'Para conectar o teclado e mouse',
          'Para instalar a memória RAM',
          'Para encaixar o processador',
        ],
        correta: 0,
      },
      {
        pergunta: 'O que é o chipset da placa-mãe?',
        alternativas: [
          'Um conjunto de chips que gerencia a comunicação entre os componentes',
          'O processador principal do computador',
          'A bateria que mantém as configurações do BIOS',
          'O slot de memória RAM',
        ],
        correta: 0,
      },
    ],
  },
  {
    id: 5,
    titulo: 'Placa de Vídeo (GPU) e Periféricos',
    descricao:
      'Descubra como funciona a GPU, o papel do monitor e dos periféricos essenciais como teclado e mouse.',
    videoUrl: 'https://www.youtube.com/embed/n_3giDdhmLU',
    fotos: ['/fotos/modulo5-gpu.jpg', '/fotos/modulo5-perifericos.jpg'],
    quiz: [
      {
        pergunta: 'O que faz a Placa de Vídeo (GPU)?',
        alternativas: [
          'Processa e renderiza imagens para exibição no monitor',
          'Armazena jogos e programas',
          'Conecta a internet ao computador',
          'Controlar o volume do computador',
        ],
        correta: 0,
      },
      {
        pergunta: 'O que significa "resolução" de um monitor?',
        alternativas: [
          'A quantidade de pixels na tela (ex: 1920x1080)',
          'A velocidade de resposta do monitor',
          'O brilho máximo da tela',
          'O tamanho físico do monitor',
        ],
        correta: 0,
      },
      {
        pergunta: 'Qual conector é mais comum para ligar monitores modernos?',
        alternativas: ['HDMI', 'VGA', 'DVI', 'RCA'],
        correta: 0,
      },
      {
        pergunta: 'Qual é a principal diferença entre um teclado mecânico e um de membrana?',
        alternativas: [
          'O teclado mecânico tem switches individuais por tecla, sendo mais durável',
          'O teclado de membrana é mais caro',
          'O teclado mecânico não tem fio',
          'O teclado de membrana é mais rápido',
        ],
        correta: 0,
      },
      {
        pergunta: 'O que é DPI em um mouse?',
        alternativas: [
          'Dots Per Inch — sensibilidade de movimento do cursor',
          'Digital Processing Interface',
          'Data Per Input — velocidade de clique',
          'Display Per Interface — qualidade do sensor',
        ],
        correta: 0,
      },
    ],
  },
  {
    id: 6,
    titulo: 'Manutenção Preventiva',
    descricao:
      'Aprenda a manter seu computador funcionando bem com limpeza, cuidados e como identificar problemas comuns.',
    videoUrl: 'https://www.youtube.com/embed/Hs15gJiPW8Q',
    fotos: ['/fotos/modulo6-limpeza.jpg', '/fotos/modulo6-cuidados.jpg'],
    quiz: [
      {
        pergunta: 'Com que frequência recomenda-se fazer a limpeza interna de um computador desktop?',
        alternativas: [
          'A cada 6 meses a 1 ano',
          'A cada semana',
          'Apenas quando apresentar problemas',
          'Nunca é necessário',
        ],
        correta: 0,
      },
      {
        pergunta: 'O que pode acontecer se o processador superaquecer constantemente?',
        alternativas: [
          'Pode causar travamentos, danos permanentes e redução da vida útil',
          'O computador fica mais rápido',
          'Apenas aumenta o consumo de energia',
          'Não causa nenhum problema',
        ],
        correta: 0,
      },
      {
        pergunta: 'Qual ferramenta é recomendada para limpar o pó interno de um PC?',
        alternativas: [
          'Ar comprimido (lata ou compressor regulado)',
          'Aspirador de pó comum',
          'Pano molhado',
          'Vassoura',
        ],
        correta: 0,
      },
      {
        pergunta: 'O que é e para que serve a pasta térmica?',
        alternativas: [
          'Conduz calor entre o processador e o dissipador de calor',
          'Lubrifica as peças móveis do HD',
          'Protege o computador de vírus',
          'Melhora a velocidade da memória RAM',
        ],
        correta: 0,
      },
      {
        pergunta: 'O que pode causar superaquecimento em um computador?',
        alternativas: [
          'Acúmulo de poeira nos componentes e ventoinhas',
          'Ter muita memória RAM instalada',
          'Usar monitor de alta resolução',
          'Ter o computador em local iluminado',
        ],
        correta: 0,
      },
    ],
  },
]

export const questoesProvaFinal: Questao[] = [
  // Módulo 1
  {
    pergunta: 'Qual foi o primeiro computador eletrônico de grande escala criado?',
    alternativas: ['ENIAC', 'Apple II', 'IBM 360', 'UNIVAC'],
    correta: 0,
  },
  {
    pergunta: 'O que é um "byte"?',
    alternativas: ['8 bits', '4 bits', '16 bits', '1 bit'],
    correta: 0,
  },
  {
    pergunta: 'Qual tipo de computador cabe na palma da mão?',
    alternativas: ['Smartphone', 'Mainframe', 'Supercomputador', 'Servidor'],
    correta: 0,
  },
  // Módulo 2
  {
    pergunta: 'O que significa CPU?',
    alternativas: [
      'Central Processing Unit',
      'Computer Power Unit',
      'Core Processing Unit',
      'Central Power Unit',
    ],
    correta: 0,
  },
  {
    pergunta: 'Um processador com mais núcleos geralmente é mais eficiente para:',
    alternativas: [
      'Executar várias tarefas ao mesmo tempo (multitarefa)',
      'Consumir menos energia',
      'Usar menos memória RAM',
      'Armazenar mais dados',
    ],
    correta: 0,
  },
  {
    pergunta: 'O socket do processador é incompatível entre diferentes gerações porque:',
    alternativas: [
      'Cada geração pode ter design físico e pinagem diferentes',
      'Os fabricantes mudam o socket para vender mais',
      'A tensão elétrica é sempre diferente',
      'Não há incompatibilidade, todos os sockets são universais',
    ],
    correta: 0,
  },
  // Módulo 3
  {
    pergunta: 'Qual tipo de memória perde os dados ao desligar o computador?',
    alternativas: ['RAM', 'SSD', 'HD', 'Pen Drive'],
    correta: 0,
  },
  {
    pergunta: 'Um SSD é mais rápido que um HD pois:',
    alternativas: [
      'Usa memória flash sem partes mecânicas móveis',
      'Tem maior capacidade de armazenamento',
      'Usa cabos de maior velocidade',
      'É resfriado por ar comprimido',
    ],
    correta: 0,
  },
  {
    pergunta: 'Qual é a ordem crescente correta de capacidade de armazenamento?',
    alternativas: ['KB < MB < GB < TB', 'MB < KB < GB < TB', 'GB < MB < KB < TB', 'TB < GB < MB < KB'],
    correta: 0,
  },
  // Módulo 4
  {
    pergunta: 'Qual componente é considerado a "espinha dorsal" do computador?',
    alternativas: ['Placa-mãe', 'Processador', 'Memória RAM', 'Fonte de alimentação'],
    correta: 0,
  },
  {
    pergunta: 'A bateria CR2032 na placa-mãe serve para:',
    alternativas: [
      'Manter data/hora e configurações do BIOS mesmo desligado',
      'Alimentar o processador',
      'Fazer backup da memória RAM',
      'Carregar o SSD',
    ],
    correta: 0,
  },
  {
    pergunta: 'O que é o barramento (bus) na placa-mãe?',
    alternativas: [
      'Canal de comunicação entre os componentes do computador',
      'Um tipo de processador secundário',
      'Uma porta de conexão externa',
      'Um tipo de memória RAM',
    ],
    correta: 0,
  },
  // Módulo 5
  {
    pergunta: 'Uma GPU dedicada é recomendada principalmente para:',
    alternativas: [
      'Jogos, edição de vídeo e design gráfico',
      'Navegar na internet',
      'Escrever documentos',
      'Ouvir música',
    ],
    correta: 0,
  },
  {
    pergunta: 'O que significa "Hz" na especificação de um monitor?',
    alternativas: [
      'Taxa de atualização da tela (quadros por segundo)',
      'Brilho da tela em lumens',
      'Resolução da tela em pixels',
      'Contraste da tela',
    ],
    correta: 0,
  },
  {
    pergunta: 'Qual porta é usada para conectar dispositivos USB ao computador?',
    alternativas: [
      'USB (Universal Serial Bus)',
      'HDMI',
      'VGA',
      'PCIe',
    ],
    correta: 0,
  },
  // Módulo 6
  {
    pergunta: 'Por que é importante fazer manutenção preventiva no computador?',
    alternativas: [
      'Para prolongar a vida útil e manter o desempenho do equipamento',
      'Apenas para deixar o computador esteticamente limpo',
      'Para aumentar a velocidade da internet',
      'Para instalar novos programas',
    ],
    correta: 0,
  },
  {
    pergunta: 'O que pode acontecer se a pasta térmica secar completamente?',
    alternativas: [
      'O processador pode superaquecer e ser danificado',
      'O computador fica mais silencioso',
      'A memória RAM aumenta de velocidade',
      'Não há consequências',
    ],
    correta: 0,
  },
  {
    pergunta: 'Qual é a melhor forma de desligar o computador corretamente?',
    alternativas: [
      'Usar a opção "Desligar" do sistema operacional',
      'Apertar o botão de energia diretamente',
      'Puxar o cabo de energia da tomada',
      'Deixar em modo hibernação sempre',
    ],
    correta: 0,
  },
  {
    pergunta: 'Um no-break (UPS) serve para:',
    alternativas: [
      'Proteger contra quedas de energia e picos de tensão',
      'Aumentar a velocidade do computador',
      'Melhorar a qualidade do áudio',
      'Conectar mais dispositivos USB',
    ],
    correta: 0,
  },
  {
    pergunta: 'Ao limpar a tela do monitor, deve-se usar:',
    alternativas: [
      'Pano de microfibra levemente úmido',
      'Papel toalha comum',
      'Álcool puro diretamente na tela',
      'Detergente com água',
    ],
    correta: 0,
  },
]
