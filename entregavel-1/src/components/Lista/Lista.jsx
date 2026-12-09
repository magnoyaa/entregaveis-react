function Lista(props) {
  return (
    <ul className="lista">
      {props.itens.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

export default Lista
