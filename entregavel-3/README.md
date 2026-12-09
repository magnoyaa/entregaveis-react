# Entregável 3 - useState

Fiz um contador e uma loja simples com carrinho e checkout, tudo com `useState` e Tailwind. No carrinho eu adiciono com `[...carrinho, produto]`, removo com `filter` e calculo o total com `reduce`. O botão de adicionar fica verde por 1 segundo. No checkout, se o nome estiver vazio o campo fica com borda vermelha e aparece uma mensagem de erro.

Pra rodar: `npm install` e `npm run dev`.

## Reflexão

Não dá pra fazer `carrinho.push(item)` porque isso muda o mesmo array, e o React só atualiza a tela quando percebe que o estado virou um valor novo. Com o push o array continua sendo o mesmo e a tela pode não atualizar.

O spread cria um array novo com os itens antigos mais o novo, sem mexer no antigo. Aí o React vê que mudou e renderiza de novo.
