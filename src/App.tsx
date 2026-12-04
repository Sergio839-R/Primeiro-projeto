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

      <div>
        <h3>{produto1.nomeProduto}</h3>
        <p>Preço: R$ {produto1.precoProduto}</p>
        <p>{produto1.emEstoque ? "Em estoque!" : "Sem estoque!"}</p>

        <button>Add ao carrinho</button>
      </div>

      <div>
        <h3>{produto2.nomeProduto}</h3>
        <p>{produto2.precoProduto}</p>
        <p>{produto2.emEstoque ? "Em estoque!" : "Sem Estoque!"}</p>

        <button>Add ao carrinho</button>
      </div>
    </>
  );
}

export default App;
