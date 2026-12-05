interface ProdutoProps {
  produto: { nomeProduto: string; precoProduto: number; emEstoque: boolean };
}

function ProdutoComponet({ produto }: ProdutoProps) {
  return (
    <div>
      <h3>{produto.nomeProduto}</h3>
      <p>Preço: R$ {produto.precoProduto}</p>
      <p>{produto.emEstoque ? "Em estoque!" : "Sem estoque!"}</p>

      <button>Add ao carrinho</button>
    </div>
  );
}

export default ProdutoComponet;
