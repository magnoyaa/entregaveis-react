# Portfólio - Antonio Magno

Esse é o meu portfólio, o projeto final da disciplina de Interfaces Dinâmicas e Reativas. Ele tem três páginas (Home, Sobre e Projetos), onde eu falo um pouco de mim, mostro projetos que participei e listo meus repositórios públicos do GitHub, que vêm direto da API do GitHub. Também dá pra trocar entre tema claro e escuro, e o site lembra a escolha. Tentei deixar o visual com um estilo de jogo, com bordas grossas, sombras duras e uma fonte pixelada nos títulos.

**Link do deploy:** (colocar aqui o link da Vercel)

## Prints

Desktop:

![Home no desktop](prints/desktop-home.png)

![Projetos no desktop](prints/desktop-projetos.png)

Celular:

![Home no celular](prints/mobile-home.png)

![Projetos no celular](prints/mobile-projetos.png)

## Tecnologias

Usei React com Vite, Tailwind CSS (versão 3) para o visual, React Router para as páginas e a API pública do GitHub para listar os repositórios. A fonte dos títulos é a Press Start 2P, instalada pelo pacote `@fontsource/press-start-2p`.

## Como rodar

Precisa ter o Node.js instalado. Dentro da pasta do projeto, rode `npm install` para instalar as dependências e depois `npm run dev`. O terminal mostra o endereço pra abrir no navegador, normalmente `http://localhost:5173`. Pra gerar a versão de produção é `npm run build`.

## Organização das pastas

Dentro de `src` ficam as pastas `components` (Header, Footer, Layout, Button, Card e Tag), `pages` (Home, Sobre e Projetos), `services` (o `api.js` com a função que busca os repositórios), `contexts` (o tema claro e escuro) e `hooks` (o `useRepositorios`). Em `public` tem o arquivo `_redirects`, e na raiz tem o `vercel.json`, que fazem os links diretos, tipo `/projetos`, funcionarem depois do deploy em vez de dar erro 404.

## Reflexão

Ter um projeto documentado e publicado no portfólio mostra que o projeto funciona de verdade e que eu sei terminar o que começo. Quem quiser ver só abre o link, sem instalar nada. Também mostra que eu sei organizar o código e explicar o que fiz.

O README é a primeira coisa que o recrutador lê porque é o que aparece logo na página do repositório no GitHub. Como ele tem pouco tempo, é ali que ele descobre o que é o projeto, quais tecnologias foram usadas e como rodar, antes de decidir se vai abrir o código.
