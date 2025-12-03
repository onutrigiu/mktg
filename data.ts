import { SectionData } from './types';

// Helper to create questions easily
const createQ = (id: string, q: string, opts: string[], corr: number, exp: string) => ({
  id,
  question: q,
  options: opts,
  correct: corr,
  explanation: exp
});

export const ae2Data: SectionData = {
  id: 'ae2',
  title: 'Atividade de Estudo 2',
  questions: [
    createQ('ae2-1', 
      "Uma empresa brasileira de alimentos saudáveis deseja lançar uma linha de snacks funcionais. A equipe decide aplicar segmentação comportamental. Assinale a alternativa que melhor representa a aplicação correta dessa segmentação:",
      [
        "Focar nos consumidores de alta renda, considerando que eles estão dispostos a pagar mais.",
        "Segmentar o mercado considerando características demográficas, como idade e gênero.",
        "Lançar um único snack com todos os benefícios possíveis para atender a todos.",
        "Priorizar o lançamento em supermercados de grande porte.",
        "Dividir o mercado em grupos com base nos benefícios que cada grupo busca, criando produtos específicos."
      ],
      4,
      "A segmentação comportamental divide os compradores com base em seus conhecimentos, atitudes, usos ou respostas a um produto. A divisão por 'benefícios buscados' é uma forma clássica dessa segmentação (Kotler & Armstrong)."
    ),
    createQ('ae2-2',
      "Uma empresa de alimentos funcionais lança um snack proteico dos EUA no Brasil. Pesquisas mostram que brasileiros valorizam apelo natural e preço. Qual a estratégia mais adequada?",
      [
        "Ajustar o produto em termos de preço, sem modificar sabores.",
        "Focar na publicidade digital e redes sociais apenas.",
        "Manter exatamente o mesmo produto e comunicação dos EUA.",
        "Investir em segmentação psicográfica apenas.",
        "Realizar adaptação do produto (sabores/porções) às preferências locais, mantendo o branding, mas ajustando ao comportamento brasileiro."
      ],
      4,
      "A adaptação do produto é essencial quando se entra em mercados internacionais com culturas alimentares diferentes. O consumidor brasileiro tem preferências específicas (sabor, naturalidade) que diferem do mercado norte-americano."
    ),
    createQ('ae2-3',
      "Sobre os tipos de mercados (potencial, disponível, alvo, atendido), analise as afirmativas:\nI. Mercado disponível refere-se ao segmento real onde a empresa vende.\nII. Mercado atendido inclui consumidores com interesse e renda, mas limitados por leis.\nIII. Mercado potencial é composto por todos com interesse e renda.\nIV. Mercado-alvo é o segmento específico que a empresa escolhe focar.\nÉ correto o que se afirma em:",
      [
        "I, apenas.",
        "II e IV, apenas.",
        "III e IV, apenas.",
        "I, II e III, apenas.",
        "I, II, III e IV."
      ],
      2,
      "A afirmativa III define corretamente o mercado potencial e a IV o mercado-alvo. O mercado disponível (I) são os que têm interesse, renda e *acesso*. O mercado atendido (II) é a parte do mercado qualificado que a empresa decide atacar."
    ),
    createQ('ae2-4',
      "Sobre Marketing Sensorial e de Experiência:\nI. Marketing sensorial usa aromas, cores, etc.\nII. Marketing de experiência busca interações memoráveis.\nIII. Compartilham o objetivo de conexão emocional.\nIV. Sensorial foca na vivência global, experiência em estímulos específicos.\nÉ correto o que se afirma em:",
      [
        "I e IV, apenas.",
        "II e III, apenas.",
        "II e IV, apenas.",
        "I, II e III, apenas.",
        "II, III e IV, apenas."
      ],
      3,
      "As afirmativas I, II e III estão corretas. A IV inverte ou confunde os conceitos: o marketing sensorial foca nos estímulos (sentidos), enquanto o de experiência foca na vivência global e memorável."
    ),
    createQ('ae2-5',
      "Sobre o impacto das cores no marketing sensorial de alimentos, assinale a correta:",
      [
        "O amarelo é associado à alegria e energia, estimulando o apetite.",
        "O azul evoca fome intensa e urgência.",
        "O verde sugere artificialidade.",
        "O preto é usado para transmitir baixo custo.",
        "O vermelho é associado apenas a alimentos frios."
      ],
      0,
      "Cores quentes como amarelo e vermelho são conhecidas por estimular o apetite e evocar energia/alegria. O azul geralmente suprime o apetite ou é associado a higiene/frio."
    ),
    createQ('ae2-6',
      "Qual tipo de pesquisa de marketing investiga evoluções nas preferências e usa análise de mídias sociais para detectar novos padrões (ex: glúten-free)?",
      [
        "Pesquisas de comportamento de compra.",
        "Pesquisas de tendências de consumo.",
        "Pesquisas de produto.",
        "Pesquisas de segmentação.",
        "Pesquisas de preferências do consumidor."
      ],
      1,
      "A pesquisa de tendências de consumo foca em identificar padrões emergentes e mudanças no comportamento ao longo do tempo, como a busca por produtos sem glúten ou à base de plantas."
    ),
    createQ('ae2-7',
      "Sobre o conceito e papel do marketing:\nI. Objetivo é criar relacionamentos duradouros.\nII. Produtos ajustados tornam a venda natural.\nIII. É um processo social e administrativo de troca de valor.\nIV. Foco é apenas vender e lucrar a qualquer custo.\nÉ correto o que se afirma em:",
      [
        "IV, apenas.",
        "I e IV, apenas.",
        "II e III, apenas.",
        "I, II e III, apenas.",
        "I, II, III e IV."
      ],
      3,
      "As afirmativas I, II e III refletem a visão moderna de marketing (Kotler). A IV está incorreta pois o marketing não é apenas vendas/propaganda, mas a criação de valor."
    ),
    createQ('ae2-8',
      "Uma clínica analisa estilo de vida, personalidade e valores para criar grupos de clientes. Qual segmentação é essa?",
      [
        "Geográfica.",
        "Psicográfica.",
        "Demográfica.",
        "Por benefício.",
        "Comportamental."
      ],
      1,
      "A segmentação psicográfica divide os consumidores com base em classe social, estilo de vida ou características de personalidade."
    ),
    createQ('ae2-9',
      "Sobre a pesquisa de marketing:\nI. Identifica oportunidades e nichos inexplorados.\nPORQUE\nII. É uma ferramenta estratégica que antecipa tendências e prevê demandas.\nAssinale a opção correta:",
      [
        "As asserções I e II são verdadeiras, e a II é uma justificativa correta da I.",
        "As asserções I e II são verdadeiras, mas a II não é uma justificativa correta da I.",
        "A asserção I é verdadeira e a II é falsa.",
        "A asserção I é falsa e a II é verdadeira.",
        "As asserções I e II são falsas."
      ],
      0,
      "Ambas as asserções são verdadeiras. A pesquisa permite identificar nichos (I) justamente porque fornece dados para antecipar tendências e entender a demanda (II)."
    ),
    createQ('ae2-10',
      "Sobre necessidades, desejos e demandas:\n'Um norte-americano quer um Big Mac, um habitante de Papua Nova Guiné quer cará'. Isso exemplifica:",
      [
        "Desejos são únicos e biológicos.",
        "Marketing cria necessidades.",
        "Demanda independe de recursos.",
        "Necessidades fisiológicas básicas podem se expressar em desejos diferentes conforme a cultura.",
        "Necessidades humanas são criadas pelo marketing."
      ],
      3,
      "A necessidade é a privação básica (fome). O desejo é a forma que essa necessidade assume moldada pela cultura e personalidade."
    )
  ]
};

