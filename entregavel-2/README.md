# Entregável 2 - Tailwind

Instalei o Tailwind no projeto do Vite e deixei o `content` do `tailwind.config.js` apontando pra pasta `src`. Fiz os componentes Button, Badge, Input e Alert e refiz o Card usando Tailwind. O Button, o Badge e o Alert mudam de cor pela prop `variant`.

As classes de cada variante ficam num objeto com o nome inteiro, porque o Tailwind não reconhece classe montada tipo `bg-${cor}-500`.

Pra rodar: `npm install` e `npm run dev`.

## Reflexão

A vantagem é que não preciso de arquivo CSS nem de inventar nome de classe, o estilo fica junto do componente e o CSS final só tem o que eu usei.

A desvantagem é que o className fica grande e bagunçado, no começo é difícil decorar as classes e quando repete muito acaba tendo que virar um componente.
