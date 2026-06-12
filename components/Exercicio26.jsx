import Card from "./Card";

function Exercicio26() {
  const produtos = [
    { nome: "Mouse", preco: 50, quantidade: 2 },
    { nome: "Teclado", preco: 100, quantidade: 3 },
  ];

  const estoque = produtos.map((produto) => ({
    ...produto,
    totalItem: produto.preco * produto.quantidade,
  }));

  return (
    <Card titulo="Exercício 26">
      {estoque.map((item) => (
        <p key={item.nome}>
          {item.nome}: R$ {item.totalItem}
        </p>
      ))}
    </Card>
  );
}

export default Exercicio26;