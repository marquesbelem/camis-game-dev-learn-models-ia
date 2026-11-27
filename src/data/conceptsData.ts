import { ConceptSpec } from "@/types/game";

export const AI_CONCEPTS: ConceptSpec[] = [
  {
    id: "machine-learning",
    title: "Machine Learning (ML)",
    shortTag: "Previsão por Padrões",
    analogiaDev:
      "Em vez de escrever 500 `if/else` na mão, você entrega milhares de exemplos históricos para o algoritmo descobrir a regra matemática sozinho.",
    resumoSimples:
      "Machine Learning é a área da IA onde modelos aprendem padrões a partir de dados estruturados (tabelas, números, eventos) para prever resultados ou classificar itens — sem gerar texto criativo.",
    fluxoVisual: [
      {
        title: "1. Dados Históricos",
        detail: "Planilhas, logs de compras, métricas de uso ou transações rotuladas.",
        icon: "📊",
      },
      {
        title: "2. Treinamento",
        detail: "O algoritmo ajusta pesos matemáticos encontrando correlações nos dados.",
        icon: "⚙️",
      },
      {
        title: "3. Inferência Rápida",
        detail: "Recebe um dado novo e responde em milissegundos (ex.: 92% de chance de fraude).",
        icon: "⚡",
      },
    ],
    exemploNoDesenvolvimento:
      "Detectar fraude no checkout, prever cancelamento de assinatura (churn), recomendar produtos ou estimar tempo de entrega.",
    erroComumDeIniciante:
      "Chamar um LLM caro (como Opus ou Pro) para calcular um score numérico simples que um modelo clássico de ML (XGBoost/Regressão) resolveria em 2ms e quase custo zero.",
    quandoUsar:
      "Quando o problema envolve previsão numérica, classificação tabular ou detecção de anomalias em dados estruturados.",
  },
  {
    id: "pln",
    title: "Processamento de Linguagem Natural (PLN)",
    shortTag: "Ponte Humano ↔ Máquina",
    analogiaDev:
      "É o 'compilador' que transforma frases bagunçadas de seres humanos em estruturas que o software entende: tokens, intenções e vetores numéricos.",
    resumoSimples:
      "PLN (ou NLP) reúne técnicas para analisar, interpretar e estruturar linguagem humana — desde quebrar texto em tokens e extrair entidades até medir similaridade semântica com embeddings.",
    fluxoVisual: [
      {
        title: "1. Texto Bruto",
        detail: '"Meu boleto venceu ontem, preciso da 2ª via!"',
        icon: "💬",
      },
      {
        title: "2. Tokenização & Embeddings",
        detail: "O texto vira pedaços (tokens) e vetores numéricos que representam significado.",
        icon: "🧩",
      },
      {
        title: "3. Estrutura & Ação",
        detail: "Intenção: segunda_via_boleto | Sentimento: urgência.",
        icon: "🎯",
      },
    ],
    exemploNoDesenvolvimento:
      "Busca semântica na documentação, análise de sentimento em reviews, extração de datas/CPFs de contratos e roteamento de tickets.",
    erroComumDeIniciante:
      "Achar que busca por palavra-chave (`LIKE %termo%`) entende sinônimos. Embeddings de PLN entendem que 'carro' e 'automóvel' moram perto no espaço vetorial.",
    quandoUsar:
      "Sempre que seu software precisar entender, buscar por significado, resumir ou classificar linguagem humana.",
  },
  {
    id: "gen-ai-llms",
    title: "IA Generativa & LLMs",
    shortTag: "Criação & Raciocínio",
    analogiaDev:
      "Um autocompletar superinteligente treinado em bilhões de textos e códigos que prevê o próximo token com tanta precisão que consegue programar e raciocinar.",
    resumoSimples:
      "Large Language Models (como Claude e Gemini) são um subconjunto da IA Generativa especializados em gerar conteúdo novo (código, texto, JSON) dentro de uma Janela de Contexto limitada.",
    fluxoVisual: [
      {
        title: "1. Prompt + Contexto",
        detail: "Instruções + arquivos enviados dentro da Janela de Contexto (ex.: 1M tokens).",
        icon: "📥",
      },
      {
        title: "2. Previsão Probabilística",
        detail: "O modelo calcula os próximos tokens (influenciado pela Temperatura).",
        icon: "🧠",
      },
      {
        title: "3. Saída Gerada",
        detail: "Código novo, explicação ou plano estruturado — mas sujeito a alucinações se faltar base.",
        icon: "✨",
      },
    ],
    exemploNoDesenvolvimento:
      "Gerar componentes React, escrever testes automatizados, refatorar funções, revisar PRs e explicar código legado.",
    erroComumDeIniciante:
      "Acreditar que o LLM 'consulta um banco de dados de verdades'. Se ele não tiver a informação no contexto, pode inventar uma API inexistente (alucinação).",
    quandoUsar:
      "Para criação de código, raciocínio sobre texto/arquitetura, síntese, transformação de formatos e interfaces conversacionais.",
  },
  {
    id: "rag",
    title: "RAG (Retrieval-Augmented Generation)",
    shortTag: "Prova com Consulta",
    analogiaDev:
      "Em vez de tentar fazer o modelo decorar toda a documentação interna da empresa, você dá a ele um 'Google interno' para consultar antes de responder.",
    resumoSimples:
      "RAG combina busca semântica em uma base privada com a capacidade de síntese de um LLM. Ele recupera apenas os trechos relevantes e os injeta no prompt para evitar alucinações.",
    fluxoVisual: [
      {
        title: "1. Indexação (Offline)",
        detail: "Documentos são quebrados em chunks, viram embeddings e vão para um Banco Vetorial.",
        icon: "🗂️",
      },
      {
        title: "2. Busca Semântica (Retrieval)",
        detail: "A pergunta do usuário busca os trechos mais próximos no Banco Vetorial.",
        icon: "🔍",
      },
      {
        title: "3. Geração Aumentada",
        detail: "Pergunta + Trechos recuperados vão para o LLM, que responde citando a fonte real.",
        icon: "📚",
      },
    ],
    exemploNoDesenvolvimento:
      "Assistente de suporte que responde dúvidas sobre o manual interno do sistema, bot de onboarding sobre a wiki do time ou busca em milhares de PDFs.",
    erroComumDeIniciante:
      "Jogar 500MB de PDFs no prompt a cada pergunta (lento e caríssimo) ou usar RAG quando um único arquivo pequeno caberia direto no contexto.",
    quandoUsar:
      "Quando a base de conhecimento é privada, muda com frequência ou é grande demais para caber toda no prompt a cada requisição.",
  },
  {
    id: "ai-agents",
    title: "Agentes de IA (AI Agents)",
    shortTag: "Autonomia com Ferramentas",
    analogiaDev:
      "Um chatbot apenas conversa; um Agente tem mãos: ele usa terminal, lê arquivos, chama APIs, vê o erro no teste e corrige o próprio código em loop.",
    resumoSimples:
      "Um Agente de IA usa um LLM como cérebro para planejar passos, acionar ferramentas externas (Tools/Function Calling), observar o resultado real e iterar até atingir o objetivo.",
    fluxoVisual: [
      {
        title: "1. Perceber & Planejar",
        detail: "Entende a meta e decide qual ferramenta precisa chamar primeiro.",
        icon: "🧭",
      },
      {
        title: "2. Agir (Tools)",
        detail: "Executa busca, lê arquivo, roda `npm test` ou consulta uma API REST.",
        icon: "🛠️",
      },
      {
        title: "3. Observar & Iterar",
        detail: "Analisa a saída real da ferramenta; se deu erro, ajusta o plano e tenta de novo.",
        icon: "🔄",
      },
    ],
    exemploNoDesenvolvimento:
      "Agentes de coding autônomos que abrem uma issue, editam arquivos, rodam a suíte de testes, corrigem falhas e preparam o Pull Request.",
    erroComumDeIniciante:
      "Construir um Agente complexo em loop para uma tarefa linear simples que um fluxo fixo (workflow) com 1 chamada de LLM resolveria com mais previsibilidade.",
    quandoUsar:
      "Quando o número de passos depende do que vai acontecer em tempo de execução e exige interação com ferramentas externas.",
  },
];
