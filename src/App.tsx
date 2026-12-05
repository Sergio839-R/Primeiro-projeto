import "./App.css";
import { useState } from "react";
import Header from "./components/header/";
import NameUser from "./components/name-user";
import Contador from "./components/contador";
import ProdutoComponet from "./components/produto";

function App() {
  const [contadorPai, setContadorPai] = useState(0);
  let nome1 = "Sérgio";

  function AumentarContador() {
    setContadorPai(contadorPai + 1);
  }

  const produto1 = {
    nomeProduto: "Iphone 17 pro max",
    precoProduto: 10000,
    emEstoque: true,
  };

  const produto2 = {
    nomeProduto: "Iphone 18 pro max",
    precoProduto: 15000,
    emEstoque: false,
  };

  return (
    <>
      <Header />
      <NameUser name={nome1} />

      <Contador contador={contadorPai} setContador={AumentarContador} />

      <Contador contador={contadorPai} setContador={AumentarContador} />

      <h1>Produtos</h1>

      <ProdutoComponet produto={produto1} />
      <ProdutoComponet produto={produto2} />
    </>
  );
}

export default App;
