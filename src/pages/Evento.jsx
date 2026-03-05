import React, { useState } from "react";
import CardEvento from "../components/CardEvento";

export default function Evento({ eventos, onRemover, onRemoverTodos }) {
  const [buscaTitulo, setBuscaTitulo] = useState("");
  const [buscaLocal, setBuscaLocal] = useState("");

  // Filtro simplificado: Título + Local
  const eventosFiltrados = eventos.filter((e) => {
    const porTitulo = e.titulo.toLowerCase().includes(buscaTitulo.toLowerCase());
    const porLocal = e.local.toLowerCase().includes(buscaLocal.toLowerCase());
    return porTitulo && porLocal;
  });

  return (
    <section className="stack">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h2>Eventos</h2>
        
        {/* Botão para limpar a lista inteira */}
        {eventos.length > 0 && (
          <button 
            onClick={onRemoverTodos}
            style={{ backgroundColor: "#d9534f", color: "white", border: "none", padding: "8px 12px", borderRadius: "4px", cursor: "pointer" }}
          >
            Remover Todos
          </button>
        )}
      </div>

      {/* Inputs de busca */}
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <input
          placeholder="Filtrar por título..."
          value={buscaTitulo}
          onChange={(e) => setBuscaTitulo(e.target.value)}
          style={{ flex: 1, padding: "8px" }}
        />
        <input
          placeholder="Filtrar por local..."
          value={buscaLocal}
          onChange={(e) => setBuscaLocal(e.target.value)}
          style={{ flex: 1, padding: "8px" }}
        />
      </div>

      <div className="grid">
        {eventosFiltrados.map((e) => (
          <CardEvento key={e.id} evento={e} onRemover={onRemover} />
        ))}
      </div>

      {eventosFiltrados.length === 0 && (
        <p className="muted">Nenhum evento encontrado.</p>
      )}
    </section>
  );
}