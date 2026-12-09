# 02. Identidade visual e direção de arte

Status: **aprovado em 09/12/2026.** Este sistema será reutilizado na landing page e na proposta comercial em PDF.

## 1. Análise da marca

### Fontes da análise

1. **Logo oficial** (chubaci.com.br, 425×482 PNG). Cores amostradas por pixel:
   - Marrom: `#4A240D` (também usado no CSS do site atual como `rgb(74, 36, 13)`).
   - Verde: `#5AA444` (faixa observada entre `#50A040` e `#60A848`).
   - Branco do contorno tipo adesivo.
2. **Arquitetura do hospital** (fotos de divulgação da inauguração). Cores amostradas:
   - Fachada verde-petróleo escura: em torno de `#2B3B3A` a `#4F6463`.
   - Madeira do teto e da fachada: `#6B4A2C` a `#8C5428`.
   - Paredes e bancos claros: branco quente / gelo, próximos de `#F3F1EC`.
   - Piso e balcão: cinza grafite médio, próximo de `#585D60`.
3. **Site atual:** as fontes (PT Sans, Raleway, PT Serif, Satisfy) vêm do tema WordPress da agência, não de um manual de marca. Não serão tratadas como tipografia oficial.

### Personalidade observada

- **Logo:** afetivo, ilustrado, quase infantil (cão e gato cartoon, letreiro arredondado). Comunica proximidade e causa.
- **Hospital:** arquitetura contemporânea, madeira natural, iluminação quente, árvore escultural na recepção, verde escuro sóbrio na fachada. Comunica calma, cuidado e estrutura.
- **Sensação desejada (brief):** "calma e clínica, sem ar de campanha de castração"; tom acolhedor.

### Leitura do diretor de arte

A identidade do hospital já existe, só não está no digital: ela está na obra. A direção proposta traduz a arquitetura para a tela e mantém o logo como assinatura afetiva. O verde vivo do logo vira cor de ação (pequena, pontual); o marrom do logo vira a cor do texto; o verde-petróleo e a madeira da fachada viram a base cromática premium.

## 2. Conceito criativo: "Ao seu lado"

O diferencial mais humano do hospital é o tutor poder ficar ao lado do animal na internação. O conceito usa isso como fio narrativo da página: o hospital ao lado do bairro, o tutor ao lado do pet, a equipe ao lado dos dois. Visualmente, isso se traduz em composições em pares (imagem e texto lado a lado, dois elementos que se aproximam na animação), na silhueta de cão e gato da fachada e em uma luz quente que atravessa a página como a da recepção ao entardecer.

## 3. Paleta cromática

| Token | Hex | Origem | Uso |
|---|---|---|---|
| `--c-forest` | `#24332F` | Fachada verde-petróleo (escurecida para contraste) | Fundos escuros, hero noturno, rodapé |
| `--c-forest-soft` | `#3E524D` | Fachada (tom médio) | Superfícies escuras secundárias, linhas |
| `--c-wood` | `#8A5A33` | Madeira do teto e da fachada | Detalhes, numerais, ilustrações de linha, hover |
| `--c-wood-light` | `#D9BFA0` | Madeira clara sob luz quente | Fundos de destaque suaves, divisores |
| `--c-cream` | `#F5F1EA` | Paredes e bancos claros | Fundo principal |
| `--c-paper` | `#FFFDF9` | Branco quente | Cartões, áreas de leitura |
| `--c-ink` | `#3A1F0E` | Marrom do logo (levemente escurecido) | Texto principal sobre fundo claro |
| `--c-ink-muted` | `#6E5A4C` | Marrom do logo dessaturado | Texto secundário |
| `--c-leaf` | `#5AA444` | Verde do logo | Selos, ícones, marcadores, foco |
| `--c-leaf-deep` | `#2F7A2A` | Verde do logo escurecido | Botão primário (texto branco com contraste AA) |

Contraste a validar na implementação (alvo WCAG 2.2 AA): `--c-ink` sobre `--c-cream`, branco sobre `--c-forest`, branco sobre `--c-leaf-deep`, `--c-ink-muted` sobre `--c-cream`. Todos os botões primários, inclusive o de WhatsApp, usam `--c-leaf-deep` (cerca de 5,3:1 com branco). O verde do logo `#5AA444` não será usado para texto sobre fundo claro (contraste insuficiente).

## 4. Tipografia

| Papel | Fonte | Motivo |
|---|---|---|
| Títulos | **Fraunces** (variável, serifada, eixo "soft") | Serifa editorial com terminais arredondados: dialoga com o logo arredondado sem ficar infantil; dá tom premium e humano |
| Texto e interface | **Instrument Sans** ou **Figtree** (decisão final no protótipo) | Sans humanista, legível em telas pequenas, neutra ao lado da serifa |
| Detalhes numéricos | Fraunces em itálico, números estilo antigo | Numeração de seções e dados (ex.: "30+ anos") |

