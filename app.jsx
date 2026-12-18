const { useState } = React;

function App() {
  const [itens, setItens] = useState([]);
  const [novoItem, setNovoItem] = useState("");
  const [indiceEdicao, setIndiceEdicao] = useState(null);

  function adicionarItem() {
    const item = novoItem.trim();

    if (item === "") {
      return;
    }

    setItens((itensAtuais) => [...itensAtuais, item]);
    setNovoItem("");
  }

  function atualizarItem(indice) {
    setNovoItem(itens[indice]);
    setIndiceEdicao(indice);
  }

  function salvarItem() {
    const item = novoItem.trim();

    if (item === "" || indiceEdicao === null) {
      return;
    }

    const novaLista = itens.map((itemAtual, indice) =>
      indice === indiceEdicao ? item : itemAtual
    );

    setItens(novaLista);
    setNovoItem("");
    setIndiceEdicao(null);
  }

  function removerItem(indice) {
    setItens((itensAtuais) =>
      itensAtuais.filter((_, indiceAtual) => indiceAtual !== indice)
    );

    if (indiceEdicao === indice) {
      setNovoItem("");
      setIndiceEdicao(null);
    }
  }

  function cancelarEdicao() {
    setNovoItem("");
    setIndiceEdicao(null);
  }

  function enviarFormulario(evento) {
    evento.preventDefault();

    if (indiceEdicao === null) {
      adicionarItem();
    } else {
      salvarItem();
    }
  }

  return (
    <section className="crud">
      <h1>Controle de Itens</h1>

      <form onSubmit={enviarFormulario} className="form-item">
        <label htmlFor="novo-item">
          {indiceEdicao === null ? "Novo item" : "Editar item"}
        </label>

        <div className="campo-acoes">
          <input
            id="novo-item"
            type="text"
            value={novoItem}
            onChange={(evento) => setNovoItem(evento.target.value)}
            placeholder="Digite um item"
          />

          {indiceEdicao === null ? (
            <button type="submit" className="botao adicionar">
              Adicionar
            </button>
          ) : (
            <>
              <button type="submit" className="botao salvar">
                Salvar
              </button>
              <button
                type="button"
                className="botao cancelar"
                onClick={cancelarEdicao}
              >
                Cancelar
              </button>
            </>
          )}
        </div>
      </form>

      {itens.length === 0 ? (
        <p className="lista-vazia">Nenhum item cadastrado.</p>
      ) : (
        <ul className="lista-itens">
          {itens.map((item, indice) => (
            <li key={indice} className="item">
              <span>{item}</span>

              <div className="acoes-item">
                <button
                  type="button"
                  className="botao atualizar"
                  onClick={() => atualizarItem(indice)}
                  disabled={indiceEdicao === indice}
                >
                  Atualizar
                </button>

                <button
                  type="button"
                  className="botao remover"
                  onClick={() => removerItem(indice)}
                >
                  Remover
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <p className="total">
        Total de itens: <strong>{itens.length}</strong>
      </p>
    </section>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
