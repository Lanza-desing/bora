import React from "react";

export default function Home({ eventos }) {
  const proximoEvento = eventos && eventos.length > 0 ? eventos[0] : null;

  return (
    <section className="stack">
      <h2>Bem-vindos</h2>
      
      <div className="box">
        {proximoEvento ? (
          <p>
            Próximo evento: <strong>{proximoEvento.titulo} - {proximoEvento.data}</strong>
          </p>
        ) : (
          <p>Nenhum evento cadastrado.</p>
        )}
      </div>

      <div className="box">
        Total de eventos cadastrados: <strong>{eventos.length}</strong>
      </div>
    </section>
  );
}