# Chubaci Hospital Veterinário: landing page (demonstração)

Página de demonstração para o Chubaci Hospital Veterinário, inaugurado em 08/12/2026 na Lagoa da Conceição, em Florianópolis/SC. **Não é o site oficial**: tem `noindex`, `robots.txt` bloqueando tudo e uma faixa de aviso.

## Stack

HTML, CSS e JavaScript sem framework e sem etapa de build obrigatória. Detalhes e justificativa em [docs/04-arquitetura.md](docs/04-arquitetura.md).

## Rodar localmente

```bash
python -m http.server 5186
# abrir http://localhost:5186
```

## Estrutura

- `index.html`: página única.
- `assets/css/`: `tokens.css` (design tokens), `base.css`, `components.css`, `sections.css`, `motion.css`, organizados em `@layer`.
- `assets/js/`: módulos ES (`menu.js`, `reveal.js`, `split-text.js`, `motion.js`).
- `assets/img/`: fotos em AVIF, WebP e JPG, geradas por `scripts/optimize-images.mjs` (uso local, a partir de uma pasta `_raw/` não versionada).
- `docs/`: pesquisa, identidade visual, mercado, arquitetura, estrutura, plano e histórico.

## Fontes do conteúdo

Fatos e fotos vêm do site oficial chubaci.com.br e do material de divulgação publicado pela ND Mais em 08/12/2026. Ver [docs/01-pesquisa-empresa.md](docs/01-pesquisa-empresa.md). Telefone e WhatsApp usados são os da clínica Chubaci Rio Tavares, provisoriamente.

Carlos Amaral | Engenheiro de Software
