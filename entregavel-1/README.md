# Entregável 1 - React

Esse é o meu primeiro projeto em React, feito com o Vite. Limpei o que veio de exemplo e criei a pasta `src/components` com o Header, o Footer, o Card e a Lista, cada um na sua pasta. O App junta tudo e usa um Fragment (`<> </>`) pra ter um elemento só na raiz.

O Header e o Footer só mostram o título e o texto do rodapé. O Card recebe `titulo` e `descricao` por props e eu usei ele três vezes com textos diferentes. A Lista recebe um array de strings por props e usa o `.map()` pra criar um `<li>` pra cada item, com a `key` em cada um.

Pra rodar é só fazer `npm install` e depois `npm run dev`.

## Reflexão

No jeito imperativo, com JavaScript puro, eu tenho que falar pro navegador cada passo: pegar o elemento com `getElementById`, criar outro com `createElement`, mudar o texto e colocar no lugar certo. Quando a tela muda eu que preciso lembrar de atualizar cada parte do DOM, e isso vai ficando bagunçado conforme o projeto cresce.

No jeito declarativo, que é o do React, eu só descrevo como a tela tem que ficar de acordo com os dados e o React se vira pra atualizar. Na Lista, por exemplo, eu só digo que cada item do array vira um `<li>`, e se o array mudar a tela muda junto.

O Virtual DOM é uma cópia leve da página que o React guarda na memória. Quando algo muda, ele monta uma versão nova, compara com a antiga e vê o que mudou de verdade. Aí ele altera no DOM real só essas partes, em vez de refazer a página toda. Isso ajuda na performance porque mexer no DOM real é lento, então quanto menos mudança melhor.
