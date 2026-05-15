import CardProduto from "./CardProduto";

function ListaProdutos({ produtos }) {

  return (

    <div>

      {produtos.map((p, index) => (

        <CardProduto
          key={index}
          {...p}
        />

      ))}

    </div>

  );
}

export default ListaProdutos;