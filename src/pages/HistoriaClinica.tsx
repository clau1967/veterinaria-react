import React from "react";

export default function HistoriaClinica() {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Historias Clínicas</h1>
      <p>Consulta y actualiza la historia clínica de cada mascota.</p>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center" as const,
    padding: "40px",
  },
  title: {
    color: "#a07400",
  },
};
