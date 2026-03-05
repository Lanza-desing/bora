import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const CadastroEvento = ({ onAdd }) => {
  const navigate = useNavigate();

  // 1. Estados para armazenar os dados do formulário
  const [titulo, setTitulo] = useState("");
  const [data, setData] = useState("");
  const [local, setLocal] = useState("");
  const [descricao, setDescricao] = useState("");
  const [capacidadeTotal, setCapacidadeTotal] = useState("");
  const [mapaUrl, setMapaUrl] = useState("");
  const [fotosTexto, setFotosTexto] = useState("");

  // 2. Função para limpar o formulário após o envio
  const limparFormulario = () => {
    setTitulo("");
    setData("");
    setLocal("");
    setDescricao("");
    setCapacidadeTotal("");
    setMapaUrl("");
    setFotosTexto("");
  };

  // 3. Função que lida com o clique no botão "Cadastrar"
  const handleSubmit = (e) => {
    e.preventDefault();

    // Regra de Negócio: Validar data retroativa
    const dataSelecionada = new Date(data);
    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);

    if (dataSelecionada < hoje) {
      alert("Bora marcar isso direito! Não pode evento em data passada.");
      return;
    }

    // Objeto com os dados para salvar
    const novoEvento = { titulo, data, local, descricao, capacidadeTotal };
    
    console.log("Evento Salvo:", novoEvento);
    alert("Evento cadastrado com sucesso no Bora?!");
    
    limparFormulario();
    navigate("/"); // Redireciona para a Home após o cadastro
  };

  return (
    <div className="page">
      <h2>Criar Novo Evento</h2>
      <form onSubmit={handleSubmit} className="event-form">
        <input 
          type="text" 
          placeholder="Título do Evento" 
          value={titulo} 
          onChange={(e) => setTitulo(e.target.value)} 
          required 
        />
        <input 
          type="date" 
          value={data} 
          onChange={(e) => setData(e.target.value)} 
          required 
        />
        <input 
          type="text" 
          placeholder="Local do Evento" 
          value={local} 
          onChange={(e) => setLocal(e.target.value)} 
          required 
        />
        <textarea 
          placeholder="Descrição do evento" 
          value={descricao} 
          onChange={(e) => setDescricao(e.target.value)}
        />
        <button type="submit">Bora Cadastrar!</button>
      </form>
    </div>
  );
};

export default CadastroEvento;