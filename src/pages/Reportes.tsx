import React from "react";

export default function Reportes() {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Reportes</h1>
      <p>Genera reportes de atención, facturación y desempeño.</p>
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
