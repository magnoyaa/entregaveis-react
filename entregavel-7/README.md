# Portfólio - entrega parcial

Esse é o começo do meu portfólio, feito com React, Tailwind e React Router. Por enquanto tem as páginas Home, Sobre e Projetos, um Header com o menu e o botão de trocar de tema, e um Footer com meu contato. O tema claro e escuro funciona em todo o app com Context API e a escolha fica salva no `localStorage`. A página de Projetos mostra alguns projetos meus e também busca meus repositórios públicos do GitHub pela API.

Dentro de `src` as pastas são `components` (Header, Footer, Layout, Button e Card), `pages` (as três páginas), `services` (o `api.js` com a função de fetch), `contexts` (o `ThemeContext`) e `hooks` (o `useRepositorios`). É uma versão parcial do projeto final.

Pra rodar: `npm install` e `npm run dev`.

## Reflexão

Separar as pastas ajuda muito quando o projeto vai crescendo. Os componentes reutilizáveis, como o Button e o Card, ficam num lugar só e dá pra usar em várias páginas sem copiar código. As páginas só juntam esses componentes de acordo com cada rota. E a lógica da API fica no `services`, então se a URL ou o jeito de buscar os dados mudar, eu altero em um arquivo só, em vez de procurar em todos os componentes. Também fica mais fácil de achar as coisas, de corrigir bug e de trabalhar em equipe.
