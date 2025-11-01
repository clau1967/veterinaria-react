import React from "react";

export default function Tutores() {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Tutores</h1>
      <p>Administra la información de los tutores de las mascotas.</p>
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
