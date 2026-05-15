function PaginaDinamica({
  titulo,
  conteudo,
  rodape
}) {

  return (

    <>

      <h1>{titulo}</h1>

      <main>{conteudo}</main>

      <footer>{rodape}</footer>

    </>

  );
}

export default PaginaDinamica;