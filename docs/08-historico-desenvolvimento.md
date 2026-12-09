# 08. Histórico de desenvolvimento

## 09/12/2026, Marco A (pesquisa e plano)
Pesquisa da empresa, identidade visual, mercado (agente pesquisador), arquitetura, estrutura e plano. Aprovado por Carlos com os padrões: só português, logo oficial com "Hospital Veterinário" em texto, contato provisório da clínica Rio Tavares, fotos de divulgação autorizadas, sem Instagram.

## 09/12/2026, Marco B (base e hero)
Repositório público criado. Fotos baixadas e otimizadas (AVIF, WebP, JPG). Fontes Fraunces e Figtree auto-hospedadas. Tokens CSS, cabeçalho, menu em tela cheia acessível e hero com abertura em arco e selo ligado à rolagem.

## 09/12/2026, Marco C (seções)
- Texto escrito pelo agente copywriter em `07-copy-secoes.md`, com fonte de cada fato e regras do CFMV.
- Seções implementadas: manifesto pintado pela rolagem, internação (fundo floresta), três cuidados em acordeão, diagnóstico com título fixo, gatos, quem cuida com contadores, família Chubaci, onde fica com parallax e mapa sob clique, dúvidas, chamada final, rodapé completo e barra fixa de contato no celular.
- Decisões:
  - A foto da fachada tem uma cruz luminosa "24h". Como o horário não está confirmado, a foto foi recortada para removê-la.
  - O botão "Agendar para o meu gato" virou "Perguntar sobre gatos", porque não está confirmado que o agendamento é feito pelo WhatsApp.
  - A foto da mulher com filhote aparece como detalhe na internação, com texto alternativo neutro e sem legenda que identifique a pessoa.
  - Números da trajetória atribuídos à ND Mais.
- Verificado no navegador em 1440 px e 375 px, sem rolagem horizontal e sem erros no console.

## 09/12/2026, Marcos D e E (animações, responsividade e revisões)
- Animações novas: gato desenhado em linha, fotos da internação e da Dra. Kátia reveladas por máscara. Selo do hero movido para o canto superior direito (colidia com o título em 1280 px).
- Fontes Fraunces recortadas (latin, eixos fixos): de 270 KB para 71 KB. Fallbacks ajustados para evitar deslocamento.
- Revisão de fatos: créditos e alt da fachada como "imagem de divulgação" (pode ser renderização), números da trajetória atribuídos à Dra. Kátia como na fonte, frases sobre exames e equipe suavizadas, resposta de urgência deixa claro que o telefone é da clínica Rio Tavares.
- Revisão de acessibilidade: nomes acessíveis no celular, contraste do manifesto e do texto sobre a fachada, acordeão oculto de verdade quando fechado, página utilizável sem JavaScript, aviso de nova aba, alvos de toque de 44 px, menu modal deixando o resto inerte.
- Lighthouse mobile local: performance 98, acessibilidade 100, boas práticas 100. SEO baixo de propósito (noindex de demonstração).
