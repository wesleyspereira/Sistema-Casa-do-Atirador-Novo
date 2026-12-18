# Casa do Atirador — topo integrado à navegação

Nesta edição, o conteúdo da capa começa mais perto da barra de categorias, e a fotografia ocupa todo o lado direito do banner, sem painel separado ou margens no topo. Em telas pequenas, o espaçamento acima do título foi reduzido e a foto permanece logo depois do conteúdo.

## Arquivo alterado

- `src/styles/catalog-redesign.css` (novo bloco no final)

Foram preservados: Google Forms, WhatsApp flutuante, logo, menu, categorias, Destaques, rodapé e ativos originais. Não houve alteração em textos nem componentes React.

## Testar

```bash
npm install
npm run dev
```

## Publicação após conferir no navegador

```bash
git add .
git commit -m "Ajusta hero junto a navegacao e integra imagem da capa"
git push origin main
npm run deploy
```

> Caso os arquivos tenham sido copiados para seu repositório existente, não exclua a pasta `.git` do seu projeto.
