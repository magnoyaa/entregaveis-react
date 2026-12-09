# Entregável 3 - useState e interatividade

Nesse entregável eu fiz uma lojinha simples com `useState`, estilizada com Tailwind. Primeiro tem um contador com os botões de +1, -1 e zerar, que serviu pra eu entender como o React renderiza a tela de novo toda vez que o estado muda.

Depois tem a lista de produtos e o carrinho. O estado do carrinho fica no `App`, que é um array. Pra adicionar um item eu uso `setCarrinho([...carrinho, produto])` e pra remover uso `filter` pra criar um array novo sem o item escolhido. O total é calculado com `reduce` somando os preços. Quando clica em Adicionar o botão fica verde e mostra "Adicionado!" por 1 segundo.

Por último tem o checkout. Se o campo de nome estiver vazio quando clicar em Finalizar compra, o campo ganha uma borda vermelha e aparece a mensagem "O nome é obrigatório." Se estiver preenchido, aparece uma mensagem de sucesso e o carrinho é esvaziado.

Pra rodar é só fazer `npm install` e depois `npm run dev`.

## Reflexão

Não devemos mudar o estado direto, tipo `carrinho.push(item)`, porque o React decide se precisa atualizar a tela comparando o valor antigo do estado com o novo. Com o `push` eu altero o mesmo array que já existia, então pro React o estado continua sendo o mesmo e a tela pode não atualizar. Além disso, mexer direto no estado também pode causar bugs difíceis de achar, porque o valor antigo some e o React não passa pela função atualizadora.

O spread operator ajuda nisso porque `[...carrinho, item]` cria um array novo, copiando os itens que já estavam e colocando o novo no final, sem mexer no array antigo. Como é um array diferente, o React percebe que o estado mudou e renderiza de novo. Por isso o certo é sempre criar uma cópia e passar ela pra função atualizadora, como o `setCarrinho`.
