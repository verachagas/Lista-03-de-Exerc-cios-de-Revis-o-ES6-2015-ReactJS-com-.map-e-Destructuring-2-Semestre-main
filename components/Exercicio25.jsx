import Card from "./Card";

function Exercicio25() {
  const configuracao = {
    tema: "dark",
    idioma: "pt-BR",
    notificacoes: true,
    versao: "1.0",
  };

  const { tema, idioma, ...resto } = configuracao;

  return (
    <Card titulo="Exercício 25">
      <p>Tema: {tema}</p>
      <p>Idioma: {idioma}</p>
      <p>Restante: {JSON.stringify(resto)}</p>
    </Card>
  );
}

export default Exercicio25;