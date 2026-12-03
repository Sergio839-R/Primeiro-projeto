import { useState } from "react";

function Contador() {
  const [contador, setContador] = useState(0);

  function AumentarContador() {
    setContador(contador + 1);
  }

  return (
    <div>
      <h2>{contador}</h2>
      <button
        onClick={() => {
          setContador(contador + 1);
        }}
      >
        Aumentar contador
      </button>
    </div>
  );
}

export default Contador;
