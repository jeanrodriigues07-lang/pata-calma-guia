# Pata Calma — Guia Completo de Adestramento por Raça

Site em React + Vite + TypeScript + Tailwind CSS com duas páginas:

| Rota | Página |
|---|---|
| `/` e `/advertorial` | Advertorial |
| `/oferta` e `/vendas` | Página de vendas |

## Como rodar

```bash
npm install
npm run dev      # desenvolvimento (http://localhost:8080)
npm run build    # build de produção em dist/
npm run preview  # pré-visualiza o build
```

`public/_redirects` (`/* /index.html 200`) já está pronto para hospedagem SPA (Netlify, Cloudflare Pages etc.).

## Onde trocar as coisas

- **Link do checkout (Cakto):** `src/config.ts` → `CHECKOUT_URL`.
  Enquanto o valor começar com `#` (hoje é `#checkout-cakto`), os botões de compra mostram o aviso
  "Prévia: link do checkout Cakto será inserido em breve". Quando você colocar a URL real, os botões passam a abrir o checkout.
  Preços, desconto e nome do produto também ficam em `src/config.ts`.
- **Imagens:** todas estão em `src/data/images.ts`. As atuais são provisórias; troque as URLs pelas imagens finais (MoriArt) mantendo as chaves.
- **Raças:** `src/data/breeds.ts` tem nome, plural, traço do cérebro e dor principal de cada uma das 10 raças.
- **Bônus:** `src/data/bonuses.ts`.

## Seletor de raça

A raça escolhida fica salva no navegador (localStorage) e adapta os textos das duas páginas.
Também dá para pré-selecionar pela URL, o que é útil para anúncios segmentados:
`/?raca=shih-tzu`, `/oferta?raca=labrador` (ids em `src/data/breeds.ts`).
