import { useState } from 'react';
import './App.css';

export default function App() {
  const [nome, setNome] = useState('');
  const [lista, setLista] = useState([]);
  const [erro, setErro] = useState('');

  const adicionar = (e) => {
    e.preventDefault();
    if (!nome.trim()) return setErro('Digite um nome válido.');

    setLista([...lista, { id: Date.now(), nome: nome.trim() }]);
    setNome('');
    setErro('');
  };

  const remover = (id) => setLista(lista.filter((p) => p.id !== id));

  return (
    <main>
      <h1>Mostra de Tecnologia</h1>
      <p>Total de inscritos: <strong>{lista.length}</strong></p>

      <form onSubmit={adicionar}>
        <input 
          placeholder="Nome do participante" 
          value={nome} 
          onChange={(e) => setNome(e.target.value)} 
        />
        <button type="submit">Cadastrar</button>
      </form>

      {erro && <p className="mensagem-erro">{erro}</p>}

      <ul>
        {lista.map((p) => (
          <li key={p.id}>
            {p.nome}
            <button onClick={() => remover(p.id)} className="btn-excluir">Excluir</button>
          </li>
        ))}
      </ul>
    </main>
  );
}