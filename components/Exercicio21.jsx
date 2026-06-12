import Card from "./Card";

function Exercicio21() {
  const links = [
    { texto: "Google", url: "https://google.com" },
    { texto: "React", url: "https://react.dev" },
  ];

  const htmlLinks = links.map(
    ({ texto, url }) => `<a href="${url}">${texto}</a>`
  );

  return (
    <Card titulo="Exercício 21">
      {htmlLinks.map((link, index) => (
        <p key={index}>{link}</p>
      ))}
    </Card>
  );
}

export default Exercicio21;