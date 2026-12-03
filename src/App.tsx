import "./App.css";
import { useState } from "react";
import Header from "./components/header/";
import NameUser from "./components/name-user";
import Contador from "./components/contador";

function App() {
  const [contadorPai, setContadorPai] = useState(0);
  let nome1 = "Sérgio";

  function AumentarContador() {
    setContadorPai(contadorPai + 1);
  }

  return (
    <>
      <Header />
      <NameUser name={nome1} />

      <Contador contador={contadorPai} setContador={AumentarContador} />

      <Contador contador={contadorPai} setContador={AumentarContador} />
    </>
  );
}

export default App;
