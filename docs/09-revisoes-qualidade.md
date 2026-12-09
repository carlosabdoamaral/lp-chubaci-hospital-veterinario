# 09. Revisões e qualidade

Revisões feitas em 09/12/2026 por agentes independentes, sem editar o código. As correções foram aplicadas por quem desenvolveu e reconferidas.

## Fatos (verificador-fatos)
Conferência de todo texto visível, alt, metas e JSON-LD contra o doc 01, o doc 07, a matéria da ND Mais de 08/12/2026 e o site chubaci.com.br.
- Sem bloqueante para a demonstração.
- Corrigido: crédito e alt da fachada como imagem de divulgação; atribuição dos números à Dra. Kátia; frases de exames e equipe; telefone de urgência identificado como da clínica Rio Tavares; manchete da internação suavizada.
- Bloqueante para produção: responsável técnico e CRMV-SC no rodapé; confirmar se a fachada é foto ou renderização.

## Acessibilidade (auditor-acessibilidade, WCAG 2.2 AA)
axe-core em desktop e celular, Lighthouse, teclado, sem JavaScript e com movimento reduzido.
- Corrigido: nomes acessíveis no celular, contraste do manifesto e do texto sobre a fachada, acordeão oculto quando fechado, página utilizável sem JavaScript, aviso de nova aba, alvos de 44 px, menu modal com o resto inerte, foco ao navegar pelo menu, números decorativos ocultos do leitor.
- Não testado: leitor de tela real, zoom de 200% e alto contraste do Windows.

## Performance (auditor-performance e medição local)
- Fraunces recortada para latin com eixos fixos (270 KB para 71 KB), preload do itálico do título e fallbacks com size-adjust.
- Lighthouse mobile local: performance 98, acessibilidade 100, boas práticas 100, CLS 0, LCP 2,3 s, 236 KB.
