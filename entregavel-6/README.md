# Entregável 6 - Consumo de API

Fiz um buscador de Pokémon usando a PokeAPI. Quando o app abre, um `useEffect` chama a função assíncrona de busca e carrega o Pikachu. Depois dá pra buscar outro pelo nome ou número no formulário, e nesse caso a busca é chamada na função do submit. O app mostra um spinner enquanto carrega, uma mensagem de erro se falhar a conexão e um card do Tailwind com a imagem, os tipos, a altura e o peso quando dá certo. Se a API devolver 404, aparece uma mensagem de que o Pokémon não foi encontrado e um botão de Limpar que volta pra tela inicial da busca.

Pra rodar: `npm install` e `npm run dev`.

## Reflexão

Chamar a API é um efeito colateral, então o `useEffect` é o lugar certo. Se eu colocasse o fetch direto no corpo do componente, ele ia rodar a cada renderização, e como a resposta muda o estado e renderiza de novo, ia ficar em loop. Com o array de dependências vazio a busca roda uma vez só, quando o componente aparece na tela.

O `try/catch` pega os erros de rede, tipo sem internet, porque nesses casos o `fetch` dá erro. Já o 404 e o 500 o `fetch` não considera erro, ele só devolve a resposta. Por isso eu checo o `response.ok` e, se for falso, lanço um `Error` pra cair no `catch`. Assim o app trata os dois tipos de problema e mostra a mensagem certa pro usuário.
