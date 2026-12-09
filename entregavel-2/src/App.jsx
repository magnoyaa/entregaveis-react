import Button from './components/Button/Button'
import Badge from './components/Badge/Badge'
import Input from './components/Input/Input'
import Card from './components/Card/Card'
import Alert from './components/Alert/Alert'

function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-xl mx-auto flex flex-col gap-6">
        <h1 className="text-2xl font-bold text-gray-800">Biblioteca de componentes</h1>

        <Card titulo="Botões" descricao="O Button muda de cor de acordo com a prop variant.">
          <div className="flex gap-3">
            <Button variant="primary">Salvar</Button>
            <Button variant="secondary">Cancelar</Button>
            <Button variant="danger">Excluir</Button>
          </div>
        </Card>

        <Card titulo="Badges" descricao="O Badge também usa variant para trocar as cores.">
          <div className="flex gap-3">
            <Badge variant="info">Novo</Badge>
            <Badge variant="success">Ativo</Badge>
            <Badge variant="warning">Pendente</Badge>
            <Badge variant="danger">Cancelado</Badge>
          </div>
        </Card>

        <Card titulo="Inputs" descricao="O Input recebe label, type e placeholder por props.">
          <Input label="Nome" placeholder="Digite o nome" />
          <Input label="Email" type="email" placeholder="exemplo@email.com" />
          <Input label="Senha" type="password" placeholder="Digite a senha" />
        </Card>

        <Card titulo="Alerts" descricao="O Alert aceita success, error e warning.">
          <Alert variant="success">Cadastro feito com sucesso!</Alert>
          <Alert variant="error">Não foi possível salvar os dados.</Alert>
          <Alert variant="warning">Sua senha está fraca.</Alert>
        </Card>
      </div>
    </div>
  )
}

export default App
