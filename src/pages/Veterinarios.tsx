import React from "react";

export default function Veterinarios() {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Veterinarios</h1>
      <p>Lista y gestión de los veterinarios del centro.</p>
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
