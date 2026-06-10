// Exercício 5 - Componente Usuario
function Usuario({ nome, idade }) {
  return (
    <div>
      <p>Nome: {nome}</p>
      <p>Idade: {idade}</p>
    </div>
  )
}

function Exercicio05() {
  return (
    <Usuario nome="Bruno" idade={44} />
  )
}

export default Exercicio05
