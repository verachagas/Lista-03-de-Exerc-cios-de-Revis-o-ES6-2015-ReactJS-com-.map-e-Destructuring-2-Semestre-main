import Card from "./Card";

function Exercicio29() {
  const usuarios = [
    {
      nome: "Natalia",
      telefone: "953415214",
    },
    {
      nome: "Felipe",
    },
  ];

  const resultado = usuarios.map(
    ({ nome, telefone = "Não informado" }) => ({
      nome,
      telefone,
    })
  );

  return (
    <Card titulo="Exercício 29">
      {resultado.map((usuario) => (
        <p key={usuario.nome}>
          {usuario.nome} - {usuario.telefone}
        </p>
      ))}
    </Card>
  );
}

export default Exercicio29;