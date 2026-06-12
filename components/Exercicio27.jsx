import Card from "./Card";

function Exercicio27() {
  const produtos = [
    { nome: "Notebook", preco: 3500 },
    { nome: "Monitor", preco: 1200 },
  ];

  const resultado = produtos.map(
    ({ nome: produtoNome, preco: valor }) => ({
      produtoNome,
      valor,
    })
  );

  return (
    <Card titulo="Exercício 27">
      {resultado.map((produto) => (
        <p key={produto.produtoNome}>
          {produto.produtoNome} - R$ {produto.valor}
        </p>
      ))}
    </Card>
  );
}

export default Exercicio27;