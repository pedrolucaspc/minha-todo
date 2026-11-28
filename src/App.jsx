import { useState, useEffect } from 'react';

const HEADERS = {
  'X-Parse-Application-Id': import.meta.env.VITE_APP_ID,
  'X-Parse-REST-API-Key': import.meta.env.VITE_REST_KEY,
  'Content-Type': 'application/json'
};
const URL = 'https://parseapi.back4app.com/parse/classes/Tarefa';

function App() {
  const [tarefas, setTarefas] = useState([]);
  const [titulo, setTitulo] = useState('');

  // GET: carrega as tarefas ao abrir a página
  useEffect(() => {
    fetch(URL, { headers: HEADERS })
      .then(r => r.json())
      .then(dados => setTarefas(dados.results));
  }, []);

  // POST: salva no Back4App e coloca na lista
  async function adicionar() {
    if (titulo.trim() === '') return;

    const resposta = await fetch(URL, {
      method: 'POST',
      headers: HEADERS,
      body: JSON.stringify({ titulo: titulo })
    });
    const dados = await resposta.json(); // devolve só objectId e createdAt

    const nova = { objectId: dados.objectId, titulo: titulo };
    setTarefas([...tarefas, nova]); // array novo, sem push
    setTitulo('');
  }

  // DELETE: apaga no Back4App e tira da lista
  async function excluir(objectId) {
    await fetch(URL + '/' + objectId, {
      method: 'DELETE',
      headers: HEADERS
    });
    setTarefas(tarefas.filter(t => t.objectId !== objectId));
  }

  return (
    <div className="container mt-4">
      <h1>Lista de Tarefas</h1>

      <div className="input-group mb-3">
        <input
          className="form-control"
          value={titulo}
          onChange={e => setTitulo(e.target.value)}
          placeholder="Nova tarefa"
        />
        <button className="btn btn-primary" onClick={adicionar}>
          Adicionar
        </button>
      </div>

      <ul className="list-group">
        {tarefas.map(tarefa => (
          <li
            key={tarefa.objectId}
            className="list-group-item d-flex justify-content-between"
          >
            {tarefa.titulo}
            <button
              className="btn btn-sm btn-danger"
              onClick={() => excluir(tarefa.objectId)}
            >
              Excluir
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;