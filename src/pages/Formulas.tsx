import React from "react";

export default function Formulas() {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Fórmulas Médicas</h1>
      <p>Registra y consulta las fórmulas médicas de los pacientes.</p>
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
