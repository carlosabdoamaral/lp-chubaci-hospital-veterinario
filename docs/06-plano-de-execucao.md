# 06. Plano de execução

Status: **aprovado por Carlos Amaral em 09/12/2026**, com os padrões propostos: só português, logo oficial com "Hospital Veterinário" em texto, contato provisório da clínica Rio Tavares, fotos de divulgação autorizadas para a demonstração, repositório `lp-chubaci-hospital-veterinario`, sem Instagram.

## 1. Resumo da empresa

Hospital veterinário da Dra. Kátia Chubaci, inaugurado em 08/12/2026 na Av. Afonso Delambert Neto, 556, Lagoa da Conceição. Nova unidade de uma marca com mais de 20 anos de clínicas e forte atuação social. Diferenciais confirmados pela imprensa: internação com acompanhante, nutrição clínica caseira, consultórios para felinos com manejo cat friendly, centro cirúrgico e diagnóstico no local. Não tem página no site, nem telefone, horário ou avaliações no Maps. Detalhes em `01-pesquisa-empresa.md`.

## 2. Identidade visual

A arquitetura do hospital (verde-petróleo, madeira, luz quente, árvore na recepção) vira a base visual; o logo cão e gato fica como assinatura afetiva. Detalhes em `02-identidade-visual.md`.

## 3. Paleta

Floresta `#24332F`, madeira `#8A5A33`, madeira clara `#D9BFA0`, creme `#F5F1EA`, marrom do logo `#3A1F0E` para texto, verde do logo `#5AA444` para detalhes e `#2F7A2A` para o botão principal.

## 4. Referências de mercado

Concorrentes (Vet Ilha, iPet, HVF) colocam WhatsApp e telefone no topo, se dizem 24h e falam de estrutura com superlativos; nenhum usa o acolhimento como eixo. Referências: Small Door (calma, CTA único repetido), Veros (seção felina concreta; superlativo a evitar), Maggie's (espaço como parte do cuidado). Detalhes em `03-pesquisa-mercado.md`.

## 5. Conceito criativo

"Ao seu lado": o tutor ao lado do pet na internação como fio narrativo; composições em pares, luz quente, linguagem da obra.

## 6 e 7. Arquitetura e justificativa

HTML, CSS e JS sem framework, uma página, sem build obrigatório, GitHub Pages via Actions. Vue descartado por não haver necessidade de reatividade. Detalhes em `04-arquitetura.md`.

## 8. Estrutura

Faixa de demonstração e cabeçalho com menu hambúrguer → Hero → Manifesto → Internação com acompanhante → Três cuidados → Diagnóstico → Para gatos → Quem cuida → Família Chubaci → Onde fica → Dúvidas → Chamada final e rodapé. Detalhes em `05-estrutura-site.md`.

## 9. Animações

Títulos por linha com máscara, abertura em arco da foto do hero, selo que gira na entrada e com a rolagem, preenchimento de texto ligado à rolagem, mudança de fundo na seção de internação, título fixo no diagnóstico, ilustração desenhada em linha, contadores, parallax sutil na fachada, microinterações nos botões e no menu. Respeita movimento reduzido.

## 10. Repositório

Nome proposto: `lp-chubaci-hospital-veterinario`, público, branch `main`, conta `carlosabdoamaral`. Material comercial interno não entra no repositório público. Estrutura em `04-arquitetura.md`.

## 11. Estratégia de subagentes

O projeto é uma página estática; a equipe é enxuta e cresce só se necessário.

| Momento | Agente | Por quê |
|---|---|---|
| Marco 0–2 (feito) | Pesquisador | Pesquisa de mercado em paralelo à pesquisa da empresa |
| Marco B | Tech Lead (eu) | Base, tokens e hero exigem decisões de direção de arte coesas; delegar aqui gera retrabalho |
| Marco B, em paralelo | Copywriter | Todo o texto visível, com regras do CFMV e só fatos do `01` |
| Marco C | Dev-frontend (1 agente), se o volume justificar | Seções a partir dos componentes e tokens já aprovados |
| Marco E | Verificador de fatos, auditor de acessibilidade, auditor de performance, em paralelo | Revisões independentes, sem editar código |
| Marco G | Tech Lead (eu) | Deploy e conferência no ar |
| Marco H | Comercial | Proposta em PDF, só após aprovação do site no ar |

Não será usado o agente de testes. Todo agente de desenvolvimento recebe a instrução explícita de não criar arquivos `.spec`, `.test` ou configurações de testes.

## 12. Marcos de execução

| Marco | Entrega | Aprovação |
|---|---|---|
| **A** | Pesquisa, identidade, mercado, arquitetura, estrutura (este pacote) | **Agora** |
| **B** | Repositório criado e informado; fotos e logo baixados e otimizados; tokens CSS; cabeçalho, menu hambúrguer e hero completos e animados; prévia local | Sim |
| **C** | Todas as seções com texto final e imagens | Sim |
| **D** | Animações e microinterações de todas as seções | Sim (pode ser revisado junto com E) |
| **E** | Responsividade em celular, tablet, notebook e desktop; revisão de fatos, acessibilidade e performance; correções | Sim |
| **F** | README e docs 07 a 10; workflow do GitHub Pages | Junto com G |
| **G** | Publicação no GitHub Pages e inspeção do endereço real | **Sim, antes da proposta** |
| **H** | Proposta comercial em PDF com base no arquivo do Trapiche das Ostras | Sim |

## 13. Critérios de aprovação

- Fidelidade: logo oficial sem alteração; somente fotos reais do hospital; nenhum fato sem fonte; alegações da empresa só como citação atribuída; nada da clínica apresentado como do hospital (avaliações, números).
- Conformidade CFMV (Resolução 1.649/2025): sem superlativo sem prova, sem promessa de resultado, sem preço; espaço reservado no rodapé para nome e CRMV do responsável técnico.
- Visual: hero impactante e diferente dos concorrentes; seções com composições distintas; tipografia e paleta conforme `02`.
- Conversão: WhatsApp, Ligar e Rota visíveis na primeira dobra e na barra fixa do celular.
- Técnica: responsivo nos quatro tamanhos; Lighthouse mobile ≥ 90 em performance e ≥ 95 em acessibilidade; sem erros no console; `noindex` e aviso de demonstração ativos.

## 14. Decisões pendentes de Carlos

1. Aprovar este plano (conceito, paleta, arquitetura, estrutura, marcos).
2. Idiomas: só português (proposto) ou também inglês/espanhol, já que a Lagoa recebe turistas?
3. Logo: usar o logo oficial "Clínica Veterinária" com "Hospital Veterinário" em texto ao lado (proposto) até recebermos o arquivo do hospital?
4. Contato provisório: usar o WhatsApp (48) 99972-8555 e o telefone (48) 3733-7770 da clínica Rio Tavares na demonstração?
5. Fotos: autoriza baixar as 4 fotos de divulgação da matéria (recepção, fachada, letreiro, mulher com filhote; ~2560×1440, origem static.ndmais.com.br) e o logo e o retrato da Dra. Kátia de chubaci.com.br?
6. Nome do repositório: `lp-chubaci-hospital-veterinario`?
7. Instagram: você sabe o perfil certo, ou pode entrar no Instagram/Facebook no navegador para eu ver o tour publicado em 08/12?
