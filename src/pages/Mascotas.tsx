import React from "react";

export default function Mascotas() {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Mascotas</h1>
      <p>Registra y gestiona la información de las mascotas.</p>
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
