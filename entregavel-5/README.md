# Entregável 5 - React Router

Fiz um app com três páginas: Home, Listagem e Detalhes. Instalei o `react-router-dom` e configurei o `BrowserRouter`, o `Routes` e as `Route` no `App`. O `Layout` tem a NavBar fixa no topo e o `Outlet`, que mostra a página da rota atual. A NavBar usa `NavLink`, que deixa o link da página atual com outra cor, e fica em coluna no celular e em linha em telas maiores com o Tailwind.

A rota de detalhes é `/item/:id`. Na página eu uso o `useParams` pra pegar o id da URL, mostrar na tela e achar o item certo na lista.

Pra rodar: `npm install` e `npm run dev`.

## Reflexão

No HTML tradicional cada página é um arquivo `.html` diferente. Quando clico num link o navegador pede outro arquivo pro servidor e a página inteira recarrega.

Numa SPA existe só um `index.html` que carrega uma vez. O React Router olha a URL e troca o componente que aparece na tela, sem recarregar nada. Por isso a navegação é mais rápida e fluida, e dá pra manter o estado do app entre as páginas.
