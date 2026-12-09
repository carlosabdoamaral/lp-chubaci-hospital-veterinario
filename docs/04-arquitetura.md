# 04. Arquitetura técnica

Status: **aprovado em 09/12/2026.**

## Decisão: Opção B, HTML, CSS e JavaScript sem framework

### Justificativa

| Critério | Análise |
|---|---|
| Complexidade | Uma página, conteúdo estático, sem estado de aplicação, sem login, sem formulário com backend. As interações (menu, FAQ, mapa sob demanda, animações) cabem em poucos módulos JS |
| Manutenção | Arquivos HTML e CSS legíveis por qualquer desenvolvedor ou pela agência atual do cliente. Sem dependências para atualizar |
| Performance | Zero JS de framework. HTML entregue pronto, LCP depende só da foto do hero e das fontes. Meta: Lighthouse mobile ≥ 90 em performance e ≥ 95 em acessibilidade |
| SEO | Conteúdo no HTML desde o primeiro byte, sem necessidade de pré-renderização |
| Responsividade | CSS moderno (grid, container queries, `clamp`) resolve sem biblioteca |
| GitHub Pages | Publicação direta da pasta, sem etapa de build obrigatória |
| Futuro | Se o cliente quiser várias páginas, idiomas ou blog, a estrutura migra sem perda para Astro ou Vue SSG; os tokens e componentes CSS são reaproveitados |

Vue foi descartado porque nenhuma necessidade do projeto exige reatividade ou componentização elaborada; adicionaria build, hidratação e peso sem benefício para o visitante. O repositório `landing-template` não será usado como base.

## Pilha

- HTML5 semântico, uma página (`index.html`), idioma `pt-BR`.
- CSS com camadas (`@layer reset, tokens, base, layout, components, sections, motion, utilities`), propriedades personalizadas para os tokens, sem pré-processador.
- JavaScript em módulos ES nativos (`type="module"`), sem dependências:
  - `menu.js`: menu hambúrguer acessível (diálogo, foco preso, Esc fecha).
  - `reveal.js`: revelações por `IntersectionObserver`.
  - `motion.js`: parallax sutil e efeitos ligados à rolagem com `requestAnimationFrame`; usa CSS scroll-driven animations quando o navegador suportar.
  - `split-text.js`: divide títulos em linhas e palavras para a entrada animada, preservando o texto acessível.
  - `contact-bar.js`: barra fixa de contato no celular.
  - `map.js`: carrega o mapa só após clique (evita cookies de terceiros antes do consentimento).
- Fontes: Fraunces e a sans escolhida, auto-hospedadas em WOFF2, com `preload` da fonte do título.
- Imagens: convertidas uma vez para AVIF e WebP em 3 larguras (640, 1280, 1920) com um script local de conversão (sharp via `npx`), arquivos finais versionados no repositório. O script não roda no deploy.

## Estrutura do repositório

O repositório contém apenas o site e a documentação técnica. Material comercial interno não é versionado, porque o repositório é público.

```
lp-chubaci-hospital-veterinario/
├── index.html
├── 404.html
├── robots.txt               (Disallow: / enquanto for demonstração)
├── site.webmanifest
├── assets/
│   ├── css/
│   │   ├── tokens.css       (cores, tipografia, espaço, movimento)
│   │   ├── base.css
│   │   ├── layout.css
│   │   ├── components.css
│   │   ├── sections.css
│   │   └── motion.css
│   ├── js/                  (módulos listados acima + main.js)
│   ├── fonts/
│   ├── img/                 (fotos otimizadas, logo, og-image)
│   └── icons/               (SVG inline sprite, favicon)
├── scripts/
│   └── optimize-images.mjs  (uso local, opcional)
├── docs/                    (01 a 10)
├── .github/workflows/pages.yml
└── README.md
```

Não haverá arquivos ou configurações de testes automatizados. A validação é visual e funcional no navegador.

## SEO, metadados e acessibilidade

- `title`, `description`, `canonical`, Open Graph e Twitter Card com imagem 1200×630 feita a partir da foto da recepção.
- JSON-LD `VeterinaryCare` com nome, endereço, coordenadas e link do mapa. Telefone e horário só entram quando confirmados.
- **Demonstração:** `<meta name="robots" content="noindex, nofollow">`, `robots.txt` bloqueando tudo e faixa visível "Demonstração. Não é o site oficial". Removidos apenas na versão de produção aprovada pelo cliente.
- WCAG 2.2 AA: hierarquia de títulos, foco visível, contraste verificado, alvos de toque ≥ 44 px, `prefers-reduced-motion`, textos alternativos descritivos, link "pular para o conteúdo".

## Deploy

GitHub Pages via GitHub Actions (`actions/upload-pages-artifact` + `actions/deploy-pages`), publicando a raiz do repositório. Caminhos relativos em todos os recursos, para funcionar em `https://carlosabdoamaral.github.io/lp-chubaci-hospital-veterinario/` e depois em domínio próprio sem alteração.

## Medição

Na demonstração, sem analytics nem cookies. Em produção, se contratado, GA4 com consentimento e eventos por CTA (WhatsApp, Ligar, Rota), conforme a skill de analytics.
