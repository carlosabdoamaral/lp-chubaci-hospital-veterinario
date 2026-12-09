# 10. Deploy e validação

## Publicação
- GitHub Pages via Actions (`.github/workflows/pages.yml`), a cada push na `main`.
- Publica só `index.html`, `robots.txt`, `site.webmanifest` e `assets/`. Docs, scripts e fotos originais ficam fora.
- Endereço: https://carlosabdoamaral.github.io/lp-chubaci-hospital-veterinario/

## Proteções de demonstração
- `noindex, nofollow` na página e `robots.txt` bloqueando tudo.
- Faixa no topo e aviso no rodapé: página de demonstração, não oficial.
- Contato provisório da clínica Chubaci Rio Tavares, identificado na página.

## Para virar produção
1. Receber do hospital: responsável técnico e CRMV-SC, telefone e WhatsApp próprios, horário, se atende urgência, confirmação da fachada.
2. Trocar contatos, remover faixa e avisos de demonstração, liberar `robots.txt` e tirar o `noindex`.
3. Domínio próprio (registro do cliente) com CNAME e HTTPS.
4. Rodar de novo as revisões de fatos e acessibilidade.
