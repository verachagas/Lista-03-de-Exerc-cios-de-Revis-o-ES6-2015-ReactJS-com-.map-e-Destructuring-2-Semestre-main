import Card from "./Card";

function Exercicio22() {
  const ids = [1, 2, 3];
  const nomes = ["Ana Rosa", "Leonardo", "Ana Julia"];

  const usuarios = ids.map((id, index) => ({
    id,
    nome: nomes[index],
  }));

  return (
    <Card titulo="Exercício 22">
      {usuarios.map((usuario) => (
        <p key={usuario.id}>
          {usuario.id} - {usuario.nome}
        </p>
      ))}
    </Card>
  );
}

export default Exercicio22;