export const ae3Data: SectionData = {
  id: 'ae3',
  title: 'Atividade de Estudo 3',
  questions: [
    createQ('ae3-1',
      "A empresa NatVax reuniu um pequeno grupo de consumidores em uma sala para discutir embalagens e compartilhar opiniões em tempo real. Que tipo de pesquisa é essa?",
      [
        "Survey.",
        "Grupo focal (Focus Group).",
        "Entrevista em profundidade.",
        "Observação não participante.",
        "Entrevistas semiestruturadas."
      ],
      1,
      "O Grupo Focal consiste em reunir um pequeno grupo de pessoas para discutir um tema sob a mediação de um moderador, permitindo interação e feedback qualitativo."
    ),
    createQ('ae3-2',
      "Sobre as estratégias competitivas de Porter (Liderança em Custos, Diferenciação, Foco), analise:\nI. Foco pode combinar custos ou diferenciação em nicho restrito.\nII. Liderança em custos visa maior participação via preços baixos.\nIII. Diferenciação investe em desempenho superior/qualidade.\nIV. Risco da diferenciação é surgimento de concorrentes com custos menores.\nÉ correto o que se afirma em:",
      [
        "I e IV, apenas.",
        "II e III, apenas.",
        "II e IV, apenas.",
        "I, II e III, apenas.",
        "Todas as alternativas (I, II, III, IV)."
      ],
      4,
      "Todas as afirmativas descrevem corretamente as estratégias genéricas de Michael Porter conforme a literatura de marketing."
    ),
    createQ('ae3-3',
      "Nutricionistas no cenário digital:\nI. Publicidade influencia escolhas (muitas vezes produtos não saudáveis).\nPORQUE\nII. Para contrabalançar, nutricionistas devem usar dados científicos e educar o público.\nAssinale a correta:",
      [
        "As asserções I e II são verdadeiras, mas a II não é justificativa da I.",
        "A asserção I é falsa.",
        "As asserções I e II são verdadeiras, e a II é uma justificativa (ou consequência lógica de ação) da I.",
        "A asserção I é verdadeira e a II é falsa.",
        "Ambas falsas."
      ],
      0,
      "Ambas são verdadeiras. A II é a resposta ética ao problema apresentado na I, mas não a 'causa' da I. A relação é de problema-solução, não causa-efeito direto no sentido estrito, mas no contexto da questão, ambas são verdadeiras e correlacionadas."
    ),
    createQ('ae3-4',
      "Sobre amostragem em pesquisa:\nI. Estratificada é para população totalmente homogênea (Falso).\nII. Amostragem permite generalizar conclusões.\nIII. Aleatória simples reduz vieses.\nIV. Estratificada divide em grupos homogêneos (estratos).\nÉ correto o que se afirma em:",
      [
        "I e IV.",
        "II e III.",
        "III e IV.",
        "I, II e III.",
        "II, III e IV."
      ],
      4,
      "A afirmativa I é falsa. A amostragem estratificada é usada quando a população é heterogênea e precisa ser dividida em subgrupos homogêneos para garantir representatividade."
    ),
    createQ('ae3-5',
      "Sobre cultura e comportamento do consumidor:\nI. Aceitação do produto depende do alinhamento com valores culturais.\nPORQUE\nII. Fatores culturais são influências distantes e irrelevantes (Falso).\nAssinale a correta:",
      [
        "I e II verdadeiras.",
        "I verdadeira, II falsa.",
        "I falsa, II verdadeira.",
        "Ambas falsas.",
        "I e II verdadeiras, sem relação."
      ],
      1,
      "A cultura é uma influência profunda e direta. A asserção II é falsa ao dizer que são influências distantes/irrelevantes ou que se limitam apenas a grupos pequenos; a cultura é abrangente."
    ),
    createQ('ae3-6',
      "Teorias de marketing de alimentos:\nI. Marketing nutricional foca na educação sobre nutrientes.\nII. Marketing social, sensorial e nutricional ajudam escolhas conscientes.\nIII. Marketing sensorial usa 5 sentidos.\nIV. Marketing social visa escolhas saudáveis/sustentáveis.\nÉ correto o que se afirma em:",
      [
        "IV apenas.",
        "I e IV.",
        "II e III.",
        "I, II e III.",
        "I, II, III e IV."
      ],
      4,
      "Todas as definições estão corretas e descrevem as vertentes do marketing aplicadas à nutrição."
    ),
    createQ('ae3-7',
      "Sobre o Plano de Marketing:\nI. Plano tático detalha ações específicas.\nII. Plano tático é mais operacional.\nIII. Plano estratégico inclui SWOT, segmentação, longo prazo.\nIV. Plano estratégico define visão de longo prazo.\nÉ correto o que se afirma em:",
      [
        "II apenas.",
        "I e IV.",
        "III e IV.",
        "I, II e III.",
        "I, II, III e IV."
      ],
      4,
      "Todas as afirmativas distinguem corretamente o planejamento estratégico (longo prazo, direção) do tático (curto prazo, ações específicas, 4Ps)."
    ),
    createQ('ae3-8',
      "Neuromarketing:\nI. Permite criar campanhas eficazes compreendendo respostas inconscientes.\nPORQUE\nII. Dispensa pesquisas tradicionais pois o cérebro é mais preciso (Falso).\nAssinale a correta:",
      [
        "I e II verdadeiras.",
        "I e II verdadeiras, sem relação.",
        "I verdadeira, II falsa.",
        "I falsa, II verdadeira.",
        "Ambas falsas."
      ],
      2,
      "A asserção I é verdadeira. A II é falsa porque o neuromarketing não dispensa as pesquisas tradicionais; ele as complementa."
    ),
    createQ('ae3-9',
      "Posicionamento do profissional:\nI. Posicionamento deve ser consistente, único e imutável (Falso - pode evoluir).\nPORQUE\nII. Objetivo é criar identidade clara que ressoe com o público.\nAssinale a correta:",
      [
        "I e II verdadeiras.",
        "I e II verdadeiras, sem relação.",
        "I verdadeira, II falsa.",
        "I falsa, II verdadeira.",
        "Ambas falsas."
      ],
      3,
      "A asserção I é falsa pois o posicionamento não é imutável; ele pode e deve ser ajustado conforme o mercado muda (reposicionamento). A II é verdadeira."
    ),
    createQ('ae3-10',
      "Considere uma empresa lançando snacks e aplicando os 4Cs (Cliente, Custo, Conveniência, Comunicação). Analise:\nI. Custo significa reduzir preço independente do valor (Falso).\nII. Comunicação deve enfatizar benefícios e histórias.\nIII. Foco no cliente permite identificar preferências.\nIV. Conveniência inclui facilitar acesso e embalagens práticas.\nÉ correto o que se afirma em:",
      [
        "I e IV.",
        "II e III.",
        "III e IV.",
        "I, II e III.",
        "II, III e IV."
      ],
      4,
      "A afirmativa I é falsa. Nos 4Cs, 'Custo' refere-se ao custo total para o cliente (incluindo tempo, esforço), não apenas baixar o preço do produto."
    )
  ]
};

