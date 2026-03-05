import React from "react";

export default function CardEvento({ evento, onRemover }) {
  // 1. Lógica da Imagem de Capa
  // Se houver array de fotos, pega a primeira. Senão, usa um placeholder.
  const capa = evento.fotos && evento.fotos.length > 0 
    ? evento.fotos[0] 
    : "https://via.placeholder.com/300x150?text=Sem+Foto";

  // 2. Lógica do Status das Vagas
  const estaEsgotado = evento.vagasRestantes === 0;

  return (
    <div className="card" style={{ 
      border: "1px solid #ddd", 
      borderRadius: "8px", 
      overflow: "hidden", 
      position: "relative",
      backgroundColor: "#fff",
      boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
    }}>
      
      {/* Badge de Status: Renderiza dinamicamente baseado nas vagas */}
      <span style={{
        position: "absolute",
        top: "10px",
        right: "10px",
        padding: "4px 10px",
        borderRadius: "20px",
        fontSize: "11px", 
        fontWeight: "bold",
        textTransform: "uppercase",
        backgroundColor: estaEsgotado ? "#d9534f" : "#5cb85c",
        color: "white",
        zIndex: 1
      }}>
        {estaEsgotado ? "Esgotado" : `${evento.vagasRestantes} vagas disponíveis`}
      </span>

      {/* Imagem do Evento */}
      <img 
        src={capa} 
        alt={evento.titulo} 
        style={{ width: "100%", height: "160px", objectFit: "cover" }} 
      />

      <div style={{ padding: "15px" }}>
        <h3 style={{ margin: "0 0 10px 0" }}>{evento.titulo}</h3>
        
        <p style={{ margin: "5px 0", fontSize: "14px" }}>
          <strong>📅 Data:</strong> {evento.data}
        </p>
        
        <p style={{ margin: "5px 0", fontSize: "14px" }}>
          <strong>📍 Local:</strong> {evento.local}
        </p>

        {/* Link Condicional para o Google Maps */}
        {evento.mapaUrl && (
          <div style={{ marginTop: "8px" }}>
            <a 
              href={evento.mapaUrl} 
              target="_blank" 
              rel="noreferrer" 
              style={{ color: "#007bff", fontSize: "13px", textDecoration: "none", fontWeight: "500" }}
            >
              🔗 Abrir no Google Maps
            </a>
          </div>
        )}

        {/* Descrição curta (se existir) */}
        {evento.descricao && (
          <p style={{ fontSize: "13px", color: "#666", marginTop: "10px" }}>
            {evento.descricao.substring(0, 60)}{evento.descricao.length > 60 ? "..." : ""}
          </p>
        )}

        <hr style={{ border: "0", borderTop: "1px solid #eee", margin: "15px 0" }} />

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <small style={{ color: "#888" }}>Capacidade: {evento.capacidadeTotal}</small>
          
          <button 
            onClick={() => onRemover(evento.id)}
            style={{ 
              color: "#d9534f", 
              background: "none", 
              border: "1px solid #d9534f", 
              padding: "4px 8px", 
              borderRadius: "4px",
              cursor: "pointer",
              fontSize: "12px"
            }}
          >
            Remover
          </button>
        </div>
      </div>
    </div>
  );
}