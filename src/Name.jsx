import { useState } from "react";
import "./Name.css";
function Name() {
  const [name, setName] = useState("");
  const nom = () => {
    setName("Ahmed");
  };
  const nom1 = () => {
    setName("Rachida");
  };
  return (
    <>
      <div className="div_name">
        <button onClick={nom1}>cliquer ici</button>
        <h1>Name:{name}</h1>
        <button onClick={nom}>cliquer ici</button>
      </div>
    </>
  );
}
export default Name;
