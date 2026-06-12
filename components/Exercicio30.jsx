import Card from "./Card";

class Usuario {
  constructor(nome, email) {
    this.nome = nome;
    this.email = email;
  }
}

class Relatorio {
  gerar(usuarios) {
    return usuarios.map(({ nome, email }) => ({
      usuario: nome,
      contato: email,
    }));
  }
}

function Exercicio30() {
  const usuarios = [
    new Usuario("Natalia", "vera.barroso11@gmail.com"),
    new Usuario("Felipe", "cttfelioegomes@gmail.com"),
  ];

  const relatorio = new Relatorio();

  const resultado = relatorio.gerar(usuarios);

  return (
    <Card titulo="Exercício 30">
      {resultado.map((item) => (
        <p key={item.usuario}>
          {item.usuario} - {item.contato}
        </p>
      ))}
    </Card>
  );
}

export default Exercicio30;