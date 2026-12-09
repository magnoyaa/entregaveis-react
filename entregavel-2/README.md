# Entregável 2 - Tailwind e componentes

Nesse entregável eu instalei o Tailwind CSS no projeto do Vite e criei uns componentes reutilizáveis: Button, Badge, Input, Card e Alert. O `tailwind.config.js` tem o `content` apontando pra pasta `src` (e pro `index.html`), senão o Tailwind não acha as classes que eu uso.

O Button, o Badge e o Alert recebem a prop `variant` e, de acordo com ela, mudam as cores. O Button tem `primary`, `secondary` e `danger`, o Badge tem `info`, `success`, `warning` e `danger`, e o Alert tem `success`, `error` e `warning`. O Input recebe `label`, `type` e `placeholder`. O Card da semana passada eu refiz usando as classes do Tailwind, e agora ele também aceita `children` pra eu poder colocar outros componentes dentro dele.

Pra escolher as classes eu fiz um objeto com uma string completa pra cada variante e pego a certa pela prop. Fiz assim porque o Tailwind só gera o CSS das classes que aparecem escritas inteiras no código, então algo como `bg-${cor}-500` não funciona.

Pra rodar é só fazer `npm install` e depois `npm run dev`.

## Reflexão

Uma vantagem do Tailwind é que eu estilizo direto no JSX, sem ficar pulando entre o componente e um arquivo CSS. Isso combina com componentização porque cada componente leva o próprio estilo junto. Também não preciso ficar inventando nome de classe, e o CSS final fica pequeno porque só entram as classes que eu realmente usei. Os valores de cor e espaçamento seguem um padrão, então os componentes ficam parecidos entre si.

A desvantagem é que o className fica grande e meio poluído, e no começo é difícil decorar os nomes das classes. Se eu repetir as mesmas classes em vários lugares dá retrabalho, e o jeito é virar um componente, como fiz aqui. Tem também a questão de que o HTML mistura estrutura e estilo, o que quem aprendeu CSS tradicional pode estranhar. Além disso, as classes dinâmicas precisam ser escritas inteiras, senão o Tailwind não reconhece.
