import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function CadastroEvento({ onAdd }) {
  const navigate = useNavigate();

  // States Originais
  const [titulo, setTitulo] = useState("");
  const [data, setData] = useState("");
  const [local, setLocal] = useState("");
  const [descricao, setDescricao] = useState("");

  // --- PASSO 1: Novos States ---
  const [capacidadeTotal, setCapacidadeTotal] = useState("");
  const [mapaUrl, setMapaUrl] = useState("");
  const [fotosTexto, setFotosTexto] = useState("");

  const limparformulario = () => {
    setTitulo("");
    setData("");
    setLocal("");
    setDescricao("");
    setCapacidadeTotal("");
    setMapaUrl("");
    setFotosTexto("");
  };

  function handleSubmit(e) {
    e.preventDefault();

    // Validação básica
    if (!titulo || !data || !local || !capacidadeTotal) {
      alert("Preencha os campos obrigatórios (Título, Data, Local e Capacidade).");
      return;
    }

    // --- PASSO 2: Transformar fotosTexto em lista (Array) ---
    const listaFotos = fotosTexto
      .split("\n")              // Quebra por linha
      .map((url) => url.trim()) // Remove espaços
      .filter((url) => url !== ""); // Ignora linhas vazias

    // --- PASSO 3: Salvar com vagasRestantes inicial ---
    const novoEvento = {
      id: Date.now(), // Gera um ID único baseado no tempo
      titulo,
      data,
      local,
      descricao,
      capacidadeTotal: Number(capacidadeTotal),
      vagasRestantes: Number(capacidadeTotal), // Começa igual à capacidade
      mapaUrl,
      fotos: listaFotos,
    };

    onAdd(novoEvento);
    
    // ✅ Checkpoint: Volta para /evento
    navigate("/evento");
  }

  return (
    <section className="stack">
      <h2>Cadastrar Evento</h2>

      <form className="form" onSubmit={handleSubmit}>
        <label>
          Título *
          <input value={titulo} onChange={(e) => setTitulo(e.target.value)} placeholder="Ex: Demo do sistema" />
        </label>

        <div className="row">
          <label style={{ flex: 1 }}>
            Data *
            <input type="date" value={data} onChange={(e) => setData(e.target.value)} />
          </label>
          
          <label style={{ flex: 1 }}>
            Capacidade Total *
            <input 
              type="number" 
              value={capacidadeTotal} 
              onChange={(e) => setCapacidadeTotal(e.target.value)} 
              placeholder="Ex: 50" 
            />
          </label>
        </div>

        <label>
          Local *
          <input value={local} onChange={(e) => setLocal(e.target.value)} placeholder="Ex: Laboratório" />
        </label>

        <label>
          Link do Google Maps (URL)
          <input 
            type="url" 
            value={mapaUrl} 
            onChange={(e) => setMapaUrl(e.target.value)} 
            placeholder="https://goo.gl/maps/..." 
          />
        </label>

        <label>
          Descrição
          <textarea value={descricao} onChange={(e) => setDescricao(e.target.value)} placeholder="Detalhes do evento..." />
        </label>

        <label>
          Fotos do Evento (Uma URL por linha)
          <textarea 
            value={fotosTexto} 
            onChange={(e) => setFotosTexto(e.target.value)} 
            placeholder="http://site.com/foto1.jpg&#10;http://site.com/foto2.png"
            rows="4"
          />
        </label>

        <div className="row">
          <button className="btn" type="submit">Salvar</button>
          <button className="btn ghost" type="button" onClick={() => navigate("/evento")}>
            Cancelar
          </button>
          <button className="btn ghost" type="button" onClick={limparformulario}> Limpar Tudo </button>
        </div>
      </form>

      <p className="muted">
        ✅ Checkpoint: Informe a capacidade para gerenciar as vagas automáticas.
      </p>
    </section>
  );
}