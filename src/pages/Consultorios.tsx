import React from "react";

export default function Consultorios() {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Consultorios</h1>
      <p>Información y asignación de consultorios veterinarios.</p>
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
