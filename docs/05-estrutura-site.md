# 05. Estrutura da landing page

Status: **aprovado em 09/12/2026.** Conceito: "Ao seu lado" (ver 02-identidade-visual.md).

A página é uma narrativa em dez momentos. Cada um tem composição própria; nenhuma seção repete a estrutura da anterior.

## 0. Faixa de demonstração e cabeçalho

- Faixa fina no topo: "Demonstração de página do hospital. Não é o site oficial."
- Cabeçalho transparente sobre o hero, que ganha fundo creme com desfoque ao rolar.
- Esquerda: logo oficial + "Hospital Veterinário" em texto. Direita: botão "WhatsApp" compacto e **menu hambúrguer** (obrigatório), que abre um painel em tela cheia verde-floresta com os links das seções em Fraunces grande, endereço e as três ações de contato.

## 1. Hero: "Hospital veterinário na Lagoa da Conceição"

- Composição assimétrica: título enorme em Fraunces ocupando a coluna esquerda, quebrado em três linhas que entram uma a uma; à direita, a foto da recepção dentro de uma máscara em arco que se abre na entrada (clip-path).
- Selo circular que gira uma vez na entrada e depois só acompanha a rolagem: "Aberto desde 08·12·2026 · Lagoa da Conceição".
- Apoio: "Internação com você ao lado do seu pet."
- Ações: "Falar no WhatsApp" (primário) e "Ver como chegar" (secundário).
- Rodapé do hero: três informações curtas em linha (Internação com acompanhante · Área para felinos · Diagnóstico no local) e indicação de rolagem.

**Motivo para rolar:** a pergunta implícita "como assim, ao meu lado?".

## 2. Manifesto "Ao seu lado"

- Fundo creme, uma única frase longa em Fraunces que vai sendo "pintada" de marrom palavra a palavra conforme a rolagem.
- Abaixo, citação curta e atribuída da Dra. Kátia sobre acolhimento humanizado (trecho da matéria, com fonte).

## 3. Internação com acompanhante (seção de destaque)

- Fundo verde-floresta escuro, mudança forte de atmosfera.
- Composição em par: foto grande à esquerda (recepção ou, quando o cliente enviar, foto real da internação) e texto à direita. A foto da mulher com filhote não será usada aqui, para não sugerir que ela é uma tutora acompanhante; vai para a seção de cuidado com texto alternativo neutro.
- Texto explica o que é: espaço para o tutor permanecer ao lado do animal durante a recuperação, reduzindo o estresse do paciente.
- Nota honesta: "Condições e horários de acompanhamento: consulte a equipe." (até o dono confirmar).
- Ação: "Perguntar sobre a internação" (WhatsApp com mensagem própria).

## 4. Três cuidados (lista editorial numerada)

Não é grade de cartões. São três linhas largas numeradas (01, 02, 03), separadas por divisores finos; ao passar o mouse ou tocar, cada linha expande e revela uma frase e um ícone em linha.

1. **Nutrição clínica:** alimentação caseira preparada sob medida por nutricionista veterinária, conforme o tratamento.
2. **Consultórios para felinos:** manejo cat friendly, separado da estrutura dos cães.
3. **Centro cirúrgico e internamento:** estrutura cirúrgica e clínica com equipe multidisciplinar.

## 5. Diagnóstico no local

- Composição tipográfica: título à esquerda fixo (sticky) enquanto a lista de exames rola à direita em duas colunas com divisores.
- Exames: radiografia, ultrassonografia, hemogasometria, hemograma completo, perfil bioquímico completo, exames laboratoriais, microscópio digital com visualização em vídeo.
- Frase de valor: resultados sem precisar levar o pet a outro endereço (formulação a validar pelo verificador de fatos).

## 6. Para gatos

- Seção curta e com personalidade: fundo madeira clara, ilustração em linha de um gato (decorativa, não substitui a marca), texto sobre consultórios exclusivos e manejo cat friendly.
- Ação: "Agendar para o meu gato".

## 7. Quem cuida: Dra. Kátia Chubaci

- Retrato oficial (dra-katia.png) em recorte arredondado, com o letreiro metálico da recepção como imagem de apoio.
- Trajetória em números com contagem animada, cada um com a fonte em nota: mais de 30 anos de atuação; clínicas há mais de 20 anos; CastraBus em todos os 295 municípios catarinenses (ND Mais); fundadora do IPA.
- Texto sobre a continuidade: o mesmo cuidado das clínicas, agora com estrutura hospitalar.

## 8. A família Chubaci

- Faixa discreta com as outras unidades (Rio Tavares, Pedra Branca, CastraBus) e link para chubaci.com.br. Reforça confiança sem misturar o posicionamento.

## 9. Onde fica

- Foto noturna da fachada em largura total, com parallax sutil e o endereço sobreposto.
- Bloco com endereço, CEP, botão "Abrir no Google Maps" e mapa carregado só ao clique.
- Horário: "Horário de atendimento: confirme pelo WhatsApp" até o dono informar.

## 10. Dúvidas frequentes

Acordeão acessível. Perguntas: Qual o horário? Atende urgência? Posso acompanhar meu pet na internação? Atende gatos separadamente? Como chegar e onde estacionar? Respostas só com fatos confirmados; o que não for confirmado direciona para o WhatsApp, sem inventar.

## 11. Chamada final e rodapé

- Chamada final: "O hospital abriu. A gente está ao seu lado." com as três ações.
- Rodapé verde-floresta: logo, endereço, contatos, links das seções, redes, espaço para nome e CRMV do responsável técnico (exigido pelo Art. 4 §3 da Resolução CFMV 1.649/2025; preencher quando o dono informar), crédito "Carlos Amaral | Engenheiro de Software" e aviso de demonstração.

## Elementos globais

- Barra fixa de contato no celular (WhatsApp, Ligar, Rota) após o hero.
- Mensagem padrão do WhatsApp: "Olá, quero informações sobre o hospital na Lagoa." e variações por seção.
- Número usado na demonstração: WhatsApp da clínica Rio Tavares (48) 99972-8555 e telefone (48) 3733-7770, sinalizados como provisórios (suposição S1).

## Animações planejadas

| Onde | Efeito |
|---|---|
| Hero | Título por linhas (slide-up com máscara), foto com abertura em arco, selo que gira na entrada e com a rolagem (sem loop), cabeçalho em fade |
| Manifesto | Preenchimento de cor palavra a palavra ligado à rolagem |
| Internação | Transição de fundo creme para floresta, foto com revelação lateral, texto em stagger |
| Três cuidados | Expansão das linhas no hover/toque, ícones desenhados em linha (stroke) |
| Diagnóstico | Título fixo, itens da lista em stagger |
| Gatos | Ilustração desenhada em linha ao entrar |
| Quem cuida | Contadores, retrato com revelação em máscara |
| Onde fica | Parallax sutil na fachada |
| Botões | Brilho que percorre o botão, ícone que desliza, microinteração de toque |
| Menu | Painel em cortina, links em stagger |

Tudo respeita `prefers-reduced-motion`. Nenhum sequestro de rolagem.
