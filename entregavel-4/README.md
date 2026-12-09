# Entregável 4 - Lifting state up e useEffect

Fiz um gerenciador de tarefas. O estado da lista de tarefas fica no `App`, que passa a função de adicionar pro `Formulario` e o array pra `Lista`, junto com a função de concluir a tarefa. O título da aba usa um `useEffect` e mostra quantas tarefas ainda estão pendentes. Tem também um componente `Tempo` com um `setInterval` que conta os segundos na página e limpa o timer no `return` do `useEffect`.

Pra rodar: `npm install` e `npm run dev`.

## Reflexão

Se eu não colocar o array de dependências, o `useEffect` roda depois de toda renderização. No caso do título não quebra nada, mas é um gasto à toa, e se o efeito mudasse algum estado podia entrar em loop infinito. Com `[]` ele roda só uma vez e com `[pendentes]` roda só quando esse valor muda.

No lifting state up o estado fica no componente pai, que é o que os dois filhos têm em comum. O pai manda os dados pra baixo por props, e também manda funções. Quando o usuário faz algo num filho, tipo adicionar uma tarefa, o filho chama a função que recebeu e o pai atualiza o estado. Aí o pai renderiza de novo e os filhos recebem os dados novos. Ou seja, os dados descem e os eventos sobem.
