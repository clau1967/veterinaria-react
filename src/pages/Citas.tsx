import React from "react";

export default function Citas() {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Gestión de Citas</h1>
      <p>Administra y programa las citas de los pacientes.</p>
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

