import Card from "./Card";

function Exercicio24() {
  const alunos = [
    { nome: "Vera", notas: [8, 9, 10] },
    { nome: "Felipe", notas: [7, 8, 9] },
  ];

  const medias = alunos.map(({ nome, notas }) => ({
    nome,
    media:
      notas.reduce((acc, nota) => acc + nota, 0) /
      notas.length,
  }));

  return (
    <Card titulo="Exercício 24">
      {medias.map((aluno) => (
        <p key={aluno.nome}>
          {aluno.nome}: {aluno.media.toFixed(2)}
        </p>
      ))}
    </Card>
  );
}

export default Exercicio24;