export const bookData: SectionData[] = [
  {
    id: 'livro-1',
    title: 'Unidade 1: Introdução e Princípios',
    questions: [
      createQ('l1-1', "A essência do marketing, segundo Kotler e Keller (2018), é:", ["Vender a qualquer custo.", "Identificar e satisfazer necessidades.", "Criar produtos caros.", "Focar apenas na produção.", "Ignorar a concorrência."], 1, "O marketing trata de identificar e satisfazer necessidades humanas e sociais de forma lucrativa."),
      createQ('l1-2', "Os 4Ps do Marketing são:", ["Pessoas, Processos, Programas, Performance.", "Produto, Preço, Praça, Promoção.", "Planejamento, Pesquisa, Produção, Publicidade.", "Poder, Política, Parceria, Paixão.", "Preço, Praça, Propaganda, Público."], 1, "O mix de marketing clássico é composto por Produto, Preço, Praça (Distribuição) e Promoção."),
      createQ('l1-3', "Qual das opções NÃO é uma aplicação do marketing citada?", ["Bens e Serviços.", "Eventos e Experiências.", "Pessoas e Lugares.", "Ideias e Informações.", "Impostos e Taxas."], 4, "O marketing aplica-se a bens, serviços, eventos, experiências, pessoas, lugares, propriedades, organizações, informações e ideias.")
    ]
  },
  {
    id: 'livro-2',
    title: 'Unidade 2: Segmentação e 4Ps',
    questions: [
      createQ('l2-1', "A segmentação que divide o mercado com base em onde as pessoas vivem é:", ["Demográfica.", "Psicográfica.", "Geográfica.", "Comportamental.", "Socioeconômica."], 2, "A segmentação geográfica divide o mercado em unidades geográficas como nações, estados, regiões, cidades ou bairros."),
      createQ('l2-2', "A Geração Y, ou Millennials, é caracterizada por:", ["Nascidos antes de 1945.", "Forte presença em mídias sociais e ativismo.", "Preferência por rádio.", "Aversão à tecnologia.", "Foco exclusivo em preço."], 1, "Os Millennials (1979-1994) são marcados pela tecnologia, mídias sociais e preocupação com causas sociais/ambientais."),
      createQ('l2-3', "A segmentação psicográfica usa:", ["Idade e Renda.", "País e Cidade.", "Personalidade, estilo de vida e valores.", "Ocasião de compra.", "Grau de fidelidade."], 2, "A psicografia estuda o interior do consumidor: seus valores, estilo de vida e traços de personalidade.")
    ]
  },
  {
    id: 'livro-3',
    title: 'Unidade 3: Pesquisa de Marketing',
    questions: [
      createQ('l3-1', "Qual técnica de pesquisa envolve reunir um pequeno grupo para discussão moderada?", ["Survey.", "Observação.", "Grupo Focal.", "Dados secundários.", "Experimento."], 2, "Grupos focais (focus groups) reúnem 6 a 10 pessoas para discutir um produto ou conceito sob a direção de um moderador."),
      createQ('l3-2', "Para que serve a 'Observação de Campo'?", ["Para tabular dados estatísticos.", "Para observar como clientes interagem com produtos no ambiente real.", "Para criar logotipos.", "Para definir preços.", "Para contratar funcionários."], 1, "A pesquisa observacional coleta dados primários observando pessoas, ações e situações relevantes no local."),
      createQ('l3-3', "Consumidores com 'Consciência Nutricional' tendem a:", ["Comprar o mais barato.", "Ignorar rótulos.", "Buscar informações sobre nutrientes e benefícios à saúde.", "Preferir fast-food.", "Não se importar com a origem do alimento."], 2, "Consumidores conscientes buscam ativamente informações sobre a composição e benefícios dos alimentos.")
    ]
  },
  {
    id: 'livro-4',
    title: 'Unidade 4: Planejamento e Controle',
    questions: [
      createQ('l4-1', "Na análise SWOT, 'Forças' e 'Fraquezas' são fatores:", ["Externos.", "Internos.", "Futuros.", "Impossíveis de medir.", "Irrelevantes."], 1, "Forças e Fraquezas são fatores internos (controláveis) da empresa. Oportunidades e Ameaças são externos."),
      createQ('l4-2', "A estratégia de 'Liderança em Custos' de Porter visa:", ["Ter o produto mais caro.", "Produzir e distribuir a custos menores para ter preços competitivos.", "Focar em um nicho muito pequeno.", "Oferecer o produto mais luxuoso.", "Ignorar a concorrência."], 1, "A liderança em custos busca eficiência máxima para oferecer preços baixos e ganhar participação de mercado."),
      createQ('l4-3', "O que é uma 'Aliança Promocional'?", ["Fusão de empresas.", "Uma empresa promove o produto/serviço de outra.", "Compra de concorrentes.", "Guerra de preços.", "Contratação de funcionários."], 1, "Exemplo: uma rede de fast-food promovendo brinquedos de um filme (estúdio de cinema) em seus lanches.")
    ]
  },
  {
    id: 'livro-5',
    title: 'Unidade 5: Análise de Mercados',
    questions: [
      createQ('l5-1', "O que compõe a 'Demanda de Mercado'?", ["Apenas o desejo de compra.", "Volume total de vendas em uma área e período específicos.", "A produção total da fábrica.", "O estoque da empresa.", "O número de funcionários."], 1, "A demanda de mercado é o volume total que seria comprado por um grupo definido, em uma área geográfica, em um período de tempo."),
      createQ('l5-2', "O 'Mercado Disponível' é:", ["Quem tem interesse, renda e acesso.", "Quem já comprou.", "Quem não gosta do produto.", "O mercado global.", "A concorrência."], 0, "Mercado disponível é o conjunto de consumidores que possuem interesse, renda e acesso a uma oferta específica."),
      createQ('l5-3', "Fatores Culturais no comportamento de compra incluem:", ["Idade e Renda.", "Motivação e Percepção.", "Cultura, Subcultura e Classe Social.", "Família e Papéis.", "Preço e Produto."], 2, "Cultura, subcultura e classe social são as influências culturais fundamentais no comportamento do consumidor.")
    ]
  },
  {
    id: 'livro-6',
    title: 'Unidade 6: Plano de Marketing',
    questions: [
      createQ('l6-1', "Qual seção do plano de marketing apresenta uma visão geral rápida?", ["Análise Financeira.", "Resumo Executivo.", "Estratégia.", "Tática.", "Análise SWOT."], 1, "O Resumo Executivo abre o plano de marketing apresentando um breve resumo das principais metas e recomendações."),
      createQ('l6-2', "A 'Análise da Situação' no plano de marketing inclui:", ["Dados históricos, mercado, concorrentes e SWOT.", "Apenas o lucro desejado.", "A lista de funcionários.", "O design do logotipo.", "O preço final."], 0, "Essa seção fornece o contexto necessário, analisando o ambiente interno e externo antes de definir estratégias."),
      createQ('l6-3', "O que são 'Inovações Contínuas'?", ["Produtos que criam novos mercados.", "Melhorias e revisões de produtos existentes.", "Produtos que falharam.", "Cópias exatas da concorrência.", "Produtos sem marca."], 1, "A maioria das atividades de novos produtos dedica-se a melhorar produtos existentes (inovações contínuas) em vez de inovações radicais.")
    ]
  },
  {
    id: 'livro-7',
    title: 'Unidade 7: Plano de Negócios',
    questions: [
      createQ('l7-1', "A seção 'Missão' do plano de negócios define:", ["O lucro esperado.", "O propósito fundamental e a razão de ser da empresa.", "O endereço da empresa.", "O nome dos sócios.", "A cor do logotipo."], 1, "A missão articula o propósito da organização, seus valores e a direção que deseja seguir."),
      createQ('l7-2', "Para uma empresa de alimentos gourmet, a análise de 'Concorrentes' deve:", ["Ignorar outras marcas.", "Identificar marcas premium similares e seus pontos fortes/fracos.", "Focar apenas em fast-food.", "Copiar tudo que eles fazem.", "Não é necessária."], 1, "Conhecer a concorrência (direta e indireta) é vital para posicionar a empresa e destacar suas vantagens competitivas."),
      createQ('l7-3', "A seção de 'Viabilidade' serve para:", ["Encher o documento.", "Avaliar se a ideia é prática e tem potencial de sucesso financeiro/operacional.", "Escolher o nome da empresa.", "Contratar o marketing.", "Definir o uniforme."], 1, "A análise de viabilidade é a conclusão lógica que demonstra se o negócio deve ou não ser implementado com base nos dados.")
    ]
  },
  {
    id: 'livro-8',
    title: 'Unidade 8: Marketing Pessoal',
    questions: [
      createQ('l8-1', "O Marketing Pessoal foca em:", ["Vender produtos.", "Promover a imagem e qualidades do indivíduo no mercado.", "Criar logotipos empresariais.", "Gerenciar estoques.", "Análise financeira."], 1, "Marketing pessoal é a aplicação de ferramentas de marketing para promover o profissional, suas habilidades e imagem."),
      createQ('l8-2', "Em uma entrevista, o que é fundamental além da qualificação técnica?", ["Chegar atrasado.", "Postura, imagem pessoal e comunicação eficaz.", "Falar gírias.", "Ignorar a cultura da empresa.", "Não fazer perguntas."], 1, "A imagem, a comunicação não-verbal e o alinhamento cultural são decisivos na percepção do entrevistador."),
      createQ('l8-3', "Networking no marketing pessoal significa:", ["Vender produtos para amigos.", "Construir e cultivar uma rede de contatos profissionais.", "Passar o dia nas redes sociais.", "Pedir emprego para desconhecidos.", "Evitar eventos da área."], 1, "Networking é a construção de relacionamentos genuínos que podem gerar oportunidades e troca de conhecimentos.")
    ]
  },
  {
    id: 'livro-9',
    title: 'Unidade 9: Atuação do Nutricionista',
    questions: [
      createQ('l9-1', "O nutricionista no marketing de alimentos pode:", ["Promover produtos sem comprovação científica.", "Garantir que rótulos e alegações sejam precisos, claros e éticos.", "Ignorar as leis da ANVISA.", "Receber comissão por vendas casadas.", "Fazer propaganda enganosa."], 1, "O papel ético do nutricionista é assegurar a veracidade e o caráter educativo das informações nutricionais."),
      createQ('l9-2', "Sobre o Código de Ética e divulgação:", ["É permitido usar imagens de pacientes ('antes e depois') para autopromoção.", "É proibido garantir resultados exclusivos ou sensacionalistas.", "Pode-se prescrever marca única.", "O valor da consulta deve ser usado como propaganda.", "Não há regras."], 1, "O Código de Ética proíbe sensacionalismo, garantia de resultados (pois variam biologicamente) e uso indevido de imagem."),
      createQ('l9-3', "No equilíbrio de interesses (comercial vs saúde), o nutricionista deve:", ["Priorizar sempre o lucro da empresa.", "Atuar com integridade, defendendo a saúde pública e a sustentabilidade.", "Sair do mercado.", "Ignorar a ciência.", "Seguir apenas o que o marketing pede."], 1, "O desafio ético é conciliar o trabalho na indústria com a responsabilidade de promover a saúde e a sustentabilidade.")
    ]
  }
];