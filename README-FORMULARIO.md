# Formulário online — Casa do Atirador

Nova seção `#formulario` incorporada ao fim da página, antes do rodapé.

- O componente fica em `src/sections/OnlineForm.jsx`.
- Estilos responsivos: `src/styles/online-form.css`.
- Menu principal e rodapé possuem link para o formulário.
- Endereço usado: https://docs.google.com/forms/d/e/1FAIpQLSf4OtFxnngb2k1ZLOJU5jQDaEixBifka-gRS1oKkh94xbIAEw/viewform
- A incorporação usa `?embedded=true`, com alternativa para abrir o formulário diretamente.

## Atenção

Não foi possível validar as perguntas e as permissões do Google Form, porque a página não foi acessível neste ambiente. Confira se ele está publicado e acessível a quem possui o link. O conteúdo interno é gerenciado pelo Google, não pelo código React.

## Executar

```bash
npm install
npm run dev
```

Para publicar no GitHub Pages após revisão:

```bash
git add .
git commit -m "Adiciona formulario Google Forms responsivo"
git push origin main
npm run deploy
```
