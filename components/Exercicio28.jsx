import Card from "./Card";

function Exercicio28() {
  const matriz = [
    [1, 2],
    [3, 4],
  ];

  const primeiraColuna = matriz.map(
    ([primeiro]) => primeiro
  );

  return (
    <Card titulo="Exercício 28">
      {primeiraColuna.map((numero, index) => (
        <p key={index}>{numero}</p>
      ))}
    </Card>
  );
}

export default Exercicio28;