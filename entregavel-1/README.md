# Entregável 1 - React

Criei o projeto com o Vite e fiz os componentes Header, Footer, Card e Lista dentro de `src/components`. O Card recebe título e descrição por props e a Lista recebe um array de strings e mostra com `.map()`. O App junta tudo usando um Fragment.

Pra rodar: `npm install` e `npm run dev`.

## Reflexão

No jeito imperativo eu falo cada passo pro navegador, tipo pegar o elemento, criar outro e trocar o texto. No declarativo, que é o do React, eu só digo como a tela tem que ficar e o React atualiza sozinho.

O Virtual DOM é uma cópia da página que fica na memória. O React compara a cópia nova com a antiga e só muda no DOM real o que mudou, o que é mais rápido do que refazer a página inteira.
