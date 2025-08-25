import { useState } from "react";

function Couleur() {
  const [text, setText] = useState("");
  const [couleur, setCouleur] = useState("black");
  const clique = () => {
    setText("bonjour dans le monde des hooks de react");
    setCouleur("red");
  };

  const clique1 = () => {
    setText("bonjour dans le monde de useState");
    setCouleur("blue");
  };
  return (
    <>
      <button onClick={clique}>Cliquer ici</button>
      <h1 style={{ color: couleur }}>Texte:{text}</h1>

      <button onClick={clique1}> Cliquer ici</button>
    </>
  );
}
export default Couleur;