Fontes do Google Fonts, auto-hospedadas em WOFF2 com `font-display: swap` e subconjunto latino.

Escala tipográfica fluida (`clamp`), razão aproximada 1,25 no celular e 1,333 no desktop:

| Token | Celular | Desktop |
|---|---|---|
| `--fs-display` | 2,75rem | 6rem |
| `--fs-h2` | 2rem | 3,5rem |
| `--fs-h3` | 1,375rem | 1,75rem |
| `--fs-body` | 1,0625rem | 1,125rem |
| `--fs-small` | 0,875rem | 0,9375rem |
| `--fs-eyebrow` | 0,75rem (caixa alta, espaçamento 0,14em) | 0,8125rem |

Altura de linha: 1,05 a 1,15 em títulos; 1,6 no texto. Largura de leitura máxima: 62 caracteres.

## 5. Espaçamento, grid e breakpoints

- Escala de espaço base 4 px: `4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 160`.
- Espaço vertical entre seções: `clamp(96px, 14vw, 180px)`.
- Grid de 12 colunas no desktop (máx. 1320 px, margens 48 px), 8 no tablet, 4 no celular (margens 20 px).
- Breakpoints: 480, 768, 1024, 1280, 1600 px. Layout pensado primeiro para o celular.

## 6. Tratamento de imagens

- Apenas fotos reais do hospital. Nada de banco de imagens.
- As fotos verticais da matéria vêm com bordas desfocadas em quadro 16:9: serão recortadas para mostrar só a área nítida.
- Recortes com máscara de cantos arredondados grandes (raio 28 a 40 px) ou formato de arco, ecoando os bancos curvos da recepção.
- Leve gradação quente (overlay `--c-forest` em multiplicação a 10–20% onde houver texto por cima). Sem filtros que alterem a realidade do ambiente.
- Formatos AVIF/WebP com `srcset`, carregamento preguiçoso fora da primeira dobra.

## 7. Componentes visuais

- **Botão primário:** fundo `--c-leaf-deep`, texto branco, raio total (pílula), altura 52 px, ícone à esquerda. Hover: leve elevação e brilho que corre da esquerda para a direita.
- **Botão secundário:** contorno 1,5 px `--c-ink`, fundo transparente; sobre fundo escuro, contorno creme.
- **Barra de contato fixa no celular:** três ações (WhatsApp, Ligar, Rota), fundo `--c-paper` com desfoque, aparece após o hero.
- **Selo "Aberto desde 08/12/2026":** círculo com texto em arco que gira uma vez na entrada e depois acompanha a rolagem (nada se move sozinho por mais de 5 s, conforme WCAG 2.2.2).
- **Linha de pata:** pequeno elemento gráfico em linha fina inspirado no ícone de pata da parede da recepção, usado como marcador e divisor. Não substitui nem altera o logo.
- **Cartões de exame:** lista tipográfica em duas colunas com divisores finos, não grade de cartões genéricos.
- **Bordas e sombras:** bordas 1 px `rgba(58,31,14,.12)`; sombras suaves e quentes, `0 20px 50px -20px rgba(36,51,47,.35)`.

## 8. Movimento

- Curva padrão: `cubic-bezier(.2, .7, .2, 1)`; durações 400–900 ms para entradas, 150–250 ms para interações.
- Entradas por revelação com máscara (clip-path) nas imagens e por linha nos títulos.
- Parallax sutil apenas nas fotos grandes (deslocamento máximo de 8%).
- Sem sequestro de rolagem. Com `prefers-reduced-motion`, tudo aparece sem deslocamento.

## 9. Logo: decisão pendente

O único arquivo oficial do logo diz "Clínica Veterinária". O hospital usa outra versão do nome ("Chubaci Hospital Veterinário") no letreiro e na fachada, mas não temos esse arquivo. Não vamos editar o logo da clínica para transformá-lo em logo do hospital, porque isso seria inventar uma marca.

Proposta para a demonstração: usar o logo oficial como está, acompanhado do texto "Hospital Veterinário" composto em tipografia do site ao lado (claramente separado do logo), e pedir o arquivo do hospital ao cliente.

## 10. Aplicação na proposta comercial (PDF)

O mesmo sistema vale para o PDF: capa com a foto da recepção ou da fachada noturna, títulos em Fraunces, textos na sans escolhida, fundo `--c-cream`, plano recomendado destacado em `--c-forest` com detalhe `--c-leaf`.
