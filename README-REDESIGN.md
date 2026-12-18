# Casa do Atirador — novo layout de referência

Este projeto foi atualizado visualmente com inspiração nos padrões de navegação da Bélica Militar, sem reproduzir sua marca ou conteúdo. Foram preservados o vídeo local `public/videos/hero.mp4`, o logo, as imagens originais, o tema claro/escuro, quatro categorias, os destaques, o WhatsApp flutuante e a responsividade.

## Testar

```sh
npm install
npm run dev
```

## Publicar GitHub Pages

```sh
npm run deploy
```

O `vite.config.js` já tem `base: '/Sistema-Casa-do-Atirador-Novo/'` e o `package.json` já possui `predeploy` e `deploy`.

## Observações

- Os cards de destaque são **ilustrativos**, não anunciam preços, estoque nem disponibilidade.
- O carrinho e a área de conta permanecem sem transação online.
- Confira os dados públicos de contato e a documentação antes de publicar.
- O novo CSS centraliza as personalizações em `src/styles/catalog-redesign.css`, carregado ao final em `src/main.jsx`